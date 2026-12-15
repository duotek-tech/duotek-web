# Performance report

The production build statically generates the site and uses local WebP/PNG/JPEG media under `public/images`. App Router client code is limited to navigation, filters, forms, consent and motion. Motion loads on the client and supports reduced motion. Next image optimization is disabled because the host serves a static export.

Current local image directory is approximately 3.2 MB after duplicate/unused asset removal. This is a repository-side file total, not a transfer-size or Lighthouse measurement. External Google Fonts are used with Arial/system fallbacks because no local licensed WOFF2 files were found. A production pass should self-host licensed WOFF2 files if available and verify font loading and consent/privacy requirements.

LCP, INP, CLS and Lighthouse targets are documented in the project brief but have not been measured because browser access was unavailable. No performance score is claimed.
