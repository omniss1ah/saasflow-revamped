import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'standalone',
  // Hostinger web hosting: its old glibc rules out Turbopack (hence --webpack in package.json),
  // and its thread limit crashes the build with one worker per CPU.
  experimental: { cpus: 1 },
  // Tool pages of the previous site. Temporary (307), so the addresses can be reused later.
  async redirects() {
    const map: Record<string, string> = {
      '/products': '/product',
      '/crm-qualifier': '/case-study/lead-qualification-pipeline',
      '/job-search': '/case-study/job-search-aggregator',
      '/resume-builder': '/case-study/ai-resume-tailoring',
      '/proposal-generator': '/case-study/ai-proposal-generator',
      '/cold-outsource': '/hire/sales-development-rep',
      '/cold-outreach': '/hire/sales-development-rep',
      '/fiverr-report': '/product',
    };
    return Object.entries(map).map(([source, destination]) => ({ source, destination, permanent: false }));
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
