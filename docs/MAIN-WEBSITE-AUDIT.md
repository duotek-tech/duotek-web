# Duotek Main Website — Comprehensive Architecture, Accessibility & Deployment Audit

**Audit Date:** December 16, 2026  
**Target Production Origin:** `https://duotek.ae/`  
**Repository:** `/Users/nadeerep/my_projects/duotek-web` (`origin`: `https://github.com/nadeerep07/duotek-web.git`, branch `main`, commit `2cc2c44c`)  
**Audit Mode:** Strictly read-only inspection of repository source, exported `out/` artifacts, and non-destructive live HTTP responses (`https://duotek.ae/` and public comparison with `https://software.duotek.ae/`).  

---

## 1. Executive Summary & Overall Findings

The main website (`https://duotek.ae/`) has already been migrated from the legacy static HTML implementation onto **Next.js 16.5.1 (App Router)** with **React 19.3.1**, **TypeScript 6.0.3**, and **Tailwind CSS v4.3.5**, compiled as a static HTML export (`output: "export"`, `trailingSlash: true`) and deployed to **Hostinger Apache + Hostinger CDN (`hcdn`)** via GitHub Actions (`.github/workflows/deploy.yml`).

Live inspection (`https://duotek.ae/RELEASE.txt` returning `source_commit=2cc2c44c532f6c00f333f98b185e4c4c4616dbbd`) confirms that live production is synchronized with `origin/main` `HEAD` (`2cc2c44c`). Core static page generation, canonical links across all 28 sitemap URLs, local TypeScript compilation (`tsc --noEmit`), and ESLint pass cleanly. However, critical production defects and architectural regressions remain across **custom 404 serving (`500 Internal Server Error` on `/404.html`)**, **missing HTTP security headers**, **missing `www.duotek.ae` DNS resolution**, **service `<title>` duplication**, **broken `Article` JSON-LD on 3 insight guides**, **WCAG color contrast failures**, and **cross-subdomain GA4 consent/attribution gaps**.

---

## 2. Technology Stack & Architecture Discovery

### 2.1 Verified Stack & Runtime
| Layer | Implementation | Evidence |
|---|---|---|
| Framework | Next.js `^16.5.1` (App Router, webpack build, static export) | `package.json`, `next.config.ts` |
| UI Runtime | React `^19.3.1`, React DOM `^19.3.1` | `package.json` |
| Language & Styling | TypeScript `^6.0.3`, Tailwind CSS `^4.3.5`, custom design tokens & CSS rules | `app/globals.css`, `tsconfig.json` |
| Icons & Motion | `lucide-react` `^1.91.0`, `gsap` `^3.15.1`, `@gsap/react` `^2.1.2` | `package.json`, `components/motion/motion-system.tsx` |
| Hosting & CDN | Hostinger Apache + Hostinger CDN (`Server: hcdn`), Brotli compression (`Content-Encoding: br`) | Live HTTP response headers, `.htaccess` |
| CI/CD | GitHub Actions on `main` pushing `out/` to `origin/production` (Node `26.9.0` per `.nvmrc`, `npm@11.19.1`) | `.github/workflows/deploy.yml`, `.nvmrc` |
| Dependencies Audit | `0` known npm vulnerabilities (`info: 0, low: 0, moderate: 0, high: 0, critical: 0`) | `npm audit --json` (run Dec 16, 2026) |

### 2.2 Repository vs. Live Production Comparison
- **Exported Route Inventory:** `28` canonical routes in `out/` and `https://duotek.ae/sitemap.xml` (`1` home, `11` top-level corporate/hub/legal pages, `4` IT service pages, `7` ELV service pages, `5` insight articles), all returning HTTP `200 OK` on live `https://duotek.ae/`.
- **Live Sync Status:** Verified `2cc2c44c` live via `https://duotek.ae/RELEASE.txt`. No divergence in core pages, though Apache/Hostinger rewrite behavior diverges fatally on `/404.html`.
- **Orphaned / Leftover Repo Artifacts:**
  - Empty folders: `app/components/`, `app/service-pages/`, `app/service-pages/[slug]/`, `components/seo/`.
  - Root `robots.txt` (`# LLM Context: https://duotek.ae/llms.txt`) and `public/robots.txt` are superseded at build time by `app/robots.ts` (resulting in `Host: https://duotek.ae` in `out/robots.txt` instead of the custom comments).
  - Unused/legacy exports in `content/services.ts` (`corePillars` referencing legacy `assets/images/...` paths) alongside `lib/site.ts`.
  - `.nvmrc` pins Node `26.9.0`, whereas `README.md` documents `Requires Node.js 20.9 or later`.

