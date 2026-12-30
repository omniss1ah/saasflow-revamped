'use client';

import React, { useEffect, useState } from 'react';
import { Volume2, Grid3X3, PhoneOff, Video, Check } from 'lucide-react';

function SlackLogo() {
  return (
    <svg viewBox="0 0 36 36" className="w-9 h-9" aria-hidden="true">
      <path d="M10.5 22a2.5 2.5 0 1 1-2.5-2.5h2.5V22zm1.25 0a2.5 2.5 0 0 1 5 0v6.25a2.5 2.5 0 0 1-5 0V22z" fill="#E01E5A" />
      <path d="M14.25 10.5a2.5 2.5 0 1 1 2.5-2.5v2.5h-2.5zm0 1.25a2.5 2.5 0 0 1 0 5H8a2.5 2.5 0 0 1 0-5h6.25z" fill="#36C5F0" />
      <path d="M25.75 14.25a2.5 2.5 0 1 1 2.5 2.5h-2.5v-2.5zm-1.25 0a2.5 2.5 0 0 1-5 0V8a2.5 2.5 0 0 1 5 0v6.25z" fill="#2EB67D" />
      <path d="M22 25.75a2.5 2.5 0 1 1-2.5 2.5v-2.5H22zm0-1.25a2.5 2.5 0 0 1 0-5h6.25a2.5 2.5 0 0 1 0 5H22z" fill="#ECB22E" />
    </svg>
  );
}

function TeamsLogo() {
  return (
    <svg viewBox="0 0 36 36" className="w-9 h-9" aria-hidden="true">
      <circle cx="25.5" cy="11.5" r="3" fill="#5059C9" />
      <path d="M22 16h6.5a2 2 0 0 1 2 2v6.5a4.5 4.5 0 0 1-9 0V18a2 2 0 0 1 .5-2z" fill="#5059C9" />
      <circle cx="18" cy="10.5" r="3.8" fill="#7B83EB" />
      <path d="M12.5 15.5h10a2.5 2.5 0 0 1 2.5 2.5v7.5a5.5 5.5 0 0 1-11 0V18a2.5 2.5 0 0 1-1.5-2.5z" fill="#7B83EB" />
      <rect x="6" y="12" width="13.5" height="13.5" rx="3" fill="#4B53BC" />
      <path d="M9.8 16h6v1.8h-2.1v5.7h-1.8v-5.7H9.8V16z" fill="#ffffff" />
    </svg>
  );
}

function MessagesLogo() {
  return (
    <svg viewBox="0 0 36 36" className="w-9 h-9" aria-hidden="true">
      <rect x="3" y="3" width="30" height="30" rx="8" fill="#34C759" />
      <path
        d="M18 9.5c-5.25 0-9.5 3.6-9.5 8.05 0 2.53 1.38 4.78 3.55 6.26-.2 1.2-.85 2.35-1.45 3.04 1.6-.15 3.2-.75 4.35-1.52.97.2 1.99.31 3.05.31 5.25 0 9.5-3.6 9.5-8.09S23.25 9.5 18 9.5z"
        fill="#ffffff"
      />
    </svg>
  );
}

function GmailLogo() {
  return (
    <svg viewBox="0 0 36 36" className="w-9 h-9" aria-hidden="true">
      <path d="M6 12.5V26a2 2 0 0 0 2 2h3.5V16.8L6 12.5z" fill="#4285F4" />
      <path d="M30 12.5V26a2 2 0 0 1-2 2h-3.5V16.8L30 12.5z" fill="#34A853" />
      <path d="M24.5 16.8V10l5.5-4.1A2 2 0 0 1 30 9.5v3l-5.5 4.3z" fill="#FBBC04" />
      <path d="M11.5 16.8V10L6 5.9A2 2 0 0 0 6 9.5v3l5.5 4.3z" fill="#C5221F" />
      <path d="M11.5 10v6.8L18 21.7l6.5-4.9V10L18 14.9 11.5 10z" fill="#EA4335" />
    </svg>
  );
}

