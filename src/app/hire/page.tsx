import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { CtaBanner } from '@/components/CtaBanner';
import { HIRE_ROLES } from '@/data/navigation';

export const metadata: Metadata = {
  title: 'Hire AI Workflow Roles',
  description: 'Deploy 17 specialized n8n & AI workflow roles across sales, marketing, operations, and support.',
};

export default function HireDirectoryPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--paper)]">
      <SiteHeader variant="site" />
      <main className="flex-1 pt-[128px] pb-20">
        <div className="wrap-narrow">
          <div className="text-center max-w-[680px] mx-auto mb-14">
            <span className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[var(--brass)]">
              Role Directory
            </span>
            <h1 className="mt-2 text-[clamp(38px,5vw,64px)] leading-[1.03] tracking-[-0.03em] text-[var(--ink)]">
              Hire a workflow <span className="italic">for every seat.</span>
            </h1>
            <p className="mt-4 text-[17px] text-[var(--muted)]">
              Each role ships as a production-hardened n8n system connected to your existing tools.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {HIRE_ROLES.map((role) => (
              <Link
                key={role.slug}
                href={`/hire/${role.slug}`}
                className="group rounded-[20px] bg-[var(--card)] border border-[var(--line)] p-6 hover:border-[var(--brass)] hover:shadow-[var(--shadow-md)] transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--brass)]">
                    {role.category}
                  </span>
                  <h2 className="mt-2 text-[22px] text-[var(--ink)]">{role.label}</h2>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-[var(--muted)]">{role.summary}</p>
                </div>
                <div className="mt-5 pt-3 border-t border-[var(--line)] inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[var(--ink)] group-hover:text-[var(--brass)]">
                  View workflow <ArrowRight className="w-3.5 h-3.5" />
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
