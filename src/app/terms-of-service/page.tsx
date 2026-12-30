import type { Metadata } from 'next';
import React from 'react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';

export const metadata: Metadata = { title: 'Terms of Service' };

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--paper)]">
      <SiteHeader variant="site" />
      <main className="flex-1 pt-[128px] pb-20">
        <div className="wrap-narrow max-w-[760px] space-y-5 text-[15.5px] leading-relaxed text-[var(--ink-2)]">
          <h1 className="text-[42px] text-[var(--ink)]">Terms of Service</h1>
          <p className="text-[var(--muted)]">Last updated: December 2026</p>
          <p>
            By accessing SaaSFlow Studio services, live tools, and custom n8n workflow deployments, you agree to use the platform in compliance with applicable laws and API provider terms.
          </p>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