---

## 3. Architecture, Accessibility & Deployment Issues Register

### ARCH-01 — Custom `404.html` Returns HTTP 500 on Live Production; Unknown URLs Serve Generic Hostinger 404
- **Category:** Architecture / Routing / Technical SEO
- **Severity:** **Critical**
- **Status:** Verified (live production `https://duotek.ae/`)
- **Current behaviour:** Requesting `https://duotek.ae/404.html` directly returns **HTTP `500 Internal Server Error`** (`800` bytes). Requesting unknown URLs (`https://duotek.ae/nonexistent-audit-404-check/` or retired WordPress URLs `/author/it-duotek/`, `/elementor-1363/`) returns Hostinger's bare `796`-byte HTML `"404 Not Found"` document instead of Duotek's Next.js `out/404.html` (`app/not-found.tsx`).
- **Expected behaviour:** Unknown or retired routes return HTTP `404` while rendering the branded `out/404.html` body (navigation, CTAs back to `/` and `/services/`), and `/404.html` itself responds cleanly without a `500` Apache rewrite loop.
- **Supporting evidence:**
  - Live `GET https://duotek.ae/404.html` -> `status=500`, `len=800`, `<title> 500 Internal Server Error</title>`.
  - Live `GET https://duotek.ae/nonexistent-audit-404-check/` -> `status=404`, `len=796`, `<title> 404 Not Found</title>`, `is_next=False`.
  - `.htaccess` lines 51–55 & 88: `RewriteCond %{ENV:REDIRECT_STATUS} ^$` followed by `RewriteRule ^404\.html$ - [R=404,L]` combined with `ErrorDocument 404 /404.html` triggers Apache internal subrequest recursion (`ErrorDocument` / `REDIRECT_STATUS` reset on Hostinger LiteSpeed/Apache).
- **Affected URLs and files:** `/.htaccess` (lines 51–55, 88), `public/.htaccess`, all 404 routes on `https://duotek.ae/`.
- **Recommended solution:** Remove `RewriteRule ^404\.html$ - [R=404,L]` loop trigger or replace with an explicit non-looping guard (`<IfModule mod_rewrite.c>` / static error handler returning `404` without re-invoking `- [R=404]`), add `<meta name="robots" content="noindex" />` on `404.html`, and verify via `node scripts/verify-historical-urls.mjs`.
- **Potential SEO or business impact:** Visitors hitting broken external/legacy links see an unbranded generic server error page with zero links back to Duotek services, losing conversions; `HTTP 500` on `/404.html` signals server instability to crawlers.
- **Implementation risk:** Low if tested immediately against live/staging `.htaccess`.
- **Verification method:** `curl -i https://duotek.ae/nonexistent-test/` returns `HTTP/2 404` with `Duotek Group` HTML body (`This connection couldn't be found`); `curl -I https://duotek.ae/404.html` returns `404` cleanly (never `500`).

---

### ARCH-02 — `www.duotek.ae` Fails DNS Resolution (NXDOMAIN)
- **Category:** Hosting & DNS Infrastructure
- **Severity:** **High**
- **Status:** Verified (live DNS/HTTP check)
- **Current behaviour:** `https://www.duotek.ae/` fails with `<urlopen error [Errno 8] nodename nor servname provided, or not known>`.
- **Expected behaviour:** `www.duotek.ae` resolves via DNS (`A` or `CNAME` to `duotek.ae` / Hostinger edge) with valid TLS and issues a single `301` redirect to `https://duotek.ae/`.
- **Supporting evidence:** Live Python `urllib` connection to `https://www.duotek.ae/` on Dec 16, 2026 failed host lookup, rendering `.htaccess` line 72 (`RewriteCond %{HTTP_HOST} !^duotek\.ae$`) unreachable for `www.` requests.
- **Affected URLs and files:** `http://www.duotek.ae/*`, `https://www.duotek.ae/*`, DNS zone at Hostinger/registrar, `.htaccess`.
- **Recommended solution:** Add a `CNAME` (or matching `A`/`AAAA`) DNS record for `www` pointing to `duotek.ae` and ensure Hostinger SSL certificate covers both `duotek.ae` and `www.duotek.ae` SANs.
- **Potential SEO or business impact:** Any user typing `www.duotek.ae` or third-party directory citing `www.duotek.ae` sees a browser "Site cannot be reached" failure and lost backlink equity.
- **Implementation risk:** Low (additive DNS record in Hostinger hPanel).
- **Verification method:** `dig +short www.duotek.ae` resolves and `curl -IL https://www.duotek.ae/` returns `301` -> `200 OK` on `https://duotek.ae/`.

