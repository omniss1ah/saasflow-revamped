export interface CaseStudy {
  slug: string;
  company: string;
  industry: string;
  metric: string;
  headline: string;
  summary: string;
  stack: string[];
  results: string[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'ankor',
    company: 'Ankor Logistics',
    industry: 'B2B Supply Chain',
    metric: '1.8s lead handoff',
    headline: 'Cut inbound lead response time from 4 hours to 1.8 seconds with n8n + HubSpot.',
    summary: 'Ankor replaced manual spreadsheet exports with an autonomous qualification pipeline that enriches, scores, and routes every inquiry.',
    stack: ['n8n', 'HubSpot', 'Slack', 'PostgreSQL'],
    results: ['1.8s average handoff', '34% increase in booked demos', 'Zero missed form submissions'],
  },
  {
    slug: 'blackbird',
    company: 'Blackbird Advisory',
    industry: 'Performance Marketing',
    metric: '22 hrs/wk saved',
    headline: 'Automated weekly multi-client ROAS & attribution briefs across 18 accounts.',
    summary: 'Account managers no longer spend Mondays copying Meta, Google Ads, and Stripe numbers into slide decks.',
    stack: ['n8n', 'Meta Ads', 'Google Ads', 'Notion', 'Slack'],
    results: ['22 hours saved weekly', '100% on-time Monday 8 AM delivery', 'Unified anomaly alerts'],
  },
  {
    slug: 'claude',
    company: 'Northstar Talent',
    industry: 'Technical Recruiting',
    metric: '5x faster shortlists',
    headline: 'Structured resume screening and automated interview scheduling at scale.',
    summary: 'Northstar paired deterministic ATS webhooks with rubric-based AI evaluation to shortlist qualified engineers in seconds.',
    stack: ['n8n', 'Anthropic Claude', 'Google Calendar', 'Airtable'],
    results: ['5x faster candidate shortlisting', 'Consistent rubric scoring', '4.9/5 candidate experience'],
  },
  {
    slug: 'verve-commerce',
    company: 'Verve Commerce',
    industry: 'E-Commerce',
    metric: '64% Tier-1 auto-resolved',
    headline: 'Connected Zendesk to Shopify and Stripe for instant order & refund resolution.',
    summary: 'Support agents focus on complex VIP inquiries while routine status and refund checks resolve automatically.',
    stack: ['n8n', 'Zendesk', 'Shopify', 'Stripe'],
    results: ['64% Tier-1 ticket deflection', '4.1s first response time', 'Full audit log in Postgres'],
  },
];

export const CHANGELOG_ITEMS = [
  {
    version: 'v2.4',
    date: 'December 2026',
    title: 'Autonomous Lead Qualification Live Tool & BANT Scoring',
    items: [
      'Launched <3s inbound BANT scoring with PostgreSQL sync and instant Slack routing.',
      'Added idempotency keys and exponential backoff retries across all CRM connectors.',
    ],
  },
  {
    version: 'v2.3',
    date: 'November 2026',
    title: 'AI Proposal Generator & Resume Builder',
    items: [
      'Released 3-tier proposal generation from raw discovery call notes.',
      'Added ATS-optimized resume tailoring matched to specific job descriptions.',
    ],
  },
  {
    version: 'v2.2',
    date: 'October 2026',
    title: '30+ Native Connectors & Production Observability',
    items: [
      'Expanded integration directory with HubSpot, Salesforce, Linear, Stripe, and Supabase.',
      'Introduced real-time execution health metrics and dead-letter alert digests.',
    ],
  },
];
