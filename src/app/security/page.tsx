import type { Metadata } from 'next';
import React from 'react';
import { MarketingLanding } from '@/components/MarketingLanding';

export const metadata: Metadata = {
  title: 'Security',
  description: 'How SaaSFlow protects credentials, execution logs, and customer data.',
};

export default function SecurityPage() {
  return (
    <MarketingLanding
      eyebrow="Trust & Security"
      title="Security by"
      italicWord="default."
      subtitle="Every workflow is engineered with least-privilege credentials, encrypted transport, and zero model training on your business data."
      highlights={[
        { title: 'Encrypted at Rest & Transit', desc: 'TLS 1.3 across all webhook endpoints and AES-256 encryption for stored OAuth tokens.' },
        { title: 'Zero AI Training', desc: 'Prompts and CRM payloads sent to LLM providers are never used to train foundation models.' },
        { title: 'Scoped Permissions', desc: 'Each n8n workflow operates with the minimum API scopes required for its specific task.' },
      ]}
      checklist={[
        'Isolated PostgreSQL execution audit logs',
        'Automatic secret rotation support',
        'Idempotency keys prevent duplicate writes',
        'GDPR & CCPA compliant data handling',
      ]}
    />
  );
}
