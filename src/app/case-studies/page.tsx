import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { CtaBanner } from '@/components/CtaBanner';
import { CASE_STUDIES } from '@/data/caseStudies';

export const metadata: Metadata = {
  title: 'System Blueprints',
  description: 'Production n8n workflow blueprints ready to deploy across sales, recruiting, and ops.',
};

export default function CaseStudiesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--paper)]">
      <SiteHeader variant="site" />
      <main className="flex-1 pt-[128px] pb-20">
        <div className="wrap-narrow">
          <div className="max-w-[680px] mb-12">
            <span className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[var(--brass)]">
              System Blueprints
            </span>
            <h1 className="mt-2 text-[clamp(38px,5vw,64px)] leading-[1.03] tracking-[-0.03em] text-[var(--ink)]">
              Architecture ready for <span className="italic">production.</span>
            </h1>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CASE_STUDIES.map((cs) => (
              <Link
                key={cs.slug}
                href={`/case-study/${cs.slug}`}
                className="group rounded-[22px] bg-[var(--card)] border border-[var(--line)] p-8 hover:border-[var(--brass)] hover:shadow-[var(--shadow-md)] transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-[12px] mb-3">
                    <span className="font-semibold uppercase tracking-[0.06em] text-[var(--brass)]">{cs.metric}</span>
                    <span className="text-[var(--muted)]">{cs.industry}</span>
                  </div>
                  <h2 className="text-[26px] text-[var(--ink)]">{cs.company}</h2>
                  <p className="mt-2.5 text-[15.5px] leading-relaxed text-[var(--muted)]">{cs.headline}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {cs.stack.map((s) => (
                      <span key={s} className="px-2.5 py-1 rounded-full bg-[var(--paper)] text-[12px] text-[var(--ink-2)]">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-6 pt-4 border-t border-[var(--line)] inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--ink)] group-hover:text-[var(--brass)]">
                  Read case study <ArrowRight className="w-4 h-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <CtaBanner />
      <SiteFooter />
    </div>
  );
}
