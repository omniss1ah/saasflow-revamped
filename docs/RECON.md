# Phase 1 Reconnaissance — `https://www.lindy.ai/`

**Target:** `https://www.lindy.ai/`  
**Collected:** 2026-12-30  
**Method:** Automated Playwright (headless Chrome) DOM, stylesheet, font, network, and route inspection + `robots.txt` & `sitemap.xml` audit. All values below are directly measured unless marked `INFERRED` or `ESTIMATED`.

---

## 1. Route Inventory (Grouped by Template)

### 1.1 `sitemap.xml` Summary
- **Endpoint:** `https://www.lindy.ai/sitemap.xml` (HTTP `200`)
- **Total indexed URLs:** `1,780`
- **`robots.txt` rules:** Disallows paginated query variants (`/integrations?*_page=*`, `/pairs?*_page=*`, `/skills?*_page=*`) and `/archive/`, `/d/`.

| Template Group | Sitemap Count | Nav/Footer-Only Count | Representative Route(s) |
|---|---:|---:|---|
| Home (`/`) | 1 | 0 | `/` |
| Product (`/product`) | 0 | 1 | `/product` |
| Hire Hub (`/hire`) | 0 | 1 | `/hire` |
| Hire Role Detail (`/hire/*`) | 0 | 17 | `/hire/media-buyer`, `/hire/account-manager`, `/hire/executive-assistant`, etc. |
| Pricing (`/pricing`) | 1 | 0 | `/pricing` |
| Enterprise (`/enterprise`) | 1 | 0 | `/enterprise` |
| Security (`/security`) | 1 | 0 | `/security` |
| Contact Sales (`/contact-sales`) | 1 | 0 | `/contact-sales` |
| Integrations Hub (`/integrations`) | 1 | 0 | `/integrations` |
| Integration Detail (`/integrations/*`) | 1,434 | 0 | `/integrations/slack`, `/integrations/0codekit`, `/integrations/15five`, etc. |
| Case Studies Hub (`/case-studies`) | 1 | 0 | `/case-studies` |
| Case Study Detail (`/case-study/*`) | 12 | 0 | `/case-study/ankor`, `/case-study/blackbird`, `/case-study/claude`, etc. |
| Blog Hub (`/blog`) | 1 | 0 | `/blog` |
| Blog Post (`/blog/*`) | 310 | 0 | `/blog/ai-agent-architecture`, `/blog/lindy-vs-viktor`, etc. |
| Blog Category (`/blog-category/*`) | 4 | 0 | `/blog-category/ai-agents`, `/blog-category/ai-automation`, `/blog-category/ai-productivity`, `/blog-category/ai-tools` |
| Engineering Blog (`/engineering`) | 0 | 1 | `/engineering` |
| Changelog (`/changelog`) | 1 | 0 | `/changelog` |
| Chrome Extension (`/chrome-extension`) | 1 | 0 | `/chrome-extension` |
| Solutions (`/solutions/*`) | 2 | 0 | `/solutions/meetings`, `/solutions/meeting-notes` |
| App Builder (`/app-builder`) | 1 | 0 | `/app-builder` |
| AI Email Writer (`/ai-email-writer`) | 1 | 0 | `/ai-email-writer` |
| Competitor Comparisons (`/lindy-vs-*`) | 2 | 0 | `/lindy-vs-superhuman`, `/lindy-vs-fyxer` |
| Creators (`/creators`) | 0 | 1 | `/creators` |
| Careers (`/careers`) | 1 | 0 | `/careers` |
| Legal (`/privacy`, `/terms-of-service`) | 2 | 0 | `/privacy`, `/terms-of-service` |
| HTML Sitemap (`/sitemap`) | 1 | 0 | `/sitemap` |
| **Total** | **1,780** | **21** | **1,801 known routes** (plus external `docs.lindy.ai`, `trust.lindy.ai`, `chat.lindy.ai`, `partners.dub.co/lindy/affiliate`) |

> [!NOTE]
> `21` internal routes linked from the global `<header>` / `<footer>` are **not** present in `sitemap.xml`: `/product`, `/hire`, all `17` `/hire/*` role pages, `/engineering`, and `/creators`.

### 1.2 Representative Route Verification (28 Checked Routes)
All 28 representative routes returned **HTTP `200`** with no redirects.

