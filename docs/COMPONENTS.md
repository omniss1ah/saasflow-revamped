# Phase 3: Components & Interactive States Inventory — Lindy.ai

**Target:** `https://www.lindy.ai/` (`/`, `/pricing`, `/integrations`, `/contact-sales`, `/hire`)  
**Viewports Inspected:** `1440×900` (Desktop) and `375×812` (Mobile)  
**Methodology:** Automated Playwright (`chromium`, headless) DOM, computed-style, and interactive-state measurements (`hover`, `focus`, `click`, `scroll`, empty form submission, zero-match search).

> **Architectural Note:** Lindy.ai uses two distinct page shells:
> 1. **Home Shell (`/`):** Bespoke landing layout with `header#nav.nav` and `section.jhp` / `section.jh` (an active A/B split test was observed on `/` between runs, e.g. `section.jhp` / `s-roles` vs. `section.jh` / `jroles`).
> 2. **Site Shell (`/pricing`, `/integrations`, `/hire`, `/contact-sales`):** Shared `header.site-header` (omitted on `/contact-sales` for distraction-free conversion), `.container` (`1184px` max-width), and `footer.site-footer`.

---

## 1. Header / Navbar

### 1A. Home Header (`header#nav.nav` on `/`)
- **Position & Dimensions (1440px):** `position: fixed; top: 0; z-index: 60`, `1425×80px`, `padding: 12px 57.6px`, `background: rgba(0, 0, 0, 0)` (transparent at top).
- **Position & Dimensions (375px):** `360×80px`, `position: fixed; top: 0`.
- **Brand Logo (`a.brand`):** `84×28px` at `(93, 26)` on 1440px.
- **Nav Links:** `height: 40px`, `padding: 0 12px`, `border-radius: 999px`, `color: rgb(15, 30, 46)`, `font-family: Inter, ui-sans-serif, system-ui, sans-serif`.
- **Mega-Menu Dropdowns (Triggered on Hover/Click):**
  - **Roles / Hire (`div.nav-panel.nav-hire`):** `780×375px`, `position: absolute; top: 12px; z-index: 2`, `background: rgb(252, 250, 245)`, `border-radius: 22px`, `padding: 18px 22px 12px`, `box-shadow: rgba(15, 30, 46, 0.1) 0px 0px 0px 1px, rgba(15, 30, 46, 0.04) 0px 2px 4px 0px, rgba(15, 30, 46, 0.34) 0px 28px 60px -24px`. Contains 3-column grid of `248×44px` role links (`border-radius: 12px`, `padding: 0 8px`).
  - **Resources (`div.nav-panel.nav-res`):** `398×279px`, `display: grid`, `grid-template-columns: 165.766px 140.688px`, `gap: 40px`, `padding: 18px 30px 12px 22px`, `background: rgb(252, 250, 245)`, `border-radius: 22px`, same elevation shadow as `.nav-hire`.

### 1B. Shared Site Header (`header.site-header` on `/pricing`, `/integrations`, `/hire`)
- **Position & Dimensions (1440px):** Floating pill bar `1184×58px` at `x: 128px, y: 16px`, `position: fixed`, `background: rgb(252, 249, 248)`, `border: 1px solid rgb(229, 226, 223)`, `border-radius: 12px`.
- **Scrolled State (`scrollY = 600`):** Retains `1184×58px` fixed at `y: 16px` with `backdrop-filter: blur(18px)` and `background: rgb(252, 249, 248)`.
- **Position & Dimensions (375px):** `342×64px` at `x: 17px, y: 16px`.
- **Dropdown Menu (`div.dropdown-panel.hire-menu`):** `132×364px` at `y: 81px` (appears on hover/click of nav trigger).
- **Omission on `/contact-sales`:** `header` is not rendered on `/contact-sales` (`main` starts at `y: 0`).

---

## 2. Mobile Navigation Drawer (`375px`)

