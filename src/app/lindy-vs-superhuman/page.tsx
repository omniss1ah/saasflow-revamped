import type { Metadata } from 'next';
import React from 'react';
import { MarketingLanding } from '@/components/MarketingLanding';

export const metadata: Metadata = { title: 'SaaSFlow vs Superhuman' };

export default function VsSuperhumanPage() {
  return (
    <MarketingLanding
      eyebrow="Comparison"
      title="SaaSFlow vs"
      italicWord="Superhuman."
      subtitle="Superhuman speeds up manual keyboard triage. SaaSFlow automates the entire workflow behind the email—CRM sync, enrichment, and Slack routing."
      highlights={[
        { title: 'Full Stack Sync', desc: 'Reads and writes to HubSpot, PostgreSQL, Slack, and Notion—not just your inbox.' },
        { title: 'n8n Orchestration', desc: 'Trigger multi-step backend workflows from any incoming message.' },
        { title: 'Team Observability', desc: 'Shared logs, retries, and SLA tracking across your entire ops team.' },
      ]}
    />
  );
}