| Route | HTTP | `<title>` | Header | Footer | Scroll Height (1440px) |
|---|---:|---|---:|---:|---:|
| `/` | 200 | `Lindy: Hire an AI Employee That Gets Work Done` | Yes (35 links) | Yes (34 links, `data-astro-cid-jo6i4kqk`) | 10,130 px |
| `/product` | 200 | `Product: everything Lindy can do \| Lindy` | Yes (34 links, `data-astro-cid-nen7h5rs`) | Yes (34 links, `data-astro-cid-jo6i4kqk`) | 11,005 px |
| `/hire` | 200 | `Hire Lindy: AI teammates for every role \| Lindy` | Yes (34 links, `data-astro-cid-nen7h5rs`) | Yes (34 links, `data-astro-cid-jo6i4kqk`) | 6,093 px |
| `/hire/media-buyer` | 200 | `AI Media Buyer for Meta and Google Ads \| Lindy` | Yes (34 links, `data-astro-cid-nen7h5rs`) | Yes (34 links, `data-astro-cid-jo6i4kqk`) | 6,588 px |
| `/pricing` | 200 | `Pricing - Lindy` | Yes (34 links, `data-astro-cid-nen7h5rs`) | Yes (34 links, `data-astro-cid-jo6i4kqk`) | 5,908 px |
| `/enterprise` | 200 | `Lindy Enterprise` | Yes (34 links, `data-astro-cid-nen7h5rs`) | Yes (34 links, `data-astro-cid-jo6i4kqk`) | 9,043 px |
| `/security` | 200 | `Enterprise Security & Compliance - Lindy` | Yes (34 links, `data-astro-cid-nen7h5rs`) | Yes (34 links, `data-astro-cid-jo6i4kqk`) | 5,509 px |
| `/contact-sales` | 200 | `Contact Sales - Lindy` | **No** (0 links) | Yes (34 links, `data-astro-cid-jo6i4kqk`) | 1,670 px |
| `/integrations` | 200 | `Explore All Integrations - Lindy` | Yes (34 links, `data-astro-cid-nen7h5rs`) | Yes (34 links, `data-astro-cid-jo6i4kqk`) | 6,452 px |
| `/integrations/slack` | 200 | `Slack Integration - AI Employee for Slack \| Lindy` | Yes (34 links, `data-astro-cid-nen7h5rs`) | Yes (34 links, `data-astro-cid-jo6i4kqk`) | 5,938 px |
| `/case-studies` | 200 | `Case Studies - Lindy` | Yes (34 links, `data-astro-cid-nen7h5rs`) | Yes (34 links, `data-astro-cid-jo6i4kqk`) | 3,808 px |
| `/case-study/ankor` | 200 | `Ankor built a 30-agent AI workforce with Lindy — customer story` | Yes (34 links, `data-astro-cid-nen7h5rs`) | Yes (34 links, `data-astro-cid-jo6i4kqk`) | 5,682 px |
| `/blog` | 200 | `Lindy Blog - Sales, Marketing and Business Guides for the AI Age` | Yes (35 links, `data-astro-cid-ax2fi2r6`) | Yes (34 links, `data-astro-cid-jo6i4kqk`) | 17,553 px |
| `/blog/ai-agent-architecture` | 200 | `AI Agent Architecture: 7 Components and 5 Core Patterns` | Yes (35 links, `data-astro-cid-ax2fi2r6`) | Yes (34 links, `data-astro-cid-jo6i4kqk`) | 16,783 px |
| `/blog-category/ai-agents` | 200 | `AI Agents Articles, Guides & Comparisons \| Lindy Blog` | Yes (35 links, `data-astro-cid-ax2fi2r6`) | Yes (34 links, `data-astro-cid-jo6i4kqk`) | 5,815 px |
| `/engineering` | 200 | `Lindy Engineering: how we build an AI employee that does real work` | **Custom** (5 links) | **Custom** (2 links) | 2,044 px |
| `/changelog` | 200 | `What’s new in Lindy` | Yes (34 links, `data-astro-cid-nen7h5rs`) | Yes (34 links, `data-astro-cid-jo6i4kqk`) | 18,276 px |
| `/chrome-extension` | 200 | `Lindy Chrome Extension` | Yes (34 links, `data-astro-cid-nen7h5rs`) | Yes (34 links, `data-astro-cid-jo6i4kqk`) | 6,170 px |
| `/solutions/meetings` | 200 | `AI Meeting Recorder - Lindy` | Yes (34 links, `data-astro-cid-nen7h5rs`) | Yes (34 links, `data-astro-cid-jo6i4kqk`) | 10,315 px |
| `/app-builder` | 200 | `Lindy Build` | Yes (34 links, `data-astro-cid-nen7h5rs`) | Yes (34 links, `data-astro-cid-jo6i4kqk`) | 4,076 px |
| `/ai-email-writer` | 200 | `AI Email Writer: Write Emails in Your Voice with AI - Lindy` | Yes (34 links, `data-astro-cid-nen7h5rs`) | Yes (34 links, `data-astro-cid-jo6i4kqk`) | 19,648 px |
| `/lindy-vs-superhuman` | 200 | `Lindy vs. Superhuman` | Yes (34 links, `data-astro-cid-nen7h5rs`) | Yes (34 links, `data-astro-cid-jo6i4kqk`) | 12,045 px |
| `/lindy-vs-fyxer` | 200 | `Lindy vs. Fyxer \| The AI Assistant That Goes Beyond Email` | Yes (34 links, `data-astro-cid-nen7h5rs`) | Yes (34 links, `data-astro-cid-jo6i4kqk`) | 12,147 px |
| `/creators` | 200 | `Lindy Creator Program — Post the receipt, earn Lindy credits` | Yes (34 links, `data-astro-cid-nen7h5rs`) | Yes (34 links, `data-astro-cid-jo6i4kqk`) | 8,166 px |
| `/careers` | 200 | `Careers - Lindy` | Yes (34 links, `data-astro-cid-nen7h5rs`) | Yes (34 links, `data-astro-cid-jo6i4kqk`) | 9,002 px |
| `/privacy` | 200 | `Privacy Notice - Lindy` | Yes (34 links, `data-astro-cid-nen7h5rs`) | Yes (34 links, `data-astro-cid-jo6i4kqk`) | 15,064 px |
| `/terms-of-service` | 200 | `Terms of Service - Lindy` | Yes (34 links, `data-astro-cid-nen7h5rs`) | Yes (34 links, `data-astro-cid-jo6i4kqk`) | 25,057 px |
| `/sitemap` | 200 | `Sitemap - Lindy` | Yes (34 links, `data-astro-cid-nen7h5rs`) | Yes (34 links, `data-astro-cid-jo6i4kqk`) | 22,897 px |

