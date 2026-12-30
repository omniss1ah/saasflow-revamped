import type { Metadata } from 'next';
import React from 'react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { CtaBanner } from '@/components/CtaBanner';
import { CHANGELOG_ITEMS } from '@/data/caseStudies';

export const metadata: Metadata = {
  title: 'Changelog',
  description: 'Latest releases, live tools, and n8n workflow improvements from SaaSFlow.',
};

export default function ChangelogPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--paper)]">
      <SiteHeader variant="site" />
      <main className="flex-1 pt-[128px] pb-20">
        <div className="wrap-narrow max-w-[800px]">
          <span className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[var(--brass)]">
            Changelog
          </span>
          <h1 className="mt-2 text-[clamp(36px,5vw,58px)] leading-[1.04] tracking-[-0.03em] text-[var(--ink)] mb-12">
            What&apos;s new at <span className="italic">SaaSFlow.</span>
          </h1>

          <div className="space-y-8">
            {CHANGELOG_ITEMS.map((entry) => (
              <article key={entry.version} className="rounded-[22px] bg-[var(--card)] border border-[var(--line)] p-7">
                <div className="flex items-center gap-3 mb-3">
                  <span className="px-2.5 py-0.5 rounded-full bg-[var(--brass-soft)] text-[var(--brass)] text-[12px] font-semibold">
                    {entry.version}
                  </span>
                  <span className="text-[13px] text-[var(--muted)]">{entry.date}</span>
                </div>
                <h2 className="text-[24px] text-[var(--ink)]">{entry.title}</h2>
                <ul className="mt-4 space-y-2 text-[15px] text-[var(--ink-2)] list-disc pl-5">
                  {entry.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </main>
      <CtaBanner />
      <SiteFooter />
    </div>
  );
}
