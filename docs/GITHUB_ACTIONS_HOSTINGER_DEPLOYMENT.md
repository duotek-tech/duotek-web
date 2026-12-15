# GitHub Actions to Hostinger: static production deployment

## Repository and migration state

- Canonical GitHub repository: `https://github.com/nadeerep07/duotek-web.git`. The former `duotek-preview` URL redirects to this same repository; it is not a separate repository.
- Before migration promotion, `main` pointed to legacy HTML/CSS/JavaScript commit `d11b5722b5bf81fce4d7b13c59a0058ceeb14e3d`. It is preserved by annotated tag `duotek-legacy-main-before-nextjs-2026-12-15`. This is a backup of the GitHub `main` commit only; it is not represented as the live Hostinger commit.
- The migration branch `feature/nextjs-stitch-redesign` is pushed. A regular merge commit (`7a9d2a165a0032b41ffea6cc9af62efd281ebb1`) is prepared on local `main`, retaining the existing history, but has not been pushed because Hostinger's existing `main` auto-deployment status has not been verified. GitHub `origin/main` remains at the preserved legacy commit until that is safe to push. The `main` source branch is the workflow input; `production` is reserved for generated static output.
- The deployment workflow is included in the pushed feature branch and prepared local merge, but is not yet available on GitHub `main`. The `production` deployment branch has not been created. The Hostinger-connected branch and exact live commit were not independently confirmed. Verify Hostinger's Auto-deployment status before pushing the source merge to `main`; do not assume the tagged legacy GitHub commit is the live Hostinger commit.

The workflow intentionally does not deploy by default. A push to `main` is skipped unless the repository variable `HOSTINGER_AUTODEPLOY_ENABLED` is set to `true`. A manual dispatch requires `approve_production: true`. It also runs only when dispatched from `main`. The `production` GitHub Environment can add a further review gate.

## Branch roles

- **`main`:** committed Next.js App Router source, configuration, content, scripts and documentation. It is the workflow input.
- **`production`:** the current tree is only the generated static website copied from `out/`, plus `RELEASE.txt` containing the source commit and workflow run. It contains no Next.js source, `.env`, credentials, `node_modules`, repository documentation or browser evidence. The workflow preserves production branch history, deletes stale tracked and untracked deployment files, and force-adds `.htaccess` so the hidden Apache rules are committed.

The first deployment creates `production` if it does not yet exist. Later deployment commits are children of the previous production commit; the workflow does not force-push or orphan existing release history. The old website's Git history remains on `main` and its ancestors. Before changing Hostinger's deployment branch, record the exact live commit shown by Hostinger and preserve it with a Git tag/backup as described below.

## What the workflow checks

`.github/workflows/deploy.yml` uses Node.js `26.9.0` from `.nvmrc` and npm `11.19.1` from `packageManager`, matching the verified local environment. It runs `npm ci`, ESLint, TypeScript, production build and `npm test`. GitHub Actions uses `actions/checkout@v7` and `actions/setup-node@v7` to avoid the retired Node 20 action runtime. The export validation requires the known corporate and service routes, then compares the full sitemap inventory against generated static pages. The route count is derived from the generated export, so adding future articles does not require workflow edits. It also verifies the sitemap, robots file, homepage, 404 document and `.htaccess`. The existing export checker verifies the ten required permanent redirects and eight retired URL rules. A final workflow check rejects source/configuration and environment files from the exported tree.

The workflow writes the triggering source SHA, workflow run ID and run URL into `out/RELEASE.txt`, then publishes only the contents of `out/` to the `production` branch root. Naming is explicit: `production` is the deployment branch; `hostinger-production` is the GitHub Environment attached to the publishing job. The workflow-level concurrency group is `duotek-hostinger-production`. These names serve different GitHub features and are consistent. It never contacts or deploys `software.duotek.ae`.

## GitHub configuration required before any deployment

