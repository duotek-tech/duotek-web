# Duotek Group release-candidate readiness

**Audit date:** 15 December 2026
**Deployment status:** No staging or production deployment was performed.
**Disposition:** Ready for an isolated Hostinger staging deployment. Production deployment has not occurred. Final production verification still requires real Hostinger redirect checks, external form-delivery/GA4 checks, and normal release approval. Mobile Lighthouse performance is below the stated target and remains a non-critical follow-up; no further optimization cycle was performed.

## Release verification results

| Check | Result | Evidence / limits |
| --- | --- | --- |
| ESLint | PASS | `npm run lint`; no remaining lint warnings. |
| TypeScript | PASS | `npm run typecheck`. |
| Production build and static export | PASS | `npm run build`; Next.js generated the App Router pages as static output in `out/`. |
| Export integrity | PASS | `npm test`; 28 generated canonical routes match sitemap entries, metadata/canonicals are unique, internal route and asset links resolve, JSON-LD parses, and legacy standalone HTML is absent. |
| Diff whitespace check | PASS | `git diff --check`. |
| Sitemap route availability | PASS | Playwright requested all 28 sitemap locations from the static export; every response was HTTP 200. |
| Desktop interaction and layout | PASS | Playwright at 1440 × 900: mega menu opens, service link navigates and closes, service dialog preselects its service, catalog filters return 4/7/11 rows, industry tab changes state/image, FAQ opens, scroll reveal leaves content visible. |
| Mobile layout and navigation | PASS | Playwright at 390 × 844; no horizontal overflow at 320, 360, 390, 414, 768, 1024, 1440, or 1920 px. Mobile drawer opens, navigates and closes. Reduced-motion mode leaves hero content visible. |
| Form behavior | PASS (mocked) | Service consultation, homepage survey failure/success/retry, contact enquiry and careers application tested with an intercepted Web3Forms response. No real messages were sent; actual email delivery is not verified. |
| Client-side errors / hydration | PASS (clean profile) | No uncaught JavaScript errors or React hydration mismatch in clean Playwright browser contexts against static output. The user-provided `cz-shortcut-listen="true"` attribute is not emitted by app source and indicates a browser extension injecting a body attribute in the local Chrome session. No broad `suppressHydrationWarning` was added. |
| Lighthouse desktop | PARTIAL | Latest completed report: Performance 99, Accessibility 97, Best Practices 100, SEO 100; LCP 0.8 s, CLS 0.013, TBT 0 ms. It listed small-text contrast failures in the footer and consent notice. Contrast adjustments were applied afterward, but the later Lighthouse run was stopped before completion at the user's request; their effect is unverified. |
| Lighthouse mobile | PARTIAL | Latest completed report: Performance 83, Accessibility 97, Best Practices 100, SEO 100; LCP 3.9 s, CLS 0, TBT 10 ms. Mobile performance is below the 90 target and is a non-critical confirmed gap. The same report listed the footer/consent contrast items above. No further Lighthouse result is available. |
| Live Apache redirect behavior | BLOCKED | `out/.htaccess` contains the ten direct historical normalization/article 301 rules and eight retired URL 404 rules. This workspace does not run the Hostinger Apache `mod_rewrite` stack, so real HTTP redirect/404 responses, host normalization, chains and query preservation are not verified. Use the staging script against an isolated Hostinger host. |
| GA4 account configuration | PARTIAL | Source review confirms measurement ID `G-VCD0B7H0G0`, consent gating, production hostname guard, exclusion of localhost/test automation, manual SPA page views and success-only lead tracking with duplicate-submit protection. GA4 DebugView/Realtime, key-event settings, and account-level internal/developer filters require authorized GA access and production/staging browser verification. No GA account settings were changed. |
| Historical Google indexing | POST-DEPLOYMENT | URL mapping and canonical static output are ready; Search Console submission and recrawl are outstanding. No indexing or ranking improvement is claimed. |
| Production deployment | NOT PERFORMED | Production deployment remains separately approval-gated. |

