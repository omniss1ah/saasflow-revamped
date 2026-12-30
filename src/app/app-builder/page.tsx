import type { Metadata } from 'next';
import React from 'react';
import { MarketingLanding } from '@/components/MarketingLanding';

export const metadata: Metadata = { title: 'App & Tool Builder' };

export default function AppBuilderPage() {
  return (
    <MarketingLanding
      eyebrow="Live Tools & Builder"
      title="Internal tools backed by"
      italicWord="n8n."
      subtitle="Turn any workflow—from AI Resume Builder to Proposal Generators—into a clean, shareable web tool for your team or clients."
      highlights={[
        { title: 'Form to Workflow', desc: 'Connect structured inputs directly to n8n webhooks with instant response streaming.' },
        { title: 'Postgres Persistence', desc: 'Store every generated resume, proposal, or lead score with full history.' },
        { title: 'Branded Portals', desc: 'Ship client-facing tools in your exact warm editorial design system.' },
      ]}
    />
  );
}
