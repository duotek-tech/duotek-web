# Hostinger staging and rollback procedure

This guide is for an isolated Hostinger staging site only. No staging or production deployment has been performed.

## Isolated staging release

1. Create a separate Hostinger staging site or subdomain with its own document root and HTTPS certificate. Do not point staging to `duotek.ae` or share its live document root.
2. Build from the approved release branch: `npm ci`, `npm run lint`, `npm run typecheck`, `npm run build`, and `npm test`. Confirm `out/` contains the 28 generated canonical routes and `.htaccess`.
3. Before upload, archive the complete staging document root (including hidden files) and retain the archive outside the web root.
4. Upload the **contents** of `out/` to the staging document root, including `.htaccess`. Do not upload the repository, `node_modules`, `.git`, or legacy source files.
5. For staging-only validation, edit a temporary copy of `.htaccess` so HTTPS/hostname normalization points to the isolated staging hostname. Never upload that staging variant to production. The production version must continue to use `https://duotek.ae`.
6. Set staging page/indexing controls through Hostinger access controls or an authenticated staging boundary. Do not add staging `noindex` directives to the production source build.
7. Run `npm run verify:historical-urls` with `DUOTEK_STAGING_URL` and `DUOTEK_CANONICAL_ORIGIN` both set to the staging HTTPS origin. Verify all 10 permanent redirects, all 8 retired URLs, final canonical responses, query strings and no chains. Confirm Apache `mod_rewrite` behavior with actual HTTP responses.
8. Smoke-test routes, responsive navigation, forms using approved test procedures, consent-gated analytics behavior, images, sitemap and 404 response. Do not send real sales or careers submissions without authorization.
9. Save the deployed commit, build log, staging `.htaccess`, response-check output and screenshots as the staging release record.

## Production release archive and rollback

Production requires separate approval. Before an approved release, archive the entire current production document root and record the current Git commit, sitemap, `.htaccess`, redirects and GA4 behavior. Keep the prior release archive and the new `out/` artifact until post-release checks pass.

If a release causes broken routes, forms, canonicalization or site availability:

1. Restore the archived previous document root, including its original `.htaccess` and hidden files.
2. Confirm the restored site is served over HTTPS at `https://duotek.ae/`; check the homepage, service routes, sitemap, robots file, a known old redirect, and a genuinely missing route.
3. Purge only the applicable Hostinger/CDN cache after restoring files, then repeat the checks from an external browser.
4. Preserve the failed release artifact and logs for diagnosis. Do not attempt a production rollback by redirecting all traffic or all missing pages to the homepage.
5. Notify the release owner and wait for a corrected, separately approved release before trying again.

Rollback is a file restoration procedure; it does not reverse Google recrawling, historical GA4 events, or messages already submitted by users. No production data or files have been changed as part of this verification.