Machine-readable browser results and screenshots are in `docs/seo-audit/evidence/browser-test-results.json`, `desktop-1440x900.png`, and `mobile-390x844.png`. The latest completed Playwright run is timestamped 15 December 2026, 09:22 UTC. Latest completed Lighthouse scores/details are in `docs/seo-audit/evidence/lighthouse-summary.json` (09:21 UTC). A later Lighthouse command did not complete before it was stopped at the user's request; the preceding report remains the latest completed result. Lab metrics are not real-user Core Web Vitals.

## Analytics implementation review

The site uses one GA4 loader and `send_page_view: false`; the client-side route observer sends page views once for each distinct pathname. Form success events are emitted only after a confirmed successful response. Form submission state prevents duplicate submits while a request is in progress. Name, email, phone and message values are not passed to analytics. Careers submissions are tracked separately from sales leads. Click, form-start and outbound events remain interactions, not completed leads.

Code cannot retroactively correct the historical 81 key events or exclude prior localhost traffic. After staging/launch, check the GA4 property for the intended sales conversion key events and configure internal/developer traffic filters through GA4 administration. Do not mark both `generate_lead` and `site_survey_request` as separate conversion totals for the same enquiry unless reporting deduplicates them.

## Redirect and export checks

The export validator confirms the ten required direct permanent mappings and eight retired URL patterns are present in `out/.htaccess`, and that only canonical generated pages appear in the 28-entry sitemap. After removing three unused legacy icons, the export contained 220 files (about 8.1 MiB); all 25 exported image/icon/media files were referenced by generated markup or styles. No legacy standalone site HTML/CSS/JS is copied as a second implementation. Compiled Next.js assets are required for the interactive export. Static checks establish rule presence, not how Hostinger serves them.

## Completed fixes and remaining issues

- **Fixed:** careers test selector collision (test harness only); careers form then passed mocked submission.
- **Fixed:** compressed the homepage hero WebP from 251 KiB to 99 KiB.
- **Fixed:** adjusted reported ARIA labeling, footer touch target size and several contrast values. The final CSS changes were followed by a clean build/export and Playwright pass; their Lighthouse impact is unverified because no later completed Lighthouse report exists.
- **Fixed:** removed three unused legacy icon files from the production export.
- **Hydration report:** no app hydration mismatch was confirmed. The user's `cz-shortcut-listen="true"` is an attribute injected by a browser extension into `<body>`; it is absent from source output and the clean Playwright profile had no mismatch. No broad hydration-warning suppression was added. Disable the injecting extension or use a clean profile if the local dev warning persists.
- **Non-critical:** mobile Lighthouse Performance 83 and LCP 3.9 s in the latest completed lab report are below targets. No field Core Web Vitals data exists yet.
- **Requires staging/production verification:** Hostinger redirect/404 behavior, actual Web3Forms email delivery, GA4 account configuration and production data collection, and Search Console recrawl/indexing.

## Remaining external actions

1. Deploy only to an isolated Hostinger staging hostname using the procedure in `HOSTINGER_STAGING_ROLLBACK_GUIDE.md`; keep staging redirects pointed at staging.
2. Run `verify:historical-urls` against staging and verify all 18 known historical paths over HTTPS. Confirm mod_rewrite behavior, query preservation, no redirect chains, final canonicals, and genuine 404/410 responses.
3. Verify actual form delivery only through an approved test process; the Playwright tests use mocked responses.
4. Verify GA4 production/staging collection, DebugView page navigation, event parameters, conversion settings, consent/privacy behavior, and developer traffic exclusion in the authorized property.
5. Optionally compare staging Lighthouse with the existing 99 desktop / 83 mobile lab baseline. The user's stop instruction prohibits any further local browser or Lighthouse cycles in this task.
6. After separate production approval and deployment, submit the sitemap and inspect priority pages in Search Console. Only report GSC indexing outcomes after recrawl.

## Rollback

Before any approved production cutover, archive the full existing Hostinger document root and preserve the previous `.htaccess` and release artifact. If a release fails, restore the archived files, clear the applicable cache, and verify homepage, a service page, sitemap, robots, redirects and a true missing-page response. See `HOSTINGER_STAGING_ROLLBACK_GUIDE.md` for the procedure. No production files were changed during this audit.
