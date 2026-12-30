'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight, Star } from 'lucide-react';

const PROMPT_CHIPS: { label: string; prompt: string }[] = [
  { label: 'Chase invoices', prompt: 'Chase late invoices every week and send polite reminders via Gmail & Slack.' },
  { label: 'Answer leads', prompt: 'Qualify inbound leads against BANT criteria in <3s and sync to HubSpot.' },
  { label: 'Client reports', prompt: 'Pull Meta Ads, Google Ads, and Stripe metrics into a Monday morning brief.' },
  { label: 'Watch ad spend', prompt: 'Monitor daily ad spend anomalies and pause underperforming campaigns automatically.' },
  { label: 'Get reviews', prompt: 'Send automated review requests after completed orders and log feedback in Notion.' },
  { label: 'Find customers', prompt: 'Enrich target accounts with Apollo.io and draft personalized outreach sequences.' },
  { label: 'Plan social posts', prompt: 'Turn weekly product updates and blog posts into scheduled social drafts.' },
  { label: 'Track competitors', prompt: 'Watch competitor pricing and changelog pages weekly and post diffs to Slack.' },
  { label: 'Update my CRM', prompt: 'Extract call notes and action items from meetings and update HubSpot deal stages.' },
  { label: 'Call follow-ups', prompt: 'Convert discovery call notes into a 3-tier proposal and follow-up email.' },
];

export function PromptComposer() {
  const router = useRouter();
  const [prompt, setPrompt] = useState('');
  const [activeChip, setActiveChip] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const value = prompt.trim() || 'Chase late invoices every week.';
    router.push(`/contact-sales?workflow=${encodeURIComponent(value)}`);
  };

  const handleChipClick = (chip: { label: string; prompt: string }) => {
    setActiveChip(chip.label);
    setPrompt(chip.prompt);
  };

  return (
    <div className="w-full max-w-[820px] mx-auto">
      {/* Warm Brass / Gold Gradient Outer Card */}
      <div
        className="rounded-[24px] p-5 sm:p-7 border border-[rgba(184,117,47,0.28)] shadow-[0_20px_50px_rgba(26,26,22,0.08)]"
        style={{
          background:
            'linear-gradient(135deg, #efe2c8 0%, #e5c998 48%, #d7af6e 100%)',
        }}
      >
        {/* White Inner Composer Box */}
        <form
          onSubmit={handleSubmit}
          className="relative rounded-[18px] bg-white p-5 sm:p-6 shadow-[0_2px_10px_rgba(26,26,22,0.05)] min-h-[138px] flex flex-col justify-between text-left"
        >
          <label htmlFor="hero-workflow-prompt" className="sr-only">
            Describe the workflow you want to automate
          </label>
          <textarea
            id="hero-workflow-prompt"
            rows={2}
            value={prompt}
            onChange={(e) => {
              setPrompt(e.target.value);
              if (activeChip) setActiveChip(null);
            }}
            placeholder="Chase late invoices every week."
            className="w-full resize-none bg-transparent text-[15.5px] sm:text-[16px] text-[var(--ink)] placeholder:text-[var(--muted)] focus:outline-none leading-relaxed pr-4"
          />

          <div className="mt-3 flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 h-[40px] px-5 rounded-full bg-[var(--ink)] text-[var(--paper)] text-[13.5px] font-medium hover:bg-[var(--ink-2)] transition-colors cursor-pointer"
            >
              Try for free <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </form>

        {/* Two-Row Centered White Pill Chips */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2 max-w-[700px] mx-auto">
          {PROMPT_CHIPS.map((chip) => {
            const isSelected = activeChip === chip.label;
            return (
              <button
                key={chip.label}
                type="button"
                onClick={() => handleChipClick(chip)}
                className={`h-[34px] px-4 rounded-full text-[13px] font-medium transition-all cursor-pointer shadow-[0_1px_2px_rgba(26,26,22,0.06)] ${
                  isSelected
                    ? 'bg-[var(--ink)] text-[var(--paper)]'
                    : 'bg-white/95 text-[var(--ink)] hover:bg-white hover:-translate-y-0.5'
                }`}
              >
                {chip.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Micro Trust & Rating Strip */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-[12.5px] text-[var(--ink-2)]">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--brass)]" />
          <span className="font-medium">$50 in free credits</span>
        </span>
        <span className="text-[var(--muted)]">•</span>
        <span className="font-medium">Set up in 2 minutes</span>
        <span className="inline-flex items-center gap-1 ml-1">
          <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#e0523c] text-white text-[10px] font-bold leading-none">
            G
          </span>
          <span className="inline-flex items-center gap-0.5 text-[var(--brass-bright)]" aria-label="4.9 out of 5 stars">
            {[0, 1, 2, 3, 4].map((i) => (
              <Star key={i} className="w-3.5 h-3.5 fill-current" />
            ))}
          </span>
          <span className="text-[12px] text-[var(--muted)] ml-0.5">4.9 stars</span>
        </span>
      </div>
    </div>
  );
}
