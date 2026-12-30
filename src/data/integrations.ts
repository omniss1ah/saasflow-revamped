export interface IntegrationItem {
  slug: string;
  name: string;
  category: string;
  shortDesc: string;
  triggers: string[];
  actions: string[];
  popular?: boolean;
}

export const INTEGRATION_CATEGORIES = [
  'All',
  'CRM & Sales',
  'Communication',
  'AI & LLMs',
  'Productivity',
  'Data & Databases',
  'Finance & Billing',
  'Marketing',
  'Support',
  'Developer Tools',
] as const;

export const INTEGRATIONS: IntegrationItem[] = [
  { slug: 'n8n', name: 'n8n', category: 'Developer Tools', shortDesc: 'Orchestrate self-hosted or cloud workflows with native webhooks, queues, and custom nodes.', triggers: ['Webhook received', 'Cron schedule', 'Sub-workflow call'], actions: ['Execute workflow', 'Update execution data', 'Trigger retry'], popular: true },
  { slug: 'slack', name: 'Slack', category: 'Communication', shortDesc: 'Send structured deal alerts, interactive approval buttons, and daily ops digests.', triggers: ['New channel message', 'Reaction added', 'Slash command'], actions: ['Post rich block message', 'Send DM', 'Update thread'], popular: true },
  { slug: 'hubspot', name: 'HubSpot', category: 'CRM & Sales', shortDesc: 'Sync qualified leads, update deal stages, and log AI-enriched call notes automatically.', triggers: ['New contact', 'Deal stage changed', 'Form submitted'], actions: ['Create/update contact', 'Create deal', 'Log engagement'], popular: true },
  { slug: 'salesforce', name: 'Salesforce', category: 'CRM & Sales', shortDesc: 'Keep enterprise pipeline clean with automated lead routing and opportunity updates.', triggers: ['New lead', 'Opportunity updated'], actions: ['Upsert record', 'Run SOQL query', 'Create task'], popular: true },
  { slug: 'gmail', name: 'Gmail', category: 'Communication', shortDesc: 'Triage incoming threads, label priority messages, and stage context-aware drafts.', triggers: ['New email', 'Label applied'], actions: ['Create draft', 'Send email', 'Apply label'], popular: true },
  { slug: 'google-sheets', name: 'Google Sheets', category: 'Productivity', shortDesc: 'Append verified rows, sync reporting tabs, and trigger workflows from sheet edits.', triggers: ['Row added', 'Cell updated'], actions: ['Append row', 'Lookup rows', 'Update range'], popular: true },
  { slug: 'notion', name: 'Notion', category: 'Productivity', shortDesc: 'Publish meeting briefs, maintain SOP databases, and track project milestones.', triggers: ['Database item created', 'Page updated'], actions: ['Create page', 'Update database property', 'Query database'], popular: true },
  { slug: 'airtable', name: 'Airtable', category: 'Data & Databases', shortDesc: 'Power operational backbones with bi-directional record sync and automated views.', triggers: ['New record', 'Record enters view'], actions: ['Create record', 'Update record', 'Search base'], popular: true },
  { slug: 'stripe', name: 'Stripe', category: 'Finance & Billing', shortDesc: 'Monitor subscriptions, reconcile invoices, and alert teams on failed payments.', triggers: ['Payment succeeded', 'Invoice overdue', 'Subscription canceled'], actions: ['Create invoice', 'Issue refund', 'Fetch customer'], popular: true },
  { slug: 'postgresql', name: 'PostgreSQL', category: 'Data & Databases', shortDesc: 'Store audit logs, query customer state, and sync production tables safely.', triggers: ['Scheduled query', 'Row insert'], actions: ['Execute parameterized SQL', 'Upsert row'], popular: true },
  { slug: 'shopify', name: 'Shopify', category: 'Finance & Billing', shortDesc: 'Automate order routing, inventory alerts, and post-purchase support lookups.', triggers: ['Order created', 'Fulfillment updated'], actions: ['Fetch order', 'Update metafield', 'Create refund'], popular: true },
  { slug: 'zendesk', name: 'Zendesk', category: 'Support', shortDesc: 'Enrich tickets with billing context and draft Tier-1 resolutions in seconds.', triggers: ['Ticket created', 'Ticket updated'], actions: ['Add internal note', 'Reply to ticket', 'Set status'], popular: true },
  { slug: 'typeform', name: 'Typeform', category: 'Marketing', shortDesc: 'Capture intake forms, score responses with AI, and route qualified leads.', triggers: ['New response'], actions: ['Fetch form', 'Retrieve responses'] },
  { slug: 'whatsapp', name: 'WhatsApp Business', category: 'Communication', shortDesc: 'Send instant booking confirmations and handle inbound customer queries.', triggers: ['Incoming message'], actions: ['Send template', 'Reply to thread'] },
  { slug: 'anthropic-claude', name: 'Anthropic Claude', category: 'AI & LLMs', shortDesc: 'Run structured reasoning, document extraction, and brand-safe copy generation.', triggers: ['Workflow step'], actions: ['Generate completion', 'Structured JSON extract'] },
  { slug: 'openai', name: 'OpenAI', category: 'AI & LLMs', shortDesc: 'Classify tickets, embed knowledge bases, and synthesize call transcripts.', triggers: ['Workflow step'], actions: ['Chat completion', 'Create embeddings'] },
  { slug: 'google-gemini', name: 'Google Gemini', category: 'AI & LLMs', shortDesc: 'Power resume tailoring, proposal generation, and multimodal document parsing.', triggers: ['Workflow step'], actions: ['Generate content', 'Analyze document'] },
  { slug: 'linear', name: 'Linear', category: 'Developer Tools', shortDesc: 'Convert bug reports and customer feedback into triaged engineering issues.', triggers: ['Issue created', 'State changed'], actions: ['Create issue', 'Add comment', 'Update priority'] },
  { slug: 'github', name: 'GitHub', category: 'Developer Tools', shortDesc: 'Summarize PRs, automate release notes, and sync issues with project boards.', triggers: ['PR opened', 'Release published'], actions: ['Comment on PR', 'Create issue'] },
  { slug: 'webflow', name: 'Webflow', category: 'Marketing', shortDesc: 'Route landing page form submissions and publish CMS items automatically.', triggers: ['Form submission', 'CMS item published'], actions: ['Create CMS item', 'Publish site'] },
  { slug: 'apollo-io', name: 'Apollo.io', category: 'CRM & Sales', shortDesc: 'Enrich inbound leads with company size, role, and verified contact details.', triggers: ['Enrichment requested'], actions: ['Enrich person', 'Search organizations'] },
  { slug: 'google-calendar', name: 'Google Calendar', category: 'Productivity', shortDesc: 'Check availability across teams and book qualified discovery calls.', triggers: ['Event created', 'Event starting soon'], actions: ['Find free slots', 'Create event'] },
  { slug: 'quickbooks', name: 'QuickBooks', category: 'Finance & Billing', shortDesc: 'Automate invoice creation, expense coding, and monthly reconciliation.', triggers: ['Invoice paid', 'Expense added'], actions: ['Create invoice', 'Sync customer'] },
  { slug: 'intercom', name: 'Intercom', category: 'Support', shortDesc: 'Tag conversations, look up account health, and draft accurate replies.', triggers: ['New conversation', 'User replied'], actions: ['Reply', 'Tag conversation', 'Assign team'] },
  { slug: 'meta-ads', name: 'Meta Ads', category: 'Marketing', shortDesc: 'Pull daily spend and ROAS metrics into unified client reporting dashboards.', triggers: ['Daily schedule'], actions: ['Fetch insights', 'Pause ad set'] },
  { slug: 'google-ads', name: 'Google Ads', category: 'Marketing', shortDesc: 'Monitor CPA thresholds and compile automated weekly performance briefs.', triggers: ['Daily schedule'], actions: ['Run GAQL report', 'Update budget alert'] },
  { slug: 'supabase', name: 'Supabase', category: 'Data & Databases', shortDesc: 'Connect Postgres rows, auth events, and edge functions to n8n pipelines.', triggers: ['Row inserted', 'Auth signup'], actions: ['Query table', 'Insert row'] },
  { slug: 'calendly', name: 'Calendly', category: 'Productivity', shortDesc: 'Pre-enrich booked prospects and notify account owners before calls.', triggers: ['Invitee created', 'Invitee canceled'], actions: ['Fetch event', 'Cancel booking'] },
  { slug: 'jira', name: 'Jira', category: 'Developer Tools', shortDesc: 'Sync support escalations with engineering sprints and status updates.', triggers: ['Issue updated'], actions: ['Create issue', 'Transition status'] },
  { slug: 'twilio', name: 'Twilio', category: 'Communication', shortDesc: 'Trigger SMS notifications and route voice call transcripts to your CRM.', triggers: ['Inbound SMS', 'Call completed'], actions: ['Send SMS', 'Log call'] },
];
