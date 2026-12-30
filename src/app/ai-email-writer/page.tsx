import type { Metadata } from 'next';
import React from 'react';
import { MarketingLanding } from '@/components/MarketingLanding';

export const metadata: Metadata = { title: 'AI Email Writer' };

export default function AiEmailWriterPage() {
  return (
    <MarketingLanding
      eyebrow="Inbox Automation"
      title="Draft replies that sound"
      italicWord="like you."
      subtitle="Connect Gmail, HubSpot, and Notion so every inbound lead or client thread gets a context-rich draft in seconds."
      highlights={[
        { title: 'CRM Context', desc: 'Pulls deal stage, past notes, and calendar availability before drafting.' },
        { title: 'Human-in-the-Loop', desc: 'Stages clean drafts in Gmail for 1-click approval—or auto-sends on verified rules.' },
        { title: '< 3s Follow-ups', desc: 'Pairs with Autonomous Lead Qualification for instant speed-to-lead.' },
      ]}
    />
  );
}