| Property | Home Drawer (`/`) | Site Shell Drawer (`/pricing`, `/integrations`, `/hire`) |
|---|---|---|
| **Hamburger Toggle** | `button.nav-burger` (`40×40px` at `x: 315, y: 20`) | `button.menu-toggle` (`24×32px` at `x: 337, y: 32`) |
| **Open Panel** | `div.nav-links` (`328×342px` at `x: 16, y: 78`) | Floating panel (`340×314px` at `x: 18, y: 88`) |
| **Panel Background** | `rgb(252, 250, 245)` | `rgb(252, 249, 248)` |
| **Backdrop Overlay** | None detected | `div.nav-shade` (`375×812px`, `background: rgba(0, 0, 0, 0.2)`) |
| **Submenu Accordions** | Flat/nested nav links inside `.nav-links` | `40px`-tall trigger rows inside floating panel |

---

## 3. Hero Section

### 3A. Home Hero (`section#hero.jhp` / `section.jh` on `/`)
- **Container (1440px):** `1425×1002px` (variant `jhp`) or `1425×797px` (variant `jh`), `padding: 144px 57.6px 0px` (`128px 57.6px 0px` in `jh`).
- **Headline (`h1.jhp-t`):**
  - **Typography:** `"STK Bureau Serif", "Bureau Fallback", Georgia, serif`, `103.68px`, `font-weight: 400`, `line-height: 98.496px`, `letter-spacing: -3.6288px`, `color: rgb(15, 30, 46)`.
  - **Mixed / Gradient Accent (`span.jhp-gold`):** `background-image: linear-gradient(rgb(247, 184, 68), rgb(198, 136, 9))`, `color: rgba(0, 0, 0, 0)` (background-clipped gradient text), `padding: 0 6.22px 6.22px 0`.
- **Subtitle (`p.jhp-sub`):** `680px` max-width centered (`margin: 22px 314.9px 0`).
- **Interactive Prompt Composer (`form.composer`):** `808×138px` centered (`x: 309, y: 505`), containing a `772×58px` input/textarea and primary submit CTA:
  - **Primary CTA (`a.btn.btn-ink` / `button.btn.btn-ink` — "Try for free →"):**
    - **Default:** `132×40px`, `padding: 0 18px`, `border-radius: 999px`, `background: rgb(15, 30, 46)`, `color: rgb(252, 250, 245)`.
    - **Hover:** `background: rgb(27, 46, 66)`, `color: rgb(252, 250, 245)`.
    - **Focus:** `box-shadow: rgba(255, 255, 255, 0.16) 0px 1px 0px 0px inset, rgba(15, 30, 46, 0.2) 0px 1px 1px 0px, rgba(15, 30, 46, 0.5) 0px 6px 14px -6px`.
- **Prompt Suggestion Chips (`.jhp-chip.jh-chip`):** `38px` height (`121px–138px` width), `padding: 0 14px`, `border-radius: 999px`, `background: rgba(255, 255, 255, 0.92)`, `border: 1px solid rgba(255, 255, 255, 0.92)`, `color: rgb(15, 30, 46)` (e.g., "Chase invoices", "Answer leads", "Client reports", "Watch ad spend").

### 3B. Subpage Heroes (1440px vs. 375px)
- **Pricing (`section.pricing-hero.container`):** `1184×1215px` (1440px) → `342×2139px` (375px).
- **Integrations (`section.catalog-hero.container`):** `1184×463px` (1440px) → `342×425px` (375px).
- **Hire (`section.usecase-hero.hire-hero`):** `1440×497px` (1440px) → `375×440px` (375px).

---

## 4. Trust / Logo Strip

- **Home Hero / `section.jrefs`:**
  - Located directly below the hero composer (`y: 936px` in `jhp`, or `section.jrefs` `1425×185px`, `padding: 64px 0 24px` in `jh`).
  - Logos rendered as `<img>` elements at `42px` height (widths `43px–92px`) with `opacity: 0.8`.
- **Hire Compliance / Trust (`section.uc-trust.uc-section` on `/hire`):**
  - `1440×810px` (1440px) → `375×1495px` (375px), centered `800×128px` `.uc-sectionhead` ("Compliant, private, and in your control.").

---

## 5. Interactive Role / Jobs Showcase

