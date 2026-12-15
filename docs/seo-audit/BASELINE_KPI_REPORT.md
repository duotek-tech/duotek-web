# Historical baseline KPI report

All values below are the historical values supplied in the audit request, not freshly exported or independently validated figures. They must not be described as current results.

## Google Search Console — prior baseline (14 December 2026)

| Measure | Historical value |
|---|---:|
| Clicks | 74 |
| Impressions | 1,629 |
| Average CTR | 4.5% |
| Average position | 22.3 |
| Search queries | 113 |
| Indexed pages | 7 |
| Non-indexed pages | 18 |
| Excluded: page with redirect | 7 |
| Excluded: not found (404) | 5 |
| Excluded: crawled, currently not indexed | 5 |
| Excluded: discovered, currently not indexed | 1 |

Software page: 522 impressions, 0 clicks. Query “online custom software development”: 344 impressions, 0 clicks, average position 5.39. The exact query/page rows, country/device filters, dates and SERP appearance are unavailable.

## Google Analytics — prior baseline (16 November–13 December 2026)

| Measure | Historical value |
|---|---:|
| Active users | 105 |
| Sessions | 133 |
| Page views | 233 |
| Organic sessions | 50 |
| Google organic sessions | 44 |
| Direct sessions | 67 |
| ChatGPT referral sessions | 8 |
| Reported key events | 81 |
| Localhost referral sessions | 3 |
| Localhost-related events | 27 |

The 81 key events are not verified sales leads. The localhost activity is historical and cannot be removed by this code change. The new production host guard prevents the same local host pattern from firing after this code is deployed; account-level internal/developer filters still require GA4 access.

## Comparison protocol

Establish new production baselines after deployment, then compare equivalent date windows at days 7, 14, 28, 60 and 90. Separate search visibility from form-submission events, and separate career applications from sales enquiries. Do not compare against unequal seasonal periods without stating the limitation.
