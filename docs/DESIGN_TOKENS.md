# Lindy.ai Design Tokens & Measured Design System

> **Source**: Live DOM, `getComputedStyle()`, `document.styleSheets`, inline `<style>` tags, and `document.fonts` extracted via headless Chrome (Playwright) on `https://www.lindy.ai/` (1440×900 desktop & 375×812 mobile) and `https://www.lindy.ai/pricing` (1440×900 desktop).
> All values below are directly measured; no values are guessed or fabricated.

---

## 1. Architecture & CSS Custom Properties

### Styling Architecture
- **No Tailwind CSS**: Neither `/` nor `/pricing` uses Tailwind utility classes. Styling is authored in custom semantic CSS.
- **Homepage (`/`)**: Uses 5 inline `<style>` blocks (largest inline stylesheet: `103,300` chars / `840` CSS rules; secondary inline block: `32,767` chars / `271` rules) plus 1 external Astro-generated stylesheet (`/_sherpa/assets/generated/Footer.B4lkvZST.css`, `32` rules).
- **Astro Scoped CSS**: Component-level scoping is present via Astro attributes `data-astro-cid-jo6i4kqk` (footer) and `data-astro-cid-kz2j4cpw`.
- **Pricing (`/pricing`)**: Uses Astro-generated external stylesheets (`global.EOBQgIfk.css`, `SiteLayout.J-3pkvUX.css`, `Footer.B4lkvZST.css`, `PricingSimple.CCy-uPD-.css`, `pricing.DKarwx8d.css`) alongside inline `<style>` blocks.

### `:root` Custom Properties — Homepage (`/`)

| Variable | Measured Value | Category |
|---|---|---|
| `--cream` | `#FCFAF5` | Page background |
| `--ink` | `#0F1E2E` | Primary text / dark surface |
| `--ink-2` | `#2E3B48` | Secondary text |
| `--muted` | `#645E57` | Muted text |
| `--line` | `rgba(15,30,46,.10)` | Hairline borders |
| `--gold-1` | `#F7B844` | Brand gold highlight |
| `--gold-2` | `#C68809` | Brand gold deep |
| `--blue` | `#1E63D6` | Brand / accent blue |
| `--night` | `#0F1E2E` | Dark surface |
| `--moon` | `#F3EEE4` | Light text on dark surface |
| `--serif` | `"STK Bureau Serif","Bureau Fallback",Georgia,serif` | Display / heading font |
| `--sans` | `"Inter","Inter Fallback",ui-sans-serif,system-ui,-apple-system,sans-serif` | Body / UI font |
| `--wrap` | `1280px` | Max container width |
| `--gut` | `clamp(16px,4vw,64px)` | Horizontal page gutter |
| `--sec-y` | `clamp(72px,7vw,104px)` *(expands to `clamp(104px,10vw,148px)` at `>=961px`)* | Section vertical padding |
| `--head-gap` | `48px` *(`56px` at `>=961px`)* | Header-to-content gap |
| `--h2` | `clamp(40px,4.8vw,69px)` | Fluid H2 scale |
| `--h3` | `clamp(26px,2.2vw,32px)` | Fluid H3 scale |
| `--lead` | `clamp(17px,1.35vw,19px)` | Fluid lead paragraph |
| `--body` | `15.5px` | Base body size token |
| `--lift` | `0 0 0 1px rgba(118,108,96,.10),0 1px 1px rgba(118,108,96,.07),0 2px 5px rgba(118,108,96,.05),0 14px 34px -10px rgba(80,60,30,.18),0 40px 80px -30px rgba(70,45,10,.32)` | Elevated card shadow |

### `:root` Custom Properties — Pricing (`/pricing`)

| Variable | Measured Value |
|---|---|
| `--cream` | `#fcf9f8` |
| `--ink` | `#0f1e2e` |
| `--muted` | `#63666a` |
| `--line` | `#e6e4e1` |
| `--blue` | `#2a66ff` |
| `--gold` | `#d29b2f` |
| `--gutter` | `clamp(16px,calc(13.037px + .925926vw),24px)` |
| `--section-space` | `clamp(64px,6.7vw,96px)` |
| `--font-body` | `"Inter","Inter Fallback",Arial,sans-serif` |

