import type { Metadata } from 'next';
import React from 'react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { PricingInteractive } from '@/components/PricingInteractive';
import { CtaBanner } from '@/components/CtaBanner';

export const metadata: Metadata = {
  title: 'Pricing',
  description: 'Transparent workflow automation pricing that scales with your team.',
};

export default function PricingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--paper)]">
      <SiteHeader variant="site" />
      <main className="flex-1 pt-[128px] pb-20">
        <div className="wrap-narrow">
          <div className="text-center max-w-[660px] mx-auto mb-14">
            <span className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[var(--brass)]">
              Pricing
            </span>
            <h1 className="mt-2 text-[clamp(38px,5vw,64px)] leading-[1.03] tracking-[-0.03em] text-[var(--ink)]">
              Simple pricing for <span className="italic">reliable scale.</span>
            </h1>
            <p className="mt-4 text-[17px] text-[var(--muted)]">
              Start with free live tools, scale seamlessly with credit tiers, or deploy on your own n8n infrastructure.
            </p>
          </div>

          <PricingInteractive />
        </div>
      </main>
      <CtaBanner />
      <SiteFooter />
    </div>
  );
}
