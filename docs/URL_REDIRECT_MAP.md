# URL redirect and retirement map

Root `.htaccess` is copied into `out/.htaccess` during static preparation. Confirmed historical URL actions and evidence are tracked in [the GSC URL migration report](seo-audit/URL_MIGRATION_REPORT.md). Rules use permanent 301 redirects for moved canonical/article URLs and genuine 404 responses for retired content without an equivalent.

## Confirmed GSC inventory (15 December 2026)

| Historical URL | Action |
|---|---|
| `/about` | 301 → `/about/` |
| `/contact` | 301 → `/contact/` |
| `/services` | 301 → `/services/` |
| `/index.html` | 301 → `/` |
| `/services.html` | 301 → `/services/` |
| `/software` | 301 → `/software/` |
| `/terms` | 301 → `/terms/` |
| `/author/it-duotek/` | 404 — obsolete author archive |
| `/author/it-duotek/feed/` | 404 — obsolete author feed |
| `/benefits-of-3cx-ip-pbx-for-your-dubai-business/feed/` | 404 — obsolete RSS feed |
| `/2/` | 404 — no corresponding content found |
| `/blog-fintech-v1/` | 404 — obsolete demo/template path |
| `/page/2/` | 404 — obsolete WordPress pagination |
| `/elementor-1363/` | 404 — obsolete builder/template URL |
| `/benefits-of-3cx-ip-pbx-for-your-dubai-business/` | 301 → `/insights/benefits-of-3cx-ip-pbx-for-dubai-businesses/` |
| `/why-choose-duotek-information-technologies-for-your-3cx-needs/` | 301 → `/insights/choosing-a-3cx-implementation-partner-in-dubai/` |
| `/why-choose-duotek-information-technologies-for-your-3cx-needs/feed/` | 404 — obsolete RSS feed |
| `/careers` | 301 → `/careers/` |

The two article replacements are newly written because original body content was not available in the repository or recovered archives; see `docs/CONTENT_AUDIT.md`. No redirect source or retired URL is included in the sitemap or internal navigation.

## Other known aliases

Recognized pre-migration aliases include `/software-development` → `/software/`; `/terms-and-conditions` and `/terms-of-service` → `/terms/`; `/jobs` and `/careers-at-duotek` → `/careers/`; `/about-us` → `/about/`; `/contact-us` → `/contact/`; and recognized old service slugs to their corresponding IT or ELV service detail routes. Unrecognized old URLs are not blanket-redirected to the homepage or a guessed same-slug route.

## Verification

Run `DUOTEK_STAGING_URL=... npm run verify:historical-urls` on Hostinger staging. If the staging host needs a temporary canonical-host rewrite for isolation, provide its origin in `DUOTEK_CANONICAL_ORIGIN` and restore the production rules before promotion. The script checks all 18 confirmed GSC URLs, status, one-hop destination, final 200/canonical, query preservation and 404 content. Local Apache lacks `mod_rewrite`, so no live redirect behavior has yet been claimed.