### Component-Scoped Custom Properties (`/`)
- `.scene:nth-child(2) .scene-art`: `--fb: #E9C26A`
- `.scene:nth-child(3) .scene-art`: `--fb: #F0B48A`
- `.scene:nth-child(4) .scene-art`: `--fb: #1A2A3C`
- `.promise:nth-child(1) .pr-frame`: `--tint: linear-gradient(160deg,#F6E7BF,#EED79B)`
- `.promise:nth-child(2) .pr-frame`: `--tint: linear-gradient(160deg,#F5DCC8,#EDC6A8)`
- `.promise:nth-child(3) .pr-frame`: `--tint: linear-gradient(160deg,#E6EEF6,#D3E1EE)`
- `.ctl-foot`: `--gutter: clamp(16px,calc(13.037037px + .925926vw),24px)`, `--blue: #2a66ff`
- `.site-footer[data-astro-cid-jo6i4kqk]`: `--footer-space: 48.75px`, `--footer-row-gap: 36.734px`, `--footer-font: 14.08px`
- `.minimal-footer[data-astro-cid-jo6i4kqk]`: `--footer-space: 32px`, `--footer-row-gap: 20px`

---

## 2. Colors, Gradients, Shadows, Blurs & Radii

### Page & Surface Backgrounds
| Role | Measured Value | Hex / Note |
|---|---|---|
| `/` `body` background | `rgb(252, 250, 245)` | `#FCFAF5` (`--cream`) |
| `/pricing` `html` background | `rgb(252, 249, 248)` | `#FCF9F8` (`--cream`) |
| Primary card / elevated surface | `rgb(255, 255, 255)` | `#FFFFFF` (42 visible elements on `/`) |
| Translucent white surface | `rgba(255, 255, 255, 0.92)` | Pills / chips / mock overlays |
| Warm cream surface | `rgb(250, 247, 241)` / `rgb(243, 239, 232)` / `rgb(247, 244, 238)` | `#FAF7F1` / `#F3EFE8` / `#F7F4EE` |
| Warm gold tint surface | `rgb(255, 250, 240)` / `rgb(253, 232, 176)` / `rgb(247, 226, 166)` | `#FFFAF0` / `#FDE8B0` / `#F7E2A6` |
| Dark button / nav surface | `rgb(15, 30, 46)` | `#0F1E2E` (`--ink`) |
| Dark trust section (`#trust`) | `rgb(26, 13, 7)` | `#1A0D07` |
| Footer wrapper (`.ctl-foot`) | `rgb(252, 249, 248)` | `#FCF9F8` |

### Text Colors (Measured `getComputedStyle().color`)
| Role | Measured Value | Count on `/` |
|---|---|---|
| Primary Ink | `rgb(15, 30, 46)` (`#0F1E2E`) | 425 |
| Inverse White | `rgb(255, 255, 255)` (`#FFFFFF`) | 55 |
| Secondary Ink (`--ink-2`) | `rgb(46, 59, 72)` (`#2E3B48`) | 42 |
| Soft Ink (80% alpha) | `rgba(15, 30, 46, 0.8)` | 35 |
| Link / Accent Blue | `rgb(42, 102, 255)` (`#2A66FF`) | 20 |
| Muted Warm Gray (`--muted` on `/`) | `rgb(100, 94, 87)` (`#645E57`) | 18 |
| Muted Cool Gray (`--muted` on `/pricing`) | `rgb(99, 102, 106)` (`#63666A`) | 16 |
| Inactive Tab / Role Gray | `rgb(138, 141, 145)` (`#8A8D91`) | 14 |
| Inverse Cream (on `.btn-ink`) | `rgb(252, 250, 245)` (`#FCFAF5`) | 6 |
| Warm Dark Brown (on gold section) | `rgb(42, 24, 6)` (`#2A1806`) | 7 |
| Gold Accent Text | `rgb(198, 136, 9)` (`#C68809`) / `rgb(154, 103, 0)` | 3 each |