**Header / Footer Sharing Summary:**
- **26 of 28 routes** share the full marketing `<header>` (34–35 links) and `<footer>` (`data-astro-cid-jo6i4kqk`, 34 links).
- **`/contact-sales`** omits `<header>` entirely (`hasHeader: false`) while keeping the shared `<footer>`.
- **`/engineering`** uses a minimal custom `<header>` (5 links: `/engineering`, `/careers`, `/`, `https://chat.lindy.ai/signup`) and minimal custom `<footer>` (2 links: `/careers`, `https://x.com/getlindy`).

---

## 2. Tech Stack, CSS, Animations, Fonts, CMS & Third-Party Services

### 2.1 Framework
- **Astro** (static/edge-rendered HTML + vanilla ES module scripts; zero client UI framework islands).
  - **Evidence:**
    - Scoped Astro component attributes (`data-astro-cid-jo6i4kqk`, `data-astro-cid-kz2j4cpw`, `data-astro-cid-nen7h5rs`, `data-astro-cid-ax2fi2r6`) on DOM elements (`80` of `1,033` elements on `/`).
    - `<astro-island>` count: `0`.
    - Astro-compiled module scripts (`<script type="module" src="/_sherpa/assets/generated/...">`):
      - `HomeSimple.astro_astro_type_script_index_0_lang.B_NaaG2G.js`
      - `JobsHeroPanel.astro_astro_type_script_index_0_lang.nf0hGkGp.js`
      - `Footer.astro_astro_type_script_index_0_lang.D8cYR4XX.js`
      - `_variant_.astro_astro_type_script_index_0_lang.CHUnve8K.js`
      - (Also `Jobs.astro_astro_type_script_index_0_lang.CdQVXBDz.js` observed in earlier homepage run).
    - No `Webflow`, `__NEXT_DATA__`, `jQuery`, `React`, or `Vue` globals.

### 2.2 CMS, Experimentation & Hosting
- **Sherpa (`withsherpa.ai`)** CMS / edge experimentation platform, fronted by **Cloudflare** Workers & CDN.
  - **Evidence:**
    - Response headers on `/`:
      - `server: cloudflare`, `cf-ray: a721547e1ab5b258-DAC`, `server-timing: cfEdge;dur=1,cfOrigin;dur=0,cfWorker;dur=281`
      - `x-sherpa-delivery-method: upstream`
      - `x-sherpa-edge-version: 098a3c64-1ac0-438b-b614-9bc8c6e4196a`
      - `x-sherpa-website-deployment: 7af224e5-9305-446a-8994-8e28dbdc890c`
      - `x-sherpa-request-id: 83150c9a-0dcf-4eed-a843-0fcc3638b146`
    - All generated/static assets served from `/_sherpa/assets/generated/...`, `/_sherpa/assets/static/...`, and `/_sherpa/images/...`.
    - Sherpa analytics & A/B testing runtime: `https://www.withsherpa.ai/websites/d8fed214-41cf-4111-9aab-a045aaa50316/analytics.js?sherpa_analytics_version=3` + inline `<script type="application/json">` payload (`websiteId`, `configRevision: 374`, `visitorId`, `exposures`), plus inline experiment variant flags (`window.__jhpVariant = "home_simple_v2"`, `data-product-nav="control"`).

