# Testing report

## Completed

- `npm run lint`: passed.
- `npm run typecheck`: passed.
- `npm run build`: passed; Next.js generated static pages including all 11 service details and five articles.
- `npm test`: export validator verifies the generated route inventory, including all eleven service pages and five article pages; unique title/description, one H1 and canonical per route; sitemap equality; local assets/links; article and service schemas; exported Apache rules; and no legacy HTML in `out/`.
- `npm run verify:historical-urls`: prepared to check the 18 recovered GSC URLs against an isolated staging host; not run because no staging hostname was supplied and local Apache lacks `mod_rewrite`.
- Public asset staging prunes duplicate and unused copies; the checked-in site image directory is about 3.2 MB.

## Not completed

The connected browser host was unavailable, preventing requested 1440×900 and 390×844 screenshots, animation review, mobile viewport checks and in-browser form interaction. A local preview server could not bind a port in the sandbox, so HTTP smoke testing was also unavailable. Lighthouse, accessibility tree inspection and Core Web Vitals were therefore not measured. Forms were not submitted to avoid creating live enquiries. No automated test suite is configured beyond the export validator.
