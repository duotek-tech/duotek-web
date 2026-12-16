# Duotek Main Website — Performance & Core Web Vitals Audit

**Audit Date:** December 16, 2026  
**Target Website:** `https://duotek.ae/`  
**Methodology:** Static export bundle analysis (`out/`), `.htaccess` caching & live HTTP compression measurements (`Accept-Encoding: br, gzip` on `https://duotek.ae/`), and repository localhost Lighthouse evidence (`docs/seo-audit/evidence/lighthouse-summary.json`, recorded Dec 15, 2026).

> **Lab vs. Field Data Distinction:** All Lighthouse timings cited below come from **synthetic laboratory emulation against a local static server** (`lighthouse-summary.json`). **Real-user CrUX field telemetry (28-day mobile/desktop INP, LCP, CLS) is NOT available from repository/CLI checks** and requires manual inspection in Google Search Console Core Web Vitals or PageSpeed Insights.

---

## 1. Current Performance Measurements & Payload Breakdown

### 1.1 Synthetic Laboratory Metrics (`docs/seo-audit/evidence/lighthouse-summary.json`)
| Metric | Desktop Lab | Mobile Lab | Google "Good" Threshold | Status |
|---|---|---|---|---|
| Performance Score | `99` | `83` | `>= 90` | **Desktop Pass / Mobile Needs Work** |
| First Contentful Paint (FCP) | `0.8 s` | `2.6 s` | `<= 1.8 s` | **Mobile Slow** |
| Largest Contentful Paint (LCP) | `0.8 s` | `3.9 s` | `<= 2.5 s` | **Mobile Poor** |
| Total Blocking Time (TBT) | `0 ms` | `10 ms` | `<= 200 ms` | Good |
| Cumulative Layout Shift (CLS) | `0.013` | `0` | `<= 0.1` | Good |
| Time to Interactive (TTI) | Not failed | `6.0 s` | `< 3.8 s` | **Mobile Slow** |
| INP (Lab) | `not reported` | `not reported` | `<= 200 ms` | Requires real-user CrUX / Field RUM |

### 1.2 Live Network Compression & Caching Verification (`https://duotek.ae/`)
- **Brotli Compression Active:** Live `GET https://duotek.ae/` with `Accept-Encoding: gzip, deflate, br` returns `Content-Encoding: br` (`17,376` wire bytes vs `116,746` uncompressed HTML — **85.1% compression**).
- **Live `.htaccess` Caching Policy:**
  - HTML/XML/TXT: `Cache-Control: no-cache, must-revalidate` (good for instant updates)
  - CSS/JS/WOFF2: `public, max-age=31536000, immutable` (good)
  - WebP/PNG/JPG/SVG/ICO: `public, max-age=604800, stale-while-revalidate=86400` (7 days)
- **Exported Bundle & Image Footprint (`out/` = `7.6 MB` total):**
  - Images (`out/images/`): `2.3 MB` total (`hero-workspace-v2.webp` 99 KB, `og-duotek-share.jpg` 163 KB, `service-software.webp` 163 KB, `service-cabling.webp` 153 KB, `service-cloud.webp` 150 KB, `service-infrastructure-hero.webp` 145 KB, `service-amc.webp` 142 KB, `service-automation-v2.webp` 136 KB).
  - CSS (`out/_next/static/css/6de9d08934e43452.css`): `72 KB` raw.
  - JS (`out/_next/static/chunks/`): `~1.05 MB` uncompressed total across shared chunks (`794-*.js` 239 KB, `framework-*.js` 214 KB, `4bd1b696-*.js` 200 KB, `main-*.js` 135 KB, `polyfills-*.js` 110 KB, `c15bf2b0.*.js` 51 KB, `18.*.js` 42 KB, `569-*.js` 30 KB, etc.).

---

## 2. Performance Issues Register

### PERF-01 — Render-Blocking External Google Fonts `@import` Delays Mobile FCP (`2.6s`) & LCP (`3.9s`)
- **Category:** Critical Rendering Path / Font Loading
- **Severity:** **High**
- **Status:** Verified (`app/globals.css`, `app/layout.tsx`, `lighthouse-summary.json`)
- **Current behaviour:** `app/globals.css` line 1 starts with `@import url("https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap");`. Because `@import` sits inside the bundled CSS file, the browser cannot parse/apply stylesheet rules until the external Google Fonts stylesheet roundtrip completes (`render-blocking-insight` saves **1,370 ms on Mobile** and **440 ms on Desktop**). Additionally, the LCP hero image (`/images/hero-workspace-v2.webp`) lacks `<link rel="preload" as="image" ... />` (`lcp-discovery-insight` score `0`).
- **Expected behaviour:** Self-hosted `Manrope` and `DM Sans` WOFF2 files loaded via `next/font/local` (or `next/font/google` build-time optimization), completely eliminating external render-blocking CSS `@import` requests, paired with responsive `preload` for the hero image.
- **Supporting evidence:** `app/globals.css:1`, `app/layout.tsx:46`, `docs/seo-audit/evidence/lighthouse-summary.json:118-126, 258-265, 286-294`.
- **Affected URLs and files:** Global across all 28 pages (`app/globals.css`, `app/layout.tsx`, `components/home/homepage.tsx`).
- **Recommended solution:** Remove `@import url(...)` from `app/globals.css`, bundle local `.woff2` variable fonts via `next/font/local` (eliminating external DNS/TLS handshakes to `fonts.googleapis.com`/`fonts.gstatic.com`), and preload the hero image cleanly.
- **Potential SEO or business impact:** Expected to pull Mobile LCP under `2.5s` and improve Mobile Lighthouse Performance from `83` to `95+`, directly aiding Google Core Web Vitals signals.
- **Implementation risk:** Low.
- **Verification method:** Run Lighthouse Mobile against static build and verify `render-blocking-insight` & `lcp-discovery-insight` pass cleanly.

