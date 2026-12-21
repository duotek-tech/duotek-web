# Duotek Main Website — Technical SEO & Structured Data Audit

**Audit Date:** December 16, 2026  
**Target Website:** `https://duotek.ae/`  
**Scope:** Metadata, heading hierarchy, canonicals, `robots.txt`, `sitemap.xml`, redirect rules, historical URLs, internal/external links, schema markup, and keyword cannibalization with `https://software.duotek.ae/`.

---

## 1. Historical Search Console Baseline vs. Current Post-Migration Architecture

**Historical Baseline Recorded December 14, 2026 (Manually Collected Google Search Console Export):**
- **Performance:** `74` total clicks | `1,629` total impressions | `4.5%` average CTR | `22.3` average position | `113` search queries
- **Branded vs. Non-Branded:** At least `45` branded clicks (majority non-branded commercial gap)
- **Index Coverage:** `7` indexed pages | `18` non-indexed pages (`7` Excluded: page with redirect, `5` Excluded: not found 404, `5` Excluded: crawled — currently not indexed, `1` Excluded: discovered — currently not indexed)
- **Historical `/software/` Page & Query Risk:** `522` impressions, `0` clicks (`"online custom software development"`: `344` impressions, `0` clicks, average position `5.39`). Treat keyword overlap against `software.duotek.ae` as a risk to monitor rather than a confirmed diagnosis without live post-migration GSC breakdowns; exact reporting window/filters require manual Search Console access.

Since December 15, 2026, live production (`2cc2c44c`) upgraded the site from 10+ HTML files to **28 statically exported canonical pages** (`11` individual IT/ELV service pages, `5` insight articles, hub & corporate pages), all verified returning HTTP `200 OK` on `https://duotek.ae/`.

---

## 2. Technical SEO & Structured Data Findings

### SEO-01 — Duplicate Location Phrases (`"in Dubai in Dubai"` / `"in the UAE in Dubai"`) in Service Page `<title>` & Social Tags
- **Category:** Technical SEO / On-Page Metadata
- **Severity:** **High**
- **Status:** Verified (live HTML + exported `out/` + source inspection)
- **Current behaviour:** `app/it-services/[slug]/page.tsx` (line 13) and `app/elv-services/[slug]/page.tsx` (line 13) unconditionally format metadata titles as `` `${service.title} in Dubai` ``. Because 5 entries in `content/service-pages.ts` already contain `Dubai` or `in the UAE`, live HTML renders:
  - `/elv-services/structured-cabling/`: `Structured cabling in Dubai in Dubai | Duotek Group`
  - `/elv-services/cctv/`: `CCTV surveillance systems in Dubai in Dubai | Duotek Group`
  - `/it-services/networking/`: `Enterprise networking solutions in Dubai in Dubai | Duotek Group`
  - `/it-services/it-amc/`: `IT AMC support for Dubai businesses in Dubai | Duotek Group`
  - `/elv-services/3cx/`: `3CX IP PBX solutions in the UAE in Dubai | Duotek Group`
- **Expected behaviour:** Clean, unique, non-repetitive titles between `50–65` characters with single geographic qualifier (`Structured Cabling in Dubai (Cat6/Cat6A) | Duotek Group`).
- **Supporting evidence:** Live `GET` check on `https://duotek.ae/it-services/it-amc/` and `/elv-services/structured-cabling/`; `out/` HTML audit flags `DUP_LOC_TITLE`; `app/it-services/[slug]/page.tsx:13`, `app/elv-services/[slug]/page.tsx:13`, `content/service-pages.ts:93-103`.
- **Affected URLs and files:** All 5 URLs listed above; `content/service-pages.ts`, `app/it-services/[slug]/page.tsx`, `app/elv-services/[slug]/page.tsx`.
- **Recommended solution:** Add dedicated `seoTitle` strings in `content/service-pages.ts` (avoiding automatic `in Dubai` string concatenation) and verify `scripts/check-export.mjs` guards against duplicate location phrases.
- **Potential SEO or business impact:** Directly affects SERP CTR and professional perception on Duotek's highest-intent commercial landing pages.
- **Implementation risk:** Low (keep H1 & canonical slugs unchanged).
- **Verification method:** Rebuild `out/` and assert zero matches for `/(in Dubai|in the UAE).*in Dubai/i` across `<title>` and `og:title`.

