import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { CtaBanner } from '@/components/CtaBanner';
import { BLOG_CATEGORIES, BLOG_POSTS } from '@/data/blog';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Guides and architecture notes on n8n automation, AI agents, and operational workflows.',
};

export default function BlogIndexPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--paper)]">
      <SiteHeader variant="site" />
      <main className="flex-1 pt-[128px] pb-20">
        <div className="wrap-narrow">
          <div className="max-w-[680px] mb-10">
            <span className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[var(--brass)]">
              SaaSFlow Journal
            </span>
            <h1 className="mt-2 text-[clamp(38px,5vw,64px)] leading-[1.03] tracking-[-0.03em] text-[var(--ink)]">
              Field notes on <span className="italic">workflow systems.</span>
            </h1>
          </div>

          <div className="flex flex-wrap gap-2 mb-10">
            <Link
              href="/blog"
              className="px-4 py-2 rounded-full bg-[var(--ink)] text-[var(--paper)] text-[13.5px] font-medium"
            >
              All articles
            </Link>
            {BLOG_CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={`/blog-category/${cat.slug}`}
                className="px-4 py-2 rounded-full bg-[var(--card)] border border-[var(--line)] text-[13.5px] text-[var(--ink-2)] hover:border-[var(--line-strong)]"
              >
                {cat.label}
              </Link>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BLOG_POSTS.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group rounded-[20px] bg-[var(--card)] border border-[var(--line)] p-6 hover:border-[var(--line-strong)] hover:shadow-[var(--shadow-md)] transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-[12px] text-[var(--muted)] mb-3">
                    <span className="font-semibold uppercase tracking-[0.06em] text-[var(--brass)]">
                      {post.categoryLabel}
                    </span>
                    <span>{post.readTime}</span>
                  </div>
                  <h2 className="text-[22px] leading-snug text-[var(--ink)]">{post.title}</h2>
                  <p className="mt-2.5 text-[14.5px] leading-relaxed text-[var(--muted)]">{post.excerpt}</p>
                </div>
                <div className="mt-6 pt-3 border-t border-[var(--line)] flex items-center justify-between text-[13px] text-[var(--muted)]">
                  <span>{post.date}</span>
                  <span className="inline-flex items-center gap-1 font-medium text-[var(--ink)] group-hover:text-[var(--brass)]">
                    Read <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <CtaBanner />
      <SiteFooter />
    </div>
  );
}
