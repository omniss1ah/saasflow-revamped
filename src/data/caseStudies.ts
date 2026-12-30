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
    slug: 'lead-qualification-pipeline',
    company: 'Autonomous Lead Qualification',
    industry: 'Sales & Intake Blueprint',
    metric: 'BANT + Postgres',
    headline: 'Vet inbound inquiries against custom BANT criteria and stage instant follow-ups.',
    summary: 'Listens to web form submissions, enriches company records, scores commercial viability, syncs to PostgreSQL, and alerts your team.',
    stack: ['n8n', 'PostgreSQL', 'HubSpot', 'Slack'],
    results: ['Structured BANT scoring', 'PostgreSQL audit log per lead', 'Instant Slack & CRM handoff'],
  },
  {
    slug: 'job-search-aggregator',
    company: 'Job Search Workflow',
    industry: 'Recruiting Blueprint',
    metric: 'Live US Postings',
    headline: 'Search real US job postings by occupation and skill via structured n8n pipelines.',
    summary: 'Queries live job feeds, filters by role and location criteria, and structures results for downstream matching or alerts.',
    stack: ['n8n', 'Adzuna API', 'PostgreSQL', 'Next.js'],
    results: ['Occupation & skill filtering', 'Deduplicated structured feed', 'Automated digest delivery'],
  },
  {
    slug: 'ai-resume-tailoring',
    company: 'AI Resume Builder',
    industry: 'Career & ATS Blueprint',
    metric: 'ATS-Optimized',
    headline: 'Rewrite raw experience into a clean, ATS-ready resume tailored to any job description.',
    summary: 'Parses raw career history alongside a target job posting and outputs structured, keyword-aligned resume copy.',
    stack: ['n8n', 'Google Gemini', 'Next.js', 'PostgreSQL'],
    results: ['Keyword alignment to target JD', 'Structured section formatting', 'Deterministic JSON schema'],
  },
  {
    slug: 'ai-proposal-generator',
    company: 'AI Proposal Generator',
    industry: 'Agency Ops Blueprint',
    metric: '3-Tier Pricing',
    headline: 'Turn rough discovery call notes into a scoped 3-tier client proposal.',
    summary: 'Extracts scope, deliverables, and budget ranges from raw call notes and formats a ready-to-review 3-tier proposal.',
    stack: ['n8n', 'Google Gemini', 'Notion', 'Slack'],
    results: ['3-tier pricing breakdown', 'Clear milestone & scope structure', 'Ready for Notion or PDF export'],
  },
];

export const CHANGELOG_ITEMS = [
  {
    version: 'v2.4',
    date: 'December 2026',
    title: 'Autonomous Lead Qualification Live Tool & BANT Scoring',
    items: [
      'Launched inbound BANT scoring with PostgreSQL sync and instant Slack routing.',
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
