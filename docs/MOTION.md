# Motion & Animation Specification — `lindy.ai`

> **Inspected routes:** `/`, `/pricing`, `/integrations`, `/blog`, `/contact-sales`
> **Tooling:** Playwright (`chromium` headless, `1440×900`), `document.styleSheets`, `document.getAnimations()`, and `getComputedStyle()`
> **Architecture note:** `lindy.ai` is served via Astro/Sherpa (`/_sherpa/assets/generated/*.css` + inline `<style>` blocks on `/`). All stylesheets were accessible (`0` CORS-blocked sheets). Any runtime trigger timing or scroll threshold not directly observable from static CSS rules is marked `ESTIMATED`.

---

## 1. Motion Inventory Table

| Element | Trigger | Properties | From -> To | Duration | Delay / Stagger | Easing | Scroll Start / End | Repeat / Reverse |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `.jmarq` (Hero/jobs logo marquee on `/`) | Load | `transform` (`@keyframes marquee`) | `translateX(0)` -> `translateX(-50%)` | `40000ms` (`40s`) | `0ms` | `linear` | N/A | `infinite` / `normal` |
| `.lw-row` (Logo wall marquee on `/`) | Load | `transform` (`@keyframes lw`) | `translateX(0)` -> `translateX(calc(-50% - 28px))` | `48000ms` (`48s`) | `0ms` | `linear` | N/A | `infinite` / `normal` |
| `.funnel-logo-group` (`/contact-sales` marquee) | Load | `transform` (`@keyframes funnel-marquee`) | `translate(0)` -> `translate(calc(-100% - 44px))` | `45000ms` (`45s`) | `0ms` | `linear` | N/A | `infinite` / `normal` |
| `.jr-card` (Jobs/role card on `/`) | Load / Role switch | `opacity`, `transform` (`@keyframes jrIn`) | `opacity: 0.2; translateY(8px)` -> `opacity: 1; none` | `500ms` (`0.5s`) | `0ms` | `cubic-bezier(0.2, 0.7, 0.2, 1)` | N/A | `1` / `normal` (`fill: both`) |
| `.jr-btn i` (Role button progress/accent bar) | Active/Hover state | `width` | `0` -> `100%` (ESTIMATED) | `500ms` (`0.5s`) | `0ms` | `cubic-bezier(0.2, 0.7, 0.2, 1)` | N/A | Transition (reverses on state exit) |
| `.nav-panel`, `.bn-panel` (Nav dropdown panel) | Hover / Click `<details.nav-dd>` | `opacity`, `transform` (`@keyframes navIn` / `bnIn`) | `opacity: 0; translateY(-6px)` -> `opacity: 1; none` | `240ms` (`0.24s`) | `0ms` | `cubic-bezier(0.2, 0.7, 0.2, 1)` | N/A | `1` / `normal` |
| `.nav.menu-open .nav-links` (Mobile nav drawer) | Click `.nav-burger` | `opacity`, `transform` (`@keyframes navIn` / `bnIn`) | `opacity: 0; translateY(-6px)` -> `opacity: 1; none` | `240ms` (`0.24s`) | `0ms` | `cubic-bezier(0.2, 0.7, 0.2, 1)` | N/A | `1` / `normal` |
| `.nav-chev`, `.bn-chev`, `.nav-chevron` | Dropdown open/close | `transform` | `rotate(0deg)` -> `rotate(180deg)` (ESTIMATED) | `250ms` (`.nav-chev`, `.bn-chev`) / `200ms` (`.nav-chevron`) | `0ms` | `ease` | N/A | Transition (reverses on close) |
| `.nav-in`, `.bn-in` (Sticky navbar container) | Scroll past header threshold | `background`, `box-shadow`, `color` | Transparent -> frosted/elevated surface (`.scrolled`) | `450ms` (`0.45s`) | `0ms` | `ease` | ~20–80px scroll (ESTIMATED) | Transition (reverses at top) |
| `.status i`, `.live i` (Live status dot on `/`) | Load | `box-shadow` (`@keyframes ping`) | `0 0 0 0 rgba(43,172,118,0.45)` -> `0 0 0 9px rgba(43,172,118,0)` | `2400ms` (`2.4s`) | `0ms` | `ease-out` | N/A | `infinite` / `normal` |
| `.op-hint::after` (Scroll hint line on `/`) | Load | `transform` (`@keyframes hint`) | `scaleY(0)` (top) -> `scaleY(1)` -> `scaleY(0)` (bottom) | `1800ms` (`1.8s`) | `0ms` | `ease-in-out` | N/A | `infinite` / `normal` |
| `[data-reveal]` (Section scroll reveal on `/`) | Scroll into viewport | `opacity`, `transform` | Hidden/offset -> `opacity: 1; transform: none` | `opacity: 900ms`, `transform: 1000ms` | `0ms` | `cubic-bezier(0.2, 0.7, 0.2, 1)` | Measured active at 20%–95% scroll; threshold ~10–20% (ESTIMATED) | `1` (stays visible) |
| `[data-reveal] [data-stagger] > *` | Scroll into viewport | `opacity`, `transform` | Hidden/offset -> `opacity: 1; transform: none` | `600ms` (`0.6s`) | Child stagger (ESTIMATED `50–100ms`) | `ease` | Triggered with parent `[data-reveal]` | `1` (stays visible) |
| `.jsteps .step` (Workflow step cards on `/`) | Scroll into viewport | `opacity`, `transform` | `opacity: 0; translateY(...)` -> `opacity: 1; none` | `opacity: 700ms`, `transform: 900ms` | `0ms` | `opacity: ease`, `transform: cubic-bezier(0.2, 0.7, 0.2, 1)` | Measured active at 20% scroll | `1` |
| `.jsteps [data-pop]` (Step badges/icons on `/`) | Scroll into viewport | `opacity`, `transform` | `opacity: 0; scale(...)` -> `opacity: 1; none` | `opacity: 450ms`, `transform: 550ms` | `0ms` | `opacity: ease`, `transform: cubic-bezier(0.3, 1.35, 0.5, 1)` (overshoot) | Measured active at 20% scroll | `1` |
| `.jquotes .quote` (Quote cards on `/`) | Scroll into viewport | `opacity`, `transform` | Hidden/offset -> `opacity: 1; none` | `opacity: 700ms`, `transform: 900ms` | `0ms` | `transform: cubic-bezier(0.2, 0.7, 0.2, 1)` | Scroll-triggered (ESTIMATED) | `1` |
| `.hl` (Text underline highlight on `/`) | Scroll into viewport | `background-size` | `0% 0.12em` -> `100% 0.12em` | `1100ms` (`1.1s`) | `0ms` | `cubic-bezier(0.2, 0.7, 0.2, 1)` | Triggered with `.jquotes` | `1` |
| `[data-card]` (Feature/role cards on `/`) | Scroll into viewport | `opacity`, `filter` | `opacity: 0; blur` -> `opacity: 1; filter: none` | `600ms` (`0.6s`) | `0ms` | `ease` | Scroll-triggered (ESTIMATED) | `1` |
| `.jw-tile`, `.jw-mock.playing` (Interactive mockups on `/`) | Scroll into viewport (`playing` class) | `opacity`, `transform` (transition) | Inactive -> `.playing` state | `.jw-tile: 600ms`, `.jw-mock: 900–1000ms` | `0ms` | `.jw-tile: ease`, `.jw-mock: cubic-bezier(0.2, 0.7, 0.2, 1)` | Measured running at 20%–45% scroll | `1` |
| `.js [data-scene].playing [data-at].on` (`.smsg.on`, `.ledger.on`) | Scene playback on scroll | `opacity`, `transform` (`@keyframes scIn`) | `opacity: 0; translateY(10px) scale(0.98)` -> `opacity: 1; none` | `450ms` (`0.45s`) | Timed by `[data-at]` (ESTIMATED) | `cubic-bezier(0.2, 0.7, 0.2, 1)` | Measured running at 20% scroll | `1` |
| `.tick.on`, `.stamp.on`, `.tap.on`, `.chips em.on`, `.sc-status > span.on` | Scene playback on scroll | `opacity`, `transform` (`@keyframes scPop`) | `opacity: 0; scale(0.6)` -> `scale(1.08)` (70%) -> `opacity: 1; none` | `400ms` (`0.4s`) | Timed by scene | `cubic-bezier(0.3, 1.4, 0.5, 1)` (spring overshoot) | Measured running at 20%–45% scroll | `1` |
| `.js [data-scene].playing .bars.on i` | Scene playback on scroll | `transform` (`@keyframes scGrow`) | `scaleY(0)` -> `none` | `700ms` (`0.7s`) | `calc(var(--i) * 70ms)` | `cubic-bezier(0.2, 0.7, 0.2, 1)` | Scene playback | `1` |
| `.typing-now::after`, `.spin`, `.bub.typing i`, `.chips .call::before` | Scene playback on scroll | `opacity` / `transform` / `box-shadow` | `scBlink` (`opacity: 0`), `scSpin` (`rotate(360deg)`), `scDot` (`translateY(-3px)`), `scRing` (`0->8px` shadow) | `800ms`, `800ms`, `1200ms`, `1000ms` | `0ms` | `steps(1)`, `linear`, `ease`, `ease` | Scene playback | `infinite` / `normal` |
| `.btn`, `.bn-btn` (Primary CTA buttons) | Hover / Active | `transform`, `background`, `box-shadow`, `color` | Default -> hover/active elevation | `transform: 150ms`, `background/box-shadow: 200ms`, `color: 300ms` | `0ms` | `ease` | N/A | Transition (reverses) |
| `.faq summary::after`, `.faq-list summary span::after` | Click `<summary>` | `transform` | `+` / chevron closed -> rotated open | `200ms` (`/`) / `var(--disclosure-duration, 300ms)` (`/pricing`) | `0ms` | `ease` (`/`) / `cubic-bezier(.455, .03, .515, .955)` (`/pricing`) | N/A | Transition (reverses) |
| `.popular-badge-pulse i` (`/blog` badge dot) | Load (`prefers-reduced-motion: no-preference`) | `opacity`, `transform` (`popular-dot-intro`, `popular-dot-pulse`) | `scale(1)->scale(1.1)` then `scale(1.1), opacity:1 <-> scale(0.9), opacity:0.5` | `800ms` intro, `1600ms` pulse | `800ms` intro delay, `1600ms` pulse delay | `ease-in-out` | N/A | Intro: `1`, Pulse: `infinite` |
| `.catalog-card` (`/integrations`), `.editorial-card` (`/blog`), `.wall-card` (`/contact-sales`) | Hover | `border-color`, `box-shadow`, `transform` | Default -> elevated card | `200ms` (`0.2s`) | `0ms` | `ease` | N/A | Transition (reverses) |
| `.demo-spinner` (`/contact-sales`) | Loading state | `transform` (`@keyframes demo-spin`) | `rotate(0deg)` -> `rotate(360deg)` | `800ms` (`0.8s`) | `0ms` | `linear` | N/A | `infinite` / `normal` |
| `.toc-card` (Floating table of contents on `/`) | Toggle `.toc.open` | `opacity`, `translate`, `scale`, `visibility` | Closed -> open card | `opacity: 220ms`, `translate/scale/visibility: 320ms` | `0ms` | `opacity: ease`, `translate/scale: cubic-bezier(0.2, 0.8, 0.2, 1)` | N/A | Transition (reverses) |

