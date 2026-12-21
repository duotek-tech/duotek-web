# Duotek Main Website — Sequential Remediation Plan

**Audit Date:** December 16, 2026  
**Last Updated:** December 17, 2026 *(Updated with Phase C local completion, ARCH-02 DNS completion / SSL pending, `HOSTINGER_AUTODEPLOY_ENABLED=true`, and GSC baseline)*  
**Scope:** Main website (`https://duotek.ae/`) only. No `https://software.duotek.ae/` files or configurations are modified.

---

## 1. Consolidated Issue Inventory (`28` Total Issues)

| Severity | Count | Issue IDs |
|---|---|---|
| **Critical** | **2** | `SEC-01`, `ARCH-01` |
| **High** | **13** | `SEC-02`, `ARCH-02`, `A11Y-01`, `A11Y-02`, `SEO-01`, `SEO-02`, `SEO-03`, `SEO-04`, `ANA-01`, `ANA-02`, `PERF-01`, `PERF-02`, `GEO-01` |
| **Medium** | **8** | `SEC-03`, `ARCH-03`, `ARCH-04`, `SEO-05`, `SEO-06`, `ANA-03`, `PERF-03`, `GEO-02` |
| **Low** | **5** | `SEC-04`, `ARCH-05`, `SEO-07`, `ANA-04`, `PERF-04` |
| **Total** | **28** | Across Architecture, SEO, Structured Data, Analytics, Performance, Security, Accessibility, and GEO/AEO |

---

## 2. Sequenced Remediation Phases (Synchronized)

