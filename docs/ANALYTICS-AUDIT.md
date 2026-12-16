# Duotek Main Website — Google Analytics & Conversion Tracking Audit

**Audit Date:** December 16, 2026  
**Target Website:** `https://duotek.ae/`  
**Comparison Property (Read-Only):** `https://software.duotek.ae/`  
**Measurement ID Identified:** `G-VCD0B7H0G0` (Google Tag Manager is **not** installed on either site; both use direct `gtag.js`).

---

## 1. Current Analytics Architecture

### 1.1 Main Website (`duotek.ae`)
- **Tracking ID:** `G-VCD0B7H0G0` defined in `lib/site.ts` line 22 (`analyticsId`).
- **Script Loading & Host Isolation:** `lib/analytics.ts` checks `window.location.hostname !== new URL(site.url).hostname`, `navigator.webdriver`, `window.__DUOTEK_DISABLE_ANALYTICS__`, and `localStorage.getItem("duotek-analytics-consent") === "accepted"`. Staging/localhost and Playwright/WebDriver sessions are strictly isolated from firing events to GA4.
- **SPA Navigation:** `components/analytics/site-analytics.tsx` tracks App Router navigation via `usePathname()` -> `trackPageView(pathname)`, deduped with `window.__duotekLastPagePath`, and disables automatic `gtag` config `page_view` (`send_page_view: false`) so no duplicate `page_view` hits occur.
- **PII Check:** Verified `EnquiryForm` (`components/forms/enquiry-form.tsx`) and `CareerApplicationForm` transmit **only** `{ form_type, service_name, service_category }` to GA4 — **no** names, emails, phone numbers, or messages are leaked to analytics (`PrivacyPage` claim confirmed).
- **Implemented Custom Events:**
  - `consultation_click` (`ConsultationButton`, `SiteHeader` desktop & mobile CTA)
  - `form_start` (`EnquiryForm`, `CareerApplicationForm`)
  - `generate_lead` (`EnquiryForm` on Web3Forms HTTP 200 `{ success: true }`)
  - `careers_application_submit` (`CareerApplicationForm`)
  - `phone_click` (`SiteHeader`, `SiteFooter`, `HomePage`, `ContactPage`)
  - `whatsapp_click` (`FloatingWhatsApp`, `SiteFooter`, `HomePage`, `ContactPage`)
  - `email_click` (`SiteFooter`, `ContactPage` sales email)
  - `software_outbound_click` (`HomePage`, `SoftwarePage`, `SiteFooter`)

### 1.2 Side-by-Side Comparison with Software Subdomain (`https://software.duotek.ae/`)
*(Inspected non-destructively via public production JS chunks `900-3174a9db1344dbbb.js` & `app/page-cfdcd59e309b172c.js`)*

| Dimension | `https://duotek.ae/` (Main) | `https://software.duotek.ae/` | Parity Gap |
|---|---|---|---|
| GA4 Measurement ID | `G-VCD0B7H0G0` | `G-VCD0B7H0G0` | Same property (mixed main + software traffic unless filtered by `hostname`) |
| Google Tag Manager | None (direct `gtag.js`) | None (direct `gtag.js`) | Equal |
| Consent Gating | Strict opt-in (`localStorage`: `duotek-analytics-consent`) | Strict opt-in (`localStorage`: `duotek-analytics-consent`) | **Origin-isolated** (`localStorage` does not cross domains) |
| Consent Mode v2 Defaults | Missing (`gtag('consent', 'default')` absent) | Missing | Behavioral modeling & pre-consent pings unavailable |
| Cross-Domain `linker` | Absent in `gtag('config')` | Absent in `gtag('config')` | Session continuity relies purely on `.duotek.ae` cookie if both sites already accepted consent |
| Lead Conversion Event | `generate_lead` (`form_type`, `service_name`, `service_category`) | `generate_lead` (`service_type`, `form_type: "software_project_enquiry"`) | Parameter schema mismatch (`service_type` vs `service_name`) |

---

## 2. Analytics Issues Register

