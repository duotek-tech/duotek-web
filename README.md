# Duotek Group website

Next.js App Router website for Duotek Group, built for static export to Hostinger Apache. The public brand is Duotek Group; the legal company is Duotek International LLC.

## Local development

Requires Node.js 20.9 or later.

```bash
npm install
npm run dev
```

## Production export

```bash
npm run lint
npm run typecheck
npm run build
npm test
```

The static website is written to `out/`. Upload the contents of that directory to the Apache document root. It includes `.htaccess`, `404.html`, `robots.txt`, `sitemap.xml` and `llms.txt`. `npm start` serves the exported output locally for a simple smoke check.

## Architecture

- `app/`: statically generated routes and metadata.
- `components/`: shared layout, motion, forms and page compositions.
- `content/`: centralized company, service and article data.
- `public/images/`: approved local site imagery and client marks.
- `scripts/prepare-public.mjs`: stages deployable public assets and removes stale public files.
- `scripts/check-export.mjs`: validates routes, metadata, local asset references and static-host files.
- `scripts/notify-indexnow.mjs`: runs after each publish and tells Bing and the other IndexNow search engines which pages have new text. The key file is in `public/`.

Enquiry forms use the existing Web3Forms public access keys. Analytics is initialized only after optional analytics consent. No private credentials are stored in this repository.

See `docs/DEPLOYMENT_GUIDE.md` for static hosting details, `docs/GITHUB_ACTIONS_HOSTINGER_DEPLOYMENT.md` for the gated GitHub Actions → Hostinger branch workflow and rollback instructions, and `docs/NEXTJS_MIGRATION_REPORT.md` for migration notes. Production deployment remains disabled until explicitly authorized; this setup has not pushed a branch or changed Hostinger settings.