- **Home (`section.s-roles` / `section.jroles`):**
  - **1440px:** `1184×1035px` (`padding: 24px 24px 120px`). Features `.jr-grid` (`grid-template-columns: 140px minmax(0px, 1fr)` / `140px 446px`) paired with `.jr-card` (`704×571px`) and `.jr-tools` (`446×26px`).
  - **Carousel / Dot Controls:** Circular controls (`border-radius: 50%`, `background: rgb(255, 255, 255)` inactive, `rgb(15, 30, 46)` active).
  - **375px:** Collapses from `1646px`/`1035px` desktop layout into `360×1202px` stacked layout.
- **Hire Page (`section.uc-section.hire-roles` on `/hire`):**
  - `1440×2173px` (1440px) → `375×2868px` (375px), displaying role cards ("Media Buyer", etc.) without top tab pills.

---

## 6. Feature / Bento / Tabbed Sections

- **Home Bento / Workflow (`section.jw` / `section.s`):**
  - `1376×2656px`, `padding: 96px 24px 112px`.
  - **Large Showcase Tiles (`.jw-tile`):** `880×600px`.
- **Home Steps (`section.jsteps`):**
  - `1425×684px`, `padding: 104px 24px`, heading `84px`, containing 3 `.step` rows (`670×138px` each).
- **Home Capabilities Grid (`section.jcaps`):**
  - `1184×645px`, `padding: 24px 24px 112px`.
  - **4-Column Grid (`.jcaps-grid`):** `grid-template-columns: 275px 275px 275px 275px` on 1440px.
- **Home Trust Cards (`section.jtrust`):**
  - `1425×979px`, `padding: 104px 24px 112px`, containing 3 vertical cards (`379×504px` each).
- **Pricing Included Grid (`section.included.container`):**
  - `1184×831px` (1440px) → `342×1435px` (375px).
  - **3-Column Grid:** `grid-template-columns: 393.328px 393.328px 393.344px` on 1440px.

---

## 7. Integrations Directory (`/integrations`)

- **Search Input (`input[type="search"]` / `.catalog-hero input`):**
  - **Default:** `640×63px`, `padding: 16px 16px 16px 44px`, `border: 1px solid rgb(231, 224, 203)`, `border-radius: 100px`.
  - **Focus:** `border: 1px solid rgb(195, 182, 141)`, `box-shadow: rgba(75, 75, 75, 0.04) 0px 2px 20px 0px`.
  - **Empty / Zero-Match State (tested with `"zzzznoMatchXYZ999"`):** Updates `.catalog-count` text to `"Showing 0 out of 3,000+ integrations"`.
- **Category Filter Sidebar (`aside` inside `.catalog-body`):**
  - **Dimensions:** `290px` wide sidebar (`x: 128, y: 550`), containing `256×35px` `.category` links (`border-radius: 4px`).
  - **Inactive State:** `background: rgba(0, 0, 0, 0)`, `color: rgb(17, 26, 36)`.
  - **Active / Selected State (verified on click):** `background: rgb(252, 245, 223)`, `color: rgb(132, 98, 7)`.
- **Integration Cards (`a.catalog-card`):**
  - **Default:** `282×99px`, `padding: 16px 12px 16px 16px`, `background: rgb(255, 255, 255)`, `border: 1px solid rgb(231, 224, 203)`, `border-radius: 12px`.
  - **Hover:** `border: 1px solid rgb(195, 182, 141)`, `box-shadow: rgba(0, 0, 0, 0.08) 0px 2px 5px 0px`.
- **Pagination:** Numbered pagination bar (`1 2 3 4 5 … 33 Next →`).
- **Responsive (1440px → 375px):** `.catalog-body` grows from `1184×4004px` to `342×10188px` as cards stack into a single column.

---

## 8. Pricing Page (`/pricing` & Home `section.rates`)