### 2.3 CSS Architecture
- **Hand-authored Vanilla CSS + CSS Custom Properties + Astro Scoped CSS** (no Tailwind CSS, no Bootstrap, no CSS-in-JS).
  - **Evidence:**
    - `8` inline `<style>` tags on `/` (no `--tw-*` or `@layer` Tailwind signatures):
      - Style #1 (`74,050` chars, `571` rules): `:root` design tokens (`--cream: #FCFAF5`, `--ink: #0F1E2E`, `--ink-2: #2E3B4...`, `--muted`, `--line`, `--gold-1`, `--gold-2`, `--blue`, `--night`, `--moon`, `--serif`, `--sans`, `--wrap`, `--gut`, `--lift`, `--sec-y`, `--head-gap`, `--h2`, `--h3`, `--lead`, `--body`).
      - Style #4 (`37,684` chars, `347` rules): `@font-face` declarations, interactive showcase scenes, and keyframes.
      - Style #7 (`5,261` chars, `35` rules): `.jhp` (`JobsHeroPanel`) styles.
      - Style #5 (`2,781` chars, `28` rules): `.phone` / `.phones` showcase styles.
      - Style #2 (`1,662` chars, `7` rules): metric-adjusted fallback `@font-face` declarations.
    - `1` external Astro-bundled stylesheet: `/_sherpa/assets/generated/Footer.B4lkvZST.css` (`32` rules, using modern range media queries `@media (width <= 991px)` and `@media (width <= 600px)`).

### 2.4 Animations
- **Pure CSS `@keyframes` + CSS transitions + Vanilla JS** (zero GSAP, Lenis, Lottie, Framer Motion, Swiper, Splide, or Three.js).
  - **Evidence:**
    - `12` CSS `@keyframes` declared in inline `<style>` tags on `/`:
      - Style #1: `ping`, `hint`, `lw`, `navIn`
      - Style #4: `scIn`, `scPop`, `scSpin`, `scDot`, `ring`, `talk`, `click`, `blink`
    - `document.getAnimations()` on `/` at rest reports `talk` actively running on `div.talk`.
    - Includes `@media (prefers-reduced-motion: reduce)` rules in both primary `<style>` blocks.

### 2.5 Fonts
Self-hosted `.woff2` files preloaded in `<head>` and declared with `font-display: block`, paired with metric-adjusted local fallback `@font-face` rules:
- **`STK Bureau Serif`** (weight `400` normal & italic):
  - `/_sherpa/assets/static/portfolio-v4/fonts/bureau-book.woff2` (preloaded)
  - `/_sherpa/assets/static/portfolio-v4/fonts/bureau-book-italic.woff2`
  - Fallback: `"Bureau Fallback"` (`Times New Roman` / `Liberation Serif`, `size-adjust: 111.31%`–`113.46%`)
- **`Inter`** (variable weight `300 700` normal):
  - `/_sherpa/assets/static/portfolio-v4/fonts/inter-core.woff2` (preloaded)
  - `/_sherpa/assets/static/portfolio-v4/fonts/inter-ext.woff2`
  - `/_sherpa/assets/static/portfolio-v4/fonts/inter-latin.woff2`
  - Fallback: `"Inter Fallback"` (`Arial` / `Liberation Sans` / `Roboto`, `size-adjust: 106.99%` / `101.33%`) and `"Manrope Fallback"` (`size-adjust: 101.46%`).