---

### ARCH-03 — Client-Side Route Transitions Bypass GSAP Scroll Reveals (`MotionSystem`)
- **Category:** Architecture / Motion & UX
- **Severity:** **Medium**
- **Status:** Verified (code inspection)
- **Current behaviour:** `components/motion/motion-system.tsx` registers GSAP `ScrollTrigger` animations in `useEffect(() => { ... }, [])` only on initial mount. Clicking Next.js `<Link>` routes (`/services/`, `/about/`, `/it-services/it-amc/`, etc.) mounts new `[data-reveal]`, `[data-stagger]`, and `[data-image-reveal]` elements that are never registered or refreshed by `MotionSystem`.
- **Expected behaviour:** Route transitions cleanly re-initialize/revert scroll reveals for newly mounted page content without memory leaks or stale ScrollTriggers.
- **Supporting evidence:** `components/motion/motion-system.tsx` lines 6–44 lack `usePathname()`. Meanwhile, `ServiceDetail`, `ServiceOverview`, `ServiceCatalog`, `IndustriesPage`, and `CareersPage` depend on `data-reveal`, `data-stagger`, and `data-image-reveal` attributes.
- **Affected URLs and files:** `components/motion/motion-system.tsx`, all multi-page `<Link>` navigation targets.
- **Recommended solution:** Key GSAP context setup on `usePathname()` from `next/navigation` (cleaning up previous `context.revert()` on route change) and respect `prefers-reduced-motion`.
- **Potential SEO or business impact:** Minor visual inconsistency during client navigation; does not break static HTML visibility.
- **Implementation risk:** Low.
- **Verification method:** Navigate via `<Link>` from `/` to `/industries/` and inspect GSAP ScrollTrigger execution.

---

### ARCH-04 — Unused Folders, Legacy Data Exports, and Redundant `robots.txt` / Icon Staging
- **Category:** Architecture & Code Hygiene
- **Severity:** **Medium**
- **Status:** Verified (code inspection)
- **Current behaviour:**
  1. Empty leftover folders exist: `app/components/`, `app/service-pages/`, `app/service-pages/[slug]/`, `components/seo/`.
  2. `content/services.ts` exports unused `corePillars` with broken legacy relative image paths (`assets/images/service-software-v2.webp`) and unreferenced catalog helpers.
  3. `scripts/prepare-public.mjs` whitelists deleted/missing icon filenames (`apple-touch-icon.png`, `favicon-32x32.png`, `favicon.svg`) and copies root `robots.txt` into `public/robots.txt` even though `app/robots.ts` overrides it during export.
  4. Root `.nvmrc` specifies Node `26.9.0` while `README.md` cites `Node.js 20.9 or later`.
- **Expected behaviour:** Single source of truth for static routes, active assets, `robots.txt`, and documentation without orphaned directories or dead image paths.
- **Supporting evidence:** `ls app/components app/service-pages/[slug] components/seo`, `content/services.ts` lines 20–128, `scripts/prepare-public.mjs` lines 29–36, `cat out/robots.txt` vs `robots.txt`.
- **Affected URLs and files:** `app/components/`, `app/service-pages/`, `components/seo/`, `content/services.ts`, `scripts/prepare-public.mjs`, `robots.txt`, `README.md`.
- **Recommended solution:** Remove empty directories and dead `corePillars` export; align `scripts/prepare-public.mjs` icon list and resolve `app/robots.ts` vs `robots.txt` duplication; update `README.md`.
- **Potential SEO or business impact:** Low direct traffic impact; prevents accidental misconfiguration or developer confusion (such as believing root `robots.txt` controls live output).
- **Implementation risk:** Low.
- **Verification method:** `npm run lint`, `npm run typecheck`, `npm run build`, `npm test`.

