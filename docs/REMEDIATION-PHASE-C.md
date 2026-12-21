# Duotek Main Website — Phase C: SEO, Structured Data, Entity & Accessibility Remediation

**Date:** December 17, 2026  
**Target Website:** `https://duotek.ae/`  
**Repository:** `https://github.com/duotek-tech/duotek-web.git` (branch `main`, base `e9ab701c`)  
**Scope:** Phase C Remediation (`SEO-01`, `SEO-02`, `SEO-03`, `GEO-01`, `A11Y-01`, `A11Y-02`, `SEO-05`, `SEO-07`) and Phase B / Migration / Audit Documentation Synchronization.  
**Status:** **Implemented and verified locally on `main` static export (`out/`).** Staged for owner review prior to `git commit` / `git push` (because pushing `main` now triggers automatic production deployment via `HOSTINGER_AUTODEPLOY_ENABLED=true`).

---

## 1. Issue-by-Issue Remediation Status

| Issue ID | Severity | Scope Summary | Local Implementation Status | Verification Method |
|---|---|---|---|---|
| `SEO-01` | High | Duplicate location phrases (`"in Dubai in Dubai"` / `"in the UAE in Dubai"`) across 5 service pages | **Fixed** via unique `seoTitle` strings (`46–62` rendered title chars) without changing slugs or H1s | `check-export.mjs` regex guard + HTML inspection across all `11` service pages |
| `SEO-02` | High | Invalid `Article` JSON-LD (`"https://duotek.aeundefined"`), missing dates, unrelated telephony CTAs & missing related links on 3 insight guides | **Fixed** across all `5` insight articles; guarded optional schema properties; matched CTAs & `relatedLinks` | `check-export.mjs` JSON-LD parser + zero `"undefined"` assertion across `out/` |
| `SEO-03` | High | Keyword overlap between `duotek.ae/software/` and `software.duotek.ae` | **Repositioned** `/software/` metadata & H1 around Duotek Group connected IT/ELV integration + prominent link to `software.duotek.ae` (URL/indexability kept) | Exported HTML metadata, canonical & outbound link validation |
| `GEO-01` | High | Fragmented `Organization` / `subOrganization` / `WebSite` / hours schema & partial `llms.txt` | **Fixed** via static SSR `@graph` (`#organization`, `subOrganization` `https://software.duotek.ae/#organization`, `#website`, `openingHoursSpecification`), visible hours on `/contact/`, expanded `llms.txt` | Static HTML JSON-LD extraction + `check-export.mjs` URL coverage |
| `A11Y-01` | High | WCAG 2.1 AA contrast failures (`3.62:1–4.47:1`) & sub-12px copy (`7px–11px`) | **Fixed** via AA contrast palette (`#4b555a`, `#963f1e`, `#843d22`, `#3f484c`, `#285d3d`, `rgba(250,248,245,.82)`) & `>= 12px` UI / `>= 13.5px` copy floor | Lighthouse Desktop & Mobile (`Accessibility: 100`) + 19-route Playwright computed font-size audit (`0` elements `< 12px`) |
| `A11Y-02` | High | Empty-alt image links & focusable controls inside closed `#mobile-navigation` | **Fixed** with descriptive `aria-label` attributes on thumbnail links, native `inert={!open}` on `#mobile-navigation`, and `Escape` focus restoration | `check-export.mjs` empty-link check + Playwright Tab/Escape focus tests (`leakedToClosedDrawer: false`) |
| `SEO-05` | Medium | Broken `"Networking"` solution mapping on Retail industry badge | **Fixed** by mapping `"Networking": "/it-services/networking/"` in `industry-link.tsx` | `check-export.mjs` `/industries/` HTML check + rendered `href` check |
| `SEO-07` | Low | Long metadata strings, `BreadcrumbList` Home URL missing trailing slash & outbound link review | **Fixed** trailing slash on `Home` breadcrumb (`https://duotek.ae/`), tightened long titles/descriptions (`maxTitleLen: 66`, `maxDescLen: 150`), verified social URLs without guessing | `check-export.mjs` `BreadcrumbList` & length checks + live HTTP status check on Instagram/Facebook |

---

## 2. Modified Files & Implementation Rationale

