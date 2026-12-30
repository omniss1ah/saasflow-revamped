import type { Metadata } from 'next';
import React from 'react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';

export const metadata: Metadata = { title: 'Privacy Policy' };

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--paper)]">
      <SiteHeader variant="site" />
      <main className="flex-1 pt-[128px] pb-20">
        <div className="wrap-narrow max-w-[760px] space-y-5 text-[15.5px] leading-relaxed text-[var(--ink-2)]">
          <h1 className="text-[42px] text-[var(--ink)]">Privacy Policy</h1>
          <p className="text-[var(--muted)]">Last updated: December 2026</p>
          <p>
            SaaSFlow Studio respects your privacy. We collect only the information required to design, deploy, and monitor your requested n8n workflow automations.
          </p>
          <p>
            When you submit a form on this site, we store the details you enter (email, name, company and message) and send them to our team so we can reply. We do not sell this information. To have it removed, send us a request through the contact form.
          </p>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
