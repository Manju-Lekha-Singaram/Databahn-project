import type { SidebarsConfig } from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  docsSidebar: [
    {
      type: 'category',
      label: 'Connectors',
      collapsible: false,
      items: ['connectors/palo-alto', 'connectors/entra-id', 'connectors/crowdstrike'],
    },
    {
      type: 'category',
      label: 'SIEM',
      collapsible: false,
      items: ['siem/sentinel', 'siem/splunk', 'siem/elastic'],
    },
    {
      type: 'category',
      label: 'Resources',
      collapsible: false,
      items: ['resources/templates', 'resources/process', 'resources/changelog'],
    },
  ],
};

export default sidebars;