1. **`SEO-01` & `SEO-07` — Service & Overview Metadata**
   - [content/service-pages.ts](file:///Users/nadeerep/my_projects/duotek-web/content/service-pages.ts): Added explicit `seoTitle` per service (`A`–`K`) and refined descriptions cleanly (`104–121` chars) while preserving all visible `<h1>` headings (`service.title`), slugs, and canonical URLs.
   - [app/it-services/[slug]/page.tsx](file:///Users/nadeerep/my_projects/duotek-web/app/it-services/[slug]/page.tsx) & [app/elv-services/[slug]/page.tsx](file:///Users/nadeerep/my_projects/duotek-web/app/elv-services/[slug]/page.tsx): Replaced `` `${service.title} in Dubai` `` with `service.seoTitle`.
   - [app/elv-services/page.tsx](file:///Users/nadeerep/my_projects/duotek-web/app/elv-services/page.tsx) & [app/insights/page.tsx](file:///Users/nadeerep/my_projects/duotek-web/app/insights/page.tsx): Tightened hub titles (`"ELV & Smart Building Systems in Dubai"`, `"UAE IT & ELV Infrastructure Insights"`) so all `28` `<title>` tags fit within `<= 66` characters.

2. **`SEO-02` & `SEO-07` — Insight Articles & `Article` JSON-LD**
   - [content/insights.ts](file:///Users/nadeerep/my_projects/duotek-web/content/insights.ts): Added existing verified imagery (`/images/service-cabling.webp`, `/images/service-amc-v2.webp`, `/images/service-infrastructure-hero.webp`), descriptive `imageAlt`, genuine Git-verifiable dates (`publishedAt: "2026-12-15"` matching `e7e343ed`, `modifiedAt: "2026-12-17"` for updated guides; `"2026-12-15"` preserved on unchanged 3CX guides), topic-matched CTA properties (`ctaTitle`, `ctaDescription`, `ctaHref`, `ctaLabel`), `relatedLinks` across all `5` articles, plus concise `seoTitle`/`seoDescription` overrides keeping visible article `<h1>` titles intact.
   - [app/insights/[slug]/page.tsx](file:///Users/nadeerep/my_projects/duotek-web/app/insights/[slug]/page.tsx): Conditionally guards `image`, `imageAlt` caption, `datePublished`, and `dateModified` so missing optional fields are omitted instead of serializing `"undefined"`. Connects `author` and `publisher` `@id` to `https://duotek.ae/#organization` and renders each article's topic-relevant CTA.

3. **`SEO-03` — Corporate Software Division Positioning**
   - [app/software/page.tsx](file:///Users/nadeerep/my_projects/duotek-web/app/software/page.tsx): Repositioned `<title>` (`"Duotek Software Division & Connected Systems | Duotek Group"`), meta description (`143` chars), and `<h1>` (`"Connecting IT & ELV infrastructure with dedicated software engineering."`) around Duotek Group systems integration while linking prominently with descriptive anchor copy and `TrackedAnchor` to `https://software.duotek.ae/`. Route `/software/` remains indexable with its original canonical URL and GA4 click events intact.

4. **`GEO-01` — Unified Entity Graph, Visible Hours & `llms.txt`**
   - [app/layout.tsx](file:///Users/nadeerep/my_projects/duotek-web/app/layout.tsx): Replaced Next `<Script>` (which deferred JSON-LD injection until client hydration) with static `<script id="duotek-organization" type="application/ld+json">` so crawlers read the full `@graph` directly in static HTML. Defined `@id: "https://duotek.ae/#organization"`, `legalName: "Duotek International LLC"`, `contactPoint` entries, `openingHoursSpecification` (Mon–Fri `08:30–17:30`, Sat `08:30–13:00`), bidirectional `subOrganization` (`https://software.duotek.ae/#organization`), and `@id: "https://duotek.ae/#website"` (`WebSite`).
   - [app/contact/page.tsx](file:///Users/nadeerep/my_projects/duotek-web/app/contact/page.tsx): Added visible `Working hours (GST)` (`Mon–Fri 08:30–17:30 · Sat 08:30–13:00`) alongside address, phone, email, and WhatsApp so visible page copy matches JSON-LD and `llms.txt`.
   - [components/services/service-detail.tsx](file:///Users/nadeerep/my_projects/duotek-web/components/services/service-detail.tsx): Linked `Service.provider` `@id` to `https://duotek.ae/#organization`.
   - [llms.txt](file:///Users/nadeerep/my_projects/duotek-web/llms.txt): Expanded Markdown directory with all `11` service pages, all `5` insights, corporate vs. `software.duotek.ae` division roles, verified office details, and an explicit non-guarantee accuracy note (synced into `public/llms.txt` and `out/llms.txt` via `scripts/prepare-public.mjs`).

5. **`A11Y-01` & `A11Y-02` — WCAG Contrast, Typography Scale & Keyboard Focus**
   - [app/globals.css](file:///Users/nadeerep/my_projects/duotek-web/app/globals.css):
     - Upgraded all muted light-surface copy tokens to `#4b555a` (plus `#3f484c` on `#d9d4cd`), copper light-surface accents to `#963f1e` / `#843d22`, hiring badge to `#285d3d`, and dark-surface secondary copy to `rgba(250, 248, 245, 0.82)`.
     - Raised sub-12px copy/labels on `<1600px` and mobile breakpoints to a minimum `12px` for UI labels/nav/meta and `13px–14px` for readable descriptions and form inputs, while updating `.practice-composition` row sizing (`minmax(310px, auto) minmax(250px, auto)`) so panels expand cleanly without clipping.
   - [components/services/service-catalog.tsx](file:///Users/nadeerep/my_projects/duotek-web/components/services/service-catalog.tsx) & [components/services/service-overview.tsx](file:///Users/nadeerep/my_projects/duotek-web/components/services/service-overview.tsx): Added descriptive `aria-label` names on image thumbnail `<Link>` wrappers while retaining `alt=""` inside decorative nested `<Image>` tags.
   - [components/layout/site-header.tsx](file:///Users/nadeerep/my_projects/duotek-web/components/layout/site-header.tsx): Added `inert={!open}` natively on `#mobile-navigation`, moved focus into the drawer upon open, and implemented `Escape` closing + focus restoration cleanly back to `.menu-toggle` (and desktop `<details.nav-menu>` `summary`).

6. **`SEO-05`, `SEO-07` & Regression Guardrails**
   - [components/ui/industry-link.tsx](file:///Users/nadeerep/my_projects/duotek-web/components/ui/industry-link.tsx): Added `"Networking": "/it-services/networking/"`.
   - [components/ui/breadcrumbs.tsx](file:///Users/nadeerep/my_projects/duotek-web/components/ui/breadcrumbs.tsx): Standardized `Home` schema URL from `https://duotek.ae` to `https://duotek.ae/`.
   - [scripts/check-export.mjs](file:///Users/nadeerep/my_projects/duotek-web/scripts/check-export.mjs) & [scripts/release-browser-check.mjs](file:///Users/nadeerep/my_projects/duotek-web/scripts/release-browser-check.mjs): Added automated guards for duplicate geographic metadata phrases, `<= 72` char titles / `40–170` char descriptions, non-`"undefined"` valid `Article` JSON-LD across all insights, topic-accurate insight CTAs, static `#organization`/`#website`/`subOrganization` presence, `BreadcrumbList` Home trailing slash, `llms.txt` route coverage, zero empty-name links, and Playwright `inert` + `Escape` focus restoration checks.
   - **External Link Check (`SEO-07`):** Verified live HTTP `200` on `https://www.instagram.com/duotekit/`. `https://www.facebook.com/share/1C9YsbggDi/?mibextid=wwXIfr` returned `HTTP 400` to scripted GET (matching `software.duotek.ae` and preserved unmodified rather than guessing an unverified slug).

---

## 3. Before-and-After Results

| Dimension | Before Phase C (`e9ab701c`) | After Phase C (Local Export Verification) |
|---|---|---|
| Service title geographic duplication (`SEO-01`) | `5` routes emitted `"in Dubai in Dubai"` or `"in the UAE in Dubai"` | **`0`** duplicate location strings across all `28` routes |
| Insight `Article` image schema (`SEO-02`) | `3` guides emitted `"image": "https://duotek.aeundefined"` & no dates/links | All `5` guides emit valid `ImageObject`, `datePublished`, `dateModified`, `relatedLinks`, and topic CTA |
| Export `<title>` & `<meta name="description">` lengths | Max title `80` chars (`cat6-vs-cat6a`); max desc `188` chars (`3cx` guide) | Max title **`66`** chars; descriptions **`104–150`** chars across all `28` routes |
| Root Entity Schema (`GEO-01`) | Deferred Next `<Script>`, no `@id`, no `WebSite`, no `subOrganization`, no hours | Static SSR `@graph` with `#organization`, `#website`, `subOrganization` (`software.duotek.ae`), `openingHoursSpecification` |
| Lighthouse Accessibility (Desktop / Mobile) | `97` / `97` (`4` color-contrast failures) | **`100`** / **`100`** (`0` color-contrast or accessibility failures) |
| Lighthouse SEO (Desktop / Mobile) | `100` / `100` | **`100`** / **`100`** (`28/28` routes valid) |
| Minimum visible rendered text size (`<1600px`) | `7px–11px` across tags, metadata, footer, and cards | **`0` elements `< 12px`** verified across `19` rendered routes |
| Empty-name links (`A11Y-02`) | `14` empty-alt `<Link><Image alt=""></Link>` elements across services pages | **`0`** empty-name links (`check-export.mjs` + Playwright `19` routes) |
| Closed mobile drawer focus (`A11Y-02`) | No `inert`; `<summary>`, `tel:`, and `<button>` focusable when closed | `inert={!open}` enforced (`leakedToClosedDrawer: false`); `Escape` closes & restores focus |
| `BreadcrumbList` Home item (`SEO-07`) | `https://duotek.ae` (no trailing slash) | `https://duotek.ae/` on all breadcrumb routes |

---

## 4. Verification Results (Local Static Build — Pre-Commit)

All checks ran against the clean final build of `main` (`out/`):

- **`node scripts/prepare-public.mjs`:** Synced `.htaccess`, `robots.txt`, and expanded `llms.txt` cleanly into `public/`.
- **`./node_modules/.bin/eslint app components content lib scripts`:** Passed (`0` errors, `0` warnings).
- **`./node_modules/.bin/tsc --noEmit`:** Passed (`0` errors).
- **`./node_modules/.bin/next build --webpack`:** Passed (`32/32` static outputs written to `out/`).
- **`node scripts/check-export.mjs`:** Passed (`28` canonical routes, unique titles & descriptions, zero duplicate geographic strings, valid `Article`/`Service`/`FAQPage`/`BreadcrumbList`/`Organization`/`WebSite` JSON-LD with zero `"undefined"`, `llms.txt` coverage, zero empty links, initial `inert`, and intact `.htaccess` Phase B security headers + all `10` permanent redirects & `8` retired 404 rules).
- **`git diff .htaccess scripts/verify-historical-urls.mjs`:** Empty — Phase B security headers, custom `404.html` handling, and historical redirects remain untouched.
- **`node scripts/release-browser-check.mjs` (Headless Chromium on `http://localhost:4173`):** **`23/23` PASS**, including `320px–1920px` zero horizontal overflow, Mega Menu, Service filters (`4/7/11`), Industry tabs, FAQ accordion, mocked Web3Forms error/success states across home/dialog/contact/careers, closed drawer `inert`, `Escape` focus restoration, reduced-motion visibility (`opacity: 1`), zero JS errors, and zero hydration mismatches.
- **Multi-Route Playwright DOM & Keyboard Sweep (`19` representative routes at `1440×900` & `390×844`):** `anyOverflow: false`, `badH1: []`, `anyTinyText: []`, `anyEmptyLinks: []`, `leakedToClosedDrawer: false`, `desktopMenuAfterEsc: { open: false, focusedSummary: true }`.
- **`node scripts/release-lighthouse.mjs` (Simulated local preview `http://localhost:4173`):**
  - Desktop: Performance **`99`**, Accessibility **`100`**, Best Practices **`100`**, SEO **`100`** (`LCP 0.8 s`, `CLS 0.013`, `TBT 0 ms`).
  - Mobile: Performance **`83`**, Accessibility **`100`**, Best Practices **`100`**, SEO **`100`** (`LCP 4.0 s`, `CLS 0.002`, `TBT 10 ms` — mobile font/asset performance items remain scoped to Phase D).
- **Updated Screenshots Captured & Visually Inspected:** `docs/seo-audit/evidence/desktop-1440x900.png` and `docs/seo-audit/evidence/mobile-390x844.png`.

---

## 5. Deployment Checklist & Governance Notice

> **Important:** `HOSTINGER_AUTODEPLOY_ENABLED` is `true` on `duotek-tech/duotek-web` (`false` on `nadeerep07/duotek-web`), and Hostinger automatic deployment is restored for `duotek.ae`. **Pushing approved commits to `main` automatically triggers GitHub Actions deployment to `production` and Hostinger live rollout.**

1. Review `git status` and `git diff` across source files, updated Phase B/migration docs, and `docs/REMEDIATION-PHASE-C.md`.
2. After explicit approval, commit verified Phase B docs + Phase C changes and push to `origin/main` (`duotek-tech/duotek-web`).
3. After GitHub Actions completes and Hostinger pulls `production`:
   - Verify live `https://duotek.ae/` security headers, `/RELEASE.txt` `404`, and branded `404.html` remain intact.
   - Verify `28/28` sitemap URLs and `18/18` historical URLs on `https://duotek.ae/`.
   - Inspect live `<title>` & `<script type="application/ld+json">` on service pages, `/software/`, and all `5` `/insights/*/` articles.
   - Confirm `https://software.duotek.ae/` remains completely untouched.
4. **Remaining Non-Phase-C Items:** Keep `ARCH-02` SSL SAN provisioning in Hostinger hPanel pending (`www.duotek.ae` DNS CNAME resolves to `duotek.ae`, but SSL SAN still covers `duotek.ae` only). Proceed to Phase D (`PERF-01`..`PERF-04`) only after Phase C live approval.
