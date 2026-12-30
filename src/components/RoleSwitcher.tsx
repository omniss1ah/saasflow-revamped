'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { HOME_ROLE_SHOWCASE } from '@/data/roles';

export function RoleSwitcher() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = HOME_ROLE_SHOWCASE[activeIdx];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* 8 Role Buttons */}
      <div className="lg:col-span-4 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-1 gap-2" role="tablist" aria-label="Workflow roles">
        {HOME_ROLE_SHOWCASE.map((item, idx) => {
          const active = idx === activeIdx;
          return (
            <button
              key={item.slug}
              type="button"
              role="tab"
              aria-selected={active}
              aria-pressed={active}
              onClick={() => setActiveIdx(idx)}
              className={`text-left px-4 py-3 rounded-[14px] border transition-all cursor-pointer ${
                active
                  ? 'bg-[var(--ink)] text-[var(--paper)] border-[var(--ink)] shadow-[var(--shadow-sm)]'
                  : 'bg-[var(--card)] text-[var(--ink-2)] border-[var(--line)] hover:border-[var(--line-strong)] hover:bg-white'
              }`}
            >
              <div className="text-[14px] font-medium">{item.tabLabel}</div>
              <div className={`text-[11.5px] mt-0.5 ${active ? 'text-[var(--dark-muted)]' : 'text-[var(--muted)]'}`}>
                {item.roleTitle}
              </div>
            </button>
          );
        })}
      </div>

      {/* Role Detail Card */}
      <div
        key={current.id}
        role="tabpanel"
        className="lg:col-span-8 rounded-[24px] bg-[var(--card)] border border-[var(--line)] shadow-[var(--shadow-md)] p-6 sm:p-8 animate-jr-in"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--brass-soft)] border border-[var(--brass-border)] text-[11px] font-semibold tracking-[0.06em] uppercase text-[var(--brass)]">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--brass)]" />
            {current.badge}
          </span>
          <Link
            href={`/hire/${current.slug}`}
            className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[var(--ink)] hover:text-[var(--brass)] transition-colors"
          >
            Explore role <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <h3 className="text-[clamp(24px,3vw,34px)] leading-[1.12] tracking-[-0.02em] text-[var(--ink)]">
          {current.headline}
        </h3>
        <p className="mt-3 text-[15.5px] leading-relaxed text-[var(--muted)] max-w-[640px]">
          {current.description}
        </p>

        {/* Metrics */}
        <div className="mt-6 grid grid-cols-3 gap-3">
          {current.metrics.map((m) => (
            <div key={m.label} className="rounded-[14px] bg-[var(--paper)] border border-[var(--line)] p-2 sm:p-3.5">
              <div className="text-[13.5px] sm:text-[24px] font-semibold tracking-[-0.02em] text-[var(--ink)] font-serif-display">
                {m.value}
              </div>
              <div className="text-[12px] text-[var(--muted)] mt-0.5">{m.label}</div>
            </div>
          ))}
        </div>

        {/* 3-Step Workflow Preview */}
        <div className="mt-6 space-y-2.5">
          {current.workflowSteps.map((ws) => (
            <div
              key={ws.step}
              className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 rounded-[12px] bg-white border border-[var(--line)]"
            >
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-4 h-4 text-[var(--sage)] shrink-0" />
                <div>
                  <span className="text-[13.5px] font-semibold text-[var(--ink)]">{ws.step}</span>
                  <span className="mx-2 text-[var(--line-strong)]">•</span>
                  <span className="text-[13.5px] text-[var(--muted)]">{ws.detail}</span>
                </div>
              </div>
              <span className="text-[11.5px] font-medium px-2.5 py-0.5 rounded-full bg-[var(--paper)] text-[var(--ink-2)]">
                {ws.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
