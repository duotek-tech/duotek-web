# Post-development SEO, GEO & GA4 regression audit

**Audit date:** 15 December 2026
**Scope:** repository source, Git history, generated `out/` static export, supplied 14 December historical baselines and exact GSC URL inventory supplied on 15 December 2026.
**Production deployment:** not performed.

## Executive result

The static export has 28 intended indexable routes, including all eleven standalone service pages and two new 3CX articles. The export checks verify one H1 and canonical per route, unique titles and descriptions, route-canonical agreement with the generated route inventory, social tags, local links, image `alt` attributes, article metadata and parseable JSON-LD. Lint, TypeScript, production build and export checks pass.

Several confirmed SEO and analytics defects were corrected during this audit: service detail pages now have their own Open Graph/Twitter metadata and FAQ schema; the organization logo structured-data URL points to the existing WebP file; software-page metadata better matches the service; legacy redirects avoid known alias chains and broad irrelevant redirects; analytics is limited to the production apex hostname with explicit SPA page views and successful-only lead events; service-specific form selection is retained.

This is **not a production verification**. There is no connected Search Console or GA4 data tool in this environment. The exact 18 excluded URLs were supplied and mapped; live redirects and Google's re-crawl are not verified. The legacy WordPress database was not archived, so the new 3CX articles are not recovered copies. Production redirects, search indexing, email delivery, GA4 realtime collection, internal traffic filters and Core Web Vitals remain unverified.

### Software zero-click interpretation

The historical aggregate says the query ranked around position 5.39, but it does not show the exact query-to-page rows, device/country breakdown, dates, SERP screenshot, result features or whether the query intent matched the displayed page at the time. A broad phrase can have mixed intent; low CTR may also reflect the displayed title/snippet, competing results, SERP features, geography/device or overlap with `software.duotek.ae`. These are hypotheses, not findings. The corporate software page now describes custom web applications, portals, mobile apps, APIs and automation for UAE businesses, with a consultation route and tracked link to the separate software site. The external site was inaccessible to inspection, so cannibalization and brand relationship details remain blocked.

## Evidence and test results

- `npm run lint` — passed.
- `npm run typecheck` — passed.
- `npm run build` — passed; Next.js generated the static App Router routes.
- `npm test` — passed: generated route inventory, unique metadata, H1/canonical checks, sitemap equality, local asset/link checks, service and article schemas, and no legacy HTML in the export.
- `git diff --check` — passed.
- `out/` — 7.8 MB; `out/_next/static` — 1.5 MB; `public/images` — 3.0 MB. These are file sizes, not Lighthouse results.
- Apache is installed locally, but `mod_rewrite` is not loaded in the local Apache configuration. `apachectl -t` only checked the system config, not the project's `.htaccess`; Hostinger rule behavior must be verified on a staging domain after deployment.
- No Lighthouse or browser automation executable is installed in this environment. Performance and interactive accessibility results are not claimed.

## Consolidated finding table

