import React from 'react';
import Link from 'next/link';
import { BrandMark } from './BrandMark';
import { FOOTER_COLUMNS } from '@/data/navigation';

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--line)] bg-[var(--paper)] pt-16 pb-12">
      <div className="wrap">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 pb-14 border-b border-[var(--line)]">
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block">
              <BrandMark />
            </Link>
            <p className="mt-4 max-w-[280px] text-[14.5px] leading-relaxed text-[var(--muted)]">
              Practical n8n workflow automation and AI employees that connect your tools, remove repetitive steps, and deliver outcomes.
            </p>
            <p className="mt-4 text-[12.5px] font-medium text-[var(--ink-2)]">
              Automation that keeps its promises.
            </p>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="font-sans text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--muted)] mb-4">
                {col.title}
              </h3>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-[14px] text-[var(--ink-2)] hover:text-[var(--ink)] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13px] text-[var(--muted)]">
          <div className="flex flex-wrap items-center gap-5">
            <span>© {new Date().getFullYear()} SaaSFlow Studio</span>
            <Link href="/privacy" className="hover:text-[var(--ink)] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="hover:text-[var(--ink)] transition-colors">
              Terms of Service
            </Link>
            <Link href="/security" className="hover:text-[var(--ink)] transition-colors">
              Trust &amp; Security
            </Link>
            <Link href="/sitemap" className="hover:text-[var(--ink)] transition-colors">
              Sitemap
            </Link>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/contact-sales" className="hover:text-[var(--ink)] transition-colors">
              Contact
            </Link>
            <Link href="/blog" className="hover:text-[var(--ink)] transition-colors">
              Blog
            </Link>
            <Link href="/changelog" className="hover:text-[var(--ink)] transition-colors">
              Changelog
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
