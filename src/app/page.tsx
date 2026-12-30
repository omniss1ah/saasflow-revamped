import React from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, ShieldCheck, GitBranch, Zap } from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { PromptComposer } from '@/components/PromptComposer';
import { ProjectsGridSection } from '@/components/ProjectsGridSection';
import { ChannelsSection } from '@/components/ChannelsSection';
import { WorkOffPlateSection } from '@/components/WorkOffPlateSection';
import { RoleSwitcher } from '@/components/RoleSwitcher';
import { CtaBanner } from '@/components/CtaBanner';
import { Reveal } from '@/components/Reveal';
import { ToolLink } from '@/components/ToolLink';
import { LIVE_TOOLS, OPERATING_PILLARS } from '@/data/liveTools';
import { CASE_STUDIES } from '@/data/caseStudies';

const REFERENCE_LOGOS = [
  { name: 'Shopify', slug: 'shopify' },
  { name: 'HubSpot', slug: 'hubspot' },
  { name: 'Slack', slug: 'slack' },
  { name: 'Salesforce', slug: 'salesforce' },
  { name: 'Notion', slug: 'notion' },
  { name: 'Stripe', slug: 'stripe' },
  { name: 'Airtable', slug: 'airtable' },
  { name: 'Zendesk', slug: 'zendesk' },
];

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--paper)]">
      <SiteHeader variant="home" />

      <main className="flex-1">
        {/* HERO SECTION (Exact Replica Composition in SaaSFlow Tone) */}
        <section className="pt-[118px] sm:pt-[142px] pb-14 sm:pb-20">
          <div className="wrap text-center">
            <h1 className="mx-auto max-w-[920px] text-[clamp(48px,7.2vw,100px)] leading-[1.02] tracking-[-0.035em] font-normal text-[var(--ink)]">
              <span className="block">Hire SaaSFlow,</span>
              <span className="block text-brass-gradient">get it done.</span>
            </h1>

            <p className="mx-auto mt-6 max-w-[540px] text-[16.5px] sm:text-[17.5px] leading-[1.55] text-[var(--muted)]">
              SaaSFlow is the n8n automation studio that plugs into your tools, learns how you work, and takes real work off your plate.
            </p>

            <div className="mt-8">
              <PromptComposer />
            </div>

            {/* Check my references + Monochrome Logo Strip */}
            <div className="mt-10 flex flex-col items-center">
              <div className="inline-flex items-center gap-2 text-[18px] font-serif-display italic text-[var(--ink-2)]">
                <span
                  aria-hidden="true"
                  className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--paper-deep)] border border-[var(--line)] text-[10px] not-italic font-sans font-semibold text-[var(--ink)]"
                >
                  ^‿^
                </span>
                <span>Works with your tools.</span>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-x-9 gap-y-4 max-w-[920px]">
                {REFERENCE_LOGOS.map((logo) => (
                  <Link
                    key={logo.slug}
                    href={`/integrations/${logo.slug}`}
                    className="text-[16px] font-semibold tracking-[-0.02em] text-[var(--ink)]/75 hover:text-[var(--ink)] transition-colors"
                  >
                    {logo.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* WORK OFF YOUR PLATE (Animated Sequence Showcase) */}
        <WorkOffPlateSection />

        {/* BENTO PROJECTS & JOBS GRID (5x2) */}
        <ProjectsGridSection />

        {/* TEXT, CALL OR MEET WITH ME (3-Column Channels) */}
        <ChannelsSection />

        {/* THE OPERATING LAYER (3-PILLAR BENTO) */}
        <section className="py-[var(--sec-y)] border-t border-[var(--line)]">
          <div className="wrap">
            <Reveal>
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
                <div className="max-w-[600px]">
                  <span className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[var(--brass)]">
                    The Operating Layer
                  </span>
                  <h2 className="mt-2 text-[clamp(34px,4.5vw,56px)] leading-[1.04] tracking-[-0.025em] text-[var(--ink)]">
                    Quiet systems. <span className="italic">Visible outcomes.</span>
                  </h2>
                </div>
                <p className="max-w-[400px] text-[15.5px] text-[var(--muted)] leading-relaxed">
                  Good automation does not ask for attention. It gives your team the right information, in the right place, at exactly the right moment.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {OPERATING_PILLARS.map((pillar, i) => (
                <Reveal key={pillar.num} delay={i * 70}>
                  <Link
                    href={pillar.href}
                    className="group block h-full rounded-[22px] bg-[var(--card)] border border-[var(--line)] p-7 hover:border-[var(--line-strong)] hover:shadow-[var(--shadow-md)] transition-all"
                  >
                    <div className="flex items-center justify-between mb-8">
                      <span className="font-serif-display text-[28px] text-[var(--brass)]">{pillar.num}</span>
                      <ArrowUpRight className="w-5 h-5 text-[var(--muted)] group-hover:text-[var(--ink)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>
                    <h3 className="text-[24px] tracking-[-0.02em] text-[var(--ink)]">{pillar.title}</h3>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-[var(--muted)]">{pillar.description}</p>
                    <div className="mt-6 inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[var(--ink)] group-hover:text-[var(--brass)]">
                      Explore the system <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* INTERACTIVE ROLE SWITCHER */}
        <section className="py-[var(--sec-y)] bg-[var(--paper-deep)]/60 border-y border-[var(--line)]">
          <div className="wrap">
            <Reveal>
              <div className="max-w-[680px] mb-12">
                <span className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[var(--brass)]">
                  Hire an AI Workflow
                </span>
                <h2 className="mt-2 text-[clamp(34px,4.5vw,56px)] leading-[1.04] tracking-[-0.025em] text-[var(--ink)]">
                  From trigger <span className="italic">to done.</span>
                </h2>
                <p className="mt-3 text-[16px] text-[var(--muted)]">
                  Explore how SaaSFlow deploys specialized n8n + AI roles across sales, marketing, operations, and support.
                </p>
              </div>
            </Reveal>

            <RoleSwitcher />
          </div>
        </section>

        {/* READY-TO-RUN LIVE TOOLS */}
        <section className="py-[var(--sec-y)]">
          <div className="wrap">
            <Reveal>
              <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
                <div>
                  <span className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[var(--brass)]">
                    Demos & Blueprints
                  </span>
                  <h2 className="mt-2 text-[clamp(32px,4vw,48px)] leading-[1.06] tracking-[-0.025em] text-[var(--ink)]">
                    Try a demo, or start from a blueprint
                  </h2>
                </div>
                <Link
                  href="/product"
                  className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--ink)] hover:text-[var(--brass)] transition-colors"
                >
                  View all products <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {LIVE_TOOLS.map((tool, i) => (
                <Reveal key={tool.slug} delay={i * 60}>
                  <ToolLink
                    href={tool.href}
                    className="group flex flex-col justify-between h-full rounded-[22px] bg-[var(--card)] border border-[var(--line)] p-7 hover:border-[var(--brass)] hover:shadow-[var(--shadow-md)] transition-all"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <span className="px-2.5 py-1 rounded-full bg-[var(--paper)] border border-[var(--line)] text-[11px] font-semibold tracking-[0.06em] uppercase text-[var(--ink-2)]">
                          {tool.tag}
                        </span>
                        <ArrowUpRight className="w-4 h-4 text-[var(--muted)] group-hover:text-[var(--ink)] transition-colors" />
                      </div>
                      <h3 className="text-[24px] tracking-[-0.02em] text-[var(--ink)]">{tool.title}</h3>
                      <p className="mt-2.5 text-[15px] leading-relaxed text-[var(--muted)]">{tool.description}</p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-[var(--line)] flex items-center justify-between text-[13.5px]">
                      <span className="font-medium text-[var(--ink-2)]">{tool.stat}</span>
                      <span className="inline-flex items-center gap-1 font-medium text-[var(--brass)]">
                        Explore <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </ToolLink>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* DARK TRUST & RELIABILITY SECTION */}
        <section className="py-[var(--sec-y)] bg-[var(--dark-deep)] text-[var(--dark-ink)]">
          <div className="wrap">
            <Reveal>
              <div className="max-w-[660px] mb-12">
                <span className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[var(--brass-bright)]">
                  Production Grade
                </span>
                <h2 className="mt-2 text-[clamp(34px,4.5vw,54px)] leading-[1.05] tracking-[-0.025em]">
                  Every workflow includes logs, retries, and a clear owner.
                </h2>
                <p className="mt-3 text-[16px] text-[var(--dark-muted)]">
                  Built for teams that are done doing things twice—and cannot afford silent webhook drops.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                {
                  icon: ShieldCheck,
                  title: 'Least-privilege security',
                  desc: 'Scoped OAuth & API tokens, encrypted connections, and only the access each workflow needs.',
                },
                {
                  icon: GitBranch,
                  title: 'Git-backed n8n versioning',
                  desc: 'Every workflow change is diffed, tested against staging webhooks, and promoted cleanly.',
                },
                {
                  icon: Zap,
                  title: 'Deterministic retries',
                  desc: 'Exponential backoff, idempotency keys, and instant Slack alerts if an upstream API goes down.',
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-[20px] bg-[var(--dark-surface)] border border-[var(--dark-line)] p-7"
                  >
                    <Icon className="w-6 h-6 text-[var(--brass-bright)] mb-5" />
                    <h3 className="text-[22px] tracking-[-0.015em]">{item.title}</h3>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-[var(--dark-muted)]">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* SYSTEM BLUEPRINTS */}
        <section className="py-[var(--sec-y)]">
          <div className="wrap">
            <Reveal>
              <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
                <div>
                  <span className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[var(--brass)]">
                    System Blueprints
                  </span>
                  <h2 className="mt-2 text-[clamp(32px,4vw,48px)] leading-[1.06] tracking-[-0.025em] text-[var(--ink)]">
                    Production blueprints ready to deploy
                  </h2>
                </div>
                <Link
                  href="/case-studies"
                  className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--ink)] hover:text-[var(--brass)]"
                >
                  All blueprints <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {CASE_STUDIES.map((cs) => (
                <Link
                  key={cs.slug}
                  href={`/case-study/${cs.slug}`}
                  className="group flex flex-col justify-between rounded-[20px] bg-[var(--card)] border border-[var(--line)] p-6 hover:border-[var(--line-strong)] hover:shadow-[var(--shadow-md)] transition-all"
                >
                  <div>
                    <div className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[var(--brass)]">
                      {cs.metric}
                    </div>
                    <h3 className="mt-2 text-[20px] leading-snug text-[var(--ink)]">{cs.company}</h3>
                    <p className="mt-2 text-[14px] text-[var(--muted)] leading-relaxed">{cs.headline}</p>
                  </div>
                  <div className="mt-5 pt-3 border-t border-[var(--line)] flex items-center justify-between text-[13px] font-medium text-[var(--ink)] group-hover:text-[var(--brass)]">
                    <span>View blueprint</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <CtaBanner />
      </main>

      <SiteFooter />
    </div>
  );
}