### Border Colors
- `rgb(230, 228, 225)` (`#E6E4E1`) — 18 elements
- `rgba(15, 30, 46, 0.1)` (`--line`) — 10 elements
- `rgba(255, 255, 255, 0.92)` — 10 elements
- `rgb(236, 234, 227)` (`#ECEAE3`) — 7 elements
- `rgba(198, 136, 9, 0.55)` — 4 elements
- `rgba(120, 80, 10, 0.15)` — 3 elements
- `rgba(255, 255, 255, 0.1)` / `rgba(255, 255, 255, 0.14)` — dark-surface borders

### Gradients
- **Hero Gold Text (`span.jh-gold`)**: `linear-gradient(rgb(247, 184, 68), rgb(198, 136, 9))`
- **CTA Panel (`div.cta-panel`)**: `linear-gradient(160deg, rgb(244, 221, 174) 0%, rgb(233, 190, 131) 60%, rgb(221, 166, 107) 100%)`
- **Steps Section (`section.jsteps`)**: `linear-gradient(160deg, rgb(248, 215, 126) 0%, rgb(242, 193, 78) 60%, rgb(230, 173, 58) 100%)`
- **Featured Plan Card (`article.plan`)**: `linear-gradient(rgb(255, 253, 247) 0%, rgb(253, 243, 214) 100%)`
- **Showcase Tiles (`div.jw-tile`)**:
  - Peach: `linear-gradient(165deg, rgb(253, 233, 207) 0%, rgb(248, 207, 168) 50%, rgb(238, 181, 140) 100%)`
  - Dark Espresso: `radial-gradient(60% 50% at 80% 10%, rgba(214, 150, 52, 0.35), rgba(0, 0, 0, 0) 70%), linear-gradient(170deg, rgb(43, 28, 18) 0%, rgb(26, 15, 8) 100%)`
  - Gold: `linear-gradient(160deg, rgb(253, 240, 200) 0%, rgb(246, 210, 122) 55%, rgb(233, 180, 76) 100%)`
  - Sage: `linear-gradient(165deg, rgb(238, 242, 227) 0%, rgb(214, 225, 194) 55%, rgb(185, 203, 160) 100%)`
- **Ambient Glows (`i.s1`, `i.s2`, `i.s3`)**:
  - `i.s1`: `radial-gradient(closest-side, rgb(247, 184, 68) 0%, rgb(249, 200, 119) 24%, rgb(250, 223, 182) 48%, rgba(252, 250, 245, 0) 72%)`

### Shadows
- **Buttons (`a.btn`, `button.btn`)**: `rgba(255, 255, 255, 0.16) 0px 1px 0px 0px inset, rgba(15, 30, 46, 0.2) 0px 1px 1px 0px, rgba(15, 30, 46, 0.5) 0px 6px 14px -6px`
- **Scrolled Nav Pill (`.nav.scrolled .nav-in`)**: `rgba(15, 30, 46, 0.1) 0px 0px 0px 1px, rgba(15, 30, 46, 0.2) 0px 8px 24px -12px`
- **Dropdown Panel (`div.nav-panel`)**: `rgba(15, 30, 46, 0.1) 0px 0px 0px 1px, rgba(15, 30, 46, 0.04) 0px 2px 4px 0px, rgba(15, 30, 46, 0.34) 0px 28px 60px -24px`
- **Composer (`form.composer`)**: `rgba(60, 40, 10, 0.1) 0px 1px 2px 0px, rgba(80, 50, 10, 0.45) 0px 24px 40px -20px`
- **Elevated Plan Card (`article.plan`)**: `rgba(118, 108, 96, 0.1) 0px 0px 0px 1px, rgba(118, 108, 96, 0.07) 0px 1px 1px 0px, rgba(118, 108, 96, 0.05) 0px 2px 5px 0px, rgba(80, 60, 30, 0.18) 0px 14px 34px -10px, rgba(70, 45, 10, 0.32) 0px 40px 80px -30px`