---

## 2. Extracted `@keyframes` Definitions

### Home (`/`, inline stylesheet)
- **`ping`**: `0% { box-shadow: rgba(43, 172, 118, 0.45) 0px 0px 0px 0px; }` → `70%, 100% { box-shadow: rgba(43, 172, 118, 0) 0px 0px 0px 9px; }`
- **`hint`**: `0% { transform: scaleY(0); }` → `50% { transform: scaleY(1); transform-origin: center top; }` → `51% { transform-origin: center bottom; }` → `100% { transform: scaleY(0); transform-origin: center bottom; }`
- **`lw`**: `100% { transform: translateX(calc(-50% - 28px)); }`
- **`navIn`**: `0% { opacity: 0; transform: translateY(-6px); }`
- **`marquee`**: `100% { transform: translateX(-50%); }`
- **`jrIn`**: `0% { opacity: 0.2; transform: translateY(8px); }` → `100% { opacity: 1; transform: none; }`
- **`scIn`**: `0% { opacity: 0; transform: translateY(10px) scale(0.98); }` → `100% { opacity: 1; transform: none; }`
- **`scPop`**: `0% { opacity: 0; transform: scale(0.6); }` → `70% { transform: scale(1.08); }` → `100% { opacity: 1; transform: none; }`
- **`scSpin`**: `100% { transform: rotate(360deg); }`
- **`scDot`**: `0%, 80%, 100% { opacity: 0.3; transform: none; }` → `40% { opacity: 1; transform: translateY(-3px); }`
- **`scGrow`**: `0% { transform: scaleY(0); }` → `100% { transform: none; }`
- **`scRing`**: `0% { box-shadow: rgba(224, 164, 58, 0.6) 0px 0px 0px 0px; }` → `100% { box-shadow: rgba(224, 164, 58, 0) 0px 0px 0px 8px; }`
- **`scBlink`**: `50% { opacity: 0; }`

