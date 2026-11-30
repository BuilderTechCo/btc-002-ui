import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const siteDir = path.dirname(fileURLToPath(import.meta.url));
const storybookUrl = process.env.STORYBOOK_URL ?? 'http://127.0.0.1:6006';

const config: Config = {
  title: 'BuilderTech UI',
  tagline: 'Sistema de diseño React: tokens, componentes y guías',
  favicon: 'img/favicon.svg',
  url: 'https://buildertechco.github.io',
  baseUrl: '/',
  organizationName: 'BuilderTechCo',
  projectName: 'btc-002-ui',
  onBrokenLinks: 'throw',
  markdown: {
    hooks: { onBrokenMarkdownLinks: 'throw', onBrokenMarkdownImages: 'throw' },
  },
  // i18n: { defaultLocale: 'es', locales: ['es'] }, // disabled for build simplicity
  customFields: { storybookUrl },
  plugins: [
    function ssgCompat() {
      return {
        name: 'ssg-esm-compat',
        configureWebpack() {
          return {
            module: {
              rules: [
                {
                  test: /\.docusaurus[\\/].*\.js$/,
                  enforce: 'post',
                  loader: path.join(siteDir, 'loaders/generated-cjs.cjs'),
                },
              ],
            },
          };
        },
      };
    },
  ],
  presets: [
    [
      'classic',
      {
        docs: {
          path: 'docs',
          routeBasePath: 'docs',
          sidebarPath: './sidebars.ts',
        },
        blog: false,
        theme: { customCss: './src/css/custom.css' },
      } satisfies Preset.Options,
    ],
  ],
  themeConfig: {
    image: 'img/social-card.svg',
    colorMode: {
      defaultMode: 'light',
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'BuilderTech UI',
      items: [
        {
          type: 'doc',
          docId: 'introduccion',
          position: 'left',
          label: 'Inicio',
        },
        {
          type: 'dropdown',
          label: 'Fundamentos',
          position: 'left',
          items: [
            { type: 'doc', docId: 'fundamentos/color', label: 'Color' },
            {
              type: 'doc',
              docId: 'fundamentos/tipografia',
              label: 'Tipografía',
            },
            {
              type: 'doc',
              docId: 'fundamentos/espaciado-y-layout',
              label: 'Espaciado y layout',
            },
            {
              type: 'doc',
              docId: 'fundamentos/elevacion-y-bordes',
              label: 'Elevación y bordes',
            },
            {
              type: 'doc',
              docId: 'fundamentos/iconografia',
              label: 'Iconografía',
            },
            {
              type: 'doc',
              docId: 'fundamentos/movimiento',
              label: 'Movimiento',
            },
          ],
        },
        {
          type: 'doc',
          docId: 'componentes/index',
          position: 'left',
          label: 'Componentes',
        },
        { type: 'doc', docId: 'patrones', position: 'left', label: 'Patrones' },
        {
          type: 'doc',
          docId: 'accesibilidad',
          position: 'left',
          label: 'Accesibilidad',
        },
        { to: '/docs/demos-storybook', label: 'Demos', position: 'left' },
        { href: storybookUrl, label: 'Storybook', position: 'right' },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Documentación',
          items: [
            { label: 'Primeros pasos', to: '/docs/primeros-pasos' },
            { label: 'Referencia de tokens', to: '/docs/tokens/referencia' },
            { label: 'API pública', to: '/docs/api-referencia' },
          ],
        },
        {
          title: 'Herramientas',
          items: [
            { label: 'Storybook', href: storybookUrl },
            { label: 'Demos integradas', to: '/docs/demos-storybook' },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} BuilderTech. Uso interno.`,
    },
    prism: {
      additionalLanguages: ['bash', 'css', 'json', 'typescript', 'tsx'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
