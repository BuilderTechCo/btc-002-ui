import path from 'node:path';
import type { StorybookConfig } from '@storybook/react-vite';
import tailwindcss from '@tailwindcss/vite';

const config: StorybookConfig = {
  stories: [
    '../src/components/**/*.stories.@(ts|tsx)',
    // Spinner vive en lib/ (utilidad presentacional, no componente público
    // con página propia); sus stories se catalogan igual que el resto.
    '../src/lib/**/*.stories.@(ts|tsx)',
  ],
  addons: [
    '@storybook/addon-links',
    '@storybook/addon-a11y',
    '@storybook/addon-docs',
    '@storybook/addon-vitest',
  ],

  framework: {
    name: '@storybook/react-vite',
    options: {},
  },

  // refs: [] - omitido para evitar error de tipo

  viteFinal: async (config) => {
    config.plugins = config.plugins || [];
    config.plugins.push(tailwindcss());
    // Alias @/ → src/ (convención de imports de component-guidelines.md).
    // process.cwd() y no import.meta: este archivo también se compila a CJS
    // por el plugin de Vitest browser mode, donde import.meta no existe.
    config.resolve = config.resolve || {};
    const srcDir = path.resolve(process.cwd(), 'src');
    config.resolve.alias = [
      ...(Array.isArray(config.resolve.alias) ? config.resolve.alias : []),
      { find: '@/lib', replacement: path.resolve(srcDir, 'lib') },
      { find: '@/', replacement: srcDir },
    ];
    // El paquete conserva `'use client'` en 18 componentes para consumidores de
    // Next.js App Router. Storybook se ejecuta íntegramente en el cliente, así
    // que esas directivas no aplican aquí. Se filtran solo los dos avisos que
    // generan (directiva ignorada y sourcemap asociado); cualquier otro aviso
    // sigue pasando por el handler por defecto.
    // Vite 8 usa Rolldown: el hook vigente es `build.rolldownOptions.onLog`
    // (level, log, defaultHandler). `build.rollupOptions.onwarn` quedó como
    // alias legacy silenciado por Rolldown, por lo que el filtro anterior ya
    // no intercepta MODULE_LEVEL_DIRECTIVE.
    const defaultOnLog = config.build?.rolldownOptions?.onLog;
    // Build estático de catálogo: los bundles de axe/docs superan 500 kB.
    config.build = {
      ...(config.build ?? {}),
      chunkSizeWarningLimit: 1200,
      rolldownOptions: {
        ...(config.build?.rolldownOptions ?? {}),
        onLog: (level, log, handler) => {
          if (
            log.code === 'MODULE_LEVEL_DIRECTIVE' &&
            String(log.message).includes('use client')
          ) {
            return;
          }
          if (log.code === 'SOURCEMAP_ERROR') return;
          if (defaultOnLog) defaultOnLog(level, log, handler);
          else handler(level, log);
        },
      },
    };
    await Promise.resolve(); // satisfy require-await
    return config;
  },
};

export default config;
