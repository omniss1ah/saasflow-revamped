import type { Metadata } from 'next';
import React from 'react';

// Only the pages listed in generateStaticParams exist; anything else is a 404.
export const dynamicParams = false;
import { MarketingLanding } from '@/components/MarketingLanding';

export async function generateStaticParams() {
  return [{ slug: 'meetings' }, { slug: 'meeting-notes' }];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return { title: `Solutions: ${slug.replace(/-/g, ' ')}` };
}

export default async function SolutionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const label = slug === 'meeting-notes' ? 'Meeting Notes' : 'Meetings';

  return (
    <MarketingLanding
      eyebrow="Solutions"
      title={`Automated ${label}`}
      italicWord="to CRM & Slack."
      subtitle="Capture every call transcript, extract action items and BANT signals, and sync structured summaries straight to HubSpot, Notion, and Slack."
      highlights={[
        { title: 'Structured Extraction', desc: 'Pulls budget, timeline, blockers, and next steps automatically.' },
        { title: 'Instant Follow-Up', desc: 'Stages a tailored recap email and 3-tier proposal draft in under a minute.' },
        { title: 'Zero Manual Entry', desc: 'Updates CRM fields and Notion project boards with full audit logs.' },
      ]}
    />
  );
}
