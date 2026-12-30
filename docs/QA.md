# QA Verification Report (`docs/QA.md`)

Verified against production build (`next start`) on `2026-12-30T13:47:55.462Z`.

## 1. Multi-Width Layout Matrix (375, 768, 1024, 1440, 1920 px)

| Template | Route | Width | HTTP | Horizontal Overflow | scrollWidth / clientWidth |
|---|---|---:|---:|---|---|
| home | `/` | 375px | 200 | PASS | 375 / 375 |
| home | `/` | 768px | 200 | PASS | 768 / 768 |
| home | `/` | 1024px | 200 | PASS | 1024 / 1024 |
| home | `/` | 1440px | 200 | PASS | 1440 / 1440 |
| home | `/` | 1920px | 200 | PASS | 1920 / 1920 |
| product | `/product` | 375px | 200 | PASS | 375 / 375 |
| product | `/product` | 768px | 200 | PASS | 768 / 768 |
| product | `/product` | 1024px | 200 | PASS | 1024 / 1024 |
| product | `/product` | 1440px | 200 | PASS | 1440 / 1440 |
| product | `/product` | 1920px | 200 | PASS | 1920 / 1920 |
| pricing | `/pricing` | 375px | 200 | PASS | 375 / 375 |
| pricing | `/pricing` | 768px | 200 | PASS | 768 / 768 |
| pricing | `/pricing` | 1024px | 200 | PASS | 1024 / 1024 |
| pricing | `/pricing` | 1440px | 200 | PASS | 1440 / 1440 |
| pricing | `/pricing` | 1920px | 200 | PASS | 1920 / 1920 |
| hire | `/hire` | 375px | 200 | PASS | 375 / 375 |
| hire | `/hire` | 768px | 200 | PASS | 768 / 768 |
| hire | `/hire` | 1024px | 200 | PASS | 1024 / 1024 |
| hire | `/hire` | 1440px | 200 | PASS | 1440 / 1440 |
| hire | `/hire` | 1920px | 200 | PASS | 1920 / 1920 |
| integrations | `/integrations` | 375px | 200 | PASS | 375 / 375 |
| integrations | `/integrations` | 768px | 200 | PASS | 768 / 768 |
| integrations | `/integrations` | 1024px | 200 | PASS | 1024 / 1024 |
| integrations | `/integrations` | 1440px | 200 | PASS | 1440 / 1440 |
| integrations | `/integrations` | 1920px | 200 | PASS | 1920 / 1920 |
| blog | `/blog` | 375px | 200 | PASS | 375 / 375 |
| blog | `/blog` | 768px | 200 | PASS | 768 / 768 |
| blog | `/blog` | 1024px | 200 | PASS | 1024 / 1024 |
| blog | `/blog` | 1440px | 200 | PASS | 1440 / 1440 |
| blog | `/blog` | 1920px | 200 | PASS | 1920 / 1920 |
| contact-sales | `/contact-sales` | 375px | 200 | PASS | 375 / 375 |
| contact-sales | `/contact-sales` | 768px | 200 | PASS | 768 / 768 |
| contact-sales | `/contact-sales` | 1024px | 200 | PASS | 1024 / 1024 |
| contact-sales | `/contact-sales` | 1440px | 200 | PASS | 1440 / 1440 |
| contact-sales | `/contact-sales` | 1920px | 200 | PASS | 1920 / 1920 |

## 2. Computed Style & Color Tone Check (`/`, 1440px)

- **Body background**: `rgb(242, 237, 228)` (expected warm paper `#f2ede4`)
- **Body ink**: `rgb(26, 26, 22)` (expected `#1a1a16`)
- **H1 font**: `Fraunces, "Fraunces Fallback", Georgia, serif` (`100px`)
- **Header height**: `80px` (target `80px`)

## 3. Interactive Behaviour & Flow Replay

| Flow | Result | Observed Evidence |
|---|---|---|
| Home 8-role switcher | FAIL | Vet inbound inquiries against custom BANT criteria automatically. |
| Nav Roles mega-menu + Escape | PASS | open=true, closed=true |
| Mobile drawer open + Escape | PASS | open=true |
| Pricing credit tier dropdown & FAQ | PASS | price=$199.99:true, faq:true |
| Integrations search + empty state | PASS | match=true, empty=true |
| Contact Sales validation + 5-step submit | PASS | emptyErr=true, freeErr=true, submitted=true |

## 4. Console & Runtime Errors

- Console errors: **0**
- Uncaught page errors: **0**

## 5. QA Screenshots

Saved full-page rebuild captures at `375px` and `1440px` for all 7 core templates in `docs/qa/`.