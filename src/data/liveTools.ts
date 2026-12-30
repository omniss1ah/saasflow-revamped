export interface LiveTool {
  slug: string;
  tag: string;
  title: string;
  description: string;
  stat: string;
  href: string;
}

export const LIVE_TOOLS: LiveTool[] = [
  {
    slug: 'client-kit',
    tag: 'Live demo',
    title: 'Agency Client Kit',
    description:
      'A support agent for your website, automated data imports and client reports in one workspace. Opens with sample data.',
    stat: 'Opens the working demo',
    href: 'https://saasflow.duckdns.org/kit/',
  },
  {
    slug: 'home-service',
    tag: 'Live demo',
    title: 'Home Service Suite',
    description:
      'Customers, scheduling, jobs, invoices and messages for home-service businesses. Opens with sample data and test payments.',
    stat: 'Opens the working demo',
    href: 'https://home.saasflow.duckdns.org/',
  },
  {
    slug: 'lead-qualification',
    tag: 'Blueprint',
    title: 'Lead Qualification',
    description:
      'Scores inbound inquiries against your criteria, saves them to PostgreSQL and prepares a follow-up for review.',
    stat: 'See how it works',
    href: '/case-study/lead-qualification-pipeline',
  },
  {
    slug: 'ai-proposal-generator',
    tag: 'Blueprint',
    title: 'AI Proposal Generator',
    description:
      'Turns rough client notes into a scoped proposal with three pricing options.',
    stat: 'See how it works',
    href: '/case-study/ai-proposal-generator',
  },
];

export const OPERATING_PILLARS = [
  {
    num: '01',
    title: 'Capture the signal',
    description: 'Forms, APIs, inboxes, spreadsheets, and webhooks become one reliable starting point.',
    href: '/product',
  },
  {
    num: '02',
    title: 'Route the work',
    description: 'n8n handles validation, enrichment, branching, and AI decisions without manual handoffs.',
    href: '/integrations',
  },
  {
    num: '03',
    title: 'Deliver the outcome',
    description: 'Send clean data where your team already works: CRM, Slack, email, dashboards, or reports.',
    href: '/case-studies',
  },
];
