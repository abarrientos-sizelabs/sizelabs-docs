// @ts-check

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Sizelabs Docs',
  tagline: 'Process documentation, technical reference, and quality system',
  favicon: 'img/favicon.ico',
  url: 'https://docs.sizelabs.com',
  baseUrl: '/',
  organizationName: 'sizelabs',
  projectName: 'sizelabs-docs',
  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',
  i18n: {
    defaultLocale: 'es',
    locales: ['es']
  },
  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          path: 'pages',
          sidebarPath: require.resolve('./sidebars.js'),
          routeBasePath: '/',
          editUrl: 'https://github.com/abarrientos-sizelabs/sizelabs-docs/edit/main/apps/docs/'
        },
        blog: false,
        theme: {
          customCss: require.resolve('./src/css/custom.css')
        }
      })
    ]
  ],
  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      navbar: {
        title: 'Sizelabs Docs',
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'docs',
            position: 'left',
            label: 'Documentacion'
          },
          {
            href: 'https://docmostdocmostlatest-production-78b4.up.railway.app/',
            position: 'right',
            label: 'Wiki'
          },
          {
            href: 'https://github.com/abarrientos-sizelabs/sizelabs-docs',
            position: 'right',
            label: 'Repositorio'
          }
        ]
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Docs',
            items: [
              { label: 'Procesos (SOPs)', to: '/procesos/' },
              { label: 'Arquitectura', to: '/arquitectura/' },
              { label: 'API', to: '/api/' }
            ]
          },
          {
            title: 'Calidad',
            items: [
              { label: 'ISO9001 / NTEP', to: '/calidad/' },
              { label: 'Seguridad', to: '/seguridad/' }
            ]
          }
        ],
        copyright: `Copyright © ${new Date().getFullYear()} Sizelabs`
      }
    })
}

module.exports = config
