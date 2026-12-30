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
      subtitle="Every workflow is engineered with least-privilege credentials, encrypted transport, and a clear record of every run."
      highlights={[
        { title: 'Encrypted Connections', desc: 'Data moves over HTTPS, and n8n stores your account credentials encrypted.' },
        { title: 'You Choose the AI Provider', desc: 'We agree with you which AI provider is used and what data it receives before anything is built.' },
        { title: 'Scoped Permissions', desc: 'Each n8n workflow operates with the minimum API scopes required for its specific task.' },
      ]}
      checklist={[
        'Isolated PostgreSQL execution audit logs',
        'Credentials kept out of workflow code',
        'Idempotency keys prevent duplicate writes',
        'Self-hosted VPC deployment option for data residency',
      ]}
    />
  );
}
