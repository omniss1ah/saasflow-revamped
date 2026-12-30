import React from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';
import { CtaBanner } from './CtaBanner';

interface MarketingLandingProps {
  eyebrow: string;
  title: string;
  italicWord?: string;
  subtitle: string;
  ctaLabel?: string;
  ctaHref?: string;
  highlights: { title: string; desc: string }[];
  checklist?: string[];
}

export function MarketingLanding({
  eyebrow,
  title,
  italicWord,
  subtitle,
  ctaLabel = 'Talk to SaaSFlow',
  ctaHref = '/contact-sales',
  highlights,
  checklist,
}: MarketingLandingProps) {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--paper)]">
      <SiteHeader variant="site" />
      <main className="flex-1 pt-[128px] pb-20">
        <div className="wrap-narrow">
          <div className="max-w-[740px] mb-14">
            <span className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[var(--brass)]">
              {eyebrow}
            </span>
            <h1 className="mt-2 text-[clamp(36px,5vw,62px)] leading-[1.04] tracking-[-0.03em] text-[var(--ink)]">
              {title} {italicWord && <span className="italic">{italicWord}</span>}
            </h1>
            <p className="mt-4 text-[18px] leading-relaxed text-[var(--muted)]">{subtitle}</p>
            <div className="mt-7">
              <Link
                href={ctaHref}
                className="inline-flex items-center gap-2 h-[46px] px-6 rounded-full bg-[var(--ink)] text-[var(--paper)] text-[14.5px] font-medium hover:bg-[var(--ink-2)] transition-colors"
              >
                {ctaLabel} <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-14">
            {highlights.map((h) => (
              <div key={h.title} className="rounded-[20px] bg-[var(--card)] border border-[var(--line)] p-7">
                <h2 className="text-[22px] text-[var(--ink)]">{h.title}</h2>
                <p className="mt-2.5 text-[15px] leading-relaxed text-[var(--muted)]">{h.desc}</p>
              </div>
            ))}
          </div>

          {checklist && checklist.length > 0 && (
            <div className="rounded-[22px] bg-[var(--card)] border border-[var(--line)] p-7 sm:p-9">
              <h2 className="text-[24px] text-[var(--ink)] mb-5">Included capabilities</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {checklist.map((c) => (
                  <div key={c} className="flex items-start gap-2.5 text-[15px] text-[var(--ink-2)]">
                    <CheckCircle2 className="w-4 h-4 text-[var(--sage)] shrink-0 mt-1" />
                    <span>{c}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
      <CtaBanner />
      <SiteFooter />
    </div>
  );
}
