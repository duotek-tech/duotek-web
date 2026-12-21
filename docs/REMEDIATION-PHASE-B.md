# Duotek Main Website — Phase B: Production Stability & Security Remediation

**Date:** December 16–17, 2026  
**Target Website:** `https://duotek.ae/`  
**Repository:** `https://github.com/duotek-tech/duotek-web.git` (source `e9ab701c`, `origin/production` `1a21ea69`, Actions run `49883801209`)  
**Scope:** Phase B Production Stability & Security Remediation (`ARCH-01`, `SEO-04`, `SEC-01`, `SEC-02`, `SEC-04`, and manual Hostinger DNS/SSL documentation for `ARCH-02`).

---

## 1. Issue-by-Issue Remediation Status

| Issue ID | Severity | Title | GitHub (`production` `1a21ea69`) | Live Production (`https://duotek.ae/`) |
|---|---|---|---|---|
| `ARCH-01` | Critical | Custom 404 `.htaccess` recursion (`/404.html` HTTP 500 & generic fallback) | **Built & Validated (`1a21ea69`)** | **Verified Live** (unknown/retired routes return HTTP `404` + branded HTML; `/404.html` returns `200`, no `500`) |
| `SEO-04` | High | Error page `404.html` inherits `/` canonical & homepage title | **Built & Validated (`1a21ea69`)** | **Verified Live** (`Page Not Found \| Duotek Group`, `noindex`, `X-Robots-Tag`, `0` canonical tags) |
| `SEC-01` | Critical | Missing HTTP Security Headers (`HSTS`, `CSP`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`) | **Built & Validated (`1a21ea69`)** | **Verified Live** (all 6 headers + `Content-Security-Policy-Report-Only` present; `0` violations) |
| `SEC-02` | High | Public disclosure of repo/commit/workflow URL at `/RELEASE.txt` | **Removed from `1a21ea69` + `404` rule added** | **Verified Live** (`GET /RELEASE.txt` returns HTTP `404` with `noindex`) |
| `SEC-04` | Low | Dotfile & config hardening without blocking crawl/verification paths | **Built & Validated (`1a21ea69`)** | **Verified Live** (`/.htaccess`, `/.env`, `/.git/config`, `/.git/HEAD` return `403`; `robots.txt`/`sitemap.xml`/`llms.txt` `200`) |
| `ARCH-02` | High | Missing `www.duotek.ae` DNS record (`NXDOMAIN`) | **Partially Resolved (DNS CNAME Verified)** | **DNS complete (`www CNAME duotek.ae`), SSL SAN pending** Hostinger SSL reissue (`Verify return code: 62`) |

---

## 2. Files Modified & Rationale

1. **[.htaccess](file:///Users/nadeerep/my_projects/duotek-web/.htaccess)** *(synced automatically by `scripts/prepare-public.mjs` into `public/.htaccess` and exported to `out/.htaccess`)*
   - **Why:**
     - **Fixes `ARCH-01`:** Removed the self-referencing `RewriteCond %{ENV:REDIRECT_STATUS} ^$` + `RewriteRule ^404\.html$ - [R=404,L]` rule that caused internal `ErrorDocument 404 /404.html` recursion / `500 Internal Server Error` on Hostinger Apache/LiteSpeed when `/404.html` was accessed directly or via error handling. Retained `RewriteRule ^404/index\.html$ - [R=404,L]` and `RewriteRule ^404/?$ - [R=404,L]`, added `<Files "404.html"> Header always set X-Robots-Tag "noindex, nofollow" </Files>`, and kept `ErrorDocument 404 /404.html`.
     - **Fixes `SEC-01`:** Added enforced headers matching `https://software.duotek.ae/` (`Strict-Transport-Security "max-age=31536000"` intentionally omitting `includeSubDomains`/`preload` until all subdomains are verified; `X-Content-Type-Options "nosniff"`; `X-Frame-Options "SAMEORIGIN"`; `Referrer-Policy "strict-origin-when-cross-origin"`; `Permissions-Policy "camera=(), microphone=(), geolocation=()"`; enforced `Content-Security-Policy "base-uri 'self'; frame-ancestors 'self'; object-src 'none'; form-action 'self' https://api.web3forms.com https://wa.me; upgrade-insecure-requests"`). Added a stricter companion `Content-Security-Policy-Report-Only` covering `default-src`, `script-src`, `style-src`, `font-src`, `img-src`, and `connect-src` across Google Fonts, GA4 (`googletagmanager.com` / `google-analytics.com`), and Web3Forms (`api.web3forms.com`).
     - **Fixes `SEC-02` & `SEC-04`:** Added `RewriteRule ^RELEASE\.txt$ - [R=404,L,NC]` and explicit dotfile protection (`RewriteCond %{REQUEST_URI} !^/\.well-known/ [NC]` + `RewriteRule (?:^|/)\. - [F,L]`) while keeping `robots.txt`, `sitemap.xml`, `llms.txt`, Google verification paths, and `.well-known/` accessible. All historical 301 redirects and retired 404 WordPress routes remain unchanged.

2. **[.github/workflows/deploy.yml](file:///Users/nadeerep/my_projects/duotek-web/.github/workflows/deploy.yml)**
   - **Why (`SEC-02`):** Stopped generating `out/RELEASE.txt`. Moved `source_commit`, `workflow_run`, and `workflow_run_url` output into GitHub Actions `$GITHUB_STEP_SUMMARY` so traceability remains inside GitHub without exposing internal repo/run metadata in the deployed `production` branch. Added `RELEASE.txt` to `prohibitedRootItems` in the CI export validation gate. During the existing `git rm -rf` + `cp -a out/.` release flow on `production`, any existing `RELEASE.txt` is automatically deleted from production.

3. **[app/layout.tsx](file:///Users/nadeerep/my_projects/duotek-web/app/layout.tsx)** & **[app/not-found.tsx](file:///Users/nadeerep/my_projects/duotek-web/app/not-found.tsx)**
   - **Why (`SEO-04`):** Removed redundant `alternates: { canonical: "/" }` from `RootLayout` (`app/page.tsx` explicitly defines `canonical: "/"` via `pageMetadata`, and all other 27 canonical routes define their own `canonical`). Added explicit `export const metadata: Metadata` on `app/not-found.tsx` with `title: "Page Not Found"`, dedicated `description`, and `robots: { index: false, follow: false }` so `404.html`, `404/index.html`, and `_not-found/index.html` emit `noindex` and never emit a homepage `<link rel="canonical" href="https://duotek.ae/">`. UI/JSX markup of `NotFound` was untouched.

4. **[scripts/check-export.mjs](file:///Users/nadeerep/my_projects/duotek-web/scripts/check-export.mjs)**
   - **Why:** Added automated export assertions confirming `404.html`, `404/index.html`, and `_not-found/index.html` carry `noindex` + `"Page Not Found"` title with zero `<link rel="canonical">` tags, confirming `.htaccess` contains no `^404\.html$` rewrite recursion, and verifying presence of all 6 security headers and the `RELEASE.txt` rule.

---

## 3. Before-and-After Comparison

| Verification Point | Before Phase B (`2cc2c44c`) | After Phase B (Local Export Verification) |
|---|---|---|
| `out/404.html` `<title>` | `IT, ELV & Software Company in Dubai \| Duotek Group` | `Page Not Found \| Duotek Group` |
| `out/404.html` `<link rel="canonical">` | `https://duotek.ae/` (erroneous homepage canonical) | **None** (`0` canonical tags on `404.html`, `404/`, `_not-found/`) |
| `out/404.html` robots metadata | Inherited without explicit `noindex` override in layout head | `noindex` + `noindex, nofollow` + `.htaccess` `X-Robots-Tag "noindex, nofollow"` |
| `.htaccess` `/404.html` rule | `RewriteRule ^404\.html$ - [R=404,L]` (triggers live `HTTP 500`) | Removed self-rewrite recursion; `ErrorDocument 404 /404.html` preserved cleanly |
| HTTP Security Headers in `.htaccess` | None (live sent only `upgrade-insecure-requests`) | All 6 headers + non-breaking `Content-Security-Policy` & `Content-Security-Policy-Report-Only` |
| `out/RELEASE.txt` in CI & `.htaccess` | Generated and published publicly to `https://duotek.ae/RELEASE.txt` (`200 OK`) | Written only to `$GITHUB_STEP_SUMMARY`; blocked as `prohibitedRootItems` + `.htaccess` `404` rule |
| Canonical count & URLs across valid pages | 28 routes matching `sitemap.xml` | **Unchanged** — all 28 routes match `sitemap.xml` with `1` H1 and exact canonicals |

---

## 4. Verification Results (Local vs. Live Production Distinction)

### 4.1 Local Verification Run After Final Edits *(Directly Observed)*
- **`node scripts/prepare-public.mjs`:** Synced `.htaccess`, `robots.txt`, and `llms.txt` cleanly (`diff -u .htaccess public/.htaccess` and `diff -u .htaccess out/.htaccess` empty).
- **`./node_modules/.bin/eslint app components content lib scripts`:** Passed (`0` errors, `0` warnings).
- **`./node_modules/.bin/tsc --noEmit`:** Passed (`0` errors).
- **`./node_modules/.bin/next build --webpack`:** Passed (`32/32` static outputs written to `out/`).
- **`node scripts/check-export.mjs`:** Passed (`28` generated canonical routes, metadata, canonicals, sitemap, schemas, error page `noindex`/no-canonical assertions, and `.htaccess` security directives).
- **Exported Metadata Verification (`out/`):**
  - `404.html`, `404/index.html`, `_not-found/index.html`: `title=Page Not Found | Duotek Group`, `robots=['<meta name="robots" content="noindex"/>', '<meta name="robots" content="noindex, nofollow"/>']`, `canonical=[]`.
  - `index.html`: `canonical=['<link rel="canonical" href="https://duotek.ae/"/>']`.
- **`node scripts/release-browser-check.mjs` (Chromium against `http://localhost:4173`):** `21/21` checks passed (`0` JS errors, `0` hydration errors, Mega Menu, Consultation modal, Service filters, Industry tabs, FAQ accordion, Enquiry & Careers mocked submissions, Mobile drawer, Reduced motion, `28/28` sitemap HTTP `200`, `0` overflow across `320–1920px`).
- **CSP & Error Document Simulation in Chromium (Node HTTP server injecting exact Phase B headers):**
  - `enforcedViolations: []` (`0` blocks across Next.js hydration, Google Fonts, animations, Web3Forms mock submit).
  - `reportOnlyViolations: []` (`0` warnings/violations).
  - Requesting `/nonexistent-phase-b-test/` returned `HTTP 404` with `H1 = "This connection couldn’t be found."`, `canonical = 0`, `robots = ["noindex", "noindex, nofollow"]`.

> **Environment Note on Command Execution & Historical Redirect Script:** Running bare `npm run lint` inside the restricted agent sandbox exited `255` due to npm cache sandboxing, so direct workspace binaries (`eslint`, `tsc`, `next`, `node scripts/*.mjs`) ran and passed identically. Note also that Node's `scripts/serve-export.mjs` serves `out/` static files without interpreting Apache `.htaccess` directives, so `.htaccess` runtime rule execution (`ErrorDocument 404` on Hostinger LiteSpeed/Apache, Apache `Header always set` security headers, and `.htaccess` 301 rewrites) is **pending live verification after approved deployment**. As an observational baseline before deploy, running `DUOTEK_STAGING_URL=https://duotek.ae node scripts/verify-historical-urls.mjs` passed all `18` historical URL checks (`10` `301` redirects + `8` retired URLs), while confirming live `https://duotek.ae/nonexistent-audit-404-check/` still renders Hostinger's `796 B` generic 404 until `.htaccess` is deployed.

---

## 5. Manual Hostinger DNS & SSL Configuration Guide (`ARCH-02`)

**Do NOT enable HSTS `includeSubDomains` or `preload` until step 1–4 below are verified.**

### 5.1 Required DNS Records (Hostinger DNS Zone for `duotek.ae`)
1. Log into Hostinger hPanel → **Domains → DNS / Nameservers** for `duotek.ae`.
2. Verify existing apex `A` record (`@` -> Hostinger server/CDN IP) is intact. **Do not modify `software` subdomain (`software.duotek.ae`), `MX`, `TXT` (`SPF`/`DMARC`/`google-site-verification`), or `DKIM` CNAME records.**
3. Add or update **only** the `www` host record:
   - **Type:** `CNAME` (or matching `A` record if pointing to apex IP is required by Hostinger panel)
   - **Name / Host:** `www`
   - **Points to / Target:** `duotek.ae`
   - **TTL:** Automatic / `300` or `3600` seconds
4. Check for any conflicting `AAAA` record on `www` if the apex uses IPv4-only (`A`), or ensure both match the same Hostinger endpoint so browsers do not timeout on IPv6.

### 5.2 SSL Configuration Requirements
1. In Hostinger hPanel → **Websites → duotek.ae → Security → SSL**, check the active SSL certificate Subject Alternative Names (SANs).
2. Confirm both **`duotek.ae`** and **`www.duotek.ae`** are covered by the installed certificate (re-issue/install Hostinger Free Lifetime SSL for both hosts after DNS propagation if only `duotek.ae` is currently listed).
3. Ensure **Force HTTPS** in Hostinger hPanel does not conflict cleanly with `.htaccess` rules (`.htaccess` lines 74–76 already enforce `https://duotek.ae`).
4. Confirm **`software.duotek.ae`** certificate and Hostinger site container remain isolated and untouched.

### 5.3 Canonical `www`-to-Apex Redirect Behavior
- Once DNS + SSL SAN cover `www.duotek.ae`, incoming `http://www.duotek.ae/*` and `https://www.duotek.ae/*` requests reach Hostinger and hit `.htaccess` lines 74–76:
  ```apache
  RewriteCond %{HTTPS} off [OR]
  RewriteCond %{HTTP_HOST} !^duotek\.ae$ [NC]
  RewriteRule ^ https://duotek.ae%{REQUEST_URI} [R=301,L]
  ```
- Expected outcome: direct `301` redirect to `https://duotek.ae/<path>` preserving URI path and query string.

### 5.4 Impact Check on Email & Existing Subdomains
- **Email (`sales@duotek.ae`, `info@duotek.ae`):** Adding a `www` CNAME/A record has **zero impact** on root `@` `MX`, `SPF`, `DKIM`, or `DMARC` records — provided `www` is added as a separate host record (`Name: www`), **never** as a CNAME at the apex `@`.
- **Subdomains (`software.duotek.ae`):** Untouched as long as `Name: www` is explicit and HSTS omits `includeSubDomains` on `.htaccess`.

### 5.5 Verification Commands (Run After Owner Applies DNS + SSL)
```bash
# 1. Confirm www resolves via DNS
dig +short www.duotek.ae
dig +short duotek.ae

# 2. Verify TLS certificate covers www.duotek.ae cleanly and returns 301 -> https://duotek.ae/
curl -sSIL --max-redirs 3 https://www.duotek.ae/ | grep -iE "HTTP/|location:|strict-transport"

# 3. Verify HTTP www redirect chain
curl -sSI http://www.duotek.ae/ | grep -iE "HTTP/|location:"

# 4. Verify MX and TXT email records remain untouched
dig +short MX duotek.ae
dig +short TXT duotek.ae
```

---

## 6. Approved Production Deployment Checklist
1. Review `git diff` locally across `.htaccess`, `.github/workflows/deploy.yml`, `app/layout.tsx`, `app/not-found.tsx`, `scripts/check-export.mjs`, and `docs/`.
2. Confirm with repository owner and merge/push approved commit to `main` (trigger deployment only when authorized via `workflow_dispatch` with `approve_production: true` or `HOSTINGER_AUTODEPLOY_ENABLED`).
3. Immediately after production deploy finishes:
   - Check `curl -sI https://duotek.ae/` for all 6 security headers + `Content-Security-Policy-Report-Only`.
   - Check `curl -sI https://duotek.ae/RELEASE.txt` returns `404` (file removed from `production` branch and blocked by `.htaccess`).
   - Check `curl -si https://duotek.ae/nonexistent-phase-b-check/` returns `HTTP 404`, `X-Robots-Tag: noindex, nofollow`, and Duotek's branded HTML (`This connection couldn’t be found.`). *(Note: if Hostinger hPanel `Error Pages` overrides custom `ErrorDocument 404 /404.html` on unmapped paths, configure custom 404 target `/404.html` inside hPanel Error Pages or LiteSpeed settings.)*
   - Check `curl -sI https://duotek.ae/404.html` no longer returns `HTTP 500`.
   - Run `DUOTEK_STAGING_URL=https://duotek.ae node scripts/verify-historical-urls.mjs`.
   - Verify live form submission (`Web3Forms`) + GA4 cookie consent behavior cleanly in browser DevTools (checking zero CSP errors across enforced & report-only policies, including when GA4 consent is accepted so `googletagmanager.com` / `google-analytics.com` telemetry loads cleanly).
   - Confirm `https://software.duotek.ae/` remains completely unaffected (`200 OK`, untouched headers & content).

---

## 7. Rollback Instructions
1. Every release on `origin/production` is a standard commit. To revert `production` quickly if Apache rejects any new `.htaccess` directive:
   ```bash
   git clone --branch production https://github.com/duotek-tech/duotek-web.git duotek-rollback
   cd duotek-rollback
   git log --oneline -5
   git revert --no-edit <BAD_PRODUCTION_COMMIT_SHA>
   git push origin HEAD:production
   ```
2. Trigger/allow Hostinger Git deploy to pull the reverted commit (or restore previous `.htaccess` directly in Hostinger File Manager as an emergency single-file rollback).
3. On `main`, revert the Phase B commit cleanly via `git revert <PHASE_B_COMMIT_SHA>`.

---

## 8. Remaining Outstanding Issues (Post-Phase B Scope)
- **`ARCH-02` (DNS Complete / SSL Pending):** `www.duotek.ae. 300 IN CNAME duotek.ae.` resolves cleanly across `ns1.dns-parking.com`, `1.1.1.1`, and `8.8.8.8`, and origin rules emit `301` to `https://duotek.ae/` preserving path & queries; however, the Let's Encrypt certificate on `www.duotek.ae:443` still lists only `DNS:duotek.ae` (`Verify return code: 62`). Pending Hostinger SSL reissue for `www.duotek.ae`.
- **Minor Informational Note (`Content-Security-Policy-Report-Only`):** Chrome logs an informational message ignoring `upgrade-insecure-requests` inside `Content-Security-Policy-Report-Only` (already enforced cleanly via `Content-Security-Policy`). Can be trimmed cleanly in a future `.htaccess` pass if desired.
- **Phase C (`SEO-01`, `SEO-02`, `SEO-03`, `GEO-01`, `A11Y-01`, `A11Y-02`, `SEO-05`, `SEO-07`):** Completed and verified locally; documented in [REMEDIATION-PHASE-C.md](file:///Users/nadeerep/my_projects/duotek-web/docs/REMEDIATION-PHASE-C.md).
- **Phase D (`PERF-01`, `PERF-02`, `PERF-03`, `PERF-04`):** Self-hosted `next/font/local` to eliminate render-blocking Google Fonts `@import`, responsive mobile image variants, CSS/GSAP payload reduction, live PageSpeed/CrUX verification.
- **Phase E (`ANA-01`, `ANA-02`, `ANA-03`, `ANA-04`, `SEC-03`):** Google Consent Mode v2 evaluation, `.duotek.ae` cross-subdomain consent sync, secondary click/error tracking, Web3Forms `botcheck` honeypot & key deduplication.
- **Phase F (`ARCH-03`, `ARCH-04`, `ARCH-05`, `SEO-06`, `GEO-02`):** Route-aware motion system, cleanup of orphaned empty directories & dead `content/services.ts` paths, `<WhatsAppMark />` on `/contact/`, `IntersectionObserver` refactor, expanding the 3 older Insight guides.

---

## 9. Live Verification Evidence (Verified Dec 17, 2026 — Deployed `1a21ea69`)

After refreshing Hostinger's repository connection and completing the Dec 17 01:15 manual deploy from `duotek-tech/duotek-web` (`production` `1a21ea69`, built in run `49883801209` from `e9ab701c`), independent checks confirm live `https://duotek.ae/` matches `origin/production` (`1a21ea69`):

### 9.1 Independent Release & Parity Confirmation
- **Live Timestamp & Edge Status:** `last-modified: Wed, 16 Dec 2026 19:45:23 GMT` (`x-hcdn-cache-status: DYNAMIC`, `Server: hcdn`).
- **Byte-for-Byte Match (`index.html` & `404.html`):** Live `GET https://duotek.ae/` is byte-identical (`116,674 B`, `True`) to `origin/production:index.html` (`1a21ea69`), and live error output (`45,567 B`, `True`) is byte-identical to `origin/production:404.html`.
- **`/RELEASE.txt` Decommissioned:** `GET https://duotek.ae/RELEASE.txt` now returns **`HTTP 404`** with `X-Robots-Tag: noindex, nofollow`.

### 9.2 Verified Live HTTP, SEO & Security Results (`100%` Pass)
- **Canonical Routes (`28/28`):** All `28` sitemap URLs return `HTTP 200` with exact canonical `<link rel="canonical">` tags (`Failures: []`).
- **Historical URLs (`18/18`):** `DUOTEK_STAGING_URL=https://duotek.ae node scripts/verify-historical-urls.mjs` passed all `18` checks.
- **Custom 404 & Error Page Metadata (`ARCH-01`, `SEO-04`):**
  - Unknown paths (`/nonexistent-phase-b-verify/`, `/nonexistent-nested/test-page/`, `/404/`, `/author/it-duotek/`) return genuine **`HTTP 404`** serving Duotek's branded Next.js `404.html` (`45,567 B`, `Page Not Found | Duotek Group`, `noindex` + `X-Robots-Tag: noindex, nofollow`, `canonical: []`).
  - Direct `GET /404.html` returns `HTTP 200` (eliminating `HTTP 500`) with `X-Robots-Tag: noindex, nofollow`, `<meta name="robots" content="noindex, nofollow"/>`, and `canonical: []`.
- **All 6 Required Security Headers Active (`SEC-01`):**
  - `strict-transport-security: max-age=31536000`
  - `content-security-policy: base-uri 'self'; frame-ancestors 'self'; object-src 'none'; form-action 'self' https://api.web3forms.com https://wa.me; upgrade-insecure-requests`
  - `content-security-policy-report-only: default-src 'self'; ...`
  - `x-content-type-options: nosniff`
  - `x-frame-options: SAMEORIGIN`
  - `referrer-policy: strict-origin-when-cross-origin`
  - `permissions-policy: camera=(), microphone=(), geolocation=()`
- **Sensitive Files & Crawler Endpoints (`SEC-04`):** `/.htaccess`, `/.env`, `/.git/config`, and `/.git/HEAD` all return `HTTP 403`. `/robots.txt`, `/sitemap.xml`, and `/llms.txt` return `HTTP 200`, and Google verification meta (`cRvyJA8YIC-1PwGe5ktnxgXgvlj1OjWPJjN3kkDeWRs`) is present.

### 9.3 Live Chromium UI, Form, Consent & Isolation Checks
- Desktop (`1440×900`) and Mobile (`390×844`) render cleanly with `overflowDesktop: false` and `overflowMobile: false`.
- Desktop Mega Menu, Mobile drawer (`is-open`), GSAP scroll reveal (`opacity: 1`), and mocked `Web3Forms` submission (`form-success`) succeeded.
- Live browser visit to `/nonexistent-browser-verify/` confirmed `HTTP 404`, heading `"This connection couldn’t be found."`, and `canonicalCount: 0`.
- Privacy consent banner rendered on initial load (`null`), stayed at `0` pre-consent GA4 network hits, and updated `duotek-analytics-consent` to `"accepted"` (`navigator.webdriver === true` suppressed automated Playwright telemetry as designed).
- `cspEnforced: []` (`0` enforced violations), `cspReportOnly: []` (`0` report-only resource blocks), `pageErrors: []` *(2 non-blocking Chromium notices that `upgrade-insecure-requests` is ignored in report-only CSP)*.
- `https://software.duotek.ae/` remains completely unchanged (`HTTP 200 OK`, `last-modified: Wed, 16 Dec 2026 17:35:07 GMT`, `112,720 B`).