| Original finding | Expected correction | Actual implementation and evidence | Status | Remaining action |
|---|---|---|---|---|
| GSC reported 7 indexed and 18 excluded pages; exact URL inventory now supplied | Map every excluded URL to canonical, relevant replacement or genuine retirement | All 18 supplied URLs are recorded row-by-row in `URL_MIGRATION_REPORT.md`; exact redirects and retirements are configured. No connected GSC account is available for current status. | FIXED (local configuration) | Verify HTTP behavior on Hostinger, then confirm Google's recrawl. |
| 7 redirects, 5 404, 5 crawled-not-indexed and 1 discovered-not-indexed | Apply direct redirects, genuine 404s or indexable canonicals | Seven canonicalization URLs and `/careers` are direct 301s; two article URLs are direct 301s; eight obsolete paths use 404. Staging script covers all 18 but has not been run. | PARTIAL | Run staging verification, then review updated GSC Page Indexing. |
| Two valuable 3CX article URLs may be lost | Recover originals or publish useful equivalents and map historic URLs | Git/repository contained no article body; archived WordPress report has no SQL export; exact-title web search found no Duotek copy; Internet Archive CDX was inaccessible. Two distinct new articles now exist with references, dates, FAQs, Article/Breadcrumb data and direct old-URL redirects. | FIXED (new content); original recovery BLOCKED | Review business copy, deploy and request recrawl; obtain archive if original prose is required. |
| Eleven independent SEO service pages | Each route statically generated and indexable with unique content and metadata | All 11 routes are present in `out/`, each has unique title/description/H1/canonical, relevant content data, internal links, FAQ/Service/BreadcrumbList JSON-LD and consultation CTA; export checker verifies the output. | PASS | Post-deploy HTTP/status and indexing checks. |
| Software page had 522 impressions with zero clicks; query “online custom software development” had 344 impressions at position 5.39 | Investigate intent/snippet/competition and clarify the corporate page's purpose | `/software/` title, description, H1, CTA and contextual link were improved for custom software/web application work for UAE businesses. The supplied historical metrics were not independently queried and do not establish why clicks were zero. `software.duotek.ae` was inaccessible to the web inspection tool. | PARTIAL | Compare live query/page/appearance data in GSC; inspect and de-duplicate the software subdomain when access is available. |
| Commercial service intent and geographic relevance | Map distinct intents to useful pages without volume claims or stuffing | A page-to-intent map is included in `KEYWORD_PAGE_MAPPING.md`; content uses Dubai/UAE context and service-specific copy. No search-volume data or third-party keyword study was available. | PASS | Revisit using GSC query data and approved keyword research after indexing. |
| Metadata, canonicals, sitemap, robots and social metadata | Verify generated HTML, not just React source | Export test checks unique page titles/descriptions, exact self canonicals, OG/Twitter metadata, one H1, sitemap equality with generated routes (28), robots allow rule, internal links and JSON-LD parseability. Google verification meta is generated from `lib/site.ts`. | PASS (export) | Verify rendered live headers/HTML and Search Console ownership after deploy. |
| Legacy redirects can chain or route unrelated URLs broadly | Use direct permanent redirects for known aliases; unknown routes should not be sent to the homepage | Root `.htaccess` now maps known old aliases directly to final destinations, removes broad `services/*`, `wp-*`, and catch-all redirects to home/overview, and sends 404 paths to the configured 404 document. Local Apache lacks `mod_rewrite`, so actual status/loop behavior is not runtime-verified. | FIXED | Test representative old URLs, `www`/HTTP variants and unknown paths on Hostinger staging. |
| Localhost generated 27 events; GA4 reported 81 key events | No local/test traffic; distinguish successful sales leads from career apps and clicks | `lib/analytics.ts` requires consent and exact `duotek.ae` host, ignores `navigator.webdriver` and an explicit test-disable flag, sends one manual page view per App Router pathname, and disables automatic page views. Forms emit `generate_lead` only after API success; careers has a separate event. | FIXED | Verify GA4 Realtime/DebugView on production and set account-level filters/key events manually. Historical events remain unchanged. |
| Website enquiries may be counted as leads inaccurately | Clicks, modal opens and failed forms must not count as leads | Modal/CTA emits `consultation_click`; focus emits one `form_start`; only Web3Forms success emits `generate_lead`; failed responses do not. Survey requests share `generate_lead` with `form_type=site_survey_request` to avoid duplicate counting; careers uses `careers_application_submit`. | FIXED | Verify the endpoint delivers mail with an approved test submission; no live test was sent. |
| AI/search visibility needs consistent entity facts and crawl access | Factual entity data, answer-first content, FAQs, schema, and permitted crawling | Site identity is centralized in `lib/site.ts`; `public/llms.txt` is present; generated `robots.txt` allows all agents; Organization/LocalBusiness, Service, BreadcrumbList, Article and FAQ schemas are emitted where supported. 2015 is supported by the historical company narrative, not independently checked against trade records. | PARTIAL | Confirm legal/company facts and inspect the software subdomain. `llms.txt` does not guarantee inclusion or recommendations. |
| Performance/accessibility regressions must be measured | Test export in desktop/mobile browsers, reduced motion, keyboard, Lighthouse and field data | Static sizes are recorded above; `prefers-reduced-motion` handling and static HTML are confirmed in code. No Lighthouse/browser executable or field data was available. | PARTIAL | Run browser, accessibility and Lighthouse tests on staging; Core Web Vitals are post-deployment field measurements. |
| Production deployment must not occur before approval | Keep audit and fixes local | No production files or live account settings were changed. | PASS | Separate production approval remains required. |

## Service route verification

The automated export check confirmed the routes and their per-page static metadata/content:

- IT: `/it-services/it-amc/`, `/it-services/networking/`, `/it-services/server-installation/`, `/it-services/business-email/`.
- ELV: `/elv-services/structured-cabling/`, `/elv-services/network-racks/`, `/elv-services/ip-telephony/`, `/elv-services/3cx/`, `/elv-services/cctv/`, `/elv-services/access-control/`, `/elv-services/smart-automation/`.

The exported service page data includes unique needs, work scope, deliverables, FAQs and imagery, rather than only changing the service name. These are generated static HTML pages. Actual HTTP response headers/status codes remain a staging check.

## Related reports

- [GA4 tracking audit](GA4_TRACKING_AUDIT.md)
- [GSC regression checklist](GSC_REGRESSION_CHECKLIST.md)
- [URL migration report](URL_MIGRATION_REPORT.md)
- [Keyword-to-page mapping](KEYWORD_PAGE_MAPPING.md)
- [Conversion tracking plan](CONVERSION_TRACKING_PLAN.md)
- [Post-deployment checklist](POST_DEPLOYMENT_CHECKLIST.md)
- [Final launch readiness](FINAL_LAUNCH_READINESS.md)
- [Historical baseline KPI report](BASELINE_KPI_REPORT.md)