### Shared & Sub-routes (`/_sherpa/assets/generated/*.css`)
- **`bnIn`** (`SiteLayout.J-3pkvUX.css`): `0% { opacity: 0; transform: translateY(-6px); }`
- **`popular-dot-intro`** (`blog-listings.BDLLva69.css`): `0% { opacity: 1; transform: scale(1); }` → `100% { opacity: 1; transform: scale(1.1); }`
- **`popular-dot-pulse`** (`blog-listings.BDLLva69.css`): `0%, 100% { opacity: 1; transform: scale(1.1); }` → `50% { opacity: 0.5; transform: scale(0.9); }`
- **`demo-spin`** (`contact-sales.6uY2PCs-.css`): `100% { transform: rotate(360deg); }`
- **`funnel-marquee`** (`contact-sales.6uY2PCs-.css`): `100% { transform: translate(calc(-100% - 44px)); }`

---

## 3. `prefers-reduced-motion` Support

`lindy.ai` implements thorough `prefers-reduced-motion` handling across both inline styles and generated CSS bundles:

1. **Global Reset (`/`, inline)**:
   ```css
   @media (prefers-reduced-motion: reduce) {
     *, ::before, ::after {
       animation-duration: 0.01ms !important;
       animation-iteration-count: 1 !important;
       transition-duration: 0.01ms !important;
     }
   }
   ```
