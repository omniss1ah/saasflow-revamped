import React from 'react';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';

interface MiniRow {
  left: string;
  mid?: string;
  pill?: string;
  pillTone?: 'green' | 'amber' | 'blue' | 'slate';
}

interface ProjectCard {
  title: string;
  description: string;
  href: string;
  bg: string;
  miniHeader: string;
  miniRight?: string;
  rows: MiniRow[];
  tools: { label: string; color: string }[];
}

const PROJECTS: ProjectCard[] = [
  {
    title: 'Autonomous Lead Qualifier',
    description: 'Vets inbound inquiries against custom BANT criteria and syncs with PostgreSQL.',
    href: '/case-study/lead-qualification-pipeline',
    bg: '#f0d7bd',
    miniHeader: 'Example · BANT',
    rows: [
      { left: 'Northstar Ops', mid: '1.8s', pill: 'Score 92', pillTone: 'green' },
      { left: 'Brightline Co', mid: '2.1s', pill: 'Booked', pillTone: 'blue' },
    ],
    tools: [
      { label: 'HS', color: '#e86f3a' },
      { label: 'PG', color: '#336791' },
      { label: 'SL', color: '#4a154b' },
    ],
  },
  {
    title: 'Job Search',
    description: 'Searches real US job postings by occupation and skill via Adzuna and n8n.',
    href: '/case-study/job-search-aggregator',
    bg: '#d5e1ec',
    miniHeader: 'Example · US jobs',
    miniRight: '10 results',
    rows: [
      { left: 'n8n Engineer', mid: 'Remote', pill: '$145k', pillTone: 'green' },
      { left: 'AI Ops Lead', mid: 'NYC', pill: 'Matched', pillTone: 'blue' },
    ],
    tools: [
      { label: 'AZ', color: '#2a66ff' },
      { label: 'N8', color: '#ea4b71' },
      { label: 'PG', color: '#336791' },
    ],
  },
  {
    title: 'AI Resume Builder',
    description: 'Turns raw experience into a polished, ATS-optimized resume tailored to any role.',
    href: '/case-study/ai-resume-tailoring',
    bg: '#d6e2d5',
    miniHeader: 'Resume · ATS Ready',
    miniRight: 'Example',
    rows: [
      { left: 'Keywords aligned', pill: '14/14', pillTone: 'green' },
      { left: 'Exported PDF', pill: 'Ready', pillTone: 'blue' },
    ],
    tools: [
      { label: 'GM', color: '#1a73e8' },
      { label: 'N8', color: '#ea4b71' },
      { label: 'GD', color: '#0f9d58' },
    ],
  },
  {
    title: 'AI Proposal Generator',
    description: 'Converts rough client call notes into a full proposal with 3-tier pricing.',
    href: '/case-study/ai-proposal-generator',
    bg: '#f2deaa',
    miniHeader: 'Proposal · 3-Tier',
    rows: [
      { left: 'Starter / Core', mid: '$3.5k', pill: 'Scoped', pillTone: 'amber' },
      { left: 'Scale Retainer', mid: '$7.5k', pill: 'Sent', pillTone: 'green' },
    ],
    tools: [
      { label: 'GM', color: '#1a73e8' },
      { label: 'NT', color: '#1a1a16' },
      { label: 'ST', color: '#635bff' },
    ],
  },
  {
    title: 'Client Reporter',
    description: 'Every Friday I pull Meta, Google Ads, and Stripe into one clean executive brief.',
    href: '/hire/marketing-analyst',
    bg: '#ead0d2',
    miniHeader: 'Weekly report · Fri',
    rows: [
      { left: '412 leads', pill: '+18%', pillTone: 'green' },
      { left: '$38 cost / lead', pill: '-6%', pillTone: 'blue' },
    ],
    tools: [
      { label: 'GA', color: '#4285f4' },
      { label: 'MA', color: '#0668e1' },
      { label: 'SL', color: '#4a154b' },
    ],
  },
  {
    title: 'Invoice Chaser',
    description: 'Every Monday I chase overdue invoices politely until they are marked paid.',
    href: '/hire/bookkeeper',
    bg: '#f2deaa',
    miniHeader: 'Overdue · Monday',
    rows: [
      { left: 'Brightline', mid: '$4,200', pill: 'Paid', pillTone: 'green' },
      { left: 'Acme Co', mid: '$1,850', pill: '2nd ping', pillTone: 'amber' },
    ],
    tools: [
      { label: 'QB', color: '#2ca01c' },
      { label: 'GM', color: '#d9483b' },
      { label: 'ST', color: '#635bff' },
    ],
  },
  {
    title: 'Inbox & Calendar',
    description: 'Triages email threads, drafts replies in your voice, and books across timezones.',
    href: '/hire/executive-assistant',
    bg: '#f0d7bd',
    miniHeader: 'Inbox · Drafts',
    rows: [
      { left: 'VIP thread', pill: 'Staged', pillTone: 'green' },
      { left: 'Thu 2 PM', pill: 'Booked', pillTone: 'blue' },
    ],
    tools: [
      { label: 'GM', color: '#d9483b' },
      { label: 'GC', color: '#4285f4' },
      { label: 'NT', color: '#1a1a16' },
    ],
  },
  {
    title: 'Competitor Tracker',
    description: 'Monitors competitor pricing and changelog updates and posts weekly diffs.',
    href: '/hire/marketing-strategist',
    bg: '#d5e1ec',
    miniHeader: 'Monday brief',
    rows: [
      { left: 'Northstar pricing -10%', pill: 'Diff', pillTone: 'amber' },
      { left: 'Fieldwise AI launch', pill: 'Logged', pillTone: 'blue' },
    ],
    tools: [
      { label: 'N8', color: '#ea4b71' },
      { label: 'SL', color: '#4a154b' },
      { label: 'NT', color: '#1a1a16' },
    ],
  },
  {
    title: 'CRM Keeper',
    description: 'Updates HubSpot and Postgres after every call and thread, so nothing slips.',
    href: '/hire/operations-manager',
    bg: '#d6e2d5',
    miniHeader: 'Activity log',
    miniRight: 'Synced',
    rows: [
      { left: 'Call notes saved', pill: 'Done', pillTone: 'green' },
      { left: 'Deal moved · Proposal', pill: 'Synced', pillTone: 'blue' },
    ],
    tools: [
      { label: 'HS', color: '#e86f3a' },
      { label: 'PG', color: '#336791' },
      { label: 'GM', color: '#d9483b' },
    ],
  },
];

