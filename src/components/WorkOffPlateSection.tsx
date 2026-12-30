'use client';

import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Mail, Database, BarChart3, Sparkles } from 'lucide-react';

type ScenarioId = 'new-lead' | 'overdue-invoice' | 'client-report';

interface ScenarioStep {
  id: string;
  kind: 'trigger' | 'check' | 'dots' | 'time' | 'outgoing' | 'incoming' | 'success' | 'action';
  at: number;
  off?: number;
  app?: string;
  appBadgeColor?: string;
  title?: string;
  subtitle?: string;
  time?: string;
  text?: string;
}

interface Scenario {
  id: ScenarioId;
  label: string;
  steps: ScenarioStep[];
}

// Exact measured timeline from Lindy.ai: 0 -> 900 -> 1700(dots off at 2600) -> 2600 -> 3900 -> 4700 -> 5400 -> 6100
const SCENARIOS: Scenario[] = [
  {
    id: 'new-lead',
    label: 'New lead',
    steps: [
      {
        id: 'nl-1',
        kind: 'trigger',
        at: 0,
        app: 'New inquiry',
        appBadgeColor: '#2a66ff',
        time: '9:41 PM',
        title: "Hi! We're a 40-person agency. What does pricing look like?",
        subtitle: 'Jordan Fuentes · Brightline',
      },
      { id: 'nl-2', kind: 'check', at: 900, app: 'Apollo', appBadgeColor: '#b8752f', text: 'Looked up Brightline · 40 people, on HubSpot' },
      { id: 'nl-dots', kind: 'dots', at: 1700, off: 2600 },
      { id: 'nl-3', kind: 'time', at: 2600, time: '9:43 PM' },
      {
        id: 'nl-4',
        kind: 'outgoing',
        at: 2600,
        text: "Hi Jordan! Pricing for teams your size is below. Free Thursday at 2 to talk?",
      },
      { id: 'nl-5', kind: 'incoming', at: 3900, text: 'Thursday at 2 works!' },
      { id: 'nl-6', kind: 'success', at: 4700, text: 'Call booked · Thu 2:00 PM' },
      { id: 'nl-7', kind: 'action', at: 5400, app: 'HubSpot', appBadgeColor: '#e86f3a', text: 'Deal created in HubSpot · $12K' },
      { id: 'nl-8', kind: 'action', at: 6100, app: 'SaaSFlow', appBadgeColor: '#1a1a16', text: 'Prep brief sent to you before the call' },
    ],
  },
  {
    id: 'overdue-invoice',
    label: 'Overdue invoice',
    steps: [
      {
        id: 'oi-1',
        kind: 'trigger',
        at: 0,
        app: 'Overdue invoice',
        appBadgeColor: '#2ca01c',
        time: 'Mon 9:00 AM',
        title: 'Invoice #1042 · $4,200 · 14 days late',
        subtitle: 'Dana Price · Acme Co',
      },
      { id: 'oi-2', kind: 'check', at: 900, app: 'QuickBooks', appBadgeColor: '#2ca01c', text: 'Checked QuickBooks · still unpaid' },
      { id: 'oi-dots', kind: 'dots', at: 1700, off: 2600 },
      { id: 'oi-3', kind: 'time', at: 2600, time: '9:01 AM' },
      {
        id: 'oi-4',
        kind: 'outgoing',
        at: 2600,
        text: "Hi Dana, a friendly reminder that invoice #1042 is now two weeks late. Here's the link to pay.",
      },
      { id: 'oi-5', kind: 'incoming', at: 3900, text: 'So sorry! Paying today.' },
      { id: 'oi-6', kind: 'success', at: 4700, text: 'Payment received · $4,200' },
      { id: 'oi-7', kind: 'action', at: 5400, app: 'QuickBooks', appBadgeColor: '#2ca01c', text: 'Marked paid in QuickBooks' },
      { id: 'oi-8', kind: 'action', at: 6100, app: 'Gmail', appBadgeColor: '#d9483b', text: 'Thank-you note sent to Dana' },
    ],
  },
  {
    id: 'client-report',
    label: 'Client report',
    steps: [
      {
        id: 'cr-1',
        kind: 'trigger',
        at: 0,
        app: 'Weekly client report',
        appBadgeColor: '#7c8798',
        time: 'Fri 7:00 AM',
        title: 'Brightline · week of Dec 1',
        subtitle: 'Due to Sam Lee this morning',
      },
      { id: 'cr-2', kind: 'check', at: 900, app: 'Postgres', appBadgeColor: '#1a1a16', text: 'Pulled Google Ads and Meta numbers' },
      { id: 'cr-dots', kind: 'dots', at: 1700, off: 2600 },
      { id: 'cr-3', kind: 'time', at: 2600, time: '7:04 AM' },
      {
        id: 'cr-4',
        kind: 'outgoing',
        at: 2600,
        text: "Hi Sam, this week's report is attached: leads up 18%, cost per lead down 6%.",
      },
      { id: 'cr-5', kind: 'incoming', at: 3900, text: 'Love it, thanks!' },
      { id: 'cr-6', kind: 'success', at: 4700, text: 'Report sent · Brightline' },
      { id: 'cr-7', kind: 'action', at: 5400, app: 'HubSpot', appBadgeColor: '#e86f3a', text: 'Logged in HubSpot' },
      { id: 'cr-8', kind: 'action', at: 6100, app: 'SaaSFlow', appBadgeColor: '#1a1a16', text: "Next week's report scheduled" },
    ],
  },
];

