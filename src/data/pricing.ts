export interface CreditTier {
  credits: number;
  label: string;
  priceMonthly: number;
  priceFormatted: string;
}

export const CREDIT_TIERS: CreditTier[] = [
  { credits: 5000, label: '5,000 credits / mo', priceMonthly: 49.99, priceFormatted: '$49.99' },
  { credits: 10000, label: '10,000 credits / mo', priceMonthly: 89.99, priceFormatted: '$89.99' },
  { credits: 25000, label: '25,000 credits / mo', priceMonthly: 199.99, priceFormatted: '$199.99' },
  { credits: 50000, label: '50,000 credits / mo', priceMonthly: 379.99, priceFormatted: '$379.99' },
  { credits: 100000, label: '100,000 credits / mo', priceMonthly: 699.99, priceFormatted: '$699.99' },
  { credits: 150000, label: '150,000 credits / mo', priceMonthly: 999.99, priceFormatted: '$999.99' },
  { credits: 250000, label: '250,000 credits / mo', priceMonthly: 1599.99, priceFormatted: '$1,599.99' },
  { credits: 350000, label: '350,000 credits / mo', priceMonthly: 2199.99, priceFormatted: '$2,199.99' },
  { credits: 500000, label: '500,000 credits / mo', priceMonthly: 2999.99, priceFormatted: '$2,999.99' },
  { credits: 750000, label: '750,000 credits / mo', priceMonthly: 4399.99, priceFormatted: '$4,399.99' },
  { credits: 1000000, label: '1,000,000 credits / mo', priceMonthly: 5799.99, priceFormatted: '$5,799.99' },
  { credits: 1250000, label: '1,250,000 credits / mo', priceMonthly: 7199.99, priceFormatted: '$7,199.99' },
  { credits: 1500000, label: '1,500,000 credits / mo', priceMonthly: 8599.99, priceFormatted: '$8,599.99' },
  { credits: 1750000, label: '1,750,000 credits / mo', priceMonthly: 9999.50, priceFormatted: '$9,999.50' },
];

export const PRICING_FAQS = [
  {
    q: 'How do workflow credits work?',
    a: 'Every automated action, AI enrichment, or webhook step consumes credits based on compute and model complexity. Simple webhook routes use 1 credit; multi-step AI research uses more.',
  },
  {
    q: 'Can we run SaaSFlow on our own n8n instance?',
    a: 'Yes. On Pro and Enterprise plans, our team deploys workflows directly to your self-hosted or cloud n8n environment with full source ownership and Git-backed versioning.',
  },
  {
    q: 'What happens if we hit our monthly credit limit?',
    a: 'Critical workflows never drop silently. We notify your ops owner at 80% and 100% usage, and you can upgrade your tier instantly or enable metered overage protection.',
  },
  {
    q: 'Is there a setup fee for custom automation systems?',
    a: 'Self-serve plans and live tools require zero setup fee. Dedicated custom n8n architecture engagements are scoped transparently via Contact Sales.',
  },
  {
    q: 'How does SaaSFlow handle security and data privacy?',
    a: 'We follow least-privilege credential scoping, TLS 1.3 in transit, AES-256 at rest, and zero model training on your customer or CRM data.',
  },
];
