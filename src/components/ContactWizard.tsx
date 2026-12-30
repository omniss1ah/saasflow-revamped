'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { BrandMark } from './BrandMark';

export function ContactWizard() {
  const searchParams = useSearchParams();
  const initialEmail = searchParams.get('email') || '';
  const plan = searchParams.get('plan');
  const credits = searchParams.get('credits');
  const initialWorkflow =
    searchParams.get('workflow') || (plan ? `Interested in the ${plan} plan${credits ? ` (${credits} credits / month)` : ''}. ` : '');

  const [step, setStep] = useState(1);
  const [email, setEmail] = useState(initialEmail);
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [teamSize, setTeamSize] = useState('11-50');
  const [useCase, setUseCase] = useState(initialWorkflow);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [ticketId, setTicketId] = useState<string | null>(null);

  const validateStep1 = () => {
    const trimmed = email.trim().toLowerCase();
    if (!trimmed) {
      setError('Enter your email address.');
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Enter a valid email address.');
      return false;
    }
    setError('');
    return true;
  };

  const handleNext = () => {
    if (step === 1 && !validateStep1()) return;
    if (step === 2 && !name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (step === 3 && !company.trim()) {
      setError('Please enter your company or project name.');
      return;
    }
    setError('');
    setStep((s) => Math.min(5, s + 1));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const res = await fetch('/api/contact-sales', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'contact-sales', email, name, company, teamSize, useCase }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || 'Submission failed.');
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
    <div className="w-full max-w-[520px] mx-auto">
      <div className="flex items-center justify-between mb-10">
        <Link href="/" className="inline-block">
          <BrandMark />
        </Link>
        <Link href="/" className="text-[13.5px] text-[var(--muted)] hover:text-[var(--ink)]">
          Back to home
        </Link>
      </div>

      {ticketId ? (
        <div className="rounded-[24px] bg-[var(--card)] border border-[var(--line)] shadow-[var(--shadow-md)] p-8 text-center">
          <CheckCircle2 className="w-10 h-10 text-[var(--sage)] mx-auto mb-4" />
          <h1 className="text-[32px] text-[var(--ink)]">Request saved</h1>
          <p className="mt-3 text-[15.5px] text-[var(--muted)]">
            Reference <strong className="text-[var(--ink)]">{ticketId}</strong> has been saved for{' '}
            <strong className="text-[var(--ink)]">{email}</strong>. Our team will follow up shortly.
          </p>
          <Link
            href="/"
            className="mt-7 inline-flex items-center justify-center h-[44px] px-6 rounded-full bg-[var(--ink)] text-[var(--paper)] text-[14px] font-medium"
          >
            Return to SaaSFlow
          </Link>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          noValidate
          className="rounded-[24px] bg-[var(--card)] border border-[var(--line)] shadow-[var(--shadow-md)] p-7 sm:p-9"
        >
          <div className="flex items-center justify-between text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--brass)] mb-4">
            <span>Step {step} of 5</span>
            <div className="flex gap-1.5">
              {[1, 2, 3, 4, 5].map((n) => (
                <span
                  key={n}
                  className={`h-1.5 w-6 rounded-full ${n <= step ? 'bg-[var(--brass)]' : 'bg-[var(--line)]'}`}
                />
              ))}
            </div>
          </div>

          {step === 1 && (
            <fieldset>
              <legend className="font-serif-display text-[30px] leading-tight text-[var(--ink)]">
                Talk to SaaSFlow
              </legend>
              <p className="mt-2 text-[14.5px] text-[var(--muted)]">
                Enter your email (Gmail, Outlook, or company domain) so we can follow up on your workflow.
              </p>
              <label htmlFor="cs-email" className="block mt-6 text-[13.5px] font-medium text-[var(--ink)]">
                Email address
              </label>
              <input
                id="cs-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError('');
                }}
                placeholder="you@company.com or you@gmail.com"
                className={`mt-2 w-full h-[50px] px-4 rounded-[12px] bg-white border text-[15px] text-[var(--ink)] focus:outline-none ${
                  error ? 'border-[var(--error)]' : 'border-[var(--line-strong)] focus:border-[var(--brass)]'
                }`}
              />
            </fieldset>
          )}

          {step === 2 && (
            <fieldset>
              <legend className="font-serif-display text-[30px] leading-tight text-[var(--ink)]">
                What&apos;s your name?
              </legend>
              <label htmlFor="cs-name" className="block mt-6 text-[13.5px] font-medium text-[var(--ink)]">
                Full name
              </label>
              <input
                id="cs-name"
                type="text"
                value={name}
                maxLength={120}
                onChange={(e) => {
                  setName(e.target.value);
                  if (error) setError('');
                }}
                placeholder="Alex Rivera"
                className="mt-2 w-full h-[50px] px-4 rounded-[12px] bg-white border border-[var(--line-strong)] text-[15px] text-[var(--ink)] focus:outline-none focus:border-[var(--brass)]"
              />
            </fieldset>
          )}

          {step === 3 && (
            <fieldset>
              <legend className="font-serif-display text-[30px] leading-tight text-[var(--ink)]">
                Company or project
              </legend>
              <label htmlFor="cs-company" className="block mt-6 text-[13.5px] font-medium text-[var(--ink)]">
                Company / business name
              </label>
              <input
                id="cs-company"
                type="text"
                value={company}
                maxLength={160}
                onChange={(e) => {
                  setCompany(e.target.value);
                  if (error) setError('');
                }}
                placeholder="Acme Studio"
                className="mt-2 w-full h-[50px] px-4 rounded-[12px] bg-white border border-[var(--line-strong)] text-[15px] text-[var(--ink)] focus:outline-none focus:border-[var(--brass)]"
              />
            </fieldset>
          )}

          {step === 4 && (
            <fieldset>
              <legend className="font-serif-display text-[30px] leading-tight text-[var(--ink)]">
                Team size
              </legend>
              <div className="mt-5 grid grid-cols-2 gap-2.5">
                {['1-10', '11-50', '51-250', '250+'].map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setTeamSize(sz)}
                    className={`h-[48px] rounded-[12px] border text-[14.5px] font-medium cursor-pointer transition-colors ${
                      teamSize === sz
                        ? 'bg-[var(--ink)] text-[var(--paper)] border-[var(--ink)]'
                        : 'bg-white text-[var(--ink-2)] border-[var(--line)] hover:border-[var(--line-strong)]'
                    }`}
                  >
                    {sz} people
                  </button>
                ))}
              </div>
            </fieldset>
          )}

          {step === 5 && (
            <fieldset>
              <legend className="font-serif-display text-[30px] leading-tight text-[var(--ink)]">
                What slows your team down?
              </legend>
              <label htmlFor="cs-usecase" className="block mt-5 text-[13.5px] font-medium text-[var(--ink)]">
                Workflow goals
              </label>
              <textarea
                id="cs-usecase"
                rows={4}
                value={useCase}
                maxLength={3000}
                onChange={(e) => setUseCase(e.target.value)}
                placeholder="Describe the tools, triggers, and manual handoffs you want to automate..."
                className="mt-2 w-full p-4 rounded-[12px] bg-white border border-[var(--line-strong)] text-[15px] text-[var(--ink)] focus:outline-none focus:border-[var(--brass)]"
              />
            </fieldset>
          )}

          {error && (
            <p className="mt-3 text-[13.5px] text-[var(--error)]" role="alert">
              {error}
            </p>
          )}

          <div className="mt-7 flex items-center justify-between gap-3">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => {
                  setError('');
                  setStep((s) => s - 1);
                }}
                className="inline-flex items-center gap-1.5 h-[46px] px-4 rounded-full border border-[var(--line-strong)] text-[14px] font-medium text-[var(--ink)] cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" /> Back
              </button>
            ) : (
              <span />
            )}

            {step < 5 ? (
              <button
                key="btn-continue"
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 h-[46px] px-6 rounded-full bg-[var(--ink)] text-[var(--paper)] text-[14.5px] font-medium hover:bg-[var(--ink-2)] transition-colors cursor-pointer"
              >
                Continue <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                key="btn-submit"
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 h-[46px] px-6 rounded-full bg-[var(--brass)] hover:bg-[var(--brass-bright)] text-[var(--paper)] text-[14.5px] font-medium transition-colors cursor-pointer disabled:opacity-60"
              >
                {submitting ? 'Saving...' : 'Submit request'}
              </button>
            )}
          </div>
        </form>
      )}
    </div>
  );
}
