'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Check, ChevronDown } from 'lucide-react';
import { CREDIT_TIERS, PRICING_FAQS } from '@/data/pricing';

export function PricingInteractive() {
  const [selectedTierIdx, setSelectedTierIdx] = useState(0);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const ddRef = useRef<HTMLDivElement>(null);
  const tier = CREDIT_TIERS[selectedTierIdx];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDropdownOpen(false);
    };
    const onClick = (e: MouseEvent) => {
      if (ddRef.current && !ddRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, []);

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        {/* Starter / Free */}
        <div className="rounded-[24px] bg-[var(--card)] border border-[var(--line)] p-8 flex flex-col justify-between">
          <div>
            <div className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[var(--muted)]">Starter</div>
            <div className="mt-3 flex items-baseline gap-1.5">
              <span className="font-serif-display text-[44px] leading-none text-[var(--ink)]">$0</span>
              <span className="text-[14px] text-[var(--muted)]">/ month</span>
            </div>
            <p className="mt-3 text-[14.5px] text-[var(--muted)]">
              Try our live demos and talk through your workflow before committing.
            </p>
            <ul className="mt-6 space-y-3 text-[14px] text-[var(--ink-2)]">
              {['Both live demos, no payment needed', 'A review of the workflow you describe', 'A suggested automation plan', 'No obligation to continue'].map((f) => (
                <li key={f} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[var(--sage)] shrink-0 mt-0.5" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
          <Link
            href="/contact-sales?plan=starter"
            className="mt-8 w-full h-[46px] inline-flex items-center justify-center rounded-full border border-[var(--line-strong)] text-[14px] font-medium text-[var(--ink)] hover:bg-[var(--paper)] transition-colors"
          >
            Start free
          </Link>
        </div>

        {/* Pro Featured with 14-tier Credit Dropdown */}
        <div className="rounded-[24px] bg-[var(--card)] border-2 border-[var(--brass)] shadow-[var(--shadow-lg)] p-8 flex flex-col justify-between relative">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[var(--brass)]">Pro</span>
              <span className="px-2.5 py-0.5 rounded-full bg-[var(--brass-soft)] text-[var(--brass)] text-[11px] font-semibold uppercase tracking-[0.06em]">
                Most Popular
              </span>
            </div>
            <div className="mt-3 flex items-baseline gap-1.5">
              <span className="font-serif-display text-[44px] leading-none text-[var(--ink)]">
                {tier.priceFormatted}
              </span>
              <span className="text-[14px] text-[var(--muted)]">/ month</span>
            </div>
            <p className="mt-3 text-[14.5px] text-[var(--muted)]">
              For teams running production n8n workflows, AI enrichment, and CRM syncs.
            </p>

            {/* Credit Tier Dropdown */}
            <div ref={ddRef} className="relative mt-5">
              <button
                type="button"
                aria-expanded={dropdownOpen}
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="w-full h-[50px] px-4 rounded-[12px] bg-[var(--paper)] border border-[var(--brass-border)] flex items-center justify-between text-[14.5px] font-medium text-[var(--ink)] hover:border-[var(--brass)] transition-colors cursor-pointer"
              >
                <span>{tier.label}</span>
                <ChevronDown className={`w-4 h-4 text-[var(--muted)] transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {dropdownOpen && (
                <div
                  role="listbox"
                  className="absolute left-0 right-0 top-full mt-1.5 max-h-[320px] overflow-y-auto rounded-[14px] bg-[var(--card)] border border-[var(--line-strong)] shadow-[var(--shadow-lg)] p-1.5 z-30 animate-nav-in"
                >
                  {CREDIT_TIERS.map((t, idx) => {
                    const selected = idx === selectedTierIdx;
                    return (
                      <button
                        key={t.credits}
                        type="button"
                        role="option"
                        aria-selected={selected}
                        onClick={() => {
                          setSelectedTierIdx(idx);
                          setDropdownOpen(false);
                        }}
                        className={`w-full px-3 py-2.5 rounded-[10px] flex items-center justify-between text-[13.5px] transition-colors cursor-pointer ${
                          selected
                            ? 'bg-[var(--brass-soft)] text-[var(--ink)] font-semibold'
                            : 'text-[var(--ink-2)] hover:bg-[var(--paper)]'
                        }`}
                      >
                        <span>{t.label}</span>
                        <span className="text-[var(--muted)]">{t.priceFormatted}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <ul className="mt-6 space-y-3 text-[14px] text-[var(--ink-2)]">
              {[
                `${tier.credits.toLocaleString()} workflow credits / mo`,
                '30+ native SaaS & database connectors',
                'Idempotency, retries & Postgres audit logs',
                'Dedicated Slack alerting & priority support',
              ].map((f) => (
                <li key={f} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[var(--brass)] shrink-0 mt-0.5" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>

          <Link
            href={`/contact-sales?plan=pro&credits=${tier.credits}`}
            className="mt-8 w-full h-[46px] inline-flex items-center justify-center rounded-full bg-[var(--ink)] text-[var(--paper)] text-[14px] font-medium hover:bg-[var(--ink-2)] transition-colors"
          >
            Get started with Pro
          </Link>
        </div>

        {/* Enterprise */}
        <div className="rounded-[24px] bg-[var(--dark-surface)] text-[var(--dark-ink)] p-8 flex flex-col justify-between">
          <div>
            <div className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[var(--brass-bright)]">
              Enterprise
            </div>
            <div className="mt-3 font-serif-display text-[44px] leading-none">Custom</div>
            <p className="mt-3 text-[14.5px] text-[var(--dark-muted)]">
              Self-hosted n8n clusters, agreed support terms, and hands-on workflow engineering.
            </p>
            <ul className="mt-6 space-y-3 text-[14px] text-[var(--dark-ink)]">
              {[
                'Unlimited volume & custom rate limits',
                'Self-hosted or VPC-isolated deployment',
                'Custom n8n node & API development',
                'Support terms agreed in writing',
              ].map((f) => (
                <li key={f} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[var(--brass-bright)] shrink-0 mt-0.5" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
          <Link
            href="/contact-sales?plan=enterprise"
            className="mt-8 w-full h-[46px] inline-flex items-center justify-center rounded-full bg-[var(--brass)] text-[var(--paper)] text-[14px] font-medium hover:bg-[var(--brass-bright)] transition-colors"
          >
            Contact Sales
          </Link>
        </div>
      </div>

      {/* FAQ Disclosures */}
      <div className="mt-24 max-w-[780px] mx-auto">
        <h2 className="text-[clamp(28px,3.5vw,40px)] text-center text-[var(--ink)] mb-10">
          Frequently asked questions
        </h2>
        <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
          {PRICING_FAQS.map((faq) => (
            <details key={faq.q} className="group py-5">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none text-[17px] font-medium text-[var(--ink)]">
                <span>{faq.q}</span>
                <ChevronDown className="w-4 h-4 text-[var(--muted)] transition-transform duration-200 group-open:rotate-180 shrink-0" />
              </summary>
              <p className="mt-3 text-[15px] leading-relaxed text-[var(--muted)] pr-8">
                {faq.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </>
  );
}
