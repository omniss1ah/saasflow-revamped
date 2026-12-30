import type { MetadataRoute } from 'next';
import { HIRE_ROLES } from '@/data/navigation';
import { INTEGRATIONS } from '@/data/integrations';
import { BLOG_CATEGORIES, BLOG_POSTS } from '@/data/blog';
import { CASE_STUDIES } from '@/data/caseStudies';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  const staticRoutes = [
    '',
    '/product',
    '/hire',
    '/pricing',
    '/enterprise',
    '/security',
    '/contact-sales',
    '/integrations',
    '/case-studies',
    '/blog',
    '/engineering',
    '/changelog',
    '/chrome-extension',
    '/app-builder',
    '/ai-email-writer',
    '/saasflow-vs-zapier',
    '/saasflow-vs-make',
    '/creators',
    '/careers',
    '/solutions/meetings',
    '/solutions/meeting-notes',
    '/privacy',
    '/terms-of-service',
    '/sitemap',
  ];

  return [
    ...staticRoutes.map((r) => ({ url: `${base}${r}`, lastModified: new Date() })),
    ...HIRE_ROLES.map((r) => ({ url: `${base}/hire/${r.slug}`, lastModified: new Date() })),
    ...INTEGRATIONS.map((i) => ({ url: `${base}/integrations/${i.slug}`, lastModified: new Date() })),
    ...BLOG_CATEGORIES.map((c) => ({ url: `${base}/blog-category/${c.slug}`, lastModified: new Date() })),
    ...BLOG_POSTS.map((p) => ({ url: `${base}/blog/${p.slug}`, lastModified: new Date() })),
    ...CASE_STUDIES.map((cs) => ({ url: `${base}/case-study/${cs.slug}`, lastModified: new Date() })),
  ];
}
