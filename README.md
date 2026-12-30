# SaaSFlow Revamped

A clean Next.js (App Router) + TypeScript + Tailwind CSS rebuild inspired by Lindy.ai's layout, component architecture, motion, and interactive flows—rebranded for **SaaSFlow** (n8n Workflow Automation Studio) while preserving SaaSFlow's warm cream/parchment/ink/brass color tone (`#f2ede4`, `#e7dfd0`, `#1a1a16`, `#b8752f`).

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy environment variables:
   ```bash
   cp .env.example .env.local
   ```
3. Run development server:
   ```bash
   npm run dev
   ```
4. Build and run production server:
   ```bash
   npm run build
   npm run start
   ```

## Environment Variables

See `.env.example`:
- `NEXT_PUBLIC_SITE_URL`: Canonical base URL for metadata and `sitemap.xml` (defaults to `http://localhost:3000`).
- `CONTACT_WEBHOOK_URL`: Optional external webhook URL; defaults to the built-in Next.js Route Handler at `/api/contact-sales`.

## Project Structure

- `src/app/` — App Router pages (`/` Home, `/product`, `/hire`, `/hire/[slug]`, `/pricing`, `/integrations`, `/integrations/[slug]`, `/blog`, `/blog-category/[slug]`, `/blog/[slug]`, `/case-studies`, `/case-study/[slug]`, `/contact-sales`, `/enterprise`, `/security`, `/changelog`, `/engineering`, `/chrome-extension`, `/app-builder`, `/ai-email-writer`, `/lindy-vs-superhuman`, `/lindy-vs-fyxer`, `/solutions/[slug]`, `/creators`, `/careers`, `/login`, `/privacy`, `/terms-of-service`, `/sitemap`, `sitemap.xml`, and `/api/contact-sales`)
- `src/components/` — Shared layout (`SiteHeader`, `SiteFooter`, `BrandMark`, `CtaBanner`) and interactive components (`PromptComposer`, `RoleSwitcher`, `PricingInteractive`, `IntegrationsDirectory`, `ContactWizard`, `Reveal`)
- `src/data/` — Typed mock data modules (`navigation.ts`, `roles.ts`, `integrations.ts`, `pricing.ts`, `blog.ts`, `caseStudies.ts`, `liveTools.ts`)
- `src/styles/theme.css` — Design tokens (colors, spacing, radii, shadows, easing)
- `docs/` — Reverse-engineering evidence (`RECON.md`, `DESIGN_TOKENS.md`, `COMPONENTS.md`, `MOTION.md`, `BEHAVIOUR.md`, `QA.md`, and `docs/reference/` screenshots)

## Deployment

Deploy directly to Vercel, Netlify, or any Node.js host (`npm run build && npm run start`).