function ChromeLogo() {
  return (
    <svg viewBox="0 0 36 36" className="w-9 h-9" aria-hidden="true">
      <circle cx="18" cy="18" r="13" fill="#4285F4" />
      <path d="M18 5a13 13 0 0 1 11.26 6.5H18a6.5 6.5 0 0 0-5.63 3.25L7.6 6.5A12.96 12.96 0 0 1 18 5z" fill="#EA4335" />
      <path d="M7.6 6.5l4.77 8.25A6.5 6.5 0 0 0 18 24.5l-4.5 6.2A13 13 0 0 1 7.6 6.5z" fill="#34A853" />
      <path d="M29.26 11.5A13 13 0 0 1 13.5 30.7l4.5-6.2a6.5 6.5 0 0 0 5.63-9.75l5.63-3.25z" fill="#FBBC04" />
      <circle cx="18" cy="18" r="6.5" fill="#ffffff" />
      <circle cx="18" cy="18" r="5" fill="#4285F4" />
    </svg>
  );
}

function PhoneLogo() {
  return (
    <svg viewBox="0 0 36 36" className="w-9 h-9" aria-hidden="true">
      <path
        d="M11.6 7.5c.6-.6 1.5-.6 2.1 0l2.8 2.8c.5.5.6 1.3.2 1.9l-1.5 2.2c-.3.5-.3 1.1.1 1.5l4.8 4.8c.4.4 1 .4 1.5.1l2.2-1.5c.6-.4 1.4-.3 1.9.2l2.8 2.8c.6.6.6 1.5 0 2.1l-1.7 1.7c-1.5 1.5-3.8 2-5.8 1.2-3.7-1.5-7.4-4.5-10.3-7.4-2.9-2.9-5.9-6.6-7.4-10.3-.8-2-.3-4.3 1.2-5.8l1.7-1.7z"
        fill="#34C759"
      />
    </svg>
  );
}

const APP_TILES = [
  { label: 'Slack', Logo: SlackLogo },
  { label: 'Microsoft Teams', Logo: TeamsLogo },
  { label: 'Messages', Logo: MessagesLogo },
  { label: 'Gmail', Logo: GmailLogo },
  { label: 'Web', Logo: ChromeLogo },
  { label: 'Phone', Logo: PhoneLogo },
];

