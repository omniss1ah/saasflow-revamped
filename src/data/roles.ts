export interface RoleShowcaseItem {
  id: number;
  slug: string;
  tabLabel: string;
  roleTitle: string;
  badge: string;
  headline: string;
  description: string;
  metrics: { label: string; value: string }[];
  workflowSteps: { step: string; detail: string; status: string }[];
}

export const HOME_ROLE_SHOWCASE: RoleShowcaseItem[] = [
  {
    id: 0,
    slug: 'sales-development-rep',
    tabLabel: 'Lead Qualification',
    roleTitle: 'Autonomous Lead Qualifier',
    badge: 'LIVE TOOL • < 3S HANDOFF',
    headline: 'Vet inbound inquiries against custom BANT criteria automatically.',
    description:
      'Every Webflow or Typeform submission is enriched via Clearbit/Apollo, scored against your ICP, synced to PostgreSQL & HubSpot, and routed to Slack with a tailored draft.',
    metrics: [
      { label: 'Speed-to-lead', value: '< 2.4s' },
      { label: 'CRM accuracy', value: '99.4%' },
      { label: 'Hours saved / wk', value: '18 hrs' },
    ],
    workflowSteps: [
      { step: '01 Signal arrives', detail: 'Webflow form + domain enrichment', status: 'Verified' },
      { step: '02 n8n + AI scores', detail: 'BANT & commercial viability rubric', status: 'Score 92/100' },
      { step: '03 Outcome lands', detail: 'HubSpot deal + Slack alert + draft', status: 'Delivered' },
    ],
  },
  {
    id: 1,
    slug: 'executive-assistant',
    tabLabel: 'Inbox & Calendar',
    roleTitle: 'Executive Operations Lead',
    badge: 'INBOX TRIAGE',
    headline: 'Keep your inbox at zero and meetings cleanly coordinated.',
    description:
      'Reads incoming threads, drafts context-aware replies using your past tone, books across timezones, and logs action items straight into Notion.',
    metrics: [
      { label: 'Draft acceptance', value: '88%' },
      { label: 'Triage latency', value: '1.2s' },
      { label: 'Time reclaimed', value: '11 hrs/wk' },
    ],
    workflowSteps: [
      { step: '01 Thread arrives', detail: 'Gmail webhook + sender history', status: 'Classified' },
      { step: '02 Context lookup', detail: 'Calendar availability + Notion docs', status: 'Matched' },
      { step: '03 Draft ready', detail: 'Reply staged in Gmail for 1-click send', status: 'Staged' },
    ],
  },
  {
    id: 2,
    slug: 'marketing-analyst',
    tabLabel: 'Client Reporting',
    roleTitle: 'Automated Reporting Analyst',
    badge: 'WEEKLY BRIEFS',
    headline: 'Turn scattered ad and CRM tables into Monday morning clarity.',
    description:
      'Pulls spend from Meta & Google Ads, revenue from Stripe, and pipeline from HubSpot into one audited executive brief delivered to Slack and email.',
    metrics: [
      { label: 'Sources unified', value: '14+' },
      { label: 'Manual spreadsheets', value: '0' },
      { label: 'Delivery schedule', value: 'Mon 8:00 AM' },
    ],
    workflowSteps: [
      { step: '01 Scheduled pull', detail: 'Meta, Google Ads, Stripe, HubSpot', status: 'Synced' },
      { step: '02 Anomaly check', detail: 'ROAS & CAC variance detection', status: 'Checked' },
      { step: '03 Brief published', detail: 'Notion page + Slack summary', status: 'Sent' },
    ],
  },
  {
    id: 3,
    slug: 'customer-service-rep',
    tabLabel: 'Customer Support',
    roleTitle: 'Tier-1 Support Specialist',
    badge: '24/7 RESOLUTION',
    headline: 'Resolve routine tickets with live order, billing, and account context.',
    description:
      'Connects Zendesk to Stripe, Shopify, and internal Postgres logs so refunds, status checks, and account resets resolve in seconds with full audit trails.',
    metrics: [
      { label: 'Auto-resolved', value: '64%' },
      { label: 'First response', value: '4.1s' },
      { label: 'CSAT score', value: '4.9 / 5' },
    ],
    workflowSteps: [
      { step: '01 Ticket opened', detail: 'Zendesk webhook + customer ID', status: 'Ingested' },
      { step: '02 Policy & DB check', detail: 'Stripe + Shopify order lookup', status: 'Verified' },
      { step: '03 Reply or escalate', detail: 'Resolved or routed with summary', status: 'Closed' },
    ],
  },
  {
    id: 4,
    slug: 'operations-manager',
    tabLabel: 'Workflow Ops',
    roleTitle: 'n8n Systems Architect',
    badge: 'PRODUCTION OPS',
    headline: 'Every workflow ships with retries, dead-letter alerts, and clear owners.',
    description:
      'Eliminate brittle point-to-point zaps. SaaSFlow runs structured n8n pipelines with idempotency keys, error alerts in Slack, and full execution logs.',
    metrics: [
      { label: 'Uptime SLA', value: '99.95%' },
      { label: 'Silent failures', value: '0' },
      { label: 'Retry coverage', value: '100%' },
    ],
    workflowSteps: [
      { step: '01 Trigger validated', detail: 'Schema check + idempotency key', status: 'Valid' },
      { step: '02 Resilient run', detail: 'Exponential backoff + rate guards', status: 'Healthy' },
      { step: '03 Audit logged', detail: 'Postgres run log + Slack alert on err', status: 'Logged' },
    ],
  },
  {
    id: 5,
    slug: 'recruiter',
    tabLabel: 'Recruiting',
    roleTitle: 'Talent & Resume Screener',
    badge: 'LIVE TOOL • ATS READY',
    headline: 'Screen applicants, tailor resumes, and coordinate interviews fast.',
    description:
      'Parses PDFs, scores candidates against role rubrics, syncs with Greenhouse or Lever, and sends personalized scheduling links automatically.',
    metrics: [
      { label: 'Screen time', value: '6s / CV' },
      { label: 'Bias-free rubric', value: 'Structured' },
      { label: 'Shortlist speed', value: '5x faster' },
    ],
    workflowSteps: [
      { step: '01 CV uploaded', detail: 'ATS webhook + PDF extraction', status: 'Parsed' },
      { step: '02 Rubric match', detail: 'Skills & experience weighting', status: '89% Match' },
      { step: '03 Interview invite', detail: 'Calendar link + hiring manager ping', status: 'Scheduled' },
    ],
  },
  {
    id: 6,
    slug: 'bookkeeper',
    tabLabel: 'Finance & Billing',
    roleTitle: 'Automated Bookkeeper',
    badge: 'RECONCILIATION',
    headline: 'Match invoices, chase overdue payments, and keep books audit-ready.',
    description:
      'Watches Stripe, QuickBooks, and bank feeds to categorize transactions, flag discrepancies, and send polite payment reminders.',
    metrics: [
      { label: 'Close speed', value: '3 days faster' },
      { label: 'Match rate', value: '98.7%' },
      { label: 'Overdue recovery', value: '+24%' },
    ],
    workflowSteps: [
      { step: '01 Invoice event', detail: 'Stripe + QuickBooks sync', status: 'Matched' },
      { step: '02 Ledger coding', detail: 'Vendor & category classification', status: 'Coded' },
      { step: '03 Exception alert', detail: 'Finance Slack channel digest', status: 'Clear' },
    ],
  },
  {
    id: 7,
    slug: 'product-manager',
    tabLabel: 'Proposal & Specs',
    roleTitle: 'AI Proposal & Spec Builder',
    badge: 'LIVE TOOL • 3-TIER PRICING',
    headline: 'Turn rough client call notes into structured proposals and specs.',
    description:
      'Ingests meeting transcripts, extracts scope, timeline, and budget constraints, and generates a polished 3-tier proposal ready for review.',
    metrics: [
      { label: 'Draft time', value: '45 sec' },
      { label: 'Close rate lift', value: '+19%' },
      { label: 'Export formats', value: 'PDF / Notion' },
    ],
    workflowSteps: [
      { step: '01 Call transcript', detail: 'Meeting notes + CRM deal context', status: 'Extracted' },
      { step: '02 Scope & pricing', detail: '3-tier deliverables & milestones', status: 'Generated' },
      { step: '03 Review & send', detail: 'Notion + PDF ready for signature', status: 'Ready' },
    ],
  },
];
