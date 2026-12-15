# Google Search Console regression checklist

## Historical baseline

The owner supplied historical GSC aggregates dated 14 December 2026 (74 clicks, 1,629 impressions, 4.5% CTR, average position 22.3, 113 queries, 7 indexed pages and 18 non-indexed pages) and the exact 18 URL inventory from the Page Indexing report dated 15 December 2026. These values are historical; there is no connected GSC account for a current re-query.

## URL-level action and status

The full 18-row record with expected status, implementation evidence and per-URL post-deployment action is maintained in [URL_MIGRATION_REPORT.md](URL_MIGRATION_REPORT.md).

- **7 Page with redirect:** `/about` → `/about/`, `/contact` → `/contact/`, `/services` → `/services/`, `/index.html` → `/`, `/services.html` → `/services/`, `/software` → `/software/`, `/terms` → `/terms/`. These are expected normalization exclusions, not index requests.
- **5 Not found (404):** obsolete author archive/feed, article feed, `/2/`, `/blog-fintech-v1/`. Configured to genuine 404; no unrelated redirect.
- **5 Crawled — currently not indexed:** `/page/2/`, `/elementor-1363/`, two 3CX article URLs, and the second article feed. Pagination/template/feed are retired with 404; two articles redirect directly to updated new canonical articles.
- **1 Discovered — currently not indexed:** `/careers` → `/careers/`, which remains indexable.

## Local pre-deployment verification

- [x] `app/sitemap.ts` derives article URLs from the insights content list and services from service data; there is no hardcoded expected URL count in the sitemap.
- [x] Export test compares sitemap URLs with the generated static route inventory; latest expected generated count is 28 (verified again by the build).
- [x] All five articles and eleven service detail pages are statically generated with unique title/description, single H1 and canonical.
- [x] New 3CX article HTML has answer-first descriptions, dates, Article and BreadcrumbList structured data, FAQ content, related links, sources and consultation CTA.
- [x] Robots output allows crawling; retired URLs are not disallowed merely because they return 404.
- [x] Retired URLs, redirect sources and custom 404 are not sitemap entries; export checker enforces sitemap equals generated routes.
- [x] Source and generated `.htaccess` configure exact redirects and 404 retirements.
- [x] `scripts/verify-historical-urls.mjs` provides live checks for all 18 URLs, 301/308 one-hop targets, query preservation, destination 200/self-canonical and genuine 404/410 body.
- [ ] Run the staging URL verification script. No staging hostname was supplied and local Apache lacks `mod_rewrite`.

## After deployment

- [ ] Verify domain property and submit `https://duotek.ae/sitemap.xml`.
- [ ] Use URL Inspection for `/careers/`, both new 3CX articles, all 11 service pages, `/software/` and homepage.
- [ ] Inspect the ten expected redirects and eight retired paths; validate status/target and check Search Console Page Indexing.
- [ ] Confirm relevant exclusions are resolved after Google recrawl. Do not treat the seven normalization redirects as indexing failures.
- [ ] Monitor new 404s, soft 404s, redirects, alternate canonicals, crawled/discovered pages and Core Web Vitals.
- [ ] Compare non-branded query visibility, article impressions and software CTR against equivalent periods.

**Indexing status:** none of these changes can be called resolved in GSC until the deployed site is crawled and GSC reports updated outcomes.