function StepIcon({ app, color }: { app?: string; color?: string }) {
  const bg = color || 'var(--ink)';
  if (app?.toLowerCase().includes('gmail')) {
    return (
      <span className="w-5 h-5 rounded-full flex items-center justify-center text-white shrink-0" style={{ backgroundColor: bg }}>
        <Mail className="w-3 h-3" />
      </span>
    );
  }
  if (app?.toLowerCase().includes('postgres')) {
    return (
      <span className="w-5 h-5 rounded-full flex items-center justify-center text-white shrink-0" style={{ backgroundColor: bg }}>
        <Database className="w-3 h-3" />
      </span>
    );
  }
  if (app?.toLowerCase().includes('report')) {
    return (
      <span className="w-5 h-5 rounded-full flex items-center justify-center text-white shrink-0" style={{ backgroundColor: bg }}>
        <BarChart3 className="w-3 h-3" />
      </span>
    );
  }
  return (
    <span
      className="w-5 h-5 rounded-full flex items-center justify-center text-white text-[10px] font-bold shrink-0"
      style={{ backgroundColor: bg }}
    >
      {(app || 'S').slice(0, 2).toLowerCase()}
    </span>
  );
}

export function WorkOffPlateSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeId, setActiveId] = useState<ScenarioId>('overdue-invoice');
  const [elapsedMs, setElapsedMs] = useState<number>(0);
  const [inView, setInView] = useState(true);
  const [paused, setPaused] = useState(false);

  const activeScenario = SCENARIOS.find((s) => s.id === activeId) ?? SCENARIOS[1];
  const SCENE_END_MS = 6100;

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Respect prefers-reduced-motion
  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setElapsedMs(SCENE_END_MS);
    }
  }, []);

  // Exact clock-driven timeline (0 -> 6100ms, then hold & cycle)
  useEffect(() => {
    if (!inView) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    if (elapsedMs < SCENE_END_MS) {
      const startTime = performance.now() - elapsedMs;
      let rafId = 0;
      const tick = (now: number) => {
        const next = Math.min(SCENE_END_MS, now - startTime);
        setElapsedMs(next);
        if (next < SCENE_END_MS) {
          rafId = requestAnimationFrame(tick);
        }
      };
      rafId = requestAnimationFrame(tick);
      return () => cancelAnimationFrame(rafId);
    }

    if (paused) return;
    const nextTimer = setTimeout(() => {
      const idx = SCENARIOS.findIndex((s) => s.id === activeId);
      const next = SCENARIOS[(idx + 1) % SCENARIOS.length];
      setActiveId(next.id);
      setElapsedMs(0);
    }, 2600);
    return () => clearTimeout(nextTimer);
  }, [inView, paused, elapsedMs >= SCENE_END_MS, activeId]);

  const handleSelectScenario = (id: ScenarioId) => {
    setActiveId(id);
    setElapsedMs(0);
    setInView(true);
  };

  return (
    <section ref={sectionRef} className="py-[var(--sec-y)]">
      <div className="wrap">
        <div className="text-center max-w-[660px] mx-auto mb-12">
          <h2 className="text-[clamp(36px,4.8vw,58px)] leading-[1.06] tracking-[-0.025em] text-[var(--ink)]">
            I take work off your plate.
          </h2>
          <p className="mt-4 text-[16px] sm:text-[17px] leading-relaxed text-[var(--muted)] max-w-[520px] mx-auto">
            I answer every lead in minutes, follow up on everything and keep your work moving, so you get your time back.
          </p>
        </div>

        {/* Warm Golden-Hour Horizon Stage */}
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="relative mx-auto max-w-[960px] rounded-[24px] py-10 px-5 sm:py-12 sm:px-10 overflow-hidden border border-[var(--line)] shadow-[var(--shadow-md)]"
          style={{
            background:
              'radial-gradient(ellipse 55% 48% at 14% 52%, rgba(246, 189, 86, 0.92) 0%, rgba(242, 174, 92, 0.45) 45%, rgba(242, 174, 92, 0) 75%), radial-gradient(ellipse 60% 45% at 85% 28%, rgba(226, 178, 188, 0.72) 0%, rgba(226, 178, 188, 0) 70%), linear-gradient(180deg, #d7cddb 0%, #eac9b0 38%, #c9a67d 62%, #8e867c 100%)',
          }}
        >
          {/* 3-Tab Pill Switcher */}
          <div className="flex justify-center mb-6">
            <div
              role="tablist"
              aria-label="Workflow examples"
              className="inline-flex items-center gap-1 p-1 rounded-full bg-white/90 backdrop-blur-md border border-white/60 shadow-[var(--shadow-sm)]"
            >
              {SCENARIOS.map((s) => {
                const active = s.id === activeId;
                return (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleSelectScenario(s.id)}
                    className={`px-4 py-1.5 rounded-full text-[13px] font-medium transition-all cursor-pointer ${
                      active
                        ? 'bg-[var(--ink)] text-[var(--paper)] shadow-xs'
                        : 'text-[var(--ink-2)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {s.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Fixed-Height Animated Phone / Workflow Card (fits all steps cleanly with zero clipping) */}
          <div className="mx-auto max-w-[392px] h-[515px] rounded-[24px] bg-[rgba(250,248,243,0.95)] backdrop-blur-md border border-white/80 shadow-[0_24px_60px_rgba(26,26,22,0.18)] p-3.5 flex flex-col gap-2">
            {activeScenario.steps.map((step) => {
              const isOn = elapsedMs >= step.at;
              const isOff = step.off !== undefined && elapsedMs >= step.off;
              if (!isOn || isOff) return null;

              if (step.kind === 'trigger') {
                return (
                  <div
                    key={step.id}
                    style={{ animation: 'scIn 0.45s cubic-bezier(0.2, 0.7, 0.2, 1) both' }}
                    className="rounded-[14px] bg-white border border-[var(--line)] p-3 shadow-[0_2px_6px_rgba(26,26,22,0.04)]"
                  >
                    <div className="flex items-center justify-between gap-2 text-[11.5px]">
                      <span className="inline-flex items-center gap-2 font-medium text-[var(--ink)]">
                        <StepIcon app={step.app} color={step.appBadgeColor} />
                        {step.app}
                      </span>
                      <span className="text-[var(--muted)]">{step.time}</span>
                    </div>
                    <div className="mt-1.5 text-[14px] font-medium text-[var(--ink)] leading-snug">{step.title}</div>
                    <div className="mt-0.5 text-[11.5px] text-[var(--muted)]">{step.subtitle}</div>
                  </div>
                );
              }

              if (step.kind === 'check' || step.kind === 'action') {
                return (
                  <div
                    key={step.id}
                    style={{ animation: 'scIn 0.45s cubic-bezier(0.2, 0.7, 0.2, 1) both' }}
                    className="rounded-[11px] bg-white border border-[var(--line)] px-3 py-2 flex items-center gap-2.5 text-[12.5px] text-[var(--ink-2)] shadow-[0_1px_3px_rgba(26,26,22,0.03)]"
                  >
                    <StepIcon app={step.app} color={step.appBadgeColor} />
                    <span>{step.text}</span>
                  </div>
                );
              }

              if (step.kind === 'dots') {
                return (
                  <div
                    key={step.id}
                    style={{ animation: 'scPop 0.35s cubic-bezier(0.3, 1.4, 0.5, 1) both' }}
                    className="flex justify-end pt-0.5"
                  >
                    <div className="inline-flex items-center gap-1.5 rounded-[14px] rounded-br-[4px] bg-[var(--ink)] px-3.5 py-2.5 shadow-sm">
                      <i className="sc-dot w-[5px] h-[5px] rounded-full bg-[var(--paper)] block" style={{ animationDelay: '0s' }} />
                      <i className="sc-dot w-[5px] h-[5px] rounded-full bg-[var(--paper)] block" style={{ animationDelay: '0.15s' }} />
                      <i className="sc-dot w-[5px] h-[5px] rounded-full bg-[var(--paper)] block" style={{ animationDelay: '0.3s' }} />
                    </div>
                  </div>
                );
              }

              if (step.kind === 'time') {
                return (
                  <div
                    key={step.id}
                    style={{ animation: 'scIn 0.45s cubic-bezier(0.2, 0.7, 0.2, 1) both' }}
                    className="text-center text-[10.5px] font-medium text-[var(--muted)] py-0.5"
                  >
                    {step.time}
                  </div>
                );
              }

              if (step.kind === 'outgoing') {
                return (
                  <div
                    key={step.id}
                    style={{ animation: 'scPop 0.4s cubic-bezier(0.3, 1.4, 0.5, 1) both' }}
                    className="flex flex-col items-end"
                  >
                    <div className="max-w-[85%] rounded-[14px] rounded-br-[4px] bg-[var(--ink)] text-[var(--paper)] px-3.5 py-2.5 text-[12.5px] leading-relaxed shadow-sm">
                      {step.text}
                    </div>
                    <span className="mt-1 inline-flex items-center gap-1 text-[10.5px] text-[var(--muted)] pr-1">
                      <Sparkles className="w-2.5 h-2.5 text-[var(--brass)]" /> Sent with SaaSFlow
                    </span>
                  </div>
                );
              }

              if (step.kind === 'incoming') {
                return (
                  <div
                    key={step.id}
                    style={{ animation: 'scPop 0.4s cubic-bezier(0.3, 1.4, 0.5, 1) both' }}
                    className="flex justify-start"
                  >
                    <div className="max-w-[78%] rounded-[14px] rounded-bl-[4px] bg-white border border-[var(--line)] text-[var(--ink)] px-3.5 py-2 text-[12.5px] shadow-xs">
                      {step.text}
                    </div>
                  </div>
                );
              }

              if (step.kind === 'success') {
                return (
                  <div
                    key={step.id}
                    style={{ animation: 'scPop 0.4s cubic-bezier(0.3, 1.4, 0.5, 1) both' }}
                    className="rounded-[11px] bg-[#e6f3ea] border border-[#b9dfc4] px-3 py-2 flex items-center gap-2.5 text-[12.5px] font-medium text-[#1f5c34]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#2ca01c] shrink-0" />
                    <span>{step.text}</span>
                  </div>
                );
              }

              return null;
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