### ANA-01 — Strict Pre-Consent Script Block Without Google Consent Mode v2 Drops Unconsented Baseline Measurement
- **Category:** Analytics / Attribution
- **Severity:** **High**
- **Status:** Verified (code inspection)
- **Current behaviour:** `lib/analytics.ts` refuses to load `gtag.js` or emit any signal unless a visitor clicks `"Allow analytics"` (`localStorage.getItem("duotek-analytics-consent") === "accepted"`). No `gtag("consent", "default", ...)` is executed before `config`, so visitors who ignore the corner banner or select `"Essential only"` produce **0%** GA4 session visibility and zero Google modeling pings.
- **Expected behaviour:** Evaluate legal requirement with Duotek counsel for UAE-primary traffic (or implement Google Consent Mode v2 with `"default": { analytics_storage: "denied", ad_storage: "denied" }` so cookieless pings preserve privacy while enabling GA4 behavioral modeling when denied, upgrading to `"granted"` on consent).
- **Supporting evidence:** `lib/analytics.ts:15-19, 45-57`, `components/analytics/cookie-consent.tsx:14-20`.
- **Affected URLs and files:** All routes (`lib/analytics.ts`, `components/analytics/cookie-consent.tsx`).
- **Recommended solution:** Confirm legal posture (UAE Federal Decree-Law No. 45 PDPL vs EU/UK visitors); if retaining opt-in banner, initialize `gtag("consent", "default", ...)` before `gtag("config")` and update to `"granted"` on acceptance rather than suppressing script load completely.
- **Potential SEO or business impact:** Without Consent Mode v2 or default analytics for non-EEA users, reported GA4 sessions and organic lead attribution can undercount real traffic by 50–80%, distorting SEO ROI decisions.
- **Implementation risk:** Low technical risk; requires privacy-notice alignment (`app/privacy/page.tsx`).
- **Verification method:** Inspect GA4 DebugView and Network panel (`collect?v=2...&gcs=G100` before consent, `gcs=G111` after consent).

---

### ANA-02 — Origin-Isolated Consent (`localStorage`) & Missing Cross-Subdomain Config Disrupt Main-to-Software Journey
- **Category:** Analytics / Cross-Subdomain Tracking
- **Severity:** **High**
- **Status:** Verified (live JS comparison + code inspection)
- **Current behaviour:** Both domains write to `window.localStorage.getItem("duotek-analytics-consent")`. Because `localStorage` is scoped by origin, a user who accepts analytics on `https://duotek.ae/` and clicks `software_outbound_click` to `https://software.duotek.ae/` is treated as unconsented on landing at `software.duotek.ae`, hiding the landing `page_view` and referral attribution until they click `"Allow analytics"` a second time. Neither site configures `cookie_domain: "duotek.ae"` explicitly (relies on default `auto`).
- **Expected behaviour:** Consent choice persists across `.duotek.ae` subdomains via a shared first-party cookie (`Domain=.duotek.ae; Path=/; SameSite=Lax; Secure`), `cookie_domain: "duotek.ae"` is explicit, and `generate_lead` parameter schemas align cleanly.
- **Supporting evidence:** `lib/analytics.ts:17` (`localStorage`), `software.duotek.ae` chunk `900-3174a9db1344dbbb.js` (`localStorage.getItem("duotek-analytics-consent")`), `lib/analytics.ts:51`.
- **Affected URLs and files:** `https://duotek.ae/*`, `https://software.duotek.ae/*`, `lib/analytics.ts`, `components/analytics/cookie-consent.tsx`. *(Coordinate separately for software subdomain since it is outside write scope.)*
- **Recommended solution:** Mirror consent status into a non-tracking functional preference cookie with `Domain=.duotek.ae` (only storing `"accepted"`/`"rejected"` status, no user ID), and document `hostname` filtering in GA4 reports alongside consistent event parameters.
- **Potential SEO or business impact:** Prevents broken attribution on `software_outbound_click` -> `software_project_enquiry` funnels.
- **Implementation risk:** Low.
- **Verification method:** Accept consent on `duotek.ae`, open `software.duotek.ae` in the same browser session, and inspect shared `_ga` / consent state in DevTools & GA4 Real-Time.

---

