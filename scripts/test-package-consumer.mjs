import { createRequire } from 'node:module';
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn, spawnSync } from 'node:child_process';
// `fetch` global de Node ≥18 (sin import): el lint de scripts no lo conoce,
// así que se referencia vía globalThis para no añadir dependencias.
const fetchImpl = globalThis.fetch;
import tailwindcss from '@tailwindcss/vite';
import { build } from 'vite';

const packageRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const packageJson = JSON.parse(
  readFileSync(join(packageRoot, 'package.json'), 'utf8'),
);
const packageDist = join(packageRoot, 'dist');

if (!existsSync(join(packageDist, 'index.js'))) {
  throw new Error('Run `pnpm build` before testing package consumption.');
}

const javascriptExports = Object.entries(packageJson.exports)
  .filter(
    ([name, value]) =>
      name !== './lib/fonts' &&
      typeof value === 'object' &&
      typeof value.import === 'string',
  )
  .map(([name]) =>
    name === '.' ? '@buildertechco/ui' : `@buildertechco/ui/${name.slice(2)}`,
  );

const consumerRoot = mkdtempSync(join(tmpdir(), 'buildertech-ui-consumer-'));

function readCssFiles(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) return readCssFiles(path);
    return entry.isFile() && entry.name.endsWith('.css')
      ? [readFileSync(path, 'utf8')]
      : [];
  });
}

