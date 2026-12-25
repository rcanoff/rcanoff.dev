import { bridge, peers } from './diagrams';

type Project = {
  name: string;
  stack: string[];
  description: string;
  site: string;
  linkLabel: string;
  repository: string;
  diagram: string;
  accent: string;
};

export const projects: Project[] = [
  {
    name: 'ABridge',
    stack: ['macOS', 'MCP'],
    description: 'Connect AI agents to Notes, Messages, Calendar, Reminders and mail on your Mac. Choose what each agent can read, change or send.',
    site: 'https://rcanoff.github.io/abridge/',
    linkLabel: 'Website',
    repository: 'https://github.com/rcanoff/abridge',
    diagram: bridge,
    accent: '#92e5c4',
  },
  {
    name: 'tailcat-rust',
    stack: ['Rust', 'Swift', 'Node.js', 'Bun'],
    description: 'Open encrypted peer-to-peer TCP streams between apps on different networks. No VPN, account or port forwarding required.',
    site: 'https://rcanoff.github.io/tailcat-rust/',
    linkLabel: 'Documentation',
    repository: 'https://github.com/rcanoff/tailcat-rust',
    diagram: peers,
    accent: '#9abfff',
  },
];
