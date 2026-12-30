export interface NavRoleItem {
  slug: string;
  label: string;
  category: string;
  summary: string;
}

export interface NavSection {
  title: string;
  links: { label: string; href: string; external?: boolean }[];
}

export const HIRE_ROLES: NavRoleItem[] = [
  { slug: 'media-buyer', label: 'Paid ads', category: 'Marketing', summary: 'Monitors ROAS, pauses underperformers, and shifts budget across Meta & Google Ads.' },
  { slug: 'account-manager', label: 'Account management', category: 'Client Ops', summary: 'Tracks client health, prepares QBR decks, and flags renewal risks in Slack.' },
  { slug: 'marketing-analyst', label: 'Client reporting', category: 'Marketing', summary: 'Pulls cross-channel metrics into clean weekly executive briefs automatically.' },
  { slug: 'social-media-manager', label: 'Social media', category: 'Marketing', summary: 'Drafts, schedules, and repurposes posts from long-form content and product updates.' },
  { slug: 'seo-specialist', label: 'SEO & content', category: 'Marketing', summary: 'Researches keywords, audits technical gaps, and publishes structured briefs.' },
  { slug: 'marketing-strategist', label: 'Marketing strategy', category: 'Marketing', summary: 'Synthesizes campaign performance and competitor moves into actionable roadmaps.' },
  { slug: 'project-manager', label: 'Project management', category: 'Operations', summary: 'Chases blockers, updates Linear/Jira tickets, and sends crisp standup summaries.' },
  { slug: 'sales-development-rep', label: 'Lead gen & outreach', category: 'Sales', summary: 'Scores inbound leads against BANT criteria, enriches records, and drafts <3s follow-ups.' },
  { slug: 'executive-assistant', label: 'Inbox & calendar', category: 'Productivity', summary: 'Triages email, drafts replies in your voice, and coordinates multi-timezone scheduling.' },
  { slug: 'data-analyst', label: 'Data analysis', category: 'Operations', summary: 'Queries Postgres & warehouses, spots anomalies, and delivers charted summaries.' },
  { slug: 'bookkeeper', label: 'Bookkeeping', category: 'Finance', summary: 'Reconciles invoices, categorizes expenses, and flags overdue receivables.' },
  { slug: 'operations-manager', label: 'Operations', category: 'Operations', summary: 'Orchestrates n8n workflows, monitors retries, and keeps cross-team handoffs clean.' },
  { slug: 'hr-coordinator', label: 'HR & onboarding', category: 'People', summary: 'Provisions accounts, schedules onboarding sessions, and answers policy questions.' },
  { slug: 'customer-service-rep', label: 'Customer support', category: 'Support', summary: 'Resolves Tier-1 tickets with full order/CRM context and escalates edge cases.' },
  { slug: 'receptionist', label: 'Calls & bookings', category: 'Support', summary: 'Answers inbound inquiries, qualifies callers, and books directly onto calendars.' },
  { slug: 'recruiter', label: 'Recruiting', category: 'People', summary: 'Screens resumes, scores candidates against rubrics, and schedules interviews.' },
  { slug: 'product-manager', label: 'Product management', category: 'Product', summary: 'Clusters user feedback from Zendesk & Slack into prioritized spec drafts.' },
];

export const RESOURCE_LINKS = [
  { label: 'Case Studies', href: '/case-studies', desc: 'See how teams automate real revenue and ops workflows.' },
  { label: 'Docs', href: '/product#architecture', desc: 'Architecture guides, webhook specs, and n8n patterns.' },
  { label: 'Blog', href: '/blog', desc: 'Deep dives on AI automation, agents, and n8n systems.' },
  { label: 'Engineering blog', href: '/engineering', desc: 'Reliability, retries, and production workflow engineering.' },
  { label: 'AI Productivity', href: '/blog-category/ai-productivity', desc: 'Playbooks for reclaiming hours every week.' },
  { label: 'AI Automation', href: '/blog-category/ai-automation', desc: 'Trigger-to-outcome blueprints for modern teams.' },
  { label: 'AI Tools', href: '/blog-category/ai-tools', desc: 'Evaluations and comparisons of the AI stack.' },
  { label: 'AI Agents', href: '/blog-category/ai-agents', desc: 'Multi-step reasoning and autonomous handoffs.' },
];

export const FOOTER_COLUMNS: NavSection[] = [
  {
    title: 'Roles',
    links: [
      { label: 'Paid ads', href: '/hire/media-buyer' },
      { label: 'Account management', href: '/hire/account-manager' },
      { label: 'Client reporting', href: '/hire/marketing-analyst' },
      { label: 'Lead gen & outreach', href: '/hire/sales-development-rep' },
      { label: 'Inbox & calendar', href: '/hire/executive-assistant' },
      { label: 'Data analysis', href: '/hire/data-analyst' },
      { label: 'Calls & bookings', href: '/hire/receptionist' },
      { label: 'See every role', href: '/hire' },
    ],
  },
  {
    title: 'Product',
    links: [
      { label: 'Overview', href: '/product' },
      { label: 'Integrations', href: '/integrations' },
      { label: 'Pricing', href: '/pricing' },
      { label: 'Security', href: '/security' },
      { label: 'Chrome Extension', href: '/chrome-extension' },
      { label: "What's new", href: '/changelog' },
    ],
  },
  {
    title: 'Comparisons',
    links: [
      { label: 'SaaSFlow vs Superhuman', href: '/lindy-vs-superhuman' },
      { label: 'SaaSFlow vs Fyxer', href: '/lindy-vs-fyxer' },
      { label: 'AI Email Writer', href: '/ai-email-writer' },
      { label: 'App Builder', href: '/app-builder' },
      { label: 'Meeting Notes', href: '/solutions/meetings' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Case Studies', href: '/case-studies' },
      { label: 'Contact Sales', href: '/contact-sales' },
      { label: 'Enterprise', href: '/enterprise' },
      { label: 'Engineering blog', href: '/engineering' },
      { label: 'Creators', href: '/creators' },
      { label: 'Careers', href: '/careers' },
      { label: 'Sitemap', href: '/sitemap' },
    ],
  },
];