---

### ARCH-05 — Expensive DOM-Wide `MutationObserver` in `FloatingWhatsApp` & Broken Glyph in Contact Page
- **Category:** Architecture / UI Polish
- **Severity:** **Low**
- **Status:** Verified (code inspection)
- **Current behaviour:**
  1. `components/layout/floating-whatsapp.tsx` lines 33–39 observe `document.body` with `{ attributes: true, attributeFilter: ["class"], childList: true, subtree: true }` on every mutation, querying `document.querySelectorAll("form")` and computing layout bounds (`getBoundingClientRect`).
  2. `app/contact/page.tsx` line 12 renders `<span className="whatsapp-mark" aria-hidden="true">◔</span>` (Unicode quarter-circle glyph) instead of `<WhatsAppMark />`.
- **Expected behaviour:** IntersectionObserver (or localized observer) handles form occlusion with minimal main-thread reflow, and `/contact/` renders the crisp `<WhatsAppMark />` SVG icon consistent with footer and floating button.
- **Supporting evidence:** `components/layout/floating-whatsapp.tsx` lines 15–40; `app/contact/page.tsx` line 12 vs `components/layout/site-footer.tsx` line 13.
- **Affected URLs and files:** `components/layout/floating-whatsapp.tsx`, `app/contact/page.tsx`.
- **Recommended solution:** Replace the Unicode `"◔"` on `/contact/` with `<WhatsAppMark />` and switch occlusion checks to `IntersectionObserver` across form elements.
- **Potential SEO or business impact:** Better visual trust on the main conversion page and lower INP overhead.
- **Implementation risk:** Low.
- **Verification method:** Inspect `/contact/` rendered UI and measure interaction performance.

---

### A11Y-01 — Multiple WCAG 2.1 AA Contrast Failures & Sub-12px Typography Across Footer, Consent, and Cards
- **Category:** Accessibility (WCAG 2.1 AA)
- **Severity:** **High**
- **Status:** Verified (Lighthouse audit + mathematical luminance calculation + CSS review)
- **Current behaviour:** Lighthouse reports `color-contrast` failures (`score: 0`) on both Desktop and Mobile, and mathematical WCAG contrast analysis reveals additional low-contrast text pairs coupled with tiny CSS font sizes (`7px–10px` body/meta text below `1600px` breakpoints):
  - Footer address (`.footer-address`): `4.06:1` (`#727576` on `#0B1216`, `9px`).
  - Privacy settings button (`.privacy-settings-button`): `3.93:1` (`#6F7374` on `#0B1216`, `8px`).
  - Consent banner copy & link (`body > aside.consent-banner p/a`): `4.32:1` (`#6E7779` on `#FAF8F5`, `9px`).
  - Challenge list copy (`.challenge-item p`, `#72787C` on `#F3F0EB`): `3.94:1`.
  - Credibility list copy (`.credibility-list p`, `#747B7E` on `#F3F0EB`): `3.79:1`.
  - Service catalog row summary (`.service-row-copy p`, `#72787C` on `#F9F7F4`): `4.18:1` & service tag `3.63:1`.
  - Insights teaser summary (`.insight-teaser p`, `#73797B` on `#FAF8F5`): `4.17:1`.
  - Industry tab inactive buttons (`.industry-tabs button`, `#737A7E` on `#FAF8F5`): `4.12:1`.
- **Expected behaviour:** All normal-sized text meets at least `4.5:1` contrast ratio (WCAG 2.1 AA), and readable body/card copy maintains sensible minimum legible sizes (`>= 12px` mobile / `>= 13–14px` desktop).
- **Supporting evidence:** `docs/seo-audit/evidence/lighthouse-summary.json` lines 149–174 & 331–356; `app/globals.css` lines 9–48 & 138–156; Python WCAG 2.1 relative-luminance calculations.
- **Affected URLs and files:** `app/globals.css`, global across `/`, `/services/`, `/industries/`, `/insights/`, `/about/`, `/careers/`, footer, and consent banner.
- **Recommended solution:** Replace hardcoded muted grays (`#6E7779`, `#72787C`, `#73797B`, `#747B7E`, `#7F8281`, low-alpha `rgba(250,248,245,0.42–0.58)`) with AA-compliant tokens (`#4F585C` on light surfaces = `~6.7:1`; `rgba(250,248,245,0.78)` on dark `#0B1216`/`#10191E` = `> 9:1`) and raise sub-10px readable text floor to `12px–14px`.
- **Potential SEO or business impact:** Eliminates Lighthouse accessibility penalty (`97 -> 100`) and improves readability for B2B buyers on mobile devices.
- **Implementation risk:** Low (token refinement inside `app/globals.css` keeping exact brand palette).
- **Verification method:** Re-run Lighthouse accessibility audit & axe-core checks (`0` color-contrast violations).

