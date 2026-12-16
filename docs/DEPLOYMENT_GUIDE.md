# Hostinger static deployment

The site uses Next.js App Router to generate static HTML into `out/`; Hostinger serves the export through Apache and does not need a Node.js runtime. The canonical company GitHub repository is `https://github.com/duotek-tech/duotek-web.git`. The GitHub Actions workflow and Hostinger Git branch setup are documented in [GITHUB_ACTIONS_HOSTINGER_DEPLOYMENT.md](GITHUB_ACTIONS_HOSTINGER_DEPLOYMENT.md).

The intended branches on `duotek-tech/duotek-web` are:

- `main`: complete Next.js source and repository documentation.
- `production`: only the generated static export from `out/` (build provenance is written to GitHub Actions `$GITHUB_STEP_SUMMARY`, never published to a web-root `RELEASE.txt`).

The GitHub Actions workflow is gated: `main` auto-deployment runs only when repository variable `HOSTINGER_AUTODEPLOY_ENABLED=true`; manual dispatch requires `approve_production: true`. No production branch should be published to Hostinger until CI permissions, environment approvals, and backup references are confirmed.

When deployment is separately authorized, Hostinger's Git integration for `duotek.ae` must target `https://github.com/duotek-tech/duotek-web.git`, branch `production`, and `duotek.ae`'s isolated domain document root (`domains/duotek.ae/public_html`). The exported `.htaccess` must be included. Never connect or deploy this workflow to `software.duotek.ae`.
