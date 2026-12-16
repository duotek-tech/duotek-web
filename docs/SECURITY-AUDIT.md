# Duotek Main Website — Security & Privacy Exposure Audit

**Audit Date:** December 16, 2026  
**Target Website:** `https://duotek.ae/`  
**Comparison Subdomain (Read-Only):** `https://software.duotek.ae/`  
**Audit Scope:** HTTPS & TLS headers, CSP/clickjacking/MIME protections, exposed files & secrets, npm dependencies, and form/spam security.

---

## 1. Live Security Header Comparison (`duotek.ae` vs. `software.duotek.ae`)

| HTTP Response Header | Live `https://duotek.ae/` | Live `https://software.duotek.ae/` | Gap Status |
|---|---|---|---|
| `Strict-Transport-Security` | **Missing** | `max-age=31536000` | **Missing on Main** |
| `Content-Security-Policy` | `upgrade-insecure-requests` only | `base-uri 'self'; frame-ancestors 'self'; object-src 'none'; form-action 'self' https://api.web3forms.com https://wa.me; upgrade-insecure-requests` | **Severely Weak on Main** |
| `X-Content-Type-Options` | **Missing** | `nosniff` | **Missing on Main** |
| `X-Frame-Options` | **Missing** | `SAMEORIGIN` | **Missing on Main** |
| `Referrer-Policy` | **Missing** | `strict-origin-when-cross-origin` | **Missing on Main** |
| `Permissions-Policy` | **Missing** | `camera=(), microphone=(), geolocation=()` | **Missing on Main** |
| `X-Powered-By` | Not exposed (`Server: hcdn`) | Not exposed (`Server: hcdn`) | OK |

---

## 2. Dependency & Exposed File Checks (Verified Read-Only)
- **npm Vulnerabilities:** `npm audit --json` reported **0 vulnerabilities** (`critical: 0, high: 0, moderate: 0, low: 0, info: 0`).
- **Sensitive Root / Dotfile Checks on Live `https://duotek.ae/`:**
  - `/.htaccess` -> `403 Forbidden`
  - `/.env` -> `403 Forbidden`
  - `/package.json` -> `404`
  - `/WORDPRESS_LEGACY_REPORT.md` -> `404`
  - `/RELEASE.txt` -> **`200 OK` (Exposed — see `SEC-02`)**

---

## 3. Security Issues Register

### SEC-01 — Missing Critical HTTP Security Headers on `https://duotek.ae/`
- **Category:** Security Headers / Defense-in-Depth
- **Severity:** **Critical**
- **Status:** Verified (live production `GET` vs `software.duotek.ae` parity check)
- **Current behaviour:** `https://duotek.ae/` only emits `content-security-policy: upgrade-insecure-requests`. It omits `Strict-Transport-Security`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, and `CSP` directives restricting `frame-ancestors`, `object-src`, `base-uri`, and `form-action`.
- **Expected behaviour:** Enforce security header parity with `software.duotek.ae`:
  - `Strict-Transport-Security: max-age=31536000; includeSubDomains` (after verifying `www` DNS/TLS!)
  - `X-Content-Type-Options: nosniff`
  - `X-Frame-Options: SAMEORIGIN`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy: camera=(), microphone=(), geolocation=()`
  - Strict `Content-Security-Policy` covering `base-uri 'self'`, `frame-ancestors 'self'`, `object-src 'none'`, `form-action 'self' https://api.web3forms.com https://wa.me`, plus script/connect sources (`googletagmanager.com`, `google-analytics.com`, `api.web3forms.com`) tested cleanly so GA4 and Web3Forms continue functioning.
- **Supporting evidence:** Live `curl`/`urllib` response headers for `https://duotek.ae/` vs `https://software.duotek.ae/` (Dec 16, 2026); `.htaccess` lacks any `<IfModule mod_headers.c>` security header rules (lines 76–86 only set `Cache-Control`).
- **Affected URLs and files:** `.htaccess`, `public/.htaccess`, all routes on `https://duotek.ae/`.
- **Recommended solution:** Add Apache `Header always set` security headers inside `.htaccess` matching `software.duotek.ae`, verify Hostinger `hcdn` passes them through untouched (as proven on `software.duotek.ae`), and test Web3Forms submission + GA4 collection + Google Fonts (once self-hosted).
- **Potential SEO or business impact:** Protects B2B visitors against clickjacking, MIME-type confusion, form-action hijacking, and downgrade attacks; strengthens enterprise credibility and Best Practices score readiness.
- **Implementation risk:** Medium if overly restrictive `script-src`/`connect-src` CSP blocks GA4 or Web3Forms — deploy tested `CSP` directives parity first and check DevTools console for zero CSP violations.
- **Verification method:** `curl -sI https://duotek.ae/` shows all 6 security headers and interactive browser test submits Web3Forms + triggers GA4 cleanly with 0 console CSP errors.

---

