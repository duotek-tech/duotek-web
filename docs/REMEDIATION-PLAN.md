# Duotek Main Website — Sequential Remediation Plan

**Audit Date:** December 16, 2026  
**Last Updated:** December 16, 2026 *(Synchronized with Phase B Implementation)*  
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

### Phase B — Production Stability & Security Remediation *(Active Phase — Implemented Locally, Pending Approved Deploy)*
See [REMEDIATION-PHASE-B.md](file:///Users/nadeerep/my_projects/duotek-web/docs/REMEDIATION-PHASE-B.md) for detailed implementation, test evidence, and DNS guide.
1. **`ARCH-01` (Critical) — Implemented Locally:** Resolved `.htaccess` `^404\.html$` `ErrorDocument` rewrite loop (`500` risk); preserves all legacy redirects and retired `404` routes. *(Live Hostinger verification required post-deploy.)*
2. **`SEO-04` (High) — Implemented Locally:** Removed root canonical inheritance from `app/layout.tsx` and added `Page Not Found` title + `noindex` metadata on `app/not-found.tsx` (`0` canonical tags on exported error pages).
3. **`SEC-01` (Critical) — Implemented Locally:** Added `Strict-Transport-Security` (`max-age=31536000`, omitting `includeSubDomains`/`preload`), `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, enforced `Content-Security-Policy` (parity with `software.duotek.ae`), and stricter `Content-Security-Policy-Report-Only`. Verified `0` local violations in Chromium.
4. **`SEC-02` (High) — Implemented Locally:** Removed `out/RELEASE.txt` creation from `.github/workflows/deploy.yml` (moved provenance to `$GITHUB_STEP_SUMMARY`) and added `RewriteRule ^RELEASE\.txt$ - [R=404,L,NC]`.
5. **`SEC-04` (Low) — Implemented Locally:** Consolidated header rules and added explicit hidden/dotfile guard in `.htaccess` while keeping `robots.txt`, `sitemap.xml`, `llms.txt`, Google verification paths, and `.well-known/` open.
6. **`ARCH-02` (High) — Manual Hostinger Action Pending:** Documented manual Hostinger `www` DNS record (`CNAME`/`A`), SSL SAN coverage, `www`-to-apex `301`, and verification steps without modifying live DNS.

---

### Phase C — High-Impact SEO, Structured Data, Entity & Accessibility Fixes *(Pending Approval)*
1. **`SEO-01` (High):** Fix `"in Dubai in Dubai"` / `"in the UAE in Dubai"` title duplication on 5 service pages (`structured-cabling`, `cctv`, `networking`, `it-amc`, `3cx`).
2. **`SEO-02` (High):** Fix `"image": "https://duotek.aeundefined"` in `Article` JSON-LD (`app/insights/[slug]/page.tsx`), supply missing dates/images/relatedLinks on 3 insight guides (`content/insights.ts`), and replace the hardcoded telephony CTA with topic-matched CTAs.
3. **`SEO-03` & `GEO-01` (High):** Reposition `duotek.ae/software/` metadata/H1 to reduce keyword cannibalization against `software.duotek.ae`; add `@id`, `openingHoursSpecification`, `WebSite` schema, and `subOrganization` link (`https://software.duotek.ae/#organization`) in `app/layout.tsx`; expand `llms.txt`.
4. **`A11Y-01` (High):** Fix WCAG 2.1 AA contrast failures (`footer-address`, `privacy-settings-button`, `consent-banner`, `.challenge-item p`, `.credibility-list p`, `.service-row-copy p`, `.insight-teaser p`, `.industry-tabs button`) and increase sub-12px body/label sizes.
5. **`A11Y-02` (High):** Fix empty-alt image-only `<Link>` elements in `ServiceCatalog` & `ServiceOverview`, and apply `inert={!open}` cleanly to `#mobile-navigation`.
6. **`SEO-05` & `SEO-07` (Med/Low):** Map `"Networking"` cleanly in `components/ui/industry-link.tsx`, fix `Home` breadcrumb trailing slash in `components/ui/breadcrumbs.tsx`, tighten long titles/descriptions, and verify/replace the ephemeral Facebook `/share/...` link.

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

## 3. Verification Items Requiring Manual Access
1. **Google Search Console (`duotek.ae`):** Confirm live Index Coverage changes post–Dec 15 deployment (`7` indexed / `18` non-indexed baseline), `/software/` query overlap, and CrUX field CWV.
2. **Google Analytics 4 (`G-VCD0B7H0G0`):** Inspect Key Events, Unwanted Referrals, hostname filters, and custom parameters.
3. **Hostinger hPanel & DNS:** Complete manual `ARCH-02` (`www` DNS record + SSL SAN), inspect Hostinger `Error Pages` / Apache handling for unmapped 404 paths after deploying `.htaccess`, and verify `HOSTINGER_AUTODEPLOY_ENABLED`.
4. **Web3Forms & Outbound Links:** Verify allowed origins (`https://duotek.ae`) on both public Web3Forms keys and test `www.3cx.com` citations (`HTTP 403` to scripted fetch) + Facebook `/share/` URL in a desktop browser.
