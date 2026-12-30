import type { Metadata } from 'next';
import React, { Suspense } from 'react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { IntegrationsDirectory } from '@/components/IntegrationsDirectory';
import { CtaBanner } from '@/components/CtaBanner';

export const metadata: Metadata = {
  title: 'Integrations',
  description: 'Connect SaaSFlow and n8n to your CRM, inbox, databases, and billing tools.',
};

export default function IntegrationsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--paper)]">
      <SiteHeader variant="site" />
      <main className="flex-1 pt-[128px] pb-20">
        <div className="wrap-narrow">
          <div className="text-center max-w-[680px] mx-auto mb-12">
            <span className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[var(--brass)]">
              Integrations
            </span>
            <h1 className="mt-2 text-[clamp(38px,5vw,64px)] leading-[1.03] tracking-[-0.03em] text-[var(--ink)]">
              Connect the stack <span className="italic">you already use.</span>
            </h1>
            <p className="mt-4 text-[17px] text-[var(--muted)]">
              Every workflow talks natively to your CRM, Slack, Postgres, Stripe, and custom REST/GraphQL endpoints.
            </p>
          </div>

          <Suspense fallback={<div className="py-12 text-center text-[var(--muted)]">Loading connectors...</div>}>
            <IntegrationsDirectory />
          </Suspense>
        </div>
      </main>
      <CtaBanner />
      <SiteFooter />
    </div>
  );
}
