import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Layers, Cpu, Lock, Workflow } from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { CtaBanner } from '@/components/CtaBanner';
import { ToolLink } from '@/components/ToolLink';
import { LIVE_TOOLS, OPERATING_PILLARS } from '@/data/liveTools';

export const metadata: Metadata = {
  title: 'Product',
  description: 'Explore SaaSFlow n8n workflow architecture, demos, and production observability.',
};

export default function ProductPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--paper)]">
      <SiteHeader variant="site" />
      <main className="flex-1 pt-[128px] pb-20">
        <div className="wrap-narrow">
          <div className="max-w-[740px] mb-16">
            <span className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[var(--brass)]">
              Product Overview
            </span>
            <h1 className="mt-2 text-[clamp(38px,5vw,66px)] leading-[1.03] tracking-[-0.03em] text-[var(--ink)]">
              The operating layer for <span className="italic">autonomous work.</span>
            </h1>
            <p className="mt-4 text-[18px] leading-relaxed text-[var(--muted)]">
              SaaSFlow combines deterministic n8n workflow orchestration with structured AI reasoning—giving your team reliable systems and ready-to-run tools.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/contact-sales"
                className="h-[46px] px-6 rounded-full bg-[var(--ink)] text-[var(--paper)] text-[14.5px] font-medium inline-flex items-center gap-2 hover:bg-[var(--ink-2)] transition-colors"
              >
                Start a project <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/integrations"
                className="h-[46px] px-6 rounded-full border border-[var(--line-strong)] text-[var(--ink)] text-[14.5px] font-medium inline-flex items-center gap-2 hover:bg-[var(--card)] transition-colors"
              >
                Browse integrations
              </Link>
            </div>
          </div>

          <section id="architecture" className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-20">
            {OPERATING_PILLARS.map((p) => (
              <div key={p.num} className="rounded-[22px] bg-[var(--card)] border border-[var(--line)] p-7">
                <div className="font-serif-display text-[28px] text-[var(--brass)] mb-4">{p.num}</div>
                <h2 className="text-[22px] text-[var(--ink)]">{p.title}</h2>
                <p className="mt-2 text-[15px] text-[var(--muted)] leading-relaxed">{p.description}</p>
              </div>
            ))}
          </section>

          <section className="mb-20">
            <h2 className="text-[clamp(28px,3.5vw,42px)] text-[var(--ink)] mb-8">Demos and blueprints</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {LIVE_TOOLS.map((tool) => (
                <ToolLink
                  key={tool.slug}
                  href={tool.href}
                  className="group rounded-[22px] bg-[var(--card)] border border-[var(--line)] p-7 hover:border-[var(--brass)] transition-all"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--brass)]">
                      {tool.tag}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[var(--muted)] group-hover:text-[var(--ink)]" />
                  </div>
                  <h3 className="text-[22px] text-[var(--ink)]">{tool.title}</h3>
                  <p className="mt-2 text-[14.5px] text-[var(--muted)] leading-relaxed">{tool.description}</p>
                  <div className="mt-4 text-[13px] font-medium text-[var(--ink-2)]">{tool.stat}</div>
                </ToolLink>
              ))}
            </div>
          </section>

          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: Workflow, title: 'n8n Native', desc: 'Clean sub-workflows, webhooks, and cron triggers.' },
              { icon: Cpu, title: 'Structured AI', desc: 'JSON-schema outputs with fallback validation.' },
              { icon: Layers, title: 'Postgres Logs', desc: 'Every run, retry, and payload audited.' },
              { icon: Lock, title: 'Scoped Access', desc: 'Only the permissions each workflow needs.' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-[18px] bg-[var(--paper-deep)]/60 border border-[var(--line)] p-5">
                  <Icon className="w-5 h-5 text-[var(--brass)] mb-3" />
                  <h3 className="font-sans text-[16px] font-semibold text-[var(--ink)]">{item.title}</h3>
                  <p className="mt-1 text-[13.5px] text-[var(--muted)]">{item.desc}</p>
                </div>
              );
            })}
          </section>
        </div>
      </main>
      <CtaBanner />
      <SiteFooter />
    </div>
  );
}