function pillClasses(tone?: MiniRow['pillTone']) {
  switch (tone) {
    case 'green':
      return 'bg-[#e3f2e7] text-[#1f6234]';
    case 'amber':
      return 'bg-[#fcf0d4] text-[#8a5b08]';
    case 'blue':
      return 'bg-[#e3ecfa] text-[#1e50a2]';
    default:
      return 'bg-[var(--paper)] text-[var(--ink-2)]';
  }
}

export function ProjectsGridSection() {
  return (
    <section className="py-[var(--sec-y)] border-t border-[var(--line)]">
      <div className="wrap">
        <div className="text-center max-w-[660px] mx-auto mb-12">
          <h2 className="text-[clamp(36px,4.8vw,58px)] leading-[1.03] tracking-[-0.025em] text-[var(--ink)]">
            I take on any job
            <br />
            in your business.
          </h2>
          <p className="mt-4 text-[15.5px] sm:text-[16.5px] text-[var(--muted)]">
            Example n8n workflows we can build for you. Tell us once and we take it from there.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          {PROJECTS.map((proj) => (
            <Link
              key={proj.title}
              href={proj.href}
              className="group rounded-[20px] bg-white border border-[var(--line)] p-2.5 shadow-[0_2px_8px_rgba(26,26,22,0.04)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-md)] hover:border-[var(--line-strong)] transition-all flex flex-col"
            >
              {/* Pastel Preview Box */}
              <div
                className="relative h-[176px] rounded-[14px] p-3 flex items-center justify-center"
                style={{ backgroundColor: proj.bg }}
              >
                {/* Floating White Mini-Card */}
                <div className="w-full rounded-[11px] bg-white shadow-[0_6px_18px_rgba(26,26,22,0.09)] p-3 text-left">
                  <div className="flex items-center justify-between gap-1 text-[10.5px] font-medium text-[var(--muted)] pb-1.5 border-b border-[var(--line)]">
                    <span>{proj.miniHeader}</span>
                    {proj.miniRight && <span className="text-[#1f6234] font-semibold">{proj.miniRight}</span>}
                  </div>
                  <div className="mt-2 space-y-2">
                    {proj.rows.map((r) => (
                      <div key={r.left} className="flex items-center justify-between gap-1.5 text-[11px]">
                        <span className="font-medium text-[var(--ink)] truncate">{r.left}</span>
                        <div className="flex items-center gap-1 shrink-0">
                          {r.mid && <span className="text-[10px] text-[var(--muted)]">{r.mid}</span>}
                          {r.pill && (
                            <span className={`px-1.5 py-0.5 rounded-full text-[9.5px] font-semibold ${pillClasses(r.pillTone)}`}>
                              {r.pill}
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom-Right Tool Badge Pill */}
                <div className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-full bg-white px-2 py-1 shadow-xs border border-[var(--line)]">
                  {proj.tools.map((t) => (
                    <span
                      key={t.label}
                      className="w-4 h-4 rounded-full text-white text-[7.5px] font-bold flex items-center justify-center"
                      style={{ backgroundColor: t.color }}
                    >
                      {t.label}
                    </span>
                  ))}
                  <span className="text-[9.5px] font-medium text-[var(--muted)] pl-0.5">+ more</span>
                </div>
              </div>

              {/* Card Text */}
              <div className="px-2 pt-3.5 pb-2 text-left flex-1">
                <h3 className="font-serif-display text-[19px] leading-snug text-[var(--ink)] group-hover:text-[var(--brass)] transition-colors">
                  {proj.title}
                </h3>
                <p className="mt-1.5 text-[12.5px] leading-[1.45] text-[var(--muted)]">
                  {proj.description}
                </p>
              </div>
            </Link>
          ))}

          {/* 10th Card: Dashed "Any role, any job" CTA */}
          <div className="rounded-[20px] bg-[var(--card)] border border-dashed border-[var(--brass-border)] p-5 flex flex-col justify-between text-left">
            <div>
              <span
                aria-hidden="true"
                className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[var(--paper-deep)] text-[11px] font-semibold text-[var(--ink)] mb-3"
              >
                ^‿^
              </span>
              <h3 className="font-serif-display text-[20px] text-[var(--ink)]">Any role, any job</h3>
              <p className="mt-1.5 text-[12.5px] leading-[1.45] text-[var(--muted)]">
                Don&apos;t see yours? Describe the work in plain English and SaaSFlow builds it.
              </p>

              <ul className="mt-4 space-y-2 text-[12px] text-[var(--ink-2)]">
                {['Your process, your rules', 'Works in the tools you use', 'Change it anytime'].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[var(--brass)] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href="/contact-sales"
              className="mt-5 w-full h-[40px] rounded-full bg-[var(--ink)] text-[var(--paper)] text-[13px] font-medium inline-flex items-center justify-center gap-1.5 hover:bg-[var(--ink-2)] transition-colors"
            >
              Start a project <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
