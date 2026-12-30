import type { Metadata } from 'next';
import React from 'react';
import { MarketingLanding } from '@/components/MarketingLanding';

export const metadata: Metadata = { title: 'Chrome Extension' };

export default function ChromeExtensionPage() {
  return (
    <MarketingLanding
      eyebrow="Browser Extension"
      title="Trigger workflows from"
      italicWord="any tab."
      subtitle="Capture leads from LinkedIn, summarize threads in Gmail, and run n8n actions directly inside Chrome."
      highlights={[
        { title: '1-Click Enrichment', desc: 'Send any profile or domain straight to your HubSpot + Slack qualification pipeline.' },
        { title: 'Context-Aware Drafts', desc: 'Draft replies in Gmail or LinkedIn using your company knowledge base.' },
        { title: 'Live Run Status', desc: 'Inspect recent workflow executions without leaving your current tab.' },
      ]}
    />
  );
}
