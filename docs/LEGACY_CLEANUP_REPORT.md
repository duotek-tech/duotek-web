# Legacy cleanup report

## Replaced

The root standalone HTML pages, duplicate route folders, vanilla JS modules and legacy CSS are replaced by the App Router, shared components and typed content. The canonical deployable images and icons now live in `public/`; unused copies and source duplicates were removed after the new export passed route and asset checks. `scripts/prepare-public.mjs` removes stale public pages/scripts before dev/build and prunes unused images.

## Retained

The Duotek logo and favicon, four client logo assets, service and company information, legal pages, analytics IDs, Web3Forms public keys, software link and Apache redirect/configuration data are preserved. The old `WORDPRESS_LEGACY_REPORT.md` is retained as historical audit context.

## Replaced configuration

Package scripts now target Next.js dev/build, lint, typecheck, static checks and local export preview. `next.config.ts` controls static export. Old deployment scripts are not referenced by the new package scripts.

## Recoverability

Changes remain on `feature/nextjs-stitch-redesign` and are not committed. The previous tracked HTML, CSS, vanilla JavaScript and duplicate images were removed only after a successful static export and route validation; Git history retains the pre-migration baseline. No production files were deployed.