try {
  const consumerNodeModules = join(consumerRoot, 'node_modules');
  const scopedPackageDirectory = join(consumerNodeModules, '@buildertechco');
  const tailwindcssRequire = createRequire(
    import.meta.resolve('@tailwindcss/vite'),
  );
  const tailwindcssPackageDirectory = dirname(
    tailwindcssRequire.resolve('tailwindcss/package.json'),
  );
  const packageLinkType = process.platform === 'win32' ? 'junction' : 'dir';

  mkdirSync(scopedPackageDirectory, { recursive: true });
  symlinkSync(packageRoot, join(scopedPackageDirectory, 'ui'), packageLinkType);
  symlinkSync(
    tailwindcssPackageDirectory,
    join(consumerNodeModules, 'tailwindcss'),
    packageLinkType,
  );

  const importStatements = javascriptExports
    .map(
      (specifier, index) =>
        `import * as export${index} from ${JSON.stringify(specifier)};`,
    )
    .join('\n');
  const referencedExports = javascriptExports
    .map((_, index) => `export${index}`)
    .join(', ');

  writeFileSync(
    join(consumerRoot, 'entry.js'),
    `${importStatements}\nimport './styles.css';\nconsole.log(${referencedExports});\n`,
  );
  writeFileSync(
    join(consumerRoot, 'styles.css'),
    '@import "tailwindcss";\n' +
      '@import "@buildertechco/ui/styles/globals.css";\n' +
      '@import "@buildertechco/ui/styles/tokens.css";\n' +
      '@source "./node_modules/@buildertechco/ui/dist";\n',
  );

  const outputDirectory = join(consumerRoot, 'dist');
  await build({
    configFile: false,
    logLevel: 'error',
    plugins: [tailwindcss()],
    resolve: { preserveSymlinks: true },
    root: consumerRoot,
    build: {
      outDir: outputDirectory,
      emptyOutDir: true,
      rollupOptions: {
        input: join(consumerRoot, 'entry.js'),
        external: ['react', 'react-dom', 'react/jsx-runtime'],
        onwarn(warning, defaultHandler) {
          if (warning.code !== 'MODULE_LEVEL_DIRECTIVE')
            defaultHandler(warning);
        },
      },
    },
  });

  if (
    !readCssFiles(outputDirectory).some((css) => css.includes('--btc-bg-app'))
  ) {
    throw new Error('The consumer build did not emit the package CSS.');
  }

  process.stdout.write(
    `Package consumer check passed: ${javascriptExports.length} JavaScript exports and both CSS exports resolved with Vite/Tailwind.\n`,
  );

  // Fase 2 (issue #18): app Next.js 16.5.1 (App Router) consumiendo el
  // paquete publicado vía `file:` + `transpilePackages`, compilada con
  // Turbopack. Escenario canónico de librería cliente: página `'use client'`.
  // Usa exports nombrados (`CardHeader`/`CardTitle`/`CardContent`) y no los
  // estáticos (`Card.Header`): los proxies de cliente de Turbopack/RSC no
  // exponen submódulos adjuntos con `Object.assign`, que llegan `undefined`
  // al prerenderizar desde el servidor. Los componentes interactivos llevan
  // `'use client'` en origen para que no se evalúen como código RSC.
  const nextRoot = mkdtempSync(join(tmpdir(), 'buildertech-ui-next-consumer-'));
  try {
    mkdirSync(join(nextRoot, 'app'), { recursive: true });
    writeFileSync(
      join(nextRoot, 'package.json'),
      JSON.stringify(
        {
          name: 'buildertech-ui-next-consumer',
          private: true,
          type: 'module',
          scripts: {
            dev: 'next dev --turbopack',
            build: 'next build --turbopack',
          },
          dependencies: {
            next: '16.5.1',
            react: '19.3.1',
            'react-dom': '19.3.1',
            '@buildertechco/ui': `file:${packageRoot}`,
          },
        },
        null,
        2,
      ) + '\n',
    );
    // CSP estricta de consumidor (issue #20): la app declara el header y el
    // smoke de dev verifica que llega intacto junto al markup del DS. El DS
    // no inyecta scripts inline (JS/CSS externos en dist/); `unsafe-inline`
    // en estilos cubre los `style=` de componentes y el runtime de Next.
    writeFileSync(
      join(nextRoot, 'next.config.mjs'),
      'const nextConfig = {\n' +
        "  transpilePackages: ['@buildertechco/ui'],\n" +
        '  async headers() {\n' +
        '    return [\n' +
        '      {\n' +
        "        source: '/',\n" +
        '        headers: [\n' +
        '          {\n' +
        "            key: 'Content-Security-Policy',\n" +
        '            value:\n' +
        "              \"default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'\",\n" +
        '          },\n' +
        '        ],\n' +
        '      },\n' +
        '    ];\n' +
        '  },\n' +
        '};\n' +
        'export default nextConfig;\n',
    );
    writeFileSync(
      join(nextRoot, 'app', 'layout.js'),
      'export default function RootLayout({ children }) {\n  return (\n    <html lang="es">\n      <body>{children}</body>\n    </html>\n  );\n}\n',
    );
    writeFileSync(
      join(nextRoot, 'app', 'page.js'),
      "'use client';\n" +
        "import { Badge, Button, Card, CardContent, CardHeader, CardTitle } from '@buildertechco/ui';\n" +
        'export default function Page() {\n' +
        '  return (\n' +
        '    <main>\n' +
        '      <Card padding="md">\n' +
        '        <CardHeader>\n' +
        '          <CardTitle>Probe</CardTitle>\n' +
        '        </CardHeader>\n' +
        '        <CardContent>\n' +
        '          <Button>Hola</Button>\n' +
        '          <Badge>OK</Badge>\n' +
        '        </CardContent>\n' +
        '      </Card>\n' +
        '    </main>\n' +
        '  );\n' +
        '}\n',
    );

    const runNext = (args) =>
      spawnSync('pnpm', args, {
        cwd: nextRoot,
        encoding: 'utf8',
        timeout: 10 * 60 * 1000,
      });

    const install = runNext(['install']);
    if (install.status !== 0) {
      throw new Error(
        `Next consumer install failed (${install.status}):\n${install.stdout}\n${install.stderr}`,
      );
    }

    const buildResult = runNext(['exec', 'next', 'build', '--turbopack']);
    if (buildResult.status !== 0) {
      throw new Error(
        `Next consumer build failed (${buildResult.status}):\n${buildResult.stdout}\n${buildResult.stderr}`,
      );
    }

    // Smoke de dev con Turbopack: arranca el servidor, pide la home por HTTP
    // y verifica que el markup contiene el contenido renderizado del DS.
    // Polling acotado (90 s): el dev server no termina por sí solo, así que se
    // mata al comprobar (o al agotar el plazo, con la salida completa).
    const devServer = spawn(
      'pnpm',
      ['exec', 'next', 'dev', '--turbopack', '-p', '3100'],
      { cwd: nextRoot, stdio: ['ignore', 'pipe', 'pipe'] },
    );
    let devOutput = '';
    const collect = (chunk) => {
      devOutput += chunk;
    };
    devServer.stdout.on('data', collect);
    devServer.stderr.on('data', collect);
    try {
      const deadline = Date.now() + 90_000;
      let html = null;
      let cspHeader = null;
      while (Date.now() < deadline) {
        try {
          const response = await fetchImpl('http://localhost:3100/');
          if (response.ok) {
            html = await response.text();
            cspHeader = response.headers.get('content-security-policy');
            break;
          }
        } catch {
          // servidor aún arrancando; reintentar
        }
        await new Promise((resolvePromise) => setTimeout(resolvePromise, 1000));
      }
      if (!html || !html.includes('Probe') || !html.includes('Hola')) {
        throw new Error(
          `Next dev (Turbopack) smoke failed: home sin contenido del DS.\n${devOutput.slice(0, 4000)}`,
        );
      }
      if (
        !cspHeader ||
        !cspHeader.includes("default-src 'self'") ||
        !cspHeader.includes("script-src 'self'")
      ) {
        throw new Error(
          `Next dev (Turbopack) CSP smoke failed: header inesperado: ${cspHeader}\n${devOutput.slice(0, 4000)}`,
        );
      }
    } finally {
      devServer.kill('SIGTERM');
    }

    process.stdout.write(
      'Next.js 16.5.1 consumer passed: build (Turbopack + transpilePackages), dev smoke and strict CSP header OK.\n',
    );
  } finally {
    rmSync(nextRoot, { recursive: true, force: true });
  }
} finally {
  rmSync(consumerRoot, { recursive: true, force: true });
}