1. In the canonical GitHub repository (`nadeerep07/duotek-web`), create an Environment named **`hostinger-production`**. Restrict its deployment branches to `main`; add required reviewers if the team's release process needs an approval step.
2. Keep `HOSTINGER_AUTODEPLOY_ENABLED` unset (or false) until production automation is explicitly authorized. To authorize automatic deployment on future `main` pushes, set it as a repository Actions variable to the exact string `true`. Manual dispatch is separate and requires checking the explicit production confirmation input.
3. Allow the workflow's `GITHUB_TOKEN` to write repository contents. Do not add Hostinger passwords, API tokens or `.env` values as workflow secrets: the workflow publishes through the same Git repository only.
4. If `production` has branch protection, configure it so this workflow can create/update the branch. Preserve commits; do not configure force-push as the deployment mechanism.
5. The reviewed merge is prepared locally. Before pushing it to `main`, verify Hostinger Auto-deployment is paused for the current `main` connection. Automatic GitHub Actions deployment remains unauthorized; do not set `HOSTINGER_AUTODEPLOY_ENABLED` to `true` until separately approved.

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

These are future instructions only. No tag, branch, Hostinger setting or deployment was changed while preparing this file.

## Hostinger hPanel settings

Use the existing **duotek.ae website** in hPanel, not the `software.duotek.ae` website:

1. Go to **Websites → Manage site → Advanced → Git** and verify the connected repository is `nadeerep07/duotek-web` (the local `duotek-preview` URL is a redirect alias).
2. Before migration, pause Auto-deployment and record its current branch and deployment SHA.
3. After a separately approved GitHub Actions release has created and validated `production`, configure the existing site to deploy from branch **`production`** with root directory **`public_html`** (or the exact existing document root if Hostinger shows a different one). Hostinger Git deployment is for static HTML/PHP sites; no Node.js web app or build command is needed.
4. Keep Hostinger automatic deployment paused while selecting the branch and verifying the first generated static release. Then, after approval, enable Hostinger Auto-deployment so each successful Actions push to `production` deploys the static branch.
5. Confirm the deployed root contains `.htaccess` and `404.html`, and check the canonical domain, all routes and redirect behavior. Do not change DNS, Git settings, deployment branches or files for `software.duotek.ae`.

Hostinger's current Git integration lets you select a repository, branch and deployment root, and automatically redeploys on updates to that branch. Changing a connected repository can overwrite the target directory. Review Hostinger's [Git deployment guide](https://www.hostinger.com/support/1583302-how-to-deploy-a-git-repository-in-hostinger/) and verify the current hPanel options before acting.

## Git-based rollback

Each workflow release is one ordinary commit on `production`, with `RELEASE.txt` mapping it back to the source SHA. Find the bad deployment commit in GitHub's `production` history or Hostinger's deployment history. If the immediately preceding production commit is the desired release, create a revert commit on `production` and push it; this restores the prior static tree while retaining the release history:

```sh
git clone --branch production https://github.com/nadeerep07/duotek-web.git duotek-production-rollback
cd duotek-production-rollback
git log --oneline -5
git revert --no-edit <BAD_PRODUCTION_DEPLOYMENT_SHA>
git push origin HEAD:production
```

Hostinger Auto-deployment will pick up that rollback commit if enabled. Otherwise, use Hostinger's deployment history to redeploy the previous `production` branch deployment. Do not force-push or reset `production` to a prior SHA.

For the initial migration only, the pre-migration live SHA/tag and Hostinger file backup are the rollback baseline because `production` may not yet have a prior static-export release. If the first new static deployment must be rolled back, pause auto-deployment and restore that recorded pre-migration release using Hostinger's deployment history or the archived files, then verify the site. Later releases can use the Git revert procedure above.

## Scope and deployment status

This file and workflow configure only `duotek.ae`'s static export branch. They do not publish a deployment to Hostinger, alter Hostinger settings, push a Git branch, modify the current live site, or deploy to `software.duotek.ae`.
