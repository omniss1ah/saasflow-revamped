import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { CtaBanner } from '@/components/CtaBanner';
import { HIRE_ROLES } from '@/data/navigation';

export async function generateStaticParams() {
  return HIRE_ROLES.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const role = HIRE_ROLES.find((r) => r.slug === slug);
  return {
    title: role ? `${role.label} AI Workflow` : 'AI Workflow Role',
    description: role?.summary,
  };
}

export default async function HireRoleDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const role = HIRE_ROLES.find((r) => r.slug === slug) ?? {
    slug,
    label: slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
    category: 'Automation',
    summary: 'Custom n8n workflow automation tailored to your team tools and approval gates.',
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--paper)]">
      <SiteHeader variant="site" />
      <main className="flex-1 pt-[128px] pb-20">
        <div className="wrap-narrow max-w-[900px]">
          <Link href="/hire" className="inline-flex items-center gap-1.5 text-[14px] text-[var(--muted)] hover:text-[var(--ink)] mb-8">
            <ArrowLeft className="w-4 h-4" /> All roles
          </Link>

          <span className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[var(--brass)]">
            {role.category}
          </span>
          <h1 className="mt-2 text-[clamp(36px,5vw,60px)] leading-[1.04] tracking-[-0.03em] text-[var(--ink)]">
            {role.label}
          </h1>
          <p className="mt-4 text-[18px] text-[var(--muted)] leading-relaxed">{role.summary}</p>

          <div className="mt-10 rounded-[24px] bg-[var(--card)] border border-[var(--line)] p-7 sm:p-9">
            <h2 className="text-[24px] text-[var(--ink)] mb-5">What this workflow handles</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                '24/7 webhook & schedule monitoring',
                'Structured AI validation & scoring',
                'Automatic CRM, Slack & Notion sync',
                'Full execution logs & retry alerts',
              ].map((item) => (
                <div key={item} className="flex items-start gap-2.5 text-[15px] text-[var(--ink-2)]">
                  <CheckCircle2 className="w-4 h-4 text-[var(--sage)] shrink-0 mt-1" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <div className="mt-8">
              <Link
                href={`/contact-sales?workflow=${encodeURIComponent(`Deploy ${role.label} workflow`)}`}
                className="inline-flex items-center gap-2 h-[46px] px-6 rounded-full bg-[var(--ink)] text-[var(--paper)] text-[14.5px] font-medium hover:bg-[var(--ink-2)] transition-colors"
              >
                Deploy {role.label} <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </main>
      <CtaBanner />
      <SiteFooter />
    </div>
  );
}
