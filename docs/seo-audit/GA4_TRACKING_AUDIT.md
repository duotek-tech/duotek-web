# GA4 tracking audit

**Measurement ID in source:** `G-VCD0B7H0G0` (`lib/site.ts`).
**GA4 account/property access:** BLOCKED; no Analytics connector or authorized account session was available.
**Historical window:** 16 November–13 December 2026, supplied baseline only.

## Code verification and corrections

| Check | Implementation evidence | Status |
|---|---|---|
| Preserve existing measurement ID | `lib/site.ts` retains `G-VCD0B7H0G0`; only `lib/analytics.ts` injects the Google tag. | PASS |
| One implementation / no duplicate Google tag | `SiteAnalytics` calls `loadAnalytics`; the loader guards `window.__duotekAnalyticsInitialized`, and no other `gtag.js`/GA tag is present in source. | PASS |
| Consent | The tag is loaded only after `duotek-analytics-consent=accepted`; events stop when consent is absent/rejected. Rejection updates GA consent to denied if a tag was previously loaded. | PASS (code) |
| Exact production hostname | Tracking requires `window.location.hostname === duotek.ae`; localhost, 127.0.0.1, `www`, staging domains and other hosts are excluded. `navigator.webdriver` and `window.__DUOTEK_DISABLE_ANALYTICS__` suppress automated tests. | FIXED |
| SPA navigation and duplicate page views | GA config uses `send_page_view:false`; `usePathname` sends one manual page view per pathname and deduplicates the initial load. Query strings are excluded from `page_location`. | FIXED (code) |
| Referrer | Initial page view uses referrer origin/path only (query/hash stripped); SPA navigation uses the previous internal page. Identifiable AI referrers are preserved when supplied. | PASS (code) |
| Tracking all primary routes | `SiteAnalytics` is mounted in `app/layout.tsx`, covering generated pages including Careers, Software and Contact. | PASS (code) |
| Careers and software outbound actions | Careers successful application is separate; software subdomain links emit `software_outbound_click`. The subdomain's own GA property is inaccessible. | PARTIAL |
| No personal form details in GA | Events only send form type, selected service/category, CTA location and page path. Name, email, phone and message are not passed to `trackEvent`. | PASS (code) |
| GA4 event/key-event configuration | No GA4 property access; events cannot be observed and key-event toggles are not configured in account. | BLOCKED |
| Internal/developer IP filtering | No GA4 account access and office IP range was not supplied. Local/dev host code exclusion does not replace a GA4 data filter for company visits on the production domain. | BLOCKED |
| Delivery / realtime | No production launch or authorized test lead; endpoint and GA4 delivery are not verified. | POST-DEPLOYMENT |

## Current event triggers

- `page_view`: pathname change, after analytics consent and only on `duotek.ae`.
- `consultation_click`: button opens consultation dialog; does not count as a lead.
- `form_start`: first focus in an enquiry or careers form, once per form instance.
- `generate_lead`: only after Web3Forms returns both an OK HTTP response and `success: true` for a sales enquiry/site survey. Site surveys use `form_type=site_survey_request`; that detail is a parameter, not a second event.
- `careers_application_submit`: after confirmed successful career-form response; keep separate from sales lead reporting.
- `phone_click`, `email_click`, `whatsapp_click`, `software_outbound_click`: link interaction only, not a confirmed lead.

Parameters are limited to `form_type`, `service_name`, `service_category`, `page_path` and `cta_location`. Avoid adding submitted form field values.

## Manual GA4 configuration after launch

1. In Admin → Data display → Events, confirm `generate_lead` and `careers_application_submit` arrive.
2. Mark `generate_lead` as the sales key event. Mark careers applications separately only if recruitment conversion is a business KPI. Do not mark `consultation_click`, `form_start`, page views or `whatsapp_click` as completed sales leads.
3. In Admin → Data streams → Web, verify the stream is for `duotek.ae` and confirm enhanced measurement does not create a second page view. The site disables the gtag config's automatic page view.
4. Define internal traffic using the company's known office/VPN IP addresses, then activate the Internal traffic data filter in Testing mode. Confirm expected data before switching it to Active; no IP values are assumed here.
5. Use Realtime and DebugView to verify consent, page changes, successful/failed form behavior and one submission event per success.

## AI referral reporting

After launch, create a Free form Exploration using session source/medium, session default channel group, landing page and sessions. Add a separate “AI referrals” segment/filter for identifiable sources such as `chatgpt.com`, `chat.openai.com`, `gemini.google.com`, `perplexity.ai`, `copilot.microsoft.com`, `claude.ai` and `you.com`; confirm observed sources before finalizing. If useful, create a custom channel group with this channel above generic Referral. Compare separately with Organic Search, Referral and Direct. Do not infer AI visits from Direct; some AI products suppress referrers, so identifiable visits are a lower bound. These reports/channel groups have not been created because GA4 access is unavailable.

Rejecting consent prevents further events in site code; historical GA4 records are not retroactively deleted or corrected. The provided 81 historical key events must not be treated as verified leads.