### Backdrop Filters
- **Scrolled / Open Navbar (`.nav.scrolled .nav-in`, `.nav.menu-shown .nav-in`, `.nav.menu-open .nav-in`)**: `background: rgba(252, 250, 245, 0.82); backdrop-filter: blur(20px) saturate(1.4);`
- **Notification Toast (`.nt`)**: `background: rgba(250, 248, 244, 0.86); backdrop-filter: blur(14px);`
- **Footer Inner / TOC Pill (`.foot-in`, `.toc-now`)**: `background: rgba(252, 250, 245, 0.86); backdrop-filter: blur(12px);`
- **Glass Badge (`.nt-more`)**: `background: rgba(255, 255, 255, 0.22); backdrop-filter: blur(10px);`

### Opacity Tokens (Measured Non-1 Values)
- Nav links / login (`a`, `summary`, `a.nav-login`): `0.8`
- Inactive tab (`button.jt`): `0.45`
- Subtle icons (`svg`): `0.12`, `0.18`, `0.2`, `0.22`
- Hidden / pre-reveal animated states: `0`

### Border Radius Values (Frequency on `/`)
- `999px` (37×) — pills, buttons, scrolled nav bar
- `12px` (34×) — small cards, inputs, icons
- `8px` (27×) — tags, inner UI elements
- `50%` (14×) — avatars, circular badges
- `16px` (11×) — medium cards
- `20px` (10×) — panels, tiles
- `22px` (5×) & `24px` (3×) — feature cards, footer card
- `30px` (2×) — `.cta-panel`

---

## 3. Typography

### `@font-face` & `document.fonts` Sources
| Font Family | Weight | Style | `font-display` | Source (`woff2`) | Status on `/` |
|---|---|---|---|---|---|
| `"STK Bureau Serif"` | `400` | `normal` | `block` (`swap` on `/pricing`) | `/_sherpa/assets/static/portfolio-v4/fonts/bureau-book.woff2` | `loaded` |
| `"STK Bureau Serif"` | `400` | `italic` | `block` (`swap` on `/pricing`) | `/_sherpa/assets/static/portfolio-v4/fonts/bureau-book-italic.woff2` | `loaded` |
| `"STK Bureau Serif"` | `500 700` | `normal` | `block` (`swap` on `/pricing`) | `/_sherpa/assets/static/portfolio-v4/fonts/bureau-medium.woff2` | `unloaded` |
| `Inter` | `100 900` | `normal` | `swap` | `/_sherpa/assets/static/portfolio-v4/fonts/inter-latin.woff2` | `loaded` |
| `"Bureau Fallback"` | `400` / `500 700` | `normal` / `italic` | — | `local("Times New Roman")`, `local("Liberation Serif")` | `italic` loaded |
| `"Inter Fallback"` | `100 500` / `600 900` | `normal` | — | `local("Arial")`, `local("Liberation Sans")`, `local("Roboto")` | `loaded` |

### Exact `fontFamily` Computed Strings
- **Display / Headings (`h1`–`h3`)**: `"STK Bureau Serif", "Bureau Fallback", Georgia, serif`
- **Body / UI (`/`)**: `Inter, "Inter Fallback", ui-sans-serif, system-ui, -apple-system, sans-serif`
- **Body (`/pricing`)**: `Inter, "Inter Fallback", system-ui, sans-serif`
- **Footer (`footer.site-footer`)**: `Inter, "Inter Fallback", Arial, sans-serif`

### Computed Typography Scale (Desktop 1440px vs Mobile 375px)

