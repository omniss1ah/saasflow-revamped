# Behaviour & Functional Specification — `lindy.ai`

> **Inspected routes:** `/`, `/pricing`, `/integrations`, `/blog`, `/contact-sales`
> **Tooling:** Playwright (`chromium` headless, `1440×900` desktop & `390×844` mobile)
> **Note on data:** All user flows, URL params, storage keys, cookies, and network calls below were directly observed. Any inferred backend schema or mock endpoint needed to reproduce the site is explicitly marked `INFERRED`.

---

## 1. User Flows & Interactive Components

### 1.1 Navigation Dropdowns (`/`, `/pricing`, `/integrations`, `/blog`, `/contact-sales`)
- **DOM Structure:** `<header class="nav">` (Home) / `<header class="bn">` (Sub-pages) containing native `<details class="nav-dd">` (or `.bn-dd`) with `<summary>` triggers:
  - `"Hire Lindy for"` (`.nav-dd.dd-wide`, 19 links in `.nav-panel`)
  - `"Resources"` (`.nav-dd`, 9 links in `.nav-panel`)
- **Step-by-step Flow:**
  1. **Hover:** Hovering `<summary>` sets `open` attribute on `<details>` (`openAfterHover: true`) and animates `.nav-panel` in (`navIn` / `bnIn`, `240ms`).
  2. **Click:** Clicking `<summary>` toggles the `open` attribute.
  3. **Keyboard:** Focusing `<summary>` via `Tab` and pressing `Enter` opens `<details>` (`navKeyEnterOpen: true`). Pressing `Escape` closes the open `<details>` (`navKeyEscOpen: false`).

### 1.2 Mobile Menu & Scroll Lock (`390×844` viewport)
- **Trigger:** `.nav-burger` (or `.bn-burger`) button.
- **Step-by-step Flow:**
  1. Initial state: `.nav.scrolled` (`body` / `html` `overflow: clip visible`).
  2. **Click `.nav-burger`:** Adds `.menu-open` class to `.nav` (`.nav.scrolled.menu-open`) and sets `.nav-links` to `display: flex` with `navIn` (`240ms`) animation.
  3. **Scroll Lock:** **None observed** on `body` or `html` (`bodyOverflow` and `htmlOverflow` remain `clip visible`; no `overflow: hidden` or lock class added to `<body>`).
  4. **Escape Key:** Pressing `Escape` removes `.menu-open` from `.nav` (`.nav.scrolled`).

### 1.3 Jobs / Roles Switcher (`/`)
- **DOM Structure:** 8 role buttons (`.jr-btn[data-role="0..7"]`) paired with `.jr-card`:
  - `0`: `Account Manager` (`aria-pressed="true"` initially)
  - `1`: `Media Buyer`
  - `2`: `Social Media Manager`
  - `3`: `Sales Development Rep`
  - `4`: `Executive Assistant`
  - `5`: `Receptionist`
  - `6`: `Bookkeeper`
  - `7`: `Customer Service Rep`
- **Step-by-step Flow:**
  1. Clicking a `.jr-btn` updates the active `aria-pressed` state and swaps/updates `.jr-card` content (e.g., `"Job description · Account Manager · Hours: 24/7 · Start date: today · Reports to: you"`).
  2. Triggers `@keyframes jrIn` (`500ms`, `cubic-bezier(0.2, 0.7, 0.2, 1)`) on `.jr-card` and `width` transition (`500ms`) on `.jr-btn i`.

### 1.4 Pricing Credit-Tier Selector & FAQ Accordions (`/pricing`)
- **Billing Toggle:** **No Monthly/Annual billing toggle exists** on `/pricing` (`switches: 0`, no "Annual"/"Yearly" toggle).
- **Credit-Tier Dropdown (Team Plan):**
  1. Triggered by `button.credit-trigger` (default: `"5,000 credits / mo"`, `$49.99/mo`).
  2. Clicking `.credit-trigger` opens a list of **14 credit tiers** (`<li>` items) grouped into:
     - **Individual:** `5,000` (`$49.99`), `6,000` (`$59.99`), `7,000` (`$69.99`), `8,000` (`$79.99`), `15,000` (`$99.99`), `20,000` (`$149.99`), `35,000` (`$199.99`), `45,000` (`$299.99`)
     - **SMALL TEAMS:** `70,000` (`$399.98`), `105,000` (`$599.97`), `175,000` (`$999.95`)
     - **GROWING TEAMS:** `350,000` (`$1,999.90`), `700,000` (`$3,999.80`), `1,750,000` (`$9,999.50`)
  3. Selecting an option updates the Team plan price and credit label client-side without URL changes or API calls.