---

### PERF-02 — Unoptimized Responsive Image Delivery (`unoptimized: true` Serves Desktop Resolutions to Mobile)
- **Category:** Asset Optimization / Image Delivery
- **Severity:** **High**
- **Status:** Verified (`next.config.ts`, `out/images/`, `lighthouse-summary.json`)
- **Current behaviour:** `next.config.ts` enforces `images: { unoptimized: true }` (required for `output: "export"` unless a custom loader or responsive static variants exist). Consequently, `<Image sizes="...">` still downloads full-resolution `900px–1536px` WebP assets on `390px` mobile screens (`service-cabling.webp` `1536×1024`, `hero-workspace-v2.webp` `900×1200`), triggering Lighthouse `image-delivery-insight` (`362 KiB` Desktop / `197 KiB` Mobile potential savings).
- **Expected behaviour:** Purpose-sized mobile/desktop WebP image variants or appropriately compressed `srcSet`/static resolutions tailored to actual container display dimensions (`~40–70 KB` for hero/feature images).
- **Supporting evidence:** `next.config.ts:6`, `docs/seo-audit/evidence/lighthouse-summary.json:62-88, 234-255`, `ls -lh out/images/`.
- **Affected URLs and files:** `next.config.ts`, `components/home/homepage.tsx`, `components/home/industry-explorer.tsx`, `components/services/*`, `public/images/*`.
- **Recommended solution:** Generate compressed mobile/thumbnail WebP variants alongside desktop assets (or custom Next static image loader / `<picture>` tags) and re-encode heavy `140–163 KB` WebP files cleanly at `~78–82` quality without degrading sharpness.
- **Potential SEO or business impact:** Reduces mobile data payload on UAE cellular connections and lowers LCP wait time.
- **Implementation risk:** Low.
- **Verification method:** Inspect image transfer size on `390×844` Network waterfall and re-run Lighthouse Mobile.

---

### PERF-03 — Unused CSS & JavaScript Bundle Overhead (`44 KiB` Unused CSS, `216 KiB` Unused JS)
- **Category:** Bundle Optimization
- **Severity:** **Medium**
- **Status:** Verified (`lighthouse-summary.json`, `app/globals.css`, `out/_next/`)
- **Current behaviour:**
  1. `app/globals.css` (`72 KB` built) combines Tailwind v4 `@import "tailwindcss";` alongside ~65 KB of hand-written CSS for every page in one shared stylesheet (`unused-css-rules`: `44 KiB` Desktop / `38 KiB` Mobile unused on `/`).
  2. Client chunks carry `216 KiB` unused JS per Lighthouse (`legacy-javascript-insight`: `43 KiB` polyfills + Next runtime chunks + `gsap` dynamic bundle).
- **Expected behaviour:** Modular CSS (or eliminating unused Tailwind scan overhead / splitting page-specific styles) and leaner client hydration footprint.
- **Supporting evidence:** `docs/seo-audit/evidence/lighthouse-summary.json:99-106, 128-146, 267-274, 310-329`; `ls -lh out/_next/static/css/ out/_next/static/chunks/`.
- **Affected URLs and files:** `app/globals.css`, `package.json`, `components/motion/motion-system.tsx`.
- **Recommended solution:** Audit unused selectors in `app/globals.css` vs Tailwind classes (if Tailwind utilities aren't used, remove `@import "tailwindcss";` overhead or convert custom rules cleanly), and use CSS transitions / lightweight `IntersectionObserver` instead of shipping GSAP (`~70 KB+`) for simple opacity/translate reveals.
- **Potential SEO or business impact:** Improves Mobile TTI (`6.0s -> < 3.0s`) and reduces CPU decode work on mid-tier smartphones.
- **Implementation risk:** Medium (visual regression check required if refactoring CSS or removing GSAP).
- **Verification method:** Bundle size comparison + Lighthouse `unused-css-rules` / `unused-javascript`.

---

### PERF-04 — Absence of Live Field CWV Baseline (CrUX / Real-User Monitoring)
- **Category:** Field Telemetry
- **Severity:** **Low**
- **Status:** Manual Check Required
- **Current behaviour:** Only local simulated Lighthouse measurements exist; live UAE ISP/4G TTFB, CDN cache-hit behavior across Middle East PoPs, and real-user INP have not been captured.
- **Expected behaviour:** Periodic live PageSpeed Insights (field + lab) and GSC Core Web Vitals checks confirm real-user pass rates (`LCP <= 2.5s`, `INP <= 200ms`, `CLS <= 0.1`).
- **Supporting evidence:** `docs/seo-audit/evidence/lighthouse-summary.json:3` (`"url": "static export via localhost preview"`), missing CrUX query access in sandbox.
- **Affected URLs and files:** `https://duotek.ae/*`.
- **Recommended solution:** Run PageSpeed Insights (`pagespeed.web.dev`) directly against `https://duotek.ae/`, `/services/`, and `/elv-services/structured-cabling/` after deploying performance fixes.
- **Potential SEO or business impact:** Validates real-world ranking readiness against synthetic assumptions.
- **Implementation risk:** None.
- **Verification method:** Record PageSpeed Insights live URL lab + CrUX field panels.
