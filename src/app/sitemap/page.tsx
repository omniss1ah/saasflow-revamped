import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { HIRE_ROLES } from '@/data/navigation';
import { INTEGRATIONS } from '@/data/integrations';
import { BLOG_POSTS } from '@/data/blog';
import { CASE_STUDIES } from '@/data/caseStudies';

export const metadata: Metadata = { title: 'Sitemap' };

export default function SitemapHtmlPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--paper)]">
      <SiteHeader variant="site" />
      <main className="flex-1 pt-[128px] pb-20">
        <div className="wrap-narrow">
          <h1 className="text-[44px] text-[var(--ink)] mb-10">Sitemap</h1>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-[14px]">
            <div>
              <h2 className="font-sans text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--brass)] mb-3">
                Core Pages
              </h2>
              <ul className="space-y-2 text-[var(--ink-2)]">
                {[
                  ['/', 'Home'],
                  ['/product', 'Product'],
                  ['/pricing', 'Pricing'],
                  ['/enterprise', 'Enterprise'],
                  ['/saasflow-vs-zapier', 'SaaSFlow vs Zapier'],
                  ['/saasflow-vs-make', 'SaaSFlow vs Make'],
                  ['/security', 'Security'],
                  ['/contact-sales', 'Contact Sales'],
                  ['/changelog', 'Changelog'],
                  ['/chrome-extension', 'Chrome Extension'],
                  ['/engineering', 'Engineering Blog'],
                  ['/creators', 'Creators'],
                  ['/careers', 'Careers'],
                  ['/privacy', 'Privacy Policy'],
                  ['/terms-of-service', 'Terms of Service'],
                ].map(([href, label]) => (
                  <li key={href}><Link href={href} className="hover:text-[var(--ink)]">{label}</Link></li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-sans text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--brass)] mb-3">
                Hire Roles ({HIRE_ROLES.length})
              </h2>
              <ul className="space-y-2 text-[var(--ink-2)]">
                {HIRE_ROLES.map((r) => (
                  <li key={r.slug}><Link href={`/hire/${r.slug}`} className="hover:text-[var(--ink)]">{r.label}</Link></li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-sans text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--brass)] mb-3">
                Integrations, Blog &amp; Case Studies
              </h2>
              <ul className="space-y-2 text-[var(--ink-2)]">
                <li><Link href="/integrations" className="font-medium hover:text-[var(--ink)]">All Integrations ({INTEGRATIONS.length})</Link></li>
                <li><Link href="/blog" className="font-medium hover:text-[var(--ink)]">All Blog Posts ({BLOG_POSTS.length})</Link></li>
                {CASE_STUDIES.map((cs) => (
                  <li key={cs.slug}><Link href={`/case-study/${cs.slug}`} className="hover:text-[var(--ink)]">{cs.company}</Link></li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
