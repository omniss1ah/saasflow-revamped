export interface BlogPost {
  slug: string;
  title: string;
  category: 'ai-agents' | 'ai-automation' | 'ai-productivity' | 'ai-tools';
  categoryLabel: string;
  date: string;
  readTime: string;
  excerpt: string;
  author: string;
  body: string[];
}

export const BLOG_CATEGORIES = [
  { slug: 'ai-agents', label: 'AI Agents' },
  { slug: 'ai-automation', label: 'AI Automation' },
  { slug: 'ai-productivity', label: 'AI Productivity' },
  { slug: 'ai-tools', label: 'AI Tools' },
] as const;

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'ai-agent-architecture',
    title: 'Production AI Agent Architecture: Retries, Idempotency & Audit Logs',
    category: 'ai-agents',
    categoryLabel: 'AI Agents',
    date: 'Dec 18, 2026',
    readTime: '7 min read',
    excerpt: 'Why toy demos fail in production and how deterministic n8n orchestration keeps autonomous agents reliable.',
    author: 'SaaSFlow Engineering',
    body: [
      'Most AI agent demos look effortless in a 30-second video and break the moment an API rate-limits or a webhook fires twice.',
      'At SaaSFlow, every production workflow separates deterministic orchestration (n8n queues, schema validation, idempotency keys) from probabilistic reasoning (LLM extraction, scoring, drafting).',
      'By logging every input, model decision, and downstream API response to PostgreSQL, your team gets full observability and one-click replay whenever a third-party service hiccups.',
    ],
  },
  {
    slug: 'bant-lead-qualification-in-3-seconds',
    title: 'How to Qualify Inbound Leads in Under 3 Seconds Without Burning SDR Time',
    category: 'ai-automation',
    categoryLabel: 'AI Automation',
    date: 'Dec 11, 2026',
    readTime: '5 min read',
    excerpt: 'A step-by-step blueprint for enriching Webflow forms, scoring BANT fit, and routing hot deals to Slack.',
    author: 'SaaSFlow Growth Ops',
    body: [
      'Speed-to-lead still determines conversion. Waiting two hours to research a domain and assign an AE costs pipeline.',
      'Our Autonomous Lead Qualification pipeline listens to Webflow or Typeform webhooks, enriches the company via Apollo, evaluates BANT criteria with structured JSON output, and stages a personalized follow-up in under three seconds.',
    ],
  },
  {
    slug: 'n8n-vs-zapier-for-growing-teams',
    title: 'n8n vs Zapier: When to Move Your Core Operations to Self-Hosted Workflows',
    category: 'ai-tools',
    categoryLabel: 'AI Tools',
    date: 'Dec 04, 2026',
    readTime: '6 min read',
    excerpt: 'Comparing task pricing, branching logic, error handling, and data residency as your automation volume scales.',
    author: 'SaaSFlow Studio',
    body: [
      'Linear no-code zaps are great for prototyping, but costs spike fast once you add loops, AI enrichment, and multi-branch CRM syncs.',
      'With n8n, complex branching, code nodes, and sub-workflows run at a fraction of per-task pricing—while keeping sensitive customer records inside your own infrastructure.',
    ],
  },
  {
    slug: 'reclaim-10-hours-inbox-triage',
    title: 'Reclaiming 10 Hours a Week with Context-Aware Inbox Triage',
    category: 'ai-productivity',
    categoryLabel: 'AI Productivity',
    date: 'Nov 26, 2026',
    readTime: '4 min read',
    excerpt: 'How founders and ops leads use structured email classification and calendar lookups to stay ahead.',
    author: 'SaaSFlow Productivity',
    body: [
      'Inbox overload happens when every newsletter, vendor pitch, and urgent customer thread lands in the same flat list.',
      'A lightweight classification layer tags threads by intent, checks your calendar for scheduling requests, and stages concise drafts you can approve in seconds.',
    ],
  },
  {
    slug: 'ai-proposal-generator-workflow',
    title: 'From Discovery Call Notes to a 3-Tier Client Proposal in 45 Seconds',
    category: 'ai-automation',
    categoryLabel: 'AI Automation',
    date: 'Nov 19, 2026',
    readTime: '5 min read',
    excerpt: 'Stop spending Friday afternoons formatting scope docs. Turn raw call transcripts into structured proposals.',
    author: 'SaaSFlow Studio',
    body: [
      'Agencies lose momentum between a great discovery call and sending the proposal. Our AI Proposal Generator converts raw notes into a scoped 3-tier deliverable matrix aligned to the client budget.',
    ],
  },
  {
    slug: 'evaluating-ai-agent-frameworks-2026',
    title: 'Evaluating AI Agent Frameworks: Orchestration vs Autonomy',
    category: 'ai-agents',
    categoryLabel: 'AI Agents',
    date: 'Nov 10, 2026',
    readTime: '8 min read',
    excerpt: 'Choosing the right balance between deterministic workflow graphs and open-ended tool-calling loops.',
    author: 'SaaSFlow Engineering',
    body: [
      'Open-ended agent loops are powerful for research, but business-critical billing and CRM writes demand strict guardrails and predictable state transitions.',
    ],
  },
];
