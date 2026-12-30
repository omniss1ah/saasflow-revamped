'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
import { BrandMark } from '@/components/BrandMark';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [ticketId, setTicketId] = useState<string | null>(null);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Enter a valid email address.');
      return;
    }
    setSubmitting(true);
    setError('');
    try {
      const res = await fetch('/api/contact-sales', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'portal-access',
          email: trimmed,
          name: 'Portal Access Request',
          company: '',
          teamSize: '',
          useCase: 'Requested workspace portal access from /login',
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || 'Unable to log your request.');
      } else {
        setTicketId(data.ticketId);
      }
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[var(--paper)] px-4">
      <div className="w-full max-w-[440px] rounded-[24px] bg-[var(--card)] border border-[var(--line)] shadow-[var(--shadow-md)] p-8">
        <Link href="/" className="inline-block mb-6">
          <BrandMark />
        </Link>
        {ticketId ? (
          <div>
            <CheckCircle2 className="w-8 h-8 text-[var(--sage)] mb-3" />
            <h1 className="text-[28px] text-[var(--ink)]">Access request logged</h1>
            <p className="mt-2 text-[14.5px] text-[var(--muted)]">
              Reference <strong className="text-[var(--ink)]">{ticketId}</strong> was saved for{' '}
              <strong className="text-[var(--ink)]">{email}</strong>. Client workspaces are provisioned individually; our team will follow up with your portal details.
            </p>
            <Link href="/" className="mt-6 inline-block text-[14px] font-medium text-[var(--brass)]">
              ← Return to home
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <h1 className="text-[28px] text-[var(--ink)]">Client Workspace Access</h1>
            <p className="mt-2 text-[14.5px] text-[var(--muted)]">
              Dedicated n8n &amp; SaaSFlow portals are provisioned per client. Enter your email to request your workspace link.
            </p>
            <label htmlFor="login-email" className="block mt-6 text-[13.5px] font-medium text-[var(--ink)]">
              Email address
            </label>
            <input
              id="login-email"
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError('');
              }}
              placeholder="you@company.com or you@gmail.com"
              className="mt-2 w-full h-[48px] px-4 rounded-[12px] bg-white border border-[var(--line-strong)] text-[15px] focus:outline-none focus:border-[var(--brass)]"
            />
            {error && (
              <p className="mt-2 text-[13px] text-[var(--error)]" role="alert">
                {error}
              </p>
            )}
            <button
              type="submit"
              disabled={submitting}
              className="mt-5 w-full h-[46px] rounded-full bg-[var(--ink)] text-[var(--paper)] text-[14.5px] font-medium hover:bg-[var(--ink-2)] cursor-pointer disabled:opacity-60"
            >
              {submitting ? 'Submitting...' : 'Request workspace access'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
