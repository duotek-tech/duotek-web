# Google Search Console URL migration report

**Inventory source:** Google Search Console Page Indexing report supplied by the site owner, 15 December 2026. The URL list below is treated as confirmed historical evidence. **Live GSC re-crawl has not been checked.**

## Outcome summary

- Seven historical URL variants plus slashless `/careers` are permanent redirects to their canonical URL. Article 1's migration adds one further old article URL; Article 2 adds another. All ten are configured as direct 301s to the final HTTPS apex URL.
- Eight obsolete paths (the five historical 404 URLs and three non-article crawled URLs) are configured to return genuine HTTP 404 using Apache `[R=404]`. They are not sitemap routes or internal links. The robots policy allows crawling.
- The two GSC-confirmed historical 3CX article URLs now point to new, independently indexable article routes. Original article prose was not recovered; the replacement copy is newly written and identified as such in the content audit.
- `/careers/` is a generated canonical page and is included in the sitemap. All canonical destinations have generated static HTML and self canonicals.
- The site generates its sitemap from the static route list, service data and article content. Current expected route inventory is 28 URLs (12 standard routes + 11 service detail routes + 5 articles); the export test derives the route count from generated `index.html` files rather than a fixed sitemap count.

## Complete historical 18-URL inventory

Each URL's **PARTIAL** status means the route, static destination and/or Apache rule was inspected in the repository/export, but HTTP behavior cannot be confirmed without Hostinger staging. After staging tests pass, implementation status can be upgraded to **FIXED**; Google indexing still remains **POST-DEPLOYMENT** until recrawl.

| Historical GSC category | Confirmed original URL | Intended action | Expected HTTP result / destination | Implementation evidence | Local test result | Status | Remaining production verification |
|---|---|---|---|---|---|---|
| Page with redirect | `/about` | Normalize slash | 301 → `/about/` | `.htaccess` exact rule; `app/about/page.tsx`; `app/sitemap.ts` | Config inspected; export checks destination HTML/canonical | PARTIAL | Hostinger status and one-hop behavior |
| Page with redirect | `/contact` | Normalize slash | 301 → `/contact/` | `.htaccess`; `app/contact/page.tsx` | Config inspected; destination export present | PARTIAL | Hostinger status and one-hop behavior |
| Page with redirect | `/services` | Normalize slash | 301 → `/services/` | `.htaccess`; `app/services/page.tsx` | Config inspected; destination export present | PARTIAL | Hostinger status and one-hop behavior |
| Page with redirect | `/index.html` | Canonical homepage | 301 → `/` | `.htaccess`; exported `out/index.html` | Config inspected; homepage export and canonical pass | PARTIAL | Hostinger status and one-hop behavior |
| Page with redirect | `/services.html` | Map legacy HTML route | 301 → `/services/` | `.htaccess`; exported services route | Config inspected; destination export present | PARTIAL | Hostinger status and one-hop behavior |
| Page with redirect | `/software` | Normalize slash | 301 → `/software/` | `.htaccess`; `app/software/page.tsx` | Config inspected; destination export present | PARTIAL | Hostinger status and one-hop behavior |
| Page with redirect | `/terms` | Normalize slash | 301 → `/terms/` | `.htaccess`; `app/terms/page.tsx` | Config inspected; destination export present | PARTIAL | Hostinger status and one-hop behavior |
| Not found (404) | `/author/it-duotek/` | Retire obsolete WordPress author archive | 404 | `.htaccess` exact retire rule; no generated route/link/sitemap entry | Export inventory confirms no page; Apache unavailable locally | PARTIAL | Verify real 404 body/status on Hostinger |
| Not found (404) | `/author/it-duotek/feed/` | Retire author RSS feed | 404 | `.htaccess`; no generated route/link/sitemap entry | Export inventory confirms no page; Apache unavailable locally | PARTIAL | Verify real 404 body/status on Hostinger |
| Not found (404) | `/benefits-of-3cx-ip-pbx-for-your-dubai-business/feed/` | Retire obsolete RSS endpoint | 404 | `.htaccess` feed rule precedes article redirect | Export inventory confirms no feed route | PARTIAL | Verify real 404 body/status on Hostinger |
| Not found (404) | `/2/` | Retire obsolete numeric WordPress/theme route; no corresponding content found | 404 | `.htaccess`; repository/Git content inventory has no matching page | Export inventory confirms no page | PARTIAL | Verify real 404 body/status on Hostinger |
| Not found (404) | `/blog-fintech-v1/` | Retire obsolete template/demo route; no matching Duotek content found | 404 | `.htaccess`; repository/Git content inventory has no matching page | Export inventory confirms no page | PARTIAL | Verify real 404 body/status on Hostinger |
| Crawled — currently not indexed | `/page/2/` | Retire obsolete pagination URL; current Insights is a single static index | 404 | `.htaccess`; Insights has no pagination route | Export inventory confirms no page | PARTIAL | Verify real 404 body/status on Hostinger |
| Crawled — currently not indexed | `/elementor-1363/` | Retire obsolete Elementor builder/template URL | 404 | `.htaccess`; no generated route or internal link | Export inventory confirms no page | PARTIAL | Verify real 404 body/status on Hostinger |
| Crawled — currently not indexed | `/benefits-of-3cx-ip-pbx-for-your-dubai-business/` | Replace with improved informational article | 301 → `/insights/benefits-of-3cx-ip-pbx-for-dubai-businesses/` | `.htaccess`; `content/insights.ts`; generated article route | Destination build, metadata, canonical, Article/Breadcrumb schema and links checked | PARTIAL | Verify one-hop redirect and request recrawl |
| Crawled — currently not indexed | `/why-choose-duotek-information-technologies-for-your-3cx-needs/` | Replace with provider-selection article | 301 → `/insights/choosing-a-3cx-implementation-partner-in-dubai/` | `.htaccess`; `content/insights.ts`; generated article route | Destination build, metadata, canonical, Article/Breadcrumb schema and links checked | PARTIAL | Verify one-hop redirect and request recrawl |
| Crawled — currently not indexed | `/why-choose-duotek-information-technologies-for-your-3cx-needs/feed/` | Retire obsolete article RSS endpoint | 404 | `.htaccess`; feed is not generated or linked | Export inventory confirms no feed route | PARTIAL | Verify real 404 body/status on Hostinger |
| Discovered — currently not indexed | `/careers` | Normalize slash; keep useful careers page indexable | 301 → `/careers/`, then 200 | `.htaccess`; `app/careers/page.tsx`; `app/sitemap.ts`; canonical internal links | Export route and self canonical checked | PARTIAL | Verify redirect/destination HTTP response, content and indexing after launch |