| Element | Context | Font Family | Size | Weight | Line Height | Letter Spacing | Color |
|---|---|---|---|---|---|---|---|
| `h1.jh-t` | `/` Desktop | STK Bureau Serif | `103.68px` | `400` | `98.496px` (0.95) | `-3.6288px` (-0.035em) | `rgb(15, 30, 46)` |
| `h1.jh-t` | `/` Mobile | STK Bureau Serif | `42px` | `400` | `39.9px` (0.95) | `-1.47px` (-0.035em) | `rgb(15, 30, 46)` |
| `h1` | `/pricing` Desktop | STK Bureau Serif | `72px` | `400` | `75.6px` (1.05) | `-1.44px` (-0.02em) | `rgb(15, 30, 46)` |
| `h2` | `/` Desktop | STK Bureau Serif | `46px`–`84px` | `400` | `46.92px`–`87.36px` | `normal` to `-0.84px` | `rgb(15, 30, 46)` / `rgb(42, 24, 6)` / `#fff` |
| `h2` | `/` Mobile | STK Bureau Serif | `36px`–`52px` | `400` | `36.72px`–`54.08px` | `normal` to `-0.52px` | `rgb(15, 30, 46)` |
| `h2` | `/pricing` Desktop | STK Bureau Serif | `48px`–`72px` | `400` | `50.4px`–`75.6px` | `-0.96px` to `-1.44px` | `rgb(15, 30, 46)` |
| `h3` | `/` Desktop (card) | Inter | `21px` | `600` | `31.5px` (1.5) | `-0.21px` | `rgb(15, 53, 71)` |
| `h3.jr-title` | `/` Desktop (role) | STK Bureau Serif | `48px` | `400` | `48px` (1.0) | `normal` | `rgb(15, 30, 46)` |
| `h3` | `/` Desktop (trust/plan) | STK Bureau Serif | `31.68px`–`34px` | `400` | `33.264px`–`51px` | `-0.6336px` / `normal` | `#fff` / `rgb(15, 30, 46)` |
| `h3` | `/pricing` Desktop | STK Bureau Serif | `24px`–`32px` | `400` | `26.4px`–`35.2px` | `-0.24px` to `-0.64px` | `rgb(15, 30, 46)` |
| `h4` | `/` Desktop | *(none rendered)* | — | — | — | — | — |
| `body` | `/` Desktop & Mobile | Inter | `16px` | `400` | `24px` (1.5) | `normal` | `rgb(15, 30, 46)` |
| `body` | `/pricing` Desktop | Inter | `16px` | `400` | `24px` (1.5) | `-0.16px` | `rgb(15, 30, 46)` |
| `p.jh-sub` | `/` Desktop | Inter | `20px` | `400` | `30px` (1.5) | `normal` | `rgb(100, 94, 87)` |
| `p.jh-offer` | `/` Desktop | Inter | `14.5px` | `600` | `21.75px` (1.5) | `normal` | `rgb(15, 30, 46)` |
| `p` (body copy) | `/` Desktop | Inter | `15px`–`18px` | `400` | `22.5px`–`27px` | `normal` | `rgba(15, 30, 46, 0.75)` / `rgb(99, 102, 106)` |
| `nav.nav-links` | `/` Desktop | Inter | `14.5px` | `400` | `21.75px` (1.5) | `normal` | `rgb(15, 30, 46)` |
| `a.btn.btn-ink` | `/` Desktop | Inter | `14px` | `500` | `21px` (1.5) | `normal` | `rgb(252, 250, 245)` |
| `button.jh-chip` | `/` Desktop | Inter | `14px` | `500` | `21px` (1.5) | `normal` | `rgb(15, 30, 46)` |
| `button.jr-btn` | `/` Desktop | STK Bureau Serif | `26px` | `400` | `29.9px` (1.15) | `normal` | `rgb(15, 30, 46)` / `rgb(138, 141, 145)` |
| `footer.site-footer` | `/` Desktop | Inter | `16px` | `500` | `24px` (1.5) | `-0.16px` | `rgb(15, 30, 46)` |

