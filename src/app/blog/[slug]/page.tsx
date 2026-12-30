import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { CtaBanner } from '@/components/CtaBanner';
import { BLOG_POSTS } from '@/data/blog';

export async function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  return { title: post?.title || 'Blog Post', description: post?.excerpt };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug) ;
  if (!post) notFound();

  return (
    <div className="min-h-screen flex flex-col bg-[var(--paper)]">
      <SiteHeader variant="site" />
      <main className="flex-1 pt-[128px] pb-20">
        <article className="wrap-narrow max-w-[760px]">
          <Link href="/blog" className="inline-flex items-center gap-1.5 text-[14px] text-[var(--muted)] hover:text-[var(--ink)] mb-8">
            <ArrowLeft className="w-4 h-4" /> Back to blog
          </Link>

          <div className="flex items-center gap-3 text-[13px] text-[var(--muted)] mb-3">
            <span className="font-semibold uppercase tracking-[0.06em] text-[var(--brass)]">{post.categoryLabel}</span>
            <span>•</span>
            <span>{post.date}</span>
            <span>•</span>
            <span>{post.readTime}</span>
          </div>

          <h1 className="text-[clamp(32px,4.5vw,52px)] leading-[1.08] tracking-[-0.025em] text-[var(--ink)]">
            {post.title}
          </h1>
          <p className="mt-4 text-[18px] text-[var(--muted)] leading-relaxed">{post.excerpt}</p>
          <div className="mt-4 text-[13.5px] font-medium text-[var(--ink-2)]">By {post.author}</div>

          <div className="mt-10 pt-8 border-t border-[var(--line)] space-y-5 text-[16.5px] leading-[1.75] text-[var(--ink-2)]">
            {post.body.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </article>
      </main>
      <CtaBanner />
      <SiteFooter />
    </div>
  );
}