2. **Global Reset (`global.EOBQgIfk.css` on `/pricing`, `/integrations`, `/blog`, `/contact-sales`)**:
   ```css
   @media (prefers-reduced-motion: reduce) {
     :root { scroll-behavior: auto; }
     *, ::before, ::after {
       transition-duration: 0.001ms !important;
       animation-duration: 0.001ms !important;
       animation-iteration-count: 1 !important;
     }
   }
   ```
3. **Explicit Component Overrides**:
   - **Home (`/`)**: `.lw-row`, `.jmarq`, `.spin`, `.bub.typing i`, `.chips .call::before` set `animation: none`. Scroll-reveal targets (`.js [data-reveal="0"]`, `[data-stagger] > *`, `.step`, `[data-pop]`, `.quote`, `[data-card="0"]`) force `opacity: 1; transform: none; filter: none;`, and `.hl` forces `background-size: 100% 0.12em`.
   - **Nav & Editorial**: `.nav-chevron` (`SiteLayout.J-3pkvUX.css`) and `.article-mobile-cta, .article-mobile-offer` (`EditorialLayout.BFHkcBG2.css`) set `transition: none`.
   - **Blog (`/blog`)**: `.popular-badge-pulse i` only runs `popular-dot-intro` / `popular-dot-pulse` inside `@media (prefers-reduced-motion: no-preference)`.
   - **Contact Sales (`/contact-sales`)**: `.demo-spinner` and `.funnel-logo-group` set `animation: none`, while `.funnel-marquee` switches to `overflow-x: auto` so users can still scroll the logo strip manually.