---

### SEO-02 — Invalid `Article` JSON-LD (`"image": "https://duotek.aeundefined"`), Missing Dates & Wrong CTA on 3 Insight Articles
- **Category:** Structured Data / Editorial SEO
- **Severity:** **High**
- **Status:** Verified (exported `out/` & source inspection)
- **Current behaviour:** `app/insights/[slug]/page.tsx` line 20 constructs `image: `${site.url}${article.image}`` unconditionally, and renders a hardcoded telephony CTA (`<h2>Planning a business telephony project?</h2>`) at line 21 for ALL articles. In `content/insights.ts`, the first 3 guides omit `image`, `publishedAt`, `modifiedAt`, `faqs`, `references`, and `relatedLinks`, emitting `"image": "https://duotek.aeundefined"` in `Article` JSON-LD and omitting publication dates.
- **Expected behaviour:** Valid `Article` schema with verified existing image URLs, ISO 8601 `datePublished`/`dateModified`, topic-relevant CTAs, and related internal service links on every insight article.
- **Supporting evidence:** Python audit of `out/insights/*/index.html` flagged `JSONLD_UNDEFINED` on `cat6-vs-cat6a-structured-cabling`, `it-amc-scope-for-dubai-businesses`, and `planning-a-maintainable-network-rack`; inspected `app/insights/[slug]/page.tsx:20-21` and `content/insights.ts:12-47`.
- **Affected URLs and files:**
  - `https://duotek.ae/insights/cat6-vs-cat6a-structured-cabling/`
  - `https://duotek.ae/insights/it-amc-scope-for-dubai-businesses/`
  - `https://duotek.ae/insights/planning-a-maintainable-network-rack/`
  - `app/insights/[slug]/page.tsx`, `content/insights.ts`.
- **Recommended solution:** Populate `image`, `imageAlt`, `publishedAt`, `modifiedAt`, `ctaTitle`, and `relatedLinks` for all 5 articles, and conditionally guard `image` in `app/insights/[slug]/page.tsx` so `undefined` can never serialize.
- **Potential SEO or business impact:** Fixes Google Rich Results validation errors on 3 of 5 editorial guides and recovers relevant mid-funnel conversion CTAs (`IT AMC`, `Structured Cabling`, `Network Racks`).
- **Implementation risk:** Low.
- **Verification method:** Re-run Rich Results Test / schema validator and assert zero `"undefined"` substrings in all exported HTML/JSON-LD blocks.

---

### SEO-03 — Keyword Cannibalization & Weak Entity Disambiguation Between `duotek.ae/software/` and `software.duotek.ae`
- **Category:** Technical SEO / Keyword Architecture
- **Severity:** **High**
- **Status:** Verified (live metadata + historical GSC baseline alignment)
- **Current behaviour:** `https://duotek.ae/software/` uses `<title>Custom Software Development in Dubai | Duotek Group</title>` and H1 `Custom software for UAE business workflows.`, directly overlapping transactional web/mobile/software search intent targeted by `https://software.duotek.ae/` (`<title>Websites, Mobile Apps & Software Dubai | Duotek Software</title>`). Meanwhile, the root `Organization` JSON-LD (`app/layout.tsx`) does not declare `@id` or `subOrganization` linking to `https://software.duotek.ae/#organization`, and header nav places `/software/` prominently while the historical baseline notes the software page earned `522` impressions and `0` clicks.
- **Expected behaviour:** `/software/` on `duotek.ae` operates clearly as an enterprise capability overview & referral bridge focusing on **IT/ELV-connected digital systems and Duotek Group coordination**, deferring pure custom web/mobile software keyword targeting cleanly to `https://software.duotek.ae/` with bidirectional `Organization` / `subOrganization` JSON-LD alignment.
- **Supporting evidence:** Live comparison of `https://duotek.ae/software/` and `https://software.duotek.ae/`, `app/software/page.tsx:11-17`, `app/layout.tsx:27-43`, GSC baseline (`522` impressions, `0` clicks).
- **Affected URLs and files:** `https://duotek.ae/software/`, `app/software/page.tsx`, `app/layout.tsx`, `lib/site.ts`.
- **Recommended solution:** Reposition `/software/` title/H1/description toward **Connected Systems Integration & Group Software Overview** (preserve URL `/software/` for existing links/bookmarks), and add `@id: "https://duotek.ae/#organization"` + `subOrganization: { "@id": "https://software.duotek.ae/#organization", ... }` in `app/layout.tsx`. Do not touch `software.duotek.ae`.
- **Potential SEO or business impact:** Reduces internal competition in Dubai software SERPs and strengthens topical clarity across both domains.
- **Implementation risk:** Low–Medium (monitor `/software/` GSC impressions after title refinement).
- **Verification method:** Verify Schema Graph relation between `duotek.ae` and `software.duotek.ae` and check query split in GSC post-update.