### 2.6 Third-Party Services
| Service | Purpose | Exact Evidence |
|---|---|---|
| **Sherpa Analytics** | CMS & A/B experiment telemetry | `https://www.withsherpa.ai/websites/d8fed214-41cf-4111-9aab-a045aaa50316/analytics.js?sherpa_analytics_version=3` |
| **PostHog** (self-hosted proxy) | Product analytics, feature flags, surveys | `https://chat.lindy.ai/road/static/array.js`, `dead-clicks-autocapture.js`, `conversations.js`, `surveys.js`, `phc_K8se15sFuhibQ0jQ2zBq5EGkq6xzC2mQVwEjE8aB8CS`, `window.posthog = true` |
| **Cookiebot** | Consent management (CMP) | `https://consent.cookiebot.com/uc.js?cbid=8820608e-667d-45eb-b294-05f4fe11883c&implementation=gtm&consentmode-dataredaction=dynamic` |
| **Google Tag Manager** | Tag orchestration | `https://www.googletagmanager.com/gtm.js?id=GTM-MQKMRBWD` (`window.dataLayer = true`) |
| **Google Analytics 4 & Google Ads** | Analytics & conversion tracking | `G-CB2T2NPD0J`, `GT-TBNR2BP`, `AW-11349265587` (`doubleclick.net` / `google-analytics.com`) |
| **HubSpot** | Marketing analytics, banners, collected forms | `https://js-na2.hs-scripts.com/242600346.js`, `hs-analytics.net`, `hs-banner.com`, `hscollectedforms.net` (Portal ID `242600346`) |
| **Microsoft Clarity** | Session replay & heatmaps | `https://www.clarity.ms/tag/wmoqq8bamj?ref=gtm`, `scripts.clarity.ms/0.8.78/clarity.js`, `j.clarity.ms/collect` |
| **Cloudflare Web Analytics / RUM** | Edge performance telemetry | `https://static.cloudflareinsights.com/beacon.min.js/...`, `/cdn-cgi/rum` |
| **Dub** | Referral / affiliate attribution | `https://www.dubcdn.com/analytics/script.js` (`data-domains='{"refer":"try.lindy.ai"}'`) |
| **Reddit Pixel** | Paid social attribution | `https://www.redditstatic.com/ads/pixel.js?pixel_id=a2_is0bcqbr45f8` |
| **X (Twitter) Pixel** | Paid social attribution | `https://static.ads-twitter.com/uwt.js` |

---

## 3. Reference Screenshots (`docs/reference/`)

Full-page screenshots captured at `375`, `768`, `1024`, `1440`, and `1920` px widths (`height: 900`, slow-scrolled to trigger lazy content, then scrolled back to `0,0`) for the 7 core templates (`35` files total in `e:\dev\rebel-mama\projects\saasflow-revamped\docs\reference\`):

| Template | Route | 375px | 768px | 1024px | 1440px | 1920px |
|---|---|---|---|---|---|---|
| `home` | `/` | `home-375.png` (360×13,833, 1,897 KB) | `home-768.png` (753×11,122, 2,981 KB) | `home-1024.png` (1,009×12,040, 4,461 KB) | `home-1440.png` (1,425×11,387, 5,362 KB) | `home-1920.png` (1,905×11,401, 6,523 KB) |
| `product` | `/product` | `product-375.png` (375×17,614, 1,158 KB) | `product-768.png` (768×13,812, 1,395 KB) | `product-1024.png` (1,024×11,016, 1,276 KB) | `product-1440.png` (1,440×11,005, 1,348 KB) | `product-1920.png` (1,920×11,021, 1,376 KB) |
| `pricing` | `/pricing` | `pricing-375.png` (375×9,621, 675 KB) | `pricing-768.png` (768×7,251, 650 KB) | `pricing-1024.png` (1,024×5,590, 675 KB) | `pricing-1440.png` (1,440×5,908, 751 KB) | `pricing-1920.png` (1,920×5,929, 762 KB) |
| `hire` | `/hire` | `hire-375.png` (375×7,216, 671 KB) | `hire-768.png` (768×8,375, 1,147 KB) | `hire-1024.png` (1,024×6,110, 1,110 KB) | `hire-1440.png` (1,440×6,093, 1,175 KB) | `hire-1920.png` (1,920×6,093, 1,209 KB) |
| `integrations` | `/integrations` | `integrations-375.png` (375×14,197, 998 KB) | `integrations-768.png` (768×8,305, 1,166 KB) | `integrations-1024.png` (1,024×6,654, 1,126 KB) | `integrations-1440.png` (1,440×6,452, 1,110 KB) | `integrations-1920.png` (1,920×6,452, 1,140 KB) |
| `blog` | `/blog` | `blog-375.png` (375×45,578, 4,891 KB) | `blog-768.png` (768×24,991, 4,356 KB) | `blog-1024.png` (1,024×16,882, 3,645 KB) | `blog-1440.png` (1,440×17,553, 4,003 KB) | `blog-1920.png` (1,920×17,553, 4,082 KB) |
| `contact-sales` | `/contact-sales` | `contact-sales-375.png` (375×3,372, 232 KB) | `contact-sales-768.png` (768×2,418, 252 KB) | `contact-sales-1024.png` (1,024×1,594, 276 KB) | `contact-sales-1440.png` (1,440×1,670, 302 KB) | `contact-sales-1920.png` (1,920×1,670, 314 KB) |
