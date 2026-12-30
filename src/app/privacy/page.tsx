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
            Customer payloads processed through SaaSFlow workflows are encrypted in transit (TLS 1.3) and at rest (AES-256), and are never used to train third-party AI models.
          </p>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
