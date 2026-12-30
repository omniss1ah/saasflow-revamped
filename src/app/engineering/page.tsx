import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import { BrandMark } from '@/components/BrandMark';
import { BLOG_POSTS } from '@/data/blog';

export const metadata: Metadata = {
  title: 'Engineering Blog',
  description: 'Deep dives on n8n reliability, retries, and production AI workflow engineering.',
};

export default function EngineeringBlogPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--paper)]">
      {/* Minimal custom header matching Lindy /engineering layout */}
      <header className="border-b border-[var(--line)] py-5">
        <div className="wrap-narrow flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/"><BrandMark /></Link>
            <span className="text-[13px] font-medium text-[var(--muted)]">/ Engineering</span>
          </div>
          <nav className="flex items-center gap-5 text-[14px]">
            <Link href="/product" className="text-[var(--ink-2)] hover:text-[var(--ink)]">Product</Link>
            <Link href="/blog" className="text-[var(--ink-2)] hover:text-[var(--ink)]">All articles</Link>
            <Link href="/contact-sales" className="text-[var(--brass)] font-medium">Contact</Link>
          </nav>
        </div>
      </header>

      <main className="flex-1 py-16">
        <div className="wrap-narrow max-w-[820px]">
          <h1 className="text-[clamp(36px,5vw,56px)] leading-[1.06] tracking-[-0.025em] text-[var(--ink)]">
            SaaSFlow Engineering
          </h1>
          <p className="mt-3 text-[17px] text-[var(--muted)] mb-12">
            Notes on deterministic n8n orchestration, PostgreSQL auditability, and structured LLM pipelines.
          </p>

          <div className="space-y-6">
            {BLOG_POSTS.filter((p) => p.category === 'ai-agents' || p.category === 'ai-tools').map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="block rounded-[20px] bg-[var(--card)] border border-[var(--line)] p-7 hover:border-[var(--brass)] transition-colors"
              >
                <div className="text-[12px] text-[var(--muted)] mb-2">{post.date} • {post.readTime}</div>
                <h2 className="text-[24px] text-[var(--ink)]">{post.title}</h2>
                <p className="mt-2 text-[15px] text-[var(--muted)]">{post.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </main>

      <footer className="border-t border-[var(--line)] py-8 text-[13px] text-[var(--muted)]">
        <div className="wrap-narrow flex items-center justify-between">
          <span>© {new Date().getFullYear()} SaaSFlow Engineering</span>
          <Link href="/" className="hover:text-[var(--ink)]">Back to SaaSFlow →</Link>
        </div>
      </footer>
    </div>
  );
}