---

### SEO-04 — Exported `404.html` / `_not-found` Pages Emit Homepage Canonical Tag (`https://duotek.ae/`)
- **Category:** Technical SEO / Indexability
- **Severity:** **High**
- **Status:** Verified (exported `out/` inspection; compounds **ARCH-01**)
- **Current behaviour:** `out/404.html`, `out/404/index.html`, and `out/_not-found/index.html` all inherit root metadata from `app/layout.tsx`, including `<title>IT, ELV & Software Company in Dubai | Duotek Group</title>` and `<link rel="canonical" href="https://duotek.ae/" />`.
- **Expected behaviour:** `not-found.tsx` exports `<meta name="robots" content="noindex, follow" />` (or `metadata` on not-found without inheriting `alternates.canonical: "/"`), dedicated `"Page Not Found | Duotek Group"` title, and never points canonical to `/` when served on 404 URLs.
- **Supporting evidence:** `grep -o '<link rel="canonical"[^>]*>' out/404.html` returned `<link rel="canonical" href="https://duotek.ae/"/>`.
- **Affected URLs and files:** `app/not-found.tsx`, `app/layout.tsx`, `out/404.html`.
- **Recommended solution:** Override metadata or omit `alternates.canonical` in `app/layout.tsx` (define root canonical explicitly in `app/page.tsx`, where it already exists, so child routes that don't set one—especially `not-found`—never inherit `/`), and serve `noindex` on `404`.
- **Potential SEO or business impact:** Prevents Google from treating any crawled 404 body as a soft-canonical signal pointing to the homepage once `ARCH-01` is fixed.
- **Implementation risk:** Low.
- **Verification method:** Inspect `out/404.html` after rebuild to confirm `noindex` and absence of `canonical="https://duotek.ae/"`.

---

### SEO-05 — Broken Topic Internal Link Mapping for `"Networking"` on Retail Industry Card
- **Category:** Internal Linking
- **Severity:** **Medium**
- **Status:** Verified (source inspection)
- **Current behaviour:** `lib/site.ts` line 55 defines `"Networking"` inside `industries[3].solutions` (Retail). `components/ui/industry-link.tsx` line 5 maps `"IT networking"` and `"Enterprise Wi-Fi"` to `/it-services/networking/`, omitting `"Networking"`, causing the pill on both Homepage (`IndustryExplorer`) and `/industries/` to link generically to `/services/`.
- **Expected behaviour:** `"Networking"` maps directly to `/it-services/networking/`.
- **Supporting evidence:** `lib/site.ts:55`, `components/ui/industry-link.tsx:5-6`.
- **Affected URLs and files:** `https://duotek.ae/`, `https://duotek.ae/industries/`, `components/ui/industry-link.tsx`.
- **Recommended solution:** Add `"Networking": "/it-services/networking/"` to the `routes` map in `components/ui/industry-link.tsx`.
- **Potential SEO or business impact:** Channels internal topical anchor equity directly to the `/it-services/networking/` money page.
- **Implementation risk:** Very Low.
- **Verification method:** Inspect rendered `href` for the Retail `"Networking"` pill on `/` and `/industries/`.

---

### SEO-06 — Two-Hop Redirect Chains on Non-HTTPS Legacy Paths & Redundant `robots.txt` Governance
- **Category:** Crawlability & Redirect Architecture
- **Severity:** **Medium**
- **Status:** Verified (live multi-hop redirect check & file inspection)
- **Current behaviour:**
  1. Legacy HTTP paths trigger 2 redirect hops before reaching `200`: `http://duotek.ae/about -> 301 https://duotek.ae/about -> 301 https://duotek.ae/about/ -> 200` (same for `http://duotek.ae/services.html -> 301 https://duotek.ae/services.html -> 301 https://duotek.ae/services/`).
  2. Both root `robots.txt` (with custom comment) and `app/robots.ts` exist. `scripts/prepare-public.mjs` copies root `robots.txt` into `public/robots.txt`, which is overwritten at build time by `app/robots.ts` generating `Host: https://duotek.ae` (Yandex-only directive ignored by Google).
- **Expected behaviour:** `http://duotek.ae/*` legacy URLs resolve cleanly in as few hops as possible (`hcdn` HTTPS upgrade is edge-level; internal `.htaccess` ordering stays single-hop for HTTPS paths), and a single `robots.txt` mechanism controls live output.
- **Supporting evidence:** Live `HEAD` redirect chain check; `out/robots.txt` vs `robots.txt` vs `app/robots.ts`.
- **Affected URLs and files:** `.htaccess`, `app/robots.ts`, `robots.txt`, `scripts/prepare-public.mjs`.
- **Recommended solution:** Keep `app/robots.ts` as single source of truth (remove `robots.txt` copy step in `prepare-public.mjs` and root duplicate), and document edge `http -> https` behavior.
- **Potential SEO or business impact:** Cleaner crawl budget hygiene and reduced configuration confusion.
- **Implementation risk:** Low.
- **Verification method:** `curl -I` chain test + inspect `out/robots.txt`.

---

### SEO-07 — Metadata Length Overruns, `BreadcrumbList` Home Trailing Slash & Facebook Share Link Status
- **Category:** Metadata, Structured Data & Outbound Links
- **Severity:** **Low**
- **Status:** Verified (exported `out/` + live outbound fetch check)
- **Current behaviour:**
  1. Titles exceeding `~65–70` chars (`access-control` = 70, `cat6-vs-cat6a` = 80, `it-amc-scope` = 66, `business-email` = 66, `elv-services` = 66, `insights` = 66) and meta descriptions > `160` chars (`software/` = 185, `benefits-of-3cx` = 188, `choosing-a-3cx` = 180) risk SERP truncation.
  2. `components/ui/breadcrumbs.tsx` line 5 sets Home schema `item: site.url` (`https://duotek.ae` without trailing slash), mismatched against canonical `https://duotek.ae/`.
  3. Homepage lacks `WebSite` JSON-LD (`Organization` + `LocalBusiness` only, missing `openingHoursSpecification` present on the previous site).
  4. Outbound Facebook link `https://www.facebook.com/share/1C9YsbggDi/?mibextid=wwXIfr` returned `HTTP 400` to scripted GET (ephemeral share URL vs canonical Facebook Page slug); `3cx.com` citation URLs returned `HTTP 403` to automated `urllib` (suspected Cloudflare bot challenge; requires manual browser verification).
- **Expected behaviour:** Concise SERP-safe metadata (`<= 60` char titles where possible, `140–155` char descriptions), trailing-slash-consistent `BreadcrumbList` (`https://duotek.ae/`), complete `Organization`/`LocalBusiness`/`WebSite` graph, and canonical Facebook Page URL.
- **Supporting evidence:** Exported HTML length audit, `components/ui/breadcrumbs.tsx:5`, `app/layout.tsx:27-43`, live outbound check.
- **Affected URLs and files:** `app/layout.tsx`, `components/ui/breadcrumbs.tsx`, `content/insights.ts`, `content/service-pages.ts`, `lib/site.ts`.
- **Recommended solution:** Trim verbose titles/descriptions, normalize `Home` breadcrumb item to `${site.url}/`, add `openingHoursSpecification` and `WebSite` schema, and replace `/share/...` link with permanent Facebook Page URL after manual verification.
- **Potential SEO or business impact:** Tighter SERP display CTR, cleaner Knowledge Graph completeness, and valid social entity URLs.
- **Implementation risk:** Low.
- **Verification method:** Schema Markup Validator + manual browser test of social/citation links.

---

## 3. Verification Status Summary
- **Verified checks:** All 28 sitemap URLs return HTTP `200 OK` live; zero broken internal href targets in `out/`; `Service` + `FAQPage` + `BreadcrumbList` valid JSON parse across all 11 service routes; `H1` count strictly `1` across all 28 routes.
- **Requires manual access:** Google Search Console live Index Coverage, URL Inspection, and non-branded query delta post Dec-15 rollout; manual browser verification of the 4 `www.3cx.com` reference URLs and Facebook share URL.
