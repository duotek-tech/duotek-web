# GitHub Actions to Hostinger: static production deployment

## Repository and migration state

- Canonical GitHub repository: `https://github.com/duotek-tech/duotek-web.git`. **`HOSTINGER_AUTODEPLOY_ENABLED=true`** is active on `duotek-tech/duotek-web` and Hostinger automatic deployment is restored for `duotek.ae`. The former personal repository `https://github.com/nadeerep07/duotek-web.git` is retained temporarily as a backup remote (`personal-backup`) with **`HOSTINGER_AUTODEPLOY_ENABLED=false`** to prevent dual publishing.
- Legacy backups preserved cleanly:
  - `backup/legacy-oct-2026` / `duotek-legacy-main-oct-2026`: preserves `duotek-tech/duotek-web`'s October 19, 2026 legacy HTML `main` commit (`c590786bb8a89349af25938892970da723d64255`).
  - `duotek-legacy-main-before-nextjs-2026-12-15`: preserves `nadeerep07/duotek-web`'s pre-Next.js `main` commit (`d11b5722b5bf81fce4d7b13c59a0058ceeb14e3d`).
- **Pre-migration live rollback commit (`nadeerep07/duotek-web:production`):** `028f3cac81c4f3ca6cc7461787ceb95b522bc419` (deployed from Next.js commit `2cc2c44c532f6c00f333f98b185e4c4c4616dbbd`).
- **Hostinger subdomain isolation confirmed:** Hostinger File Manager confirms `duotek.ae` and `software.duotek.ae` occupy separate domain directories, preventing `duotek-web`'s exported `/software/` route from overwriting `software.duotek.ae`.

The workflow intentionally does not deploy by default. A push to `main` is skipped unless the repository variable `HOSTINGER_AUTODEPLOY_ENABLED` is set to `true`. A manual dispatch requires `approve_production: true`. It also runs only when dispatched from `main`. The `production` GitHub Environment can add a further review gate.

## Branch roles

- **`main`:** committed Next.js App Router source, configuration, content, scripts and documentation. It is the workflow input.
- **`production`:** contains only the generated static website copied from `out/`. It contains no Next.js source, `.env`, credentials, `RELEASE.txt`, `node_modules`, repository documentation or browser evidence. The workflow preserves production branch history, deletes stale tracked and untracked deployment files, and force-adds `.htaccess` so the hidden Apache rules are committed.

The first deployment creates `production` if it does not yet exist. Later deployment commits are children of the previous production commit; the workflow does not force-push or orphan existing release history. The old website's Git history remains on `main` and its ancestors. Before changing Hostinger's deployment branch, record the exact live commit shown by Hostinger and preserve it with a Git tag/backup as described below.

## What the workflow checks

`.github/workflows/deploy.yml` uses Node.js `26.9.0` from `.nvmrc` and npm `11.19.1` from `packageManager`, matching the verified local environment. It runs `npm ci`, ESLint, TypeScript, production build and `npm test`. GitHub Actions uses `actions/checkout@v7` and `actions/setup-node@v7` to avoid the retired Node 20 action runtime. The export validation requires the known corporate and service routes, then compares the full sitemap inventory against generated static pages. The route count is derived from the generated export, so adding future articles does not require workflow edits. It also verifies the sitemap, robots file, homepage, 404 document and `.htaccess`. The existing export checker verifies the ten required permanent redirects and eight retired URL rules. A final workflow check rejects source/configuration and environment files from the exported tree.

The workflow writes the triggering source SHA, workflow run ID and run URL into GitHub Actions `$GITHUB_STEP_SUMMARY` (never `out/RELEASE.txt`), then publishes only the contents of `out/` to the `production` branch root. Naming is explicit: `production` is the deployment branch; `hostinger-production` is the GitHub Environment attached to the publishing job. The workflow-level concurrency group is `duotek-hostinger-production`. These names serve different GitHub features and are consistent. It never contacts or deploys `software.duotek.ae`.

## GitHub configuration required before any deployment

1. In the canonical GitHub repository (`duotek-tech/duotek-web`), go to **Settings → Environments** and create **`hostinger-production`**. Restrict its deployment branches to `main`; add required reviewers if the team's release process needs an approval step.
2. In **`duotek-tech/duotek-web`** → **Settings → Actions → General → Workflow permissions**, select **Read and write permissions** (so `GITHUB_TOKEN` can push the built static export to `production`). Do not add Hostinger passwords, SSH keys, or API tokens as secrets.
3. Keep **`HOSTINGER_AUTODEPLOY_ENABLED=true`** on `duotek-tech/duotek-web` for automatic `main`-push deployments (previously validated cleanly via manual `workflow_dispatch` run `49883801209` with `approve_production: true` publishing `1a21ea69`).
4. Disable simultaneous deployment on the personal backup repo (`nadeerep07/duotek-web`): delete or set `HOSTINGER_AUTODEPLOY_ENABLED=false` (and optionally disable Actions workflows on `nadeerep07/duotek-web`).
5. Ensure `production` branch protection (if enabled) permits `github-actions[bot]` commits without force-push.