- **FAQ Accordions:**
  - Rendered inside `<motion-disclosures class="faq-list">` using 10 native `<details>` + `<summary>` elements.
  - **Multi-open behavior:** Clicking item 1 then item 2 leaves **both** open (`[true, true, false]`).
  - Arrow/chevron icon (`summary span::after`) rotates via `transition: transform var(--disclosure-duration, .3s) cubic-bezier(.455, .03, .515, .955)`.

### 1.5 Integrations Search, Filtering & Pagination (`/integrations`)
- **Catalog Size:** `3,280` `.catalog-card` elements rendered in the DOM on `/integrations`.
- **Search (`input#integration-search`):**
  1. Typing `"slack"` filters `.catalog-card` elements **client-side** (no API/fetch call triggered) from `3,280` total cards down to `2` visible cards (`display !== 'none'`).
  2. Syncs query to URL parameter: `?0_*_contain=slack`.
- **Pagination (`.catalog-pagination`):**
  - Standard `<a href>` route links: `/integrations#All`, `/integrations/page/2#All` ... `/integrations/page/33#All`, `Next →` (`/integrations/page/2#All`).
- **Category Filtering:** No separate client-side category filter bar was present above the grid; cards link directly to `/integrations/<slug>` (e.g., `/integrations/mcp`, `/integrations/slack`, `/integrations/gmail`).

### 1.6 Blog Category Filtering (`/blog`)
- **Structure:** Editorial listing of `119` `.editorial-card` items on `/blog` grouped by section (`Most popular`, `AI TOOLS`, etc.).
- **Category Filtering:** Clicking a category intro link (e.g., `a.category-intro`) navigates to a dedicated category route (`/blog-category/ai-tools`) rather than filtering in-page via XHR.

### 1.7 Contact Sales Multi-Step Form & Validation (`/contact-sales`)
- **Form Architecture:** Multi-step form (`form.demo-form`, `novalidate="true"`) plus a secondary routing form (`form.demo-route`, `action="https://www.withsherpa.ai/api/websites/d8fed214-41cf-4111-9aab-a045aaa50316/forms/partnerships"`, `method="post"`). Both include a honeypot field `input[name="_gotcha"]`.
- **Step 1 — Work Email (`input[name="email"]`, `required`):**
  - Clicking `Continue` validates client-side and renders messages in `.demo-error`:
    - Empty (`""`) → `"Enter your work email."`
    - Malformed (`"notanemail"`) → `"Enter a valid email address."`
    - Free/personal domain (`"test@gmail.com"`) → `"Please use your work email. For billing or account help, email support@lindy.ai."`
- **Subsequent Steps (observed in DOM):**
  - Radio/option groups: `interest` (5 options, `required`), `usage` (2 options, `required`), `size` (5 options, `required`).
  - Contact details: `name` (`text`, `required`), `company` (`text`, `required`), `phone` (`tel`, `required`, placeholder `"+1 415 555 0123"`).
  - Actions: `← Back` (`type="button"`), `See available times` (`type="submit"`), followed by calendar slot picker (`.demo-days` / `.demo-times`).
  - Partnerships fallback form (`form.demo-route`): `message` (`textarea`, `required`) + `Send message` (`type="submit"`).

---

## 2. State, Storage, Cookies & URL Parameters

### URL Parameters Observed
- `/integrations?0_*_contain=<query>` — Search filter state on `/integrations`.
- `/integrations/page/<n>#All` — Pagination route & hash on `/integrations`.

### `localStorage` Keys Observed
- `lindy_anon_id` — UUID anonymous visitor identifier.
- `ph_attr_cookies` — JSON `{"lindy_anon_id": "..."}`.
- `ph_conv_phc_K8se15sFuhibQ0jQ2zBq5EGkq6xzC2mQVwEjE8aB8CS` — Chat widget session JSON (`{"widgetSessionId": "..."}`).
- `ph_phc_..._posthog` — PostHog distinct ID & session timeout (`1800000` ms).
- `_gcl_ls` — Google Ads click linker state.

### `sessionStorage` Keys Observed
- `ph_phc_..._primary_window_exists`, `ph_phc_..._posthog`, `ph_phc_..._session_registered_properties` — PostHog session state.
- `_rdt_cfg` — Reddit pixel config.
- `_cltk` — Microsoft Clarity token.

