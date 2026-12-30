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
    slug: 'lead-qualification',
    tag: 'LIVE TOOL',
    title: 'Autonomous Lead Qualification',
    description:
      'Vets inbound inquiries against custom BANT criteria, scores commercial viability, syncs with PostgreSQL, and stages instant follow-ups in < 3s.',
    stat: '< 3s Speed-to-Lead',
    href: '/hire/sales-development-rep',
  },
  {
    slug: 'job-search',
    tag: 'LIVE TOOL',
    title: 'Job Search',
    description:
      'Search real US job postings by occupation and skill, powered by structured APIs and an automated n8n workflow.',
    stat: '10 live results',
    href: '/hire/recruiter',
  },
  {
    slug: 'ai-resume-builder',
    tag: 'LIVE TOOL',
    title: 'AI Resume Builder',
    description:
      'Paste your raw experience — AI rewrites it into a polished, ATS-optimized resume tailored to any job description.',
    stat: '1 free resume',
    href: '/app-builder',
  },
  {
    slug: 'ai-proposal-generator',
    tag: 'LIVE TOOL',
    title: 'AI Proposal Generator',
    description:
      'Paste rough client notes — AI writes the full proposal with 3-tier pricing derived from your budget range.',
    stat: '1 free proposal',
    href: '/hire/product-manager',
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