### SEC-02 — Public Disclosure of Internal Source Repository, Workflow Run & Commit SHA at `/RELEASE.txt`
- **Category:** Information Disclosure
- **Severity:** **High**
- **Status:** Verified (live HTTP `200 OK` on `https://duotek.ae/RELEASE.txt`)
- **Current behaviour:** `.github/workflows/deploy.yml` line 104 writes `source_commit`, `workflow_run`, and `workflow_run_url` (`https://github.com/nadeerep07/duotek-web/actions/runs/49520667764`) into `out/RELEASE.txt`, which is deployed publicly to `https://duotek.ae/RELEASE.txt` (`200 OK`, `163 B`).
- **Expected behaviour:** Deployment provenance belongs exclusively inside GitHub Actions job summaries/artifacts (`$GITHUB_STEP_SUMMARY`) or protected internal logs — never served publicly on the production web root.
- **Supporting evidence:** Live `GET https://duotek.ae/RELEASE.txt` returned status `200` with exact repo owner/name, commit SHA, and workflow URL; `.github/workflows/deploy.yml:102-104`.
- **Affected URLs and files:** `https://duotek.ae/RELEASE.txt`, `.github/workflows/deploy.yml`.
- **Recommended solution:** Remove `out/RELEASE.txt` output from `.github/workflows/deploy.yml` (log commit/run details to `$GITHUB_STEP_SUMMARY` instead) and add an explicit `RewriteRule ^RELEASE\.txt$ - [R=404,L,NC]` safety guard or ensure re-publish removes it.
- **Potential SEO or business impact:** Prevents reconnaissance of repository ownership, build tooling versions, and deployment cadence.
- **Implementation risk:** Very Low.
- **Verification method:** `curl -I https://duotek.ae/RELEASE.txt` returns `404`.

---

### SEC-03 — Enquiry & Careers Forms Lack Anti-Bot Honeypot / Rate Protection & Duplicate Hardcoded Keys
- **Category:** Form Security & Spam Protection
- **Severity:** **Medium**
- **Status:** Verified (source inspection)
- **Current behaviour:**
  1. Neither `EnquiryForm` nor `CareerApplicationForm` (`components/forms/enquiry-form.tsx` lines 56–66, 97) includes a Web3Forms `botcheck` honeypot field or client-side spam challenge (CAPTCHA/Turnstile). Note Web3Forms access keys (`c4aa15c7-6c6f-4710-814a-abb81bd245cd` and `7eef1108-e8cb-403d-8e43-e613b5bf992e`) are public client submission tokens by design (not secret credentials), **however** they are duplicated verbatim inside `enquiry-form.tsx` instead of referencing `site.enquiryKey` / `site.careersKey` from `lib/site.ts`.
- **Expected behaviour:** Forms consume keys cleanly from `lib/site.ts`, include Web3Forms' standard invisible `botcheck` checkbox honeypot (`tabIndex={-1}` / hidden), and pair with Web3Forms domain-allowlist filtering in the Web3Forms dashboard.
- **Supporting evidence:** `components/forms/enquiry-form.tsx:57, 97`, `lib/site.ts:24-25`.
- **Affected URLs and files:** `/`, `/contact/`, `/careers/`, consultation dialog, `components/forms/enquiry-form.tsx`.
- **Recommended solution:** Import `site.enquiryKey` and `site.careersKey` from `@/lib/site`, add `<input type="checkbox" name="botcheck" className="hidden" style={{ display: "none" }} tabIndex={-1} autoComplete="off" />` as supported by Web3Forms, and verify domain restrictions (`duotek.ae`) in Web3Forms dashboard.
- **Potential SEO or business impact:** Reduces automated form spam against `sales@duotek.ae` / `info@duotek.ae`.
- **Implementation risk:** Low (ensure Web3Forms test submission succeeds with `botcheck` unchecked).
- **Verification method:** Inspect form markup + live test submission verifying delivery and spam filter behavior.

---

### SEC-04 — `.htaccess` Header & Dotfile Hardening Hygiene
- **Category:** Server Hardening
- **Severity:** **Low**
- **Status:** Verified (`.htaccess` review)
- **Current behaviour:** While Hostinger Apache currently returns `403` on `/.env` and `/.htaccess`, `.htaccess` does not explicitly block `.txt`/markdown leakage patterns or set `Header always set` instead of `Header set` (on `Cache-Control` lines 78, 81, 84, `Header set` may not overwrite/apply on error responses unless `Header always set` is used where needed).
- **Expected behaviour:** Defense-in-depth `.htaccess` rules block sensitive dotfiles (`^\.`), disallow MIME sniffing, and standardize security header directives cleanly.
- **Supporting evidence:** `.htaccess:76-86`, `public/.htaccess`.
- **Affected URLs and files:** `.htaccess`, `public/.htaccess`.
- **Recommended solution:** Consolidate with `SEC-01` header additions inside `.htaccess` and add explicit block on hidden/config filenames if accidentally present.
- **Potential SEO or business impact:** Minimal risk reduction beyond `SEC-01`.
- **Implementation risk:** Low.
- **Verification method:** `curl -I` checks against dotfiles and static assets.

---

## 4. Checks Requiring Manual Access
1. **Web3Forms Dashboard:** Confirm allowed origin whitelist (`https://duotek.ae`), spam filtering tier, and recipient email deliverability for both `c4aa15c7-6c6f-4710-814a-abb81bd245cd` and `7eef1108-e8cb-403d-8e43-e613b5bf992e`.
2. **Hostinger hPanel SSL / TLS Configuration:** Confirm TLS 1.2/1.3 enforcement, SSL certificate SAN coverage once `www.duotek.ae` DNS (`ARCH-02`) is added, and Cloudflare/hcdn Edge security toggles.