- **Billing Toggle:** *Not present* on `/pricing` (verified via DOM inspection of `.pricing-hero`). Instead, the Team plan uses an interactive **Credit Tier Selector**.
- **Credit Tier Selector (`button.credit-trigger` inside `.simple-card.featured`):**
  - **Trigger Default:** `342×50px`, `background: rgb(255, 255, 255)`, `border: 1px solid rgb(250, 199, 117)`, `border-radius: 8px` (displays `"5,000 credits / mo"`).
  - **Open Dropdown (`.credit-menu` on click):** `342×373px`, `background: rgb(255, 255, 255)`, `border: 1px solid rgba(0, 0, 0, 0.08)`, `border-radius: 12px`, `box-shadow: rgba(20, 21, 26, 0.14) 0px 12px 32px 0px`. Lists tiered credit/price pairs (`5,000 credits / $49.99`, `6,000 credits / $59.99`, `7,000 credits / $69.99`, etc.).
- **Plan Cards (`.simple-card` on `/pricing`):**
  - **Standard Card (Free / Enterprise):** `384×608px`, `padding: 20px`, `background: rgb(255, 255, 255)`, `border: 1px solid rgba(0, 0, 0, 0.08)`, `border-radius: 12px`.
  - **Featured Card (`.simple-card.featured` — Team):** `384×608px`, `border: 1px solid rgb(250, 199, 117)`.
  - **Home Rates Cards (`section.rates .plan`):** `378×568px` (`.plan` and `.plan.plan-hl`).
- **Credits Explanation (`section.credits-section.container`):** `1184×1528px` (1440px) → `342×2803px` (375px).
- **FAQ Accordion (`section.faq` on `/pricing`, 10 items):**
  - **Trigger Button:** `800×62px` (`1440px`).
  - **Collapsed Item Height:** `800×63px`.
  - **Expanded Item Height (on click):** `800×147px`.

---

## 9. Testimonials / Case Study Cards

- **Hire Page (`section.testimonials` on `/hire`):**
  - **Section:** `1440×1381px` (1440px) → `375×916px` (375px).
  - **Wall Card (`.wall-card`):** `384×212px`, `padding: 20px 24px 24px`, `background: rgb(255, 255, 255)`, `border: 1px solid rgb(231, 231, 231)`, `border-radius: 16px`.
- **Home Page (`section.jquotes`):**
  - `1184×1049px`, `padding: 112px 24px 96px`, heading `72px`.

---

## 10. Contact Sales / Multi-Step Form (`/contact-sales`)

- **Structure:** 5-step wizard (`fieldset.demo-step`, `"STEP 1 OF 5"`) with Back (`button.demo-back`) and Primary Submit (`button.button.button-primary`) controls.
- **Text Input (`input`):**
  - **Default:** `460×50px`, `background: rgb(255, 255, 255)`, `border: 1px solid rgb(220, 218, 214)`, `border-radius: 12px`.
  - **Focus:** `border: 1px solid rgb(42, 102, 255)`, `box-shadow: rgba(42, 102, 255, 0.15) 0px 0px 0px 3px`.
  - **Error / Invalid (verified via empty submit):** `border: 1px solid rgb(194, 65, 45)` (`:invalid` state triggered on 33 form/fieldset/input nodes).
- **Submit Button (`button.button.button-primary`):**
  - `460×52px`, `background: rgb(15, 30, 46)`, `color: rgb(252, 250, 245)`, `border-radius: 999px`.

---

## 11. Footer (`footer.container.site-footer`)

- **1440px:** `1184×632px`, `padding: 64px 0 0`, `background: rgba(0, 0, 0, 0)`.
  - **Link Groups (`.footer-groups`):** `1184×286px` row containing 6 column groups (`288px` brand/first column + five `163px` link columns).
- **375px:** `342×1657px` (`327×1678px` on `/`, `342×1047px` for `compact-footer` on `/hire`), stacking column groups vertically with `0px` horizontal overflow (`scrollWidth === 375`).

---

## 12. Cookie Consent Banner

- **Observed Status:** **Not present.** Across all 5 inspected routes (`/`, `/pricing`, `/integrations`, `/contact-sales`, `/hire`) at both `1440px` and `375px`, zero visible cookie/consent banners (`[id*="cookie"]`, `[class*="cookie"]`, `[id*="consent"]`, `[id*="onetrust"]`) were rendered in the DOM.
