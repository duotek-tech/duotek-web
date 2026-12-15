# Post-deployment verification checklist

Complete only after an approved deployment. Do not use production form submissions for testing without approval.

## Host and routes

- [ ] Confirm HTTPS and apex `duotek.ae` are canonical; test `http`, `www`, trailing slash and old `.html` cases.
- [ ] Run `DUOTEK_STAGING_URL=... DUOTEK_CANONICAL_ORIGIN=... npm run verify:historical-urls` on an isolated staging copy to verify all 18 recovered historical URLs, direct permanent redirects, preserved query strings, destination 200/self-canonicals and real 404/410 responses. Restore production `.htaccess` before release.
- [ ] Verify redirects are one-hop 301s, with no loop; check known aliases such as `/software-development.html`, `/services/3cx/`, `/it-amc.html` and `/contact/index.html`.
- [ ] Confirm a random nonexistent path returns HTTP 404 with the designed custom 404 body.
- [ ] Confirm `/404.html` and `/404/` are not indexable routes.
- [ ] Verify every generated sitemap URL returns 200, has its own canonical, and is not a redirect (the inventory is determined by generated routes; 28 URLs were present in the pre-deployment snapshot).
- [ ] Confirm `.htaccess` is present, Hostinger has compatible rewrite/header support, and HTTPS certificate is active.
- [ ] Smoke test logo/favicon, images, CSS, JS, sitemap and robots.

## Google Search Console

- [ ] Verify the `duotek.ae` Domain property and HTML verification tag.
- [ ] Submit `https://duotek.ae/sitemap.xml`.
- [ ] Inspect homepage, all eleven service pages, `/software/`, contact and five article pages.
- [ ] Inspect every URL in `URL_MIGRATION_REPORT.md`; recognize the seven canonicalization redirects as expected, the article redirects as migrated content, and the eight retired resources as intentional 404s.
- [ ] Request indexing for selected important changed URLs.
- [ ] Monitor Page Indexing, new 404s, canonical selection, crawled/discovered pages and Core Web Vitals.

## GA4

- [ ] Confirm `G-VCD0B7H0G0` stream receives production traffic after consent.
- [ ] Use Realtime/DebugView for one page view per route transition, one successful lead and one failed/mock form flow.
- [ ] Confirm no personal form values are event parameters and no failed request produces `generate_lead`.
- [ ] Mark `generate_lead` as a sales key event; keep `careers_application_submit` separate.
- [ ] Add office/VPN IP definitions to Internal traffic and activate the GA4 data filter after testing.
- [ ] Verify direct/source/medium and AI referral source data. Do not label direct sessions as AI.
- [ ] Build an AI-referral Exploration/custom channel from observed sources (for example ChatGPT, Gemini, Perplexity and Copilot); leave unidentifiable visits in Direct/unknown rather than guessing.
- [ ] Confirm the software subdomain's GA configuration and unwanted self-referrals, if its owner grants access.

## Enquiry channels

- [ ] Use an approved Web3Forms test procedure to confirm delivery for consultation, site survey, service-specific selection, careers and software-to-contact path.
- [ ] Verify phone, sales email, WhatsApp and software outbound links.
- [ ] Check the service select remains populated when consultation starts from each service detail.
- [ ] Do not send real enquiries without authorization.

## SEO, accessibility and performance

- [ ] Run rich-results/structured-data validation on Organization/LocalBusiness, Service, BreadcrumbList, Article and FAQ markup.
- [ ] Run Lighthouse on desktop/mobile and keyboard/reduced-motion checks; record lab scores separately from field metrics.
- [ ] Inspect `LCP`, `INP` and `CLS` field data only after sufficient real-user data is collected.
- [ ] Test at 320, 360, 390, 414, 768, 1024, 1440 and 1920 CSS px, including form validation and the mobile navigation.
- [ ] Confirm reduced-motion rendering, focus visibility, contrast and no horizontal overflow.

## Reporting checkpoints

Compare like-for-like periods at 7, 14, 28, 60 and 90 days. Track clicks, impressions, CTR, average position, non-branded queries, service impressions/clicks, software CTR, indexed canonical pages, organic sessions, verified enquiries, lead conversion rate and identifiable AI referral sessions. Account for seasonality and normal crawl/indexing delay; no ranking or inclusion outcome is guaranteed.
