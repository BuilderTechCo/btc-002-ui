// @buildertechco/ui — reporte de bundle para el analyzer (issue #18).
// Solo se genera con ANALYZE=true (`pnpm build:analyze`): el build normal
// (tsc + fix-imports) no emite bundles, así que el visualizador mide un
// bundle efímero de la raíz del paquete vía Rolldown (motor de Vite 8),
// sin tocar `dist/`. El reporte va a `dist/stats.html` como artifact.
import { build } from 'vite';
import react from '@vitejs/plugin-react';
import { visualizer } from 'rollup-plugin-visualizer';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '..',
);

// Entry efímero: el barrel solo reexporta (sin side-effects) y Rolldown lo
// tree-shakea a vacío. Importar cada export por namespace fuerza el grafo
// completo, igual que el consumer test.
const entrySource = `
import * as ui from './src/index.ts';
console.log(Object.keys(ui).length);
`;

export async function generateBundleReport() {
  await build({
    configFile: false,
    logLevel: 'warn',
    plugins: [
      react(),
      {
        name: 'bundle-report-entry',
        resolveId(id) {
          if (id === '\0virtual:bundle-report-entry') return id;
          return null;
        },
        load(id) {
          if (id === '\0virtual:bundle-report-entry') return entrySource;
          return null;
        },
      },
    ],
    resolve: { preserveSymlinks: true },
    build: {
      outDir: 'dist-bundle-report',
      emptyOutDir: true,
      minify: false,
      sourcemap: true,
      rollupOptions: {
        input: {
          report: '\0virtual:bundle-report-entry',
        },
        external: ['react', 'react-dom', 'react/jsx-runtime'],
        onLog(level, log, handler) {
          if (
            log.code === 'MODULE_LEVEL_DIRECTIVE' &&
            String(log.message).includes('use client')
          ) {
            return;
          }
          handler(level, log);
        },
        plugins: [
          visualizer({
            filename: path.join(repoRoot, 'dist', 'stats.html'),
            template: 'treemap',
            title: '@buildertechco/ui — bundle report',
          }),
        ],
      },
    },
  });
}
