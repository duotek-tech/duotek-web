# Hostinger static deployment

The site uses Next.js App Router to generate static HTML into `out/`; Hostinger serves the export through Apache and does not need a Node.js runtime. The GitHub Actions workflow and Hostinger Git branch setup are documented in [GITHUB_ACTIONS_HOSTINGER_DEPLOYMENT.md](GITHUB_ACTIONS_HOSTINGER_DEPLOYMENT.md).

The intended branches are:

- `main`: complete Next.js source.
- `production`: only the generated static export from `out/`, plus `RELEASE.txt` for source SHA traceability.

The GitHub Actions workflow is gated and has not been run. Main-branch auto-deployment requires the explicit repository variable `HOSTINGER_AUTODEPLOY_ENABLED=true`; manual dispatch requires its production confirmation input. No branch was pushed, Hostinger setting changed or deployment performed while preparing this configuration.

When deployment is separately authorized, Hostinger's Git integration for `duotek.ae` should track branch `production` and the site's existing document root (`public_html` unless hPanel shows otherwise). The exported `.htaccess` must be included. Do not connect or deploy this workflow to `software.duotek.ae`.
