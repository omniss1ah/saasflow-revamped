import type { Metadata } from 'next';
import React from 'react';
import { MarketingLanding } from '@/components/MarketingLanding';

export const metadata: Metadata = { title: 'Careers' };

export default function CareersPage() {
  return (
    <MarketingLanding
      eyebrow="Careers"
      title="Build systems that"
      italicWord="keep their promises."
      subtitle="We are a focused team of workflow engineers, designers, and automation architects."
      highlights={[
        { title: 'Workflow Engineer', desc: 'Design resilient n8n pipelines, TypeScript nodes, and Postgres schemas.' },
        { title: 'Solutions Architect', desc: 'Partner with B2B teams to map operational bottlenecks and ship solutions.' },
        { title: 'Product Designer', desc: 'Craft calm, editorial interfaces for complex automation systems.' },
      ]}
    />
  );
}
