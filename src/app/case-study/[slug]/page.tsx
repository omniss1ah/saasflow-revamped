import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { CtaBanner } from '@/components/CtaBanner';
import { CASE_STUDIES } from '@/data/caseStudies';

export async function generateStaticParams() {
  return CASE_STUDIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const cs = CASE_STUDIES.find((c) => c.slug === slug);
  return { title: cs ? `${cs.company} Blueprint` : 'Blueprint' };
}

export default async function CaseStudyDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cs = CASE_STUDIES.find((c) => c.slug === slug) ;
  if (!cs) notFound();

  return (
    <div className="min-h-screen flex flex-col bg-[var(--paper)]">
      <SiteHeader variant="site" />
      <main className="flex-1 pt-[128px] pb-20">
        <div className="wrap-narrow max-w-[820px]">
          <Link href="/case-studies" className="inline-flex items-center gap-1.5 text-[14px] text-[var(--muted)] hover:text-[var(--ink)] mb-8">
            <ArrowLeft className="w-4 h-4" /> All blueprints
          </Link>
          <span className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[var(--brass)]">
            {cs.industry} • {cs.metric}
          </span>
          <h1 className="mt-2 text-[clamp(34px,4.5vw,54px)] leading-[1.06] tracking-[-0.025em] text-[var(--ink)]">
            {cs.company}: {cs.headline}
          </h1>
          <p className="mt-5 text-[18px] leading-relaxed text-[var(--muted)]">{cs.summary}</p>

          <div className="mt-10 rounded-[22px] bg-[var(--card)] border border-[var(--line)] p-7">
            <h2 className="text-[22px] text-[var(--ink)] mb-4">Included Capabilities</h2>
            <ul className="space-y-3">
              {cs.results.map((r) => (
                <li key={r} className="flex items-center gap-2.5 text-[15.5px] text-[var(--ink-2)]">
                  <CheckCircle2 className="w-4 h-4 text-[var(--sage)] shrink-0" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </main>
      <CtaBanner />
      <SiteFooter />
    </div>
  );
}