### First-Party Cookies Observed (`.lindy.ai` / `www.lindy.ai`)
- `sherpa_visitor_id` (`SameSite=Lax`, `Secure`)
- `lindy_product_nav_v2` (`SameSite=Lax`)
- `lindy_anon_id` (`SameSite=Lax`, `Secure`)
- `lindy_attribution` (`SameSite=Lax`)
- `CookieConsent` (`SameSite=Lax`, `Secure`)
- `__cf_bm` (`HttpOnly`, `Secure`, `SameSite=None`)
- Analytics/ad cookies: `_ga`, `_ga_CB2T2NPD0J`, `_gcl_au`, `_clck`, `_rdt_uuid`, `_twsid`, `_twpid`.

---

## 3. Observed Network / API Calls

| Method | URL | Trigger | Status / Response Shape |
| :--- | :--- | :--- | :--- |
| `POST` | `https://www.lindy.ai/cdn-cgi/rum?` | Page load (Cloudflare RUM) | `204` empty |
| `GET` | `https://chat.lindy.ai/road/array/phc_.../config` | Page load (PostHog/chat widget config) | `200` JSON (`{ analytics, conversations: { enabled, color, greetingText }, ... }`) |
| `POST` | `https://chat.lindy.ai/road/flags/?v=4` | Page load / interaction (feature flags) | `200` JSON (`{ errorsWhileComputingFlags, flags, requestId, evaluatedAt, ... }`) |
| `GET` | `https://forms-na2.hscollectedforms.net/collected-forms/v1/config/json?portalId=242600346&utk=...` | Page load (HubSpot collected forms) | `200` JSON (`{ portalId, submissionsApiDomain, formCaptureEnabled, token }`) |
| `POST` | `https://ingestion.prod.apiarydata.net/api/v2/ingestion/pixel` | Page load (`/blog`, `/contact-sales`) | `201` empty |
| `POST` | `https://www.withsherpa.ai/api/websites/d8fed214-41cf-4111-9aab-a045aaa50316/forms/partnerships` | Partnerships form submit (`/contact-sales`, `action` attribute) | Not submitted during test |

---

## 4. INFERRED Data Model & Mock/API Endpoints

To reproduce `lindy.ai` in a standalone/revamped frontend without external SaaS dependencies:

### `INFERRED` Data Models

```ts
// Role Switcher (/)
export interface RoleShowcase {
  id: number;
  title: string;           // e.g. "Account Manager"
  hours: string;           // "24/7"
  startDate: string;       // "today"
  reportsTo: string;       // "you"
  description: string;
  workflowSteps: string[];
}

// Pricing Credit Tiers (/pricing)
export interface CreditTier {
  credits: number;         // 5000 .. 1750000
  priceMonthly: number;    // 49.99 .. 9999.50
  group: 'individual' | 'small_teams' | 'growing_teams';
}

// Integrations Catalog (/integrations)
export interface IntegrationItem {
  slug: string;            // e.g. "slack"
  name: string;            // e.g. "Slack"
  summary: string;
  iconUrl: string;
  href: string;            // "/integrations/slack"
}

// Blog Articles (/blog)
export interface BlogPost {
  slug: string;
  title: string;
  category: string;        // e.g. "AI TOOLS", "PLATFORMS & TOOLS"
  categorySlug: string;    // e.g. "ai-tools"
  isPopular: boolean;
  href: string;
}

// Contact Sales Lead (/contact-sales)
export interface SalesDemoLead {
  email: string;           // Must pass corporate-domain check
  interest: string;
  usage: string;
  companySize: string;
  name: string;
  company: string;
  phone: string;
  selectedDay?: string;
  selectedTime?: string;
  _gotcha?: string;        // Honeypot (must be empty)
}
```

### `INFERRED` Mock / API Endpoints

| Endpoint | Method | Purpose | Request / Query | Mock Response |
| :--- | :--- | :--- | :--- | :--- |
| `/api/integrations` | `GET` | Optional server-side search/pagination backing `/integrations` | `?q=slack&page=1&limit=100` | `{ items: IntegrationItem[], total: 3280, page: 1, totalPages: 33 }` |
| `/api/demo/availability` | `GET` | Fetch available calendar days/times for Step 4 of `/contact-sales` | `?email=...&size=...` | `{ days: [{ date: "2026-12-31", slots: ["09:00", "10:30", "14:00"] }] }` |
| `/api/forms/contact-sales` | `POST` | Submit qualified demo booking | `SalesDemoLead` JSON | `200 { ok: true, bookingId: "demo_123" }` or `400 { error: "Please use your work email..." }` |
| `/api/forms/partnerships` | `POST` | Submit partnership inquiry (`form.demo-route`) | `{ message: string, _gotcha?: string }` | `200 { ok: true }` |