## Preserve the existing live release first

Before a separately approved migration:

1. In Hostinger, open the existing website's **Git deployment history** and record the connected repository, selected branch and exact deployed commit SHA. Also download a backup of the current website files and `.htaccess`.
2. Confirm the deployed SHA is present in the GitHub repository. Create and push a durable annotated backup tag for that exact SHA, for example:

   ```sh
   git fetch origin
   git tag -a hostinger-before-nextjs <LIVE_DEPLOYED_SHA> -m "Hostinger website before Next.js static export migration"
   git push origin refs/tags/hostinger-before-nextjs
   ```

3. Pause Hostinger auto-deployment before changing `main` to the Next.js source tree. This prevents a source commit from being deployed as if it were a static website.
4. Preserve the backup tag and Hostinger file backup; do not delete the legacy Git history.

Migration and backup steps 1–4 above are **complete**: `backup/legacy-oct-2026`, `duotek-legacy-main-oct-2026`, and `duotek-legacy-main-before-nextjs-2026-12-15` are pushed to `duotek-tech/duotek-web`, `production` is initialized (`1a21ea69`), and `HOSTINGER_AUTODEPLOY_ENABLED=true` is enabled alongside Hostinger auto-deploy.

## Hostinger hPanel settings

Use the existing **duotek.ae website** in hPanel, not the `software.duotek.ae` website:

1. Go to **Websites → Manage site → Advanced → Git** for **`duotek.ae`** and verify the connected repository is `duotek-tech/duotek-web`, branch **`production`**, and Install Path points strictly to `duotek.ae`'s isolated domain root (`domains/duotek.ae/public_html`).
2. Before migration, pause Auto-deployment and record its current branch and deployment SHA.
3. After a separately approved GitHub Actions release has created and validated `production`, configure the existing site to deploy from branch **`production`** with root directory **`public_html`** (or the exact existing document root if Hostinger shows a different one). Hostinger Git deployment is for static HTML/PHP sites; no Node.js web app or build command is needed.
4. Keep Hostinger automatic deployment paused while selecting the branch and verifying the first generated static release. Then, after approval, enable Hostinger Auto-deployment so each successful Actions push to `production` deploys the static branch.
5. Confirm the deployed root contains `.htaccess` and `404.html`, and check the canonical domain, all routes and redirect behavior. Do not change DNS, Git settings, deployment branches or files for `software.duotek.ae`.

Hostinger's current Git integration lets you select a repository, branch and deployment root, and automatically redeploys on updates to that branch. Changing a connected repository can overwrite the target directory. Review Hostinger's [Git deployment guide](https://www.hostinger.com/support/1583302-how-to-deploy-a-git-repository-in-hostinger/) and verify the current hPanel options before acting.

## Git-based rollback

Each workflow release is one ordinary commit on `duotek-tech/duotek-web` (`production` branch), with the GitHub Actions Step Summary mapping it back to the source SHA. Find the bad deployment commit in GitHub's `production` history or Hostinger's deployment history. If the immediately preceding production commit is the desired release, create a revert commit on `production` and push it; this restores the prior static tree while retaining the release history:

```sh
git clone --branch production https://github.com/duotek-tech/duotek-web.git duotek-production-rollback
cd duotek-production-rollback
git log --oneline -5
git revert --no-edit <BAD_PRODUCTION_DEPLOYMENT_SHA>
git push origin HEAD:production
```

Hostinger Auto-deployment will pick up that rollback commit if enabled. Otherwise, use Hostinger's deployment history to redeploy the previous `production` branch deployment. Do not force-push or reset `production` to a prior SHA.

For the initial migration only, the pre-migration live SHA/tag and Hostinger file backup are the rollback baseline because `production` may not yet have a prior static-export release. If the first new static deployment must be rolled back, pause auto-deployment and restore that recorded pre-migration release using Hostinger's deployment history or the archived files, then verify the site. Later releases can use the Git revert procedure above.

## Scope and deployment status

This file and workflow configure only `duotek.ae`'s `production` static export branch in `duotek-tech/duotek-web` (`HOSTINGER_AUTODEPLOY_ENABLED=true`; personal repo `HOSTINGER_AUTODEPLOY_ENABLED=false`). Pushing approved changes to `main` builds and publishes `production` for Hostinger automatic deployment without altering `software.duotek.ae`.
