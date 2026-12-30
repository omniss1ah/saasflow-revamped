'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight } from 'lucide-react';

export function CtaBanner() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Enter a valid work email address.');
      return;
    }
    setError('');
    router.push(`/contact-sales?email=${encodeURIComponent(trimmed)}`);
  };

  return (
    <section className="py-20 sm:py-24 bg-[var(--paper-deep)] border-t border-[var(--line)]">
      <div className="wrap">
        <div className="rounded-[28px] bg-[var(--dark-surface)] text-[var(--dark-ink)] p-8 sm:p-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-[540px]">
            <span className="inline-block text-[12px] font-semibold uppercase tracking-[0.1em] text-[var(--brass-bright)] mb-3">
              Start a project
            </span>
            <h2 className="text-[clamp(30px,4vw,46px)] leading-[1.06] tracking-[-0.02em]">
              Tell us where the work slows down.
            </h2>
            <p className="mt-3 text-[16px] text-[var(--dark-muted)]">
              We&apos;ll map the friction, design the n8n architecture, and ship a system that keeps moving.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="w-full lg:w-auto lg:min-w-[420px]">
            <div className="flex flex-col sm:flex-row gap-2.5">
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError('');
                }}
                placeholder="you@company.com"
                aria-label="Work email"
                className="flex-1 h-[48px] px-5 rounded-full bg-[var(--card)] text-[var(--ink)] placeholder:text-[var(--muted)] text-[15px] focus:outline-2 focus:outline-[var(--brass-bright)]"
              />
              <button
                type="submit"
                className="h-[48px] px-6 rounded-full bg-[var(--brass)] hover:bg-[var(--brass-bright)] text-[var(--paper)] font-medium text-[15px] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer shrink-0"
              >
                Talk to SaaSFlow <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            {error && (
              <p className="mt-2 text-[13px] text-[#f4a296] pl-2" role="alert">
                {error}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