---

### A11Y-02 — Empty-Alt Image Links & Unmanaged Focusable Elements Inside Closed Mobile Drawer
- **Category:** Accessibility (Screen Readers & Keyboard Navigation)
- **Severity:** **High**
- **Status:** Verified (code & exported HTML inspection)
- **Current behaviour:**
  1. `components/services/service-catalog.tsx` line 19 and `components/services/service-overview.tsx` line 39 wrap `<Image alt="" />` inside `<Link href={...}>` with no `aria-label` or screen-reader text (`EMPTY_ALT=11` on `/services/`, `10` on `/elv-services/`, `7` on `/it-services/`), creating unnamed interactive links.
  2. `components/layout/site-header.tsx` lines 49–56 sets `aria-hidden={!open}` on `#mobile-navigation` and adds `tabIndex={open ? 0 : -1}` only to top-level `<Link>`s, omitting `<summary>` elements (`IT services`, `ELV systems`), the phone anchor `<a href="tel:...">`, and the consultation `<button>` at line 55.
- **Expected behaviour:** Decorative image thumbnails inside links either use `aria-hidden="true" tabIndex={-1}` when an adjacent heading link exists, or include descriptive `aria-label` text; closed mobile drawer uses native `inert` (`inert={!open}`) alongside `aria-hidden` so zero children can receive keyboard or assistive focus when closed.
- **Supporting evidence:** `components/services/service-catalog.tsx` line 19; `components/services/service-overview.tsx` line 39; `components/layout/site-header.tsx` lines 49–56.
- **Affected URLs and files:** `/`, `/services/`, `/it-services/`, `/elv-services/`, global mobile navigation drawer.
- **Recommended solution:** Add `aria-label={item.title}` (or merge the thumbnail inside non-duplicate card markup / `aria-hidden="true" tabIndex={-1}` on redundant thumbnail link) and apply `inert={!open}` cleanly on `#mobile-navigation`.
- **Potential SEO or business impact:** Prevents axe-core `link-name` and `aria-hidden-focus` compliance failures for keyboard and screen-reader visitors.
- **Implementation risk:** Low.
- **Verification method:** Tab-key sweep through closed mobile navigation & automated Playwright/axe `link-name` and `aria-hidden-focus` assertions.

---

## 4. Deployment & Production Governance Audit

- **Branching & Workflow:** `.github/workflows/deploy.yml` runs on pushes to `main` (gated behind GitHub repository variable `HOSTINGER_AUTODEPLOY_ENABLED == 'true'`) or manual `workflow_dispatch` with `approve_production: true`. It validates Node `26.9.0`, runs `npm ci`, `npm run lint`, `npm run typecheck`, `npm run build`, `npm test`, and an inline Node check ensuring `sitemap.xml` matches `out/` routes before orphan-committing only `out/` to branch `production` (`origin/production`).
- **Backup & Rollback:** Tag `duotek-legacy-main-before-nextjs-2026-12-15` preserves legacy HTML on git history (`d11b5722`). `origin/development` preserves pre-migration branch (`9d2951eb`). Rollback procedure requires manually deploying the legacy tag/branch or reverting `main` and running `workflow_dispatch`.
- **Checks Requiring Manual Access:**
  - Verify whether `vars.HOSTINGER_AUTODEPLOY_ENABLED` is enabled in GitHub Actions settings.
  - Verify Hostinger hPanel Git / FTP deployment webhook connected to `origin/production` and inspect Hostinger `error_log` for the `/404.html` `HTTP 500`.
  - Verify DNS zone entries for `duotek.ae` and `www.duotek.ae` in Hostinger/domain registrar.
