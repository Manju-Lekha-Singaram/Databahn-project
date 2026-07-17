import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import type { PrismTheme } from 'prism-react-renderer';

// Code block theme matching Meridian's dark navy blocks (#1e2a3a / #7dd3fc)
const meridianPrism: PrismTheme = {
  plain: { color: '#7dd3fc', backgroundColor: '#1e2a3a' },
  styles: [
    { types: ['comment', 'prolog', 'doctype', 'cdata'], style: { color: '#64748b' } },
    { types: ['string', 'inserted', 'attr-value'], style: { color: '#5eead4' } },
    { types: ['number', 'boolean'], style: { color: '#fbbf24' } },
    { types: ['keyword', 'operator', 'selector'], style: { color: '#2dd4bf' } },
    { types: ['punctuation'], style: { color: '#94a3b8' } },
    { types: ['property', 'tag', 'attr-name', 'function', 'symbol'], style: { color: '#7dd3fc' } },
  ],
};

const config: Config = {
  title: 'Databahn',
  tagline: 'Documentation',
  favicon: 'img/logo.svg',

  future: {
    v4: true,
  },

  url: 'https://docs.databahn.example',
  baseUrl: '/',

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  stylesheets: [
    'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Nunito+Sans:wght@300;400;500;600;700;800&display=swap',
  ],

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    colorMode: {
      defaultMode: 'light',
      disableSwitch: true,
      respectPrefersColorScheme: false,
    },
    navbar: {
      title: 'Databahn',
      logo: {
        alt: 'Databahn',
        src: 'img/logo.svg',
      },
      items: [
        { to: '/docs/connectors/palo-alto', activeBasePath: '/docs/connectors', label: 'Connectors', position: 'left' },
        { to: '/docs/siem/sentinel', activeBasePath: '/docs/siem', label: 'SIEM Integrations', position: 'left' },
        { to: '/docs/resources/templates', activeBasePath: '/docs/resources', label: 'Resources', position: 'left' },
        { href: 'https://docs.databahn.example/api', label: 'API Reference', position: 'left' },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Connectors',
          items: [
            { label: 'Palo Alto Firewall', to: '/docs/connectors/palo-alto' },
            { label: 'Microsoft Entra ID', to: '/docs/connectors/entra-id' },
            { label: 'CrowdStrike', to: '/docs/connectors/crowdstrike' },
          ],
        },
        {
          title: 'SIEM Integrations',
          items: [
            { label: 'Microsoft Sentinel', to: '/docs/siem/sentinel' },
            { label: 'Splunk', to: '/docs/siem/splunk' },
            { label: 'Elastic SIEM', to: '/docs/siem/elastic' },
          ],
        },
        {
          title: 'Resources',
          items: [
            { label: 'Templates', to: '/docs/resources/templates' },
            { label: 'Process Document', to: '/docs/resources/process' },
            { label: 'Changelog', to: '/docs/resources/changelog' },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Databahn.`,
    },
    prism: {
      theme: meridianPrism,
      darkTheme: meridianPrism,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
