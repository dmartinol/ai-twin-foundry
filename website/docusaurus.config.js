// @ts-check

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'AI Twin Foundry',
  tagline: 'An experiment in human-centered AI',
  favicon: 'img/favicon.ico',

  url: 'https://dmartinol.github.io',
  baseUrl: '/ai-twin-foundry/',
  trailingSlash: false,

  organizationName: 'dmartinol',
  projectName: 'ai-twin-foundry',

  onBrokenLinks: 'warn',
  onBrokenMarkdownLinks: 'warn',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          path: '../docs',
          routeBasePath: 'docs',
          sidebarPath: require.resolve('./sidebars.js'),
        },
        blog: false,
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
      }),
    ],
  ],

  plugins: [
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'experiments',
        path: '../experiments',
        routeBasePath: 'experiments',
        sidebarPath: false,
      },
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      navbar: {
        title: 'AI Twin Foundry',
        items: [
          { to: '/', label: 'Manifesto', position: 'left' },
          { to: '/docs/ai-twin-definition', label: 'Docs', position: 'left' },
          { to: '/experiments/twin-interview-skill', label: 'Experiment', position: 'left' },
          {
            href: 'https://github.com/dmartinol/ai-twin-foundry',
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        copyright: `An experiment in human-centered AI · AI Twin Foundry · Apache 2.0`,
      },
      colorMode: {
        defaultMode: 'dark',
        disableSwitch: false,
        respectPrefersColorScheme: true,
      },
    }),
};

module.exports = config;
