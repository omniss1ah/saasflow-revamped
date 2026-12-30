import type { Metadata } from 'next';
import React from 'react';
import { MarketingLanding } from '@/components/MarketingLanding';

export const metadata: Metadata = { title: 'SaaSFlow vs Fyxer' };

export default function VsFyxerPage() {
  return (
    <MarketingLanding
      eyebrow="Comparison"
      title="SaaSFlow vs"
      italicWord="Fyxer."
      subtitle="Go beyond basic email drafting and meeting notes with custom n8n workflows, PostgreSQL audit logs, and 30+ SaaS connectors."
      highlights={[
        { title: 'Custom Business Logic', desc: 'Encode your exact BANT scoring, routing, and approval rules.' },
        { title: 'Self-Hostable', desc: 'Run inside your own n8n & cloud infrastructure when data residency matters.' },
        { title: 'End-to-End Handoffs', desc: 'From form intake to proposal generation and billing reconciliation.' },
      ]}
    />
  );
}