### ANA-03 — Missing Conversion & Micro-Engagement Tracking on Careers, Email Links, Explorers & Form Failures
- **Category:** Analytics / Conversion Completeness
- **Severity:** **Medium**
- **Status:** Verified (code inspection)
- **Current behaviour:**
  1. Direct `<a href="mailto:info@duotek.ae">` links on `/careers/` (lines 17, 18, 19) and `<a href="mailto:...">` / `<a href="tel:...">` links on `/privacy/` and `/terms/` use plain `<a>` instead of `TrackedAnchor`, missing `email_click` and `phone_click`.
  2. Footer social links (`Instagram`, `Facebook`), `IndustryExplorer` tab switches, `ServiceCatalog` filters, and `FAQ` accordion toggles emit zero engagement events.
  3. Form submission failures (`Web3Forms` non-200 or network exception) trigger no `form_error` telemetry.
  4. Event parameter mismatch on `generate_lead` (`service_name` / `service_category` vs `software.duotek.ae`'s `service_type`).
- **Expected behaviour:** Complete funnel coverage (`form_start` -> `generate_lead` / `form_error`, consistent `email_click`/`phone_click` everywhere, key UX explorer interactions).
- **Supporting evidence:** `app/careers/page.tsx:17-19`, `app/privacy/page.tsx:17`, `app/terms/page.tsx:24`, `components/layout/site-footer.tsx:13`, `components/home/industry-explorer.tsx:13`, `components/forms/enquiry-form.tsx:47-51`.
- **Affected URLs and files:** `app/careers/page.tsx`, `app/privacy/page.tsx`, `app/terms/page.tsx`, `components/layout/site-footer.tsx`, `components/forms/enquiry-form.tsx`, `components/home/industry-explorer.tsx`.
- **Recommended solution:** Replace remaining `tel:`/`mailto:` anchors with `TrackedAnchor` (passing location context), add `form_error` tracking in catch blocks, and standardize custom event parameters across GA4 custom dimensions.
- **Potential SEO or business impact:** Gives clear visibility into which service pages, industries, and secondary pages actually drive leads vs drop off.
- **Implementation risk:** Low.
- **Verification method:** Verify event stream in GA4 DebugView for every interaction type.

---

### ANA-04 — Consent Revocation Leaves Active `gtag.js` Script & Timers Running Until Page Reload
- **Category:** Analytics / Privacy Mechanics
- **Severity:** **Low**
- **Status:** Verified (code inspection)
- **Current behaviour:** If a user previously accepted analytics, opens Footer `Privacy settings`, and clicks `"Essential only"` (`revokeAnalyticsConsent()`), `window.__duotekAnalyticsInitialized` stays `true` and `gtag.js` remains active for enhanced measurement events (like scroll/page engagement) until hard refresh; conversely, if a user has never accepted and clicks `"Essential only"`, `window.gtag` is undefined so `revokeAnalyticsConsent()` silently no-ops.
- **Expected behaviour:** Consent revocation immediately updates Google consent (`analytics_storage: "denied"`) reliably and prevents any subsequent buffered hits.
- **Supporting evidence:** `lib/analytics.ts:59-63`, `components/analytics/cookie-consent.tsx:14-19`.
- **Affected URLs and files:** `lib/analytics.ts`, `components/analytics/cookie-consent.tsx`.
- **Recommended solution:** Pair with Consent Mode v2 initialization (`ANA-01`) and set `window[`ga-disable-${site.analyticsId}`] = true` upon rejection.
- **Potential SEO or business impact:** Guarantees strict technical enforcement of user opt-out within the active browser session.
- **Implementation risk:** Low.
- **Verification method:** Accept consent, trigger `"Essential only"` via Footer Privacy settings, navigate, and verify zero outgoing `/g/collect` analytics hits with `analytics_storage=granted`.

---

## 3. Checks Requiring Manual GA4 Console Access
1. Confirm `G-VCD0B7H0G0` **Key Events** in GA4 Admin (`generate_lead`, `careers_application_submit`, `whatsapp_click`, `phone_click`, `email_click` marked as Key Events).
2. Check **Data Streams -> Configure tag settings -> List unwanted referrals** (ensure `duotek.ae`, `software.duotek.ae` are not self-referring).
3. Inspect **Custom Definitions** registered in GA4 for `service_name`, `service_category`, `service_type`, `form_type`, `cta_location`.
4. Confirm actual acceptance rate of the cookie banner vs server-side CDN hit logs to quantify `ANA-01` traffic undercounting.
