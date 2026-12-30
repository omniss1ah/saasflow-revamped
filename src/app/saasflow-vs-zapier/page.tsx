import type { Metadata } from 'next';
import React from 'react';
import { MarketingLanding } from '@/components/MarketingLanding';

export const metadata: Metadata = { title: 'SaaSFlow vs Zapier' };

export default function VsZapierPage() {
  return (
    <MarketingLanding
      eyebrow="Comparison"
      title="SaaSFlow vs"
      italicWord="Zapier."
      subtitle="Linear zaps get expensive fast with loops and AI steps. SaaSFlow runs on n8n with branching, custom code nodes, and PostgreSQL audit logs."
      highlights={[
        { title: 'No Per-Task Tax', desc: 'Complex multi-branch workflows run on predictable n8n infrastructure.' },
        { title: 'Self-Hostable', desc: 'Run inside your own VPC or managed cluster with full workflow ownership.' },
        { title: 'Production Retries', desc: 'Idempotency keys, dead-letter handling, and Slack alerts out of the box.' },
      ]}
    />
  );
}