### Phase B — Production Stability & Security Remediation *(Verified Live on `https://duotek.ae/` at `1a21ea69` — `ARCH-02` Partially Resolved)*
See [REMEDIATION-PHASE-B.md](file:///Users/nadeerep/my_projects/duotek-web/docs/REMEDIATION-PHASE-B.md) Section 9 for exact verified live evidence (`28/28` routes, `18/18` historical URLs, HTTP headers, branded `404`, Chromium & CSP checks).
1. **`ARCH-01` (Critical) — Verified Live:** `.htaccess` `^404\.html$` loop removed; unknown/retired URLs return `HTTP 404` with branded Next.js `404.html`, and direct `/404.html` returns `200` with `noindex` (no `500`).
2. **`SEO-04` (High) — Verified Live:** Removed root `/` canonical inheritance; error pages emit `Page Not Found | Duotek Group`, `noindex`, `X-Robots-Tag: noindex, nofollow`, and `0` canonical tags.
3. **`SEC-01` (Critical) — Verified Live:** `Strict-Transport-Security`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, enforced `Content-Security-Policy`, and `Content-Security-Policy-Report-Only` verified live (`0` CSP violations).
4. **`SEC-02` (High) — Verified Live:** Removed `out/RELEASE.txt` from CI export (`run 49883801209`) and enforced `404` rewrite rule; live `GET /RELEASE.txt` returns `HTTP 404`.
5. **`SEC-04` (Low) — Verified Live:** Sensitive dotfiles (`/.htaccess`, `/.env`, `/.git/config`, `/.git/HEAD`) return `HTTP 403`; `robots.txt`, `sitemap.xml`, `llms.txt` return `HTTP 200`.
6. **`ARCH-02` (High) — Partially Resolved (DNS Complete / SSL Pending):** Owner added `www` `CNAME duotek.ae` (`TTL 300`). Public DNS (`1.1.1.1`, `8.8.8.8`, `ns1.dns-parking.com`) resolves cleanly and origin redirect rules return `301` to `https://duotek.ae/` preserving path and query strings, **but** TLS certificate SAN on `www.duotek.ae:443` still covers `DNS:duotek.ae` only (`Verify return code: 62`). Pending Hostinger SSL reissue.

---

### Phase C — High-Impact SEO, Structured Data, Entity & Accessibility Fixes *(Implemented & Verified Locally — Pending Commit/Push Review)*
See [REMEDIATION-PHASE-C.md](file:///Users/nadeerep/my_projects/duotek-web/docs/REMEDIATION-PHASE-C.md) for modified files, before-and-after metrics, Lighthouse `100` Accessibility/SEO scores, and 19-route Playwright evidence.
1. **`SEO-01` (High) — Fixed Locally:** Eliminated `"in Dubai in Dubai"` / `"in the UAE in Dubai"` title duplication via dedicated `seoTitle` metadata across all `11` service pages plus automated `check-export.mjs` assertions.
2. **`SEO-02` (High) — Fixed Locally:** Resolved `"https://duotek.aeundefined"` in `Article` JSON-LD (`app/insights/[slug]/page.tsx`), supplied verified imagery, dates (`publishedAt`/`modifiedAt`), `relatedLinks`, and topic-matched CTAs across all `5` insight articles (`content/insights.ts`).
3. **`SEO-03` & `GEO-01` (High) — Fixed Locally:** Repositioned `/software/` metadata/H1 around connected IT/ELV systems integration with prominent link to `software.duotek.ae`; moved JSON-LD `@graph` to static SSR `<script type="application/ld+json">` (`@id`, `WebSite`, `subOrganization`, `openingHoursSpecification`), matched visible hours on `/contact/`, and expanded `llms.txt`.
4. **`A11Y-01` (High) — Fixed Locally:** Resolved all WCAG 2.1 AA contrast failures and sub-12px copy across `<1600px` and mobile viewports (Lighthouse Accessibility **`100/100`** on Desktop & Mobile; `0` elements `< 12px`).
5. **`A11Y-02` (High) — Fixed Locally:** Added `aria-label` names to image-only thumbnail links (`ServiceCatalog`, `ServiceOverview`), enforced `inert={!open}` on `#mobile-navigation`, and added `Escape` focus restoration in `SiteHeader`.
6. **`SEO-05` & `SEO-07` (Med/Low) — Fixed Locally:** Mapped `"Networking"` to `/it-services/networking/`, normalized `BreadcrumbList` `Home` item to `https://duotek.ae/`, and tightened titles (`<= 66` chars) and meta descriptions (`104–150` chars).

---

### Phase D — Core Web Vitals & Mobile Performance Optimization *(Pending Approval)*
1. **`PERF-01` (High):** Remove render-blocking `@import url("https://fonts.googleapis.com/...")` from `app/globals.css` line 1; bundle self-hosted `Manrope` and `DM Sans` WOFF2 files via `next/font/local`, and add responsive hero `<link rel="preload" as="image">`. *(Enables stricter `Content-Security-Policy` promotion after removing external font CDN dependency.)*
2. **`PERF-02` (High):** Provide mobile-sized / optimized WebP variants so `390px` viewports avoid multi-hundred-KB desktop downloads.
3. **`PERF-03` (Medium):** Prune unused CSS from `app/globals.css` and replace upfront `gsap` reveal loading with lightweight CSS/`IntersectionObserver` transitions.
4. **`PERF-04` (Low):** Benchmark live `https://duotek.ae/` on PageSpeed Insights and monitor CrUX field data over 28 days.

---

### Phase E — Analytics Consistency, Conversion Completeness & Form Security *(Pending Approval)*
1. **`ANA-01` & `ANA-04` (High/Low):** Implement Google Consent Mode v2 defaults (`gtag("consent", "default", ...)`) + reliable revocation (`ga-disable-G-VCD0B7H0G0`).
2. **`ANA-02` (High):** Share first-party consent preference across `.duotek.ae` subdomain cookie (`Domain=.duotek.ae; Path=/; SameSite=Lax; Secure`) and configure `cookie_domain: "duotek.ae"` (coordinate equivalent update on `software.duotek.ae` separately).
3. **`ANA-03` (Medium):** Add `TrackedAnchor` to `/careers/`, `/privacy/`, `/terms/` email/phone links, track `form_error` on Web3Forms failures and key explorer interactions, and align GA4 event parameters across both sites.
4. **`SEC-03` (Medium):** Deduplicate Web3Forms keys (import from `lib/site.ts`), add `botcheck` honeypot field, and verify domain origin filtering in Web3Forms dashboard.

---

### Phase F — Code Hygiene, Redirect Cleanup & Content Authority Expansion *(Pending Approval)*
1. **`ARCH-03`, `ARCH-04`, `ARCH-05` (Med/Low):** Clean unused empty directories (`app/components/`, `app/service-pages/`, `components/seo/`), remove dead `corePillars` export in `content/services.ts`, unify `app/robots.ts` as single robots source, swap Unicode `"◔"` on `/contact/` for `<WhatsAppMark />`, and replace `document.body` `MutationObserver` in `FloatingWhatsApp` with `IntersectionObserver`.
2. **`SEO-06` (Medium):** Verify single-hop behavior on Hostinger CDN edge where possible for legacy `http://` aliases.
3. **`GEO-02` (Medium):** Expand the 3 earlier Insight guides (`cat6-vs-cat6a`, `it-amc-scope`, `planning-a-maintainable-network-rack`) with structured comparison tables, buyer FAQs, `publishedAt`/`modifiedAt`, factual standards references, and relevant internal links.

---

## 3. Verification Items & Historical Baselines
1. **Google Search Console Historical Baseline (Recorded December 14, 2026):** `74` total clicks, `1,629` total impressions, `4.5%` average CTR, `22.3` average position, `113` search queries, `7` indexed pages, `18` non-indexed pages (`7` Page with redirect, `5` Not found 404, `5` Crawled - currently not indexed, `1` Discovered - currently not indexed), `>= 45` branded clicks, historical `/software/` page `522` impressions / `0` clicks (`"online custom software development"` `344` impressions, `0` clicks, avg pos `5.39`). Live post-migration GSC delta requires manual Search Console access.
2. **Google Analytics 4 (`G-VCD0B7H0G0`):** Inspect Key Events, Unwanted Referrals, hostname filters, and custom parameters.
3. **Hostinger hPanel & SSL (`ARCH-02`):** `www` `CNAME duotek.ae` DNS record is verified resolved; **reissue Hostinger SSL certificate for `duotek.ae` so its SAN includes `www.duotek.ae`** (`Verify return code: 62` currently). GitHub `HOSTINGER_AUTODEPLOY_ENABLED` is `true` on `duotek-tech/duotek-web` (`false` on `nadeerep07/duotek-web`), and Hostinger auto-deploy is restored.
4. **Web3Forms & Outbound Links:** Verify allowed origins (`https://duotek.ae`) on both Web3Forms keys in Web3Forms dashboard. `https://www.instagram.com/duotekit/` verified `200`; Facebook `/share/1C9YsbggDi/` returned `400` to scripted fetch and `www.3cx.com` citations require manual desktop browser verification.
