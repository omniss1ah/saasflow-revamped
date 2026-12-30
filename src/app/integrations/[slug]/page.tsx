import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { CtaBanner } from '@/components/CtaBanner';
import { INTEGRATIONS } from '@/data/integrations';

export async function generateStaticParams() {
  return INTEGRATIONS.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = INTEGRATIONS.find((i) => i.slug === slug);
  return {
    title: item ? `${item.name} Integration` : 'Integration',
    description: item?.shortDesc || 'Connect your tools with SaaSFlow n8n workflows.',
  };
}

export default async function IntegrationDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = INTEGRATIONS.find((i) => i.slug === slug) ?? {
    slug,
    name: slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
    category: 'Custom Connector',
    shortDesc: 'Connect via native webhook, OAuth2, or custom n8n HTTP Request node with full retry coverage.',
    triggers: ['Webhook event', 'Scheduled poll'],
    actions: ['Sync records', 'Trigger downstream workflow'],
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--paper)]">
      <SiteHeader variant="site" />
      <main className="flex-1 pt-[128px] pb-20">
        <div className="wrap-narrow max-w-[920px]">
          <Link
            href="/integrations"
            className="inline-flex items-center gap-1.5 text-[14px] text-[var(--muted)] hover:text-[var(--ink)] mb-8"
          >
            <ArrowLeft className="w-4 h-4" /> All integrations
          </Link>

          <span className="block text-[12px] font-semibold uppercase tracking-[0.1em] text-[var(--brass)]">
            {item.category}
          </span>
          <h1 className="mt-2 text-[clamp(36px,5vw,58px)] leading-[1.05] tracking-[-0.03em] text-[var(--ink)]">
            {item.name} + SaaSFlow
          </h1>
          <p className="mt-4 text-[18px] leading-relaxed text-[var(--muted)] max-w-[680px]">
            {item.shortDesc}
          </p>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-[20px] bg-[var(--card)] border border-[var(--line)] p-6">
              <h2 className="text-[20px] text-[var(--ink)] mb-4">Supported Triggers</h2>
              <ul className="space-y-2.5">
                {item.triggers.map((t) => (
                  <li key={t} className="flex items-center gap-2.5 text-[14.5px] text-[var(--ink-2)]">
                    <CheckCircle2 className="w-4 h-4 text-[var(--sage)] shrink-0" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-[20px] bg-[var(--card)] border border-[var(--line)] p-6">
              <h2 className="text-[20px] text-[var(--ink)] mb-4">Supported Actions</h2>
              <ul className="space-y-2.5">
                {item.actions.map((a) => (
                  <li key={a} className="flex items-center gap-2.5 text-[14.5px] text-[var(--ink-2)]">
                    <CheckCircle2 className="w-4 h-4 text-[var(--brass)] shrink-0" />
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10">
            <Link
              href={`/contact-sales?workflow=${encodeURIComponent(`Automate ${item.name} workflow`)}`}
              className="inline-flex items-center gap-2 h-[46px] px-6 rounded-full bg-[var(--ink)] text-[var(--paper)] text-[14.5px] font-medium hover:bg-[var(--ink-2)] transition-colors"
            >
              Build a {item.name} workflow <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </main>
      <CtaBanner />
      <SiteFooter />
    </div>
  );
}
