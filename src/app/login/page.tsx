'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { BrandMark } from '@/components/BrandMark';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSent(true);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[var(--paper)] px-4">
      <div className="w-full max-w-[420px] rounded-[24px] bg-[var(--card)] border border-[var(--line)] shadow-[var(--shadow-md)] p-8">
        <Link href="/" className="inline-block mb-6">
          <BrandMark />
        </Link>
        {sent ? (
          <div>
            <h1 className="text-[28px] text-[var(--ink)]">Check your inbox</h1>
            <p className="mt-2 text-[14.5px] text-[var(--muted)]">
              We sent a sign-in link to <strong className="text-[var(--ink)]">{email}</strong> (demo mode).
            </p>
            <Link href="/" className="mt-6 inline-block text-[14px] font-medium text-[var(--brass)]">
              ← Return to home
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <h1 className="text-[28px] text-[var(--ink)]">Sign in to SaaSFlow</h1>
            <p className="mt-2 text-[14.5px] text-[var(--muted)]">
              Access your workflow runs, live tools, and execution logs.
            </p>
            <label htmlFor="login-email" className="block mt-6 text-[13.5px] font-medium text-[var(--ink)]">
              Work email
            </label>
            <input
              id="login-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="mt-2 w-full h-[48px] px-4 rounded-[12px] bg-white border border-[var(--line-strong)] text-[15px] focus:outline-none focus:border-[var(--brass)]"
            />
            <button
              type="submit"
              className="mt-5 w-full h-[46px] rounded-full bg-[var(--ink)] text-[var(--paper)] text-[14.5px] font-medium hover:bg-[var(--ink-2)] cursor-pointer"
            >
              Continue with email
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