### Fluid `clamp()` Rules in Stylesheets
- `.h2`: `font-size: clamp(40px, 4.8vw, 72px); line-height: 1; letter-spacing: -0.025em; font-variation-settings: "opsz" 72;`
- `.display`: `font-size: clamp(64px, 10vw, 168px); line-height: 0.9; letter-spacing: -0.035em;`
- `.hero-title`: `font-size: clamp(72px, 10.5vw, 168px);` (mobile override: `clamp(60px, 17vw, 96px)`)
- `#fHero .hero-title`: `font-size: clamp(58px, 6.6vw, 108px);` (desktop alt: `clamp(60px, 6.3vw, 100px)`; mobile: `clamp(46px, 12.5vw, 72px)`)
- `.hero-sub`: `font-size: clamp(19px, 1.6vw, 23px); line-height: 1.45;`
- `.frame-title`: `font-size: clamp(48px, 5vw, 80px);` (mobile: `clamp(34px, 9vw, 52px)` / `clamp(32px, 8.6vw, 44px)`)
- `.lead`: `font-size: clamp(17px, 1.35vw, 19px); line-height: 1.55;`
- `.cap-title`: `font-size: clamp(46px, 4.5vw, 74px); line-height: 0.98;`
- `.tools-line`: `font-size: clamp(26px, 2.6vw, 38px); line-height: 1.2;`
- `.ref-q blockquote`: `font-size: clamp(38px, 4.2vw, 66px);` (mobile: `clamp(30px, 8.4vw, 40px)`)
- `.contact-title`: `font-size: clamp(40px, 5.6vw, 88px); line-height: 1;`
- `.cta-panel`: `padding: clamp(28px, 4.5vw, 56px) clamp(16px, 5vw, 72px) 26px;`

---

## 4. Layout, Spacing & Z-Index Layers

### Container Max-Widths (Desktop 1440px)
- `.nav-in`, `.rates-in`: `max-width: 1280px` (`--wrap`)
- `section.jw`: `max-width: 1376px`, `padding: 96px 24px 112px`
- `section.jquotes`, `section.jroles`, `section.jcaps`: `max-width: 1184px`
- `.contact-in`: `max-width: 1100px`, `padding: 0 57.6px`
- `.cta-panel.jh-panel`: `max-width: 920px`
- `.cta-panel`, `.faq-in`: `max-width: 880px`
- `.jr-head`: `max-width: 760px`
- `p.jh-sub`: `max-width: 680px`
- `.faq-a`: `max-width: 646px`

### Section Vertical Padding (Desktop 1440px vs Mobile 375px)
| Section | Desktop Padding (Top / Bottom / L-R) | Mobile Padding (Top / Bottom / L-R) |
|---|---|---|
| `#hero.jh` | `128px / 0px / 57.6px` | `92px / 0px / 16px` |
| `.jrefs` | `64px / 24px / 0px` | `64px / 24px / 0px` |
| `#work.jw` | `96px / 112px / 24px` | `72px / 40px / 24px` |
| `.jsteps` | `104px / 104px / 24px` | `104px / 104px / 24px` |
| `.jquotes` | `112px / 96px / 24px` | `112px / 40px / 24px` |
| `#roles.jroles` | `24px / 120px / 24px` | — |
| `.jcaps` | `24px / 112px / 24px` | — |
| `#trust.jtrust` | `104px / 112px / 24px` | — |
| `#rates.rates` | `100.8px / 100.8px / 0px` | — |
| `#faq.faq` | `120px / 120px / 57.6px` | — |
| `#contact.contact` | `100.8px / 144px / 0px` | — |
| `footer.site-footer` | `64px / 64px / 0px` | — |

### Grid Columns & Gaps (Desktop 1440px)
- `.nav-grid` (dropdown): `232px 232px 232px`, `column-gap: 20px`
- `.nav-panel.nav-res`: `165.766px 140.688px`, `gap: 40px`
- `.jcaps-grid` (4-col): `275px 275px 275px 275px`, `gap: 12px`
- `.plans` (3-col pricing): `377.594px 377.609px 377.594px`, `gap: 16px`
- 3-col promise/trust grid: `378.656px 378.672px 378.656px`, `gap: 24px`
- `.jr-grid`: `140px 446px`, `row-gap: 18px; column-gap: 20px`
- `.jbadges`: `96px 96px`, `gap: 16px`
- `.faq-a`: `646px`, `gap: 10px`