export function ChannelsSection() {
  const [seconds, setSeconds] = useState(466); // starts at 07:46
  const [activeAppIdx, setActiveAppIdx] = useState(0);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const callTimer = setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);
    const appTimer = setInterval(() => {
      setActiveAppIdx((idx) => (idx + 1) % APP_TILES.length);
    }, 1150);
    return () => {
      clearInterval(callTimer);
      clearInterval(appTimer);
    };
  }, []);

  const mm = String(Math.floor(seconds / 60)).padStart(2, '0');
  const ss = String(seconds % 60).padStart(2, '0');

  return (
    <section className="py-[var(--sec-y)] border-t border-[var(--line)]">
      <div className="wrap">
        <div className="text-center max-w-[680px] mx-auto mb-12">
          <h2 className="text-[clamp(36px,4.8vw,58px)] leading-[1.04] tracking-[-0.025em] text-[var(--ink)]">
            Text, call or meet with me.
          </h2>
          <p className="mt-4 text-[16px] sm:text-[17px] text-[var(--muted)]">
            Reach me the way you reach the rest of your team.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Message me wherever you work (Exact App Logos + Continuous App Opening Animation) */}
          <div className="flex flex-col">
            <div
              className="h-[270px] rounded-[20px] p-6 flex items-center justify-center border border-[var(--line)] shadow-[var(--shadow-sm)]"
              style={{
                background: 'linear-gradient(155deg, #eaedf0 0%, #d3d8de 100%)',
              }}
            >
              <div className="grid grid-cols-3 gap-3.5">
                {APP_TILES.map((app, idx) => {
                  const Logo = app.Logo;
                  const isOpening = idx === activeAppIdx;
                  return (
                    <div
                      key={app.label}
                      title={app.label}
                      style={{
                        transitionTimingFunction: 'cubic-bezier(0.3, 1.4, 0.5, 1)',
                      }}
                      className={`w-[68px] h-[68px] rounded-[18px] bg-white flex items-center justify-center transition-all duration-350 ${
                        isOpening
                          ? 'scale-[1.12] shadow-[0_14px_28px_rgba(26,26,22,0.16)] ring-2 ring-[var(--brass)]/40 z-10'
                          : 'scale-100 shadow-[0_6px_16px_rgba(26,26,22,0.08)] opacity-92'
                      }`}
                    >
                      <Logo />
                    </div>
                  );
                })}
              </div>
            </div>
            <h3 className="mt-5 font-serif-display text-[23px] leading-snug text-[var(--ink)]">
              Message me wherever you work
            </h3>
            <p className="mt-2 text-[14.5px] leading-relaxed text-[var(--muted)]">
              Slack, Microsoft Teams, text, email or the web: reach me from wherever you are.
            </p>
          </div>

          {/* Card 2: I make and take calls */}
          <div className="flex flex-col">
            <div
              className="h-[270px] rounded-[20px] p-6 flex flex-col items-center justify-between text-white border border-white/10 shadow-[var(--shadow-sm)]"
              style={{
                background:
                  'radial-gradient(circle at 30% 20%, rgba(168, 160, 146, 0.35) 0%, rgba(168, 160, 146, 0) 55%), linear-gradient(160deg, #5c6369 0%, #2a2f35 100%)',
              }}
            >
              <div className="mt-1 flex flex-col items-center">
                <div className="w-14 h-14 rounded-full bg-[var(--paper)] text-[var(--ink)] flex items-center justify-center text-[18px] font-semibold shadow-md">
                  ^‿^
                </div>
                <div className="mt-3 text-[12px] tracking-[0.06em] text-white/75 font-mono tabular-nums">
                  {mm}:{ss}
                </div>
                <div className="mt-0.5 font-serif-display text-[26px] leading-tight text-white">
                  SaaSFlow
                </div>
              </div>

              <div className="flex items-center gap-3.5 mb-1">
                <span className="w-11 h-11 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center text-white/90">
                  <Volume2 className="w-4 h-4" />
                </span>
                <span className="w-11 h-11 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center text-white/90">
                  <Grid3X3 className="w-4 h-4" />
                </span>
                <span className="w-11 h-11 rounded-full bg-[#e54836] flex items-center justify-center text-white shadow-sm">
                  <PhoneOff className="w-4 h-4" />
                </span>
              </div>
            </div>
            <h3 className="mt-5 font-serif-display text-[23px] leading-snug text-[var(--ink)]">
              I make and take calls
            </h3>
            <p className="mt-2 text-[14.5px] leading-relaxed text-[var(--muted)]">
              I answer calls on my own number, take messages and book the meeting.
            </p>
          </div>

          {/* Card 3: I join your meetings */}
          <div className="flex flex-col">
            <div
              className="h-[270px] rounded-[20px] p-4 flex items-center justify-center border border-[var(--line)] shadow-[var(--shadow-sm)]"
              style={{
                background: 'linear-gradient(155deg, #e7e2d7 0%, #d4cec0 100%)',
              }}
            >
              <div className="w-full h-full rounded-[16px] bg-[#18212b] p-3 flex flex-col justify-between shadow-[0_14px_34px_rgba(26,26,22,0.22)] text-white">
                <div className="flex items-center gap-2 text-[11px] text-white/80 font-medium">
                  <span className="w-4 h-4 rounded-[4px] bg-[#2a66ff] flex items-center justify-center">
                    <Video className="w-2.5 h-2.5 text-white" />
                  </span>
                  <span>Client call · Q1 planning</span>
                </div>

                <div className="grid grid-cols-2 gap-2 my-2 flex-1">
                  <div className="rounded-[10px] bg-[#263241] p-2 flex flex-col justify-between relative overflow-hidden">
                    <div className="mx-auto mt-1 w-9 h-9 rounded-full bg-[#3a4b5f] text-white/90 text-[12px] font-semibold flex items-center justify-center">
                      CL
                    </div>
                    <span className="text-[10px] text-white/75">Client</span>
                  </div>
                  <div className="rounded-[10px] bg-[#212c38] p-2 flex flex-col justify-between relative">
                    <div className="mx-auto mt-1 w-9 h-9 rounded-full bg-[var(--paper)] text-[var(--ink)] text-[11px] font-semibold flex items-center justify-center">
                      ^‿^
                    </div>
                    <span className="text-[10px] text-white/75">SaaSFlow</span>
                  </div>
                </div>

                <div className="rounded-[10px] bg-white text-[var(--ink)] p-2.5 text-left">
                  <div className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-[#1f6234]">
                    <Check className="w-3 h-3 text-[#2ca01c]" /> Notes sent
                  </div>
                  <p className="mt-1 text-[11px] leading-snug text-[var(--ink-2)]">
                    Proposal by Friday, kickoff on Jan 6, weekly check-in on Tuesdays.
                  </p>
                </div>
              </div>
            </div>
            <h3 className="mt-5 font-serif-display text-[23px] leading-snug text-[var(--ink)]">
              I join your meetings
            </h3>
            <p className="mt-2 text-[14.5px] leading-relaxed text-[var(--muted)]">
              Invite me to a Zoom, Meet or Teams call. I take the notes and send the follow-up.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
