import type { Metadata } from 'next';
import React from 'react';
import { MarketingLanding } from '@/components/MarketingLanding';

export const metadata: Metadata = { title: 'SaaSFlow vs Make' };

export default function VsMakePage() {
  return (
    <MarketingLanding
      eyebrow="Comparison"
      title="SaaSFlow vs"
      italicWord="Make."
      subtitle="Go beyond visual scenario builders with Git-versioned n8n workflows, PostgreSQL persistence, and custom TypeScript nodes."
      highlights={[
        { title: 'Code When Needed', desc: 'Combine visual n8n nodes with custom JavaScript/TypeScript logic cleanly.' },
        { title: 'Postgres Auditability', desc: 'Every lead, invoice, and API payload is logged in your own database.' },
        { title: 'End-to-End Handoffs', desc: 'From form intake to proposal generation and billing reconciliation.' },
      ]}
    />
  );
}