### Z-Index Layers
| Element | `position` | `z-index` | Notes |
|---|---|---|---|
| `header#nav.nav` | `fixed` (`top: 0px`, `height: 80px`) | `60` | Top-level persistent navigation |
| `.dv-screen::after` | `absolute` | `9` | Device screen sheen overlay |
| `.island` | `absolute` | `8` (or `3`) | Phone dynamic island |
| `.dv-ring` / `.dv-logo` / `.sa` / `.dv-tile` | `absolute` | `6` / `5` / `4` / `3` | Device mockup internal stack |
| `.story-switch` | `absolute` | `4` | Story toggle pill |
| `.nav-panel.nav-hire`, `.nav-panel.nav-res` | `absolute` | `2` | Nav dropdown panels (inside `header#nav` stacking context) |
| `.work-title`, `.op-hint`, `.ref-photo::before` | `absolute` | `2` | Section foreground layers |
| `.op-grid`, `.work-grid`, `.foot-in`, `.trait > *` | `relative` | `1` | Base content layers |
| `.dv-floor`, `.cmp-day::before`, `.cmp-stars` | `absolute` | `-1` | Decorative background glows |
| Cookie Banner (`#cookieBanner-242600346`) | HubSpot external script | — | Loaded via `js-na2.hs-banner.com/v2/242600346/banner.js` (no visible overlay rendered in headless default state) |

---

## 5. Real Breakpoints (`@media` Rules from `document.styleSheets`)

### Homepage (`/`) Media Queries
- **Width (max)**: `1180px`, `1100px` (nav collapses to `.nav-burger`), `960px`, `900px`, `760px`, `640px`, `560px`, `480px`, `360px`
- **Width (min)**: `961px`, `761px`
- **Range / Combined**:
  - `(max-width: 960px) and (min-width: 375px)`
  - `(max-width: 960px), (max-height: 699px)`
  - `(max-width: 960px) and (max-height: 700px)`
  - `(min-width: 961px) and (min-height: 700px)`
  - `(max-height: 699px) and (min-width: 961px)`
- **Range Syntax (from Astro Footer CSS)**: `(width <= 991px)`, `(width <= 600px)`
- **Accessibility**: `(prefers-reduced-motion: reduce)`

### Pricing (`/pricing`) Media Queries
- `(width <= 1100px)`, `(width <= 991px)`, `(width <= 900px)`, `(width <= 767px)`, `(width <= 640px)`, `(width <= 600px)`, `(width <= 480px)`, `(width <= 479px)`, `(width <= 360px)`
- `(width >= 992px)`
- `(width >= 992px) and (width <= 1199px)`
- `(width >= 992px) and (width <= 1023px)`
- `(width >= 480px) and (width <= 599px)`
- `(prefers-reduced-motion: reduce)`

---

## 6. Dark Mode & Themes

- **`prefers-color-scheme: dark` Support**: **None**. Emulating `colorScheme: 'dark'` (`window.matchMedia('(prefers-color-scheme: dark)').matches === true`) leaves the page in light mode (`body` background `rgb(252, 251, 248)` / `rgb(252, 250, 245)`, `body` color `rgb(15, 30, 46)`). No `@media (prefers-color-scheme: dark)` rules exist in `document.styleSheets`.
- **Intentional Dark Sections & Components**:
  - `#trust.jtrust`: Dark espresso surface (`background: rgb(26, 13, 7)` / `#1A0D07`, `color: rgb(255, 255, 255)`).
  - `.refs`: Dark navy surface (`background: rgb(20, 33, 47)`, `color: var(--moon)` `#F3EEE4`).
  - `.nav.dark` rules: Designed for dark-header contexts (`color: var(--moon)`, `.nav.dark.scrolled .nav-in` uses `background: rgba(15, 30, 46, 0.55); box-shadow: rgba(255, 255, 255, 0.12) 0px 0px 0px 1px;`, `.nav.dark .btn-ink` inverts to `background: var(--moon); color: var(--ink);`).