## Redirect behavior and staging procedure

The root `.htaccess` is copied into `out/.htaccess` by `scripts/prepare-public.mjs`. The exact new rules run before generic host normalization. Redirect targets point directly to `https://duotek.ae` canonical destinations, and mod_rewrite preserves a source query string when the substitution does not specify a replacement query. Next static assets are not matched by these path-specific rules. Unknown routes continue to the exported 404 document.

Local Apache does not have `mod_rewrite` loaded, so no live HTTP result is claimed. `scripts/verify-historical-urls.mjs` checks all 18 source URLs, direct 301/308 locations, query preservation, final 200 and canonical, plus 404/410 status and not-found body. Run `DUOTEK_STAGING_URL=https://staging.example.com npm run verify:historical-urls` against a staging copy whose `.htaccess` canonical host rules are temporarily adjusted to the staging origin; set `DUOTEK_CANONICAL_ORIGIN` to that origin for the test. Restore the production `.htaccess` before promoting the build. Do not point the staging alias at production and interpret that as a staging test.

The script is prepared but has not been run because no staging hostname was supplied. Runtime redirect chains/loops, Hostinger Apache module availability, custom 404 behavior and destination HTTP status remain **POST-DEPLOYMENT**.

## Content recovery evidence

Git history, tracked sitemap files, repository content and `WORDPRESS_LEGACY_REPORT.md` were checked. The archive report records that no WordPress database export was present. The owner supplied the exact two article URLs and historical article intents; no original body text was found in the repository. Exact-title web search did not surface an original Duotek article; the Internet Archive CDX endpoint was inaccessible from this environment. Therefore the two articles in `content/insights.ts` are new editorial content, not recovered copies. No claims about backlink value are made; a backlink export was not supplied.

## Canonical and sitemap checks

`app/sitemap.ts` composes standard routes with service data and `content/insights.ts`. Only generated indexable route paths are included. `scripts/check-export.mjs` compares sitemap locations against the generated static route inventory and verifies each location's page canonical. Retired URLs, redirect sources and the 404 page are excluded. The verified exported inventory is 28 routes after adding the two articles.
