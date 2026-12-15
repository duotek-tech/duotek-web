# Next.js migration report

## Outcome

The website now uses the Next.js App Router, TypeScript, Tailwind CSS 4 and static export (`output: "export"`, trailing slashes, unoptimized static images). Dynamic service and insight pages are generated at build time. There are 11 dedicated service routes and three editorial insight routes.

## Dependency baseline

The build uses Next.js 16.5.1, React/React DOM 19.3.1, Tailwind CSS 4.3.5, GSAP 3.15.1, and `@gsap/react` 2.1.2. On 15 December 2026, the npm `latest` tags for Next.js, React and Tailwind CSS matched the installed versions. Next.js 16 is in the framework's Active LTS line. Recheck package security advisories before production release.

## Preserved integrations and facts

- Duotek Group public brand and DUOTEK Information Technologies LLC legal identity.
- Existing GA4 measurement ID and Search Console verification token.
- Existing Web3Forms public keys for enquiries and careers.
- Phone, email, WhatsApp and software.duotek.ae destinations.
- Four genuine client logo files and the original Duotek logo assets.
- Eleven service records, company profile, six-step methodology, industries and differentiators from the legacy service data.
- Custom static 404, sitemap, robots, llms and Apache redirects.

## Route architecture

At the time of this migration snapshot, the sitemap inventory contains 28 canonical indexable routes: 12 standard pages, eleven service details and five editorial articles. The workflow and export validation compare sitemap URLs to the generated page inventory dynamically, so future articles can be added without updating a fixed route count. Next.js also emits supporting static files such as sitemap, robots and the custom not-found document; these are not counted as indexable page URLs.

## Hosting

The build emits `out/`, containing Apache-ready files. No runtime API, server action, middleware or Node production server is required. Forms submit from the browser to the existing Web3Forms integration.

## Limitations

Visual browser screenshots and Lighthouse measurements could not be taken because the connected browser host was unavailable. Web3Forms was not submitted during verification to avoid sending a real enquiry. Fonts currently load from Google Fonts with system fallbacks because the repository did not contain licensed local WOFF2 files. Production deployment was not performed.
