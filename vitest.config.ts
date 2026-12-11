import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import { playwright } from '@vitest/browser-playwright';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dirname = path.dirname(fileURLToPath(import.meta.url));

const sharedPlugins = [
  react({
    jsxImportSource: 'react',
  }),
  tailwindcss(),
];

const sharedAlias = {
  '@': path.resolve(dirname, './src'),
};

const sharedCoverageExclude = [
  'node_modules/**',
  'dist/**',
  'src/test/**',
  '**/*.d.ts',
  '**/*.stories.tsx',
  '**/*.test.tsx',
  '**/*.spec.tsx',
  'scripts/**',
  'src/styles/**',
  '.storybook/**',
  'storybook-static/**',
  'website/**',
  'e2e/**',
];

export default defineConfig({
  plugins: sharedPlugins,
  resolve: { alias: sharedAlias },
  test: {
    globals: true,
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html', 'lcov'],
      exclude: sharedCoverageExclude,
      // Umbral subido a 80% tras verificar la cobertura real (líneas 91.11%,
      // ramas 84.57%, funciones 93.4%, statements 89.63%).
      thresholds: {
        lines: 80,
        functions: 80,
        branches: 80,
        statements: 80,
      },
    },
    projects: [
      // Unit tests - Node, sin DOM.
      {
        extends: true,
        test: {
          name: 'unit',
          environment: 'node',
          include: ['src/lib/**/*.{test,spec}.{ts,tsx}'],
          setupFiles: ['./src/test/setup-unit.ts'],
          exclude: [
            'e2e/**',
            'scripts/**',
            'node_modules/**',
            'dist/**',
            'src/components/**',
          ],
        },
      },
      // Integration tests - jsdom.
      {
        extends: true,
        test: {
          name: 'integration',
          environment: 'jsdom',
          include: ['src/components/**/*.{test,spec}.{ts,tsx}'],
          setupFiles: ['./src/test/setup.ts'],
          exclude: [
            'e2e/**',
            'scripts/**',
            'node_modules/**',
            'dist/**',
            'src/lib/**',
          ],
        },
      },
      // Storybook tests - el plugin genera el include desde el índice de stories.
      // `extends: false`: desde Vitest 5 el proyecto inline hereda la config
      // raíz por defecto, lo que duplicaba los plugins de Tailwind (la raíz +
      // el `viteFinal` de .storybook/main.ts). Explícito para silenciar el aviso.
      {
        extends: false,
        plugins: [
          storybookTest({
            configDir: path.join(dirname, '.storybook'),
            storybookScript: 'pnpm storybook',
          }),
        ],
        // Pre-bundle explícitamente el runtime de JSX de React: sin este include,
        // con caché fría (CI), Vite descubre `react/jsx-dev-runtime` en mitad
        // del run, recarga los test files en curso y Vitest aborta esos suites
        // con "failed to find the current suite".
        optimizeDeps: {
          include: ['react', 'react/jsx-runtime', 'react/jsx-dev-runtime'],
        },
        test: {
          name: 'storybook',
          browser: {
            enabled: true,
            headless: true,
            provider: playwright(),
            instances: [{ browser: 'chromium' }],
          },
        },
      },
    ],
  },
});
