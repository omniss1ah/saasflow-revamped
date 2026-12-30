import type { Metadata } from 'next';
import React from 'react';
import { MarketingLanding } from '@/components/MarketingLanding';

export const metadata: Metadata = { title: 'Creators & Partners' };

export default function CreatorsPage() {
  return (
    <MarketingLanding
      eyebrow="Creators & Partners"
      title="Build and share"
      italicWord="n8n templates."
      subtitle="Partner with SaaSFlow to publish production-tested workflow blueprints and earn recurring revenue."
      highlights={[
        { title: 'Template Marketplace', desc: 'Package your best n8n + AI workflows for thousands of ops teams.' },
        { title: 'Co-Marketing', desc: 'Featured placement in our blog, newsletter, and live tool showcases.' },
        { title: 'Partner Support', desc: 'Direct access to our engineering team for custom node reviews.' },
      ]}
    />
  );
}
