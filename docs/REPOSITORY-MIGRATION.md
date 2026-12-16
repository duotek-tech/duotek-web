# Duotek Main Website — Repository Migration Record (Option A)

**Date:** December 17, 2026  
**Migration Path:** `https://github.com/nadeerep07/duotek-web.git` → `https://github.com/duotek-tech/duotek-web.git`  
**Status:** Local preparation, secret audit, ancestry verification, collaborator write access verification, and legacy backup branch/tag migration **complete**. Fast-forwarding `main` and syncing `development` to `duotek-tech/duotek-web` with automatic `production` publishing disabled until separately authorized.

---

## 1. Completed Step 1 & 2 Verification

1. **Rollback References Recorded:**
   - Pre-Phase B `main` source SHA: `2cc2c44c532f6c00f333f98b185e4c4c4616dbbd`
   - Phase B source commit SHA: `1f62facf8e6cba5dc7cb2f0606fdf480cc643db2` *(note pending documentation update commit will extend this cleanly once ready)*
   - Pre-Phase B live production export (`nadeerep07/duotek-web:production`): `028f3cac81c4f3ca6cc7461787ceb95b522bc419`
   - `duotek-tech/duotek-web` legacy October 2026 `main` SHA: `c590786bb8a89349af25938892970da723d64255` (`2026-10-19T05:47:26Z`)

2. **Fast-Forward Ancestry Check:**
   - `git rev-list --left-right --count duotek-tech/main...main` → `0   15` (`FAST_FORWARD_POSSIBLE`).
   - `c590786b` is a direct ancestor of local `main`; updating `duotek-tech/duotek-web` `main` requires **zero force-push** and preserves 100% of existing company repository history cleanly.

3. **Backup Refs Created Locally:**
   - Branch `backup/legacy-oct-2026` → `c590786bb8a89349af25938892970da723d64255`
   - Annotated tag `duotek-legacy-main-oct-2026` → `c590786bb8a89349af25938892970da723d64255`
   - Existing legacy tag `duotek-legacy-main-before-nextjs-2026-12-15` → `d11b5722b5bf81fce4d7b13c59a0058ceeb14e3d`

4. **Local Git Remotes Updated:**
   - `origin`: `https://github.com/duotek-tech/duotek-web.git`
   - `personal-backup`: `https://github.com/nadeerep07/duotek-web.git` *(retained temporarily as backup)*

5. **Security & Secrets History Audit:**
   - Scanned `HEAD` and full Git commit history (`git log --all --name-only` + secret token pattern scans for `ghp_`, `github_pat_`, `AKIA`, `AIza`, private keys, `.env`, `.pem`, `.key`, `api_key=`, `secret=`, `password=`). Result: **CLEAN (`0` exposed private credentials or secret files)**.

---

## 2. Write Access Verification

Testing an additive push of the October 2026 backup branch and tags (`git push origin backup/legacy-oct-2026 refs/tags/duotek-legacy-main-oct-2026 refs/tags/duotek-legacy-main-before-nextjs-2026-12-15`) succeeded cleanly against `duotek-tech/duotek-web.git` after granting collaborator access.

---

## 3. CI/CD Inspection (`deploy.yml`) & Isolation Checklist

- **Dynamic Workflow Targets:** Verified `.github/workflows/deploy.yml` uses `${{ github.repository }}` and `${{ github.server_url }}` — no `nadeerep07` hardcoding exists in CI YAML.
- **No Premature Production Publish:** `production` branch has **not** been pushed to `duotek-tech/duotek-web`.
- **Dual-Deploy Safeguard Required:** Because `nadeerep07/duotek-web` previously executed run `49876007116` on push, the owner **must** disable `HOSTINGER_AUTODEPLOY_ENABLED` (delete variable or set `false`) on `https://github.com/nadeerep07/duotek-web/settings/variables/actions` before continuing, so only `duotek-tech/duotek-web` ever builds/deploys.
- **Subdomain & Domain Isolation Confirmed:** Hostinger File Manager confirms `duotek.ae` and `software.duotek.ae` sit in separate domain directories (`software-duotek-web` and `software.duotek.ae` remain completely untouched).

---

## 4. Exact Steps After Write Permission Is Granted

1. **Grant Collaborator Access (Owner on `duotek-tech` GitHub account):**
   - Go to `https://github.com/duotek-tech/duotek-web/settings/access` → Invite **`nadeerep07`** with **Write** (or **Admin**) access and accept the invitation (or update local macOS Keychain to authenticate as `duotek-tech`).
2. **Prevent Simultaneous Personal Repo Runs:**
   - On `https://github.com/nadeerep07/duotek-web/settings/variables/actions`: remove or set `HOSTINGER_AUTODEPLOY_ENABLED=false` (and optionally disable Actions in `Settings → Actions → General`).
3. **Configure GitHub Actions in `duotek-tech/duotek-web` BEFORE Pushing `main` (or keep `HOSTINGER_AUTODEPLOY_ENABLED` off):**
   - `Settings → Actions → General → Workflow permissions`: Enable **Read and write permissions**.
   - `Settings → Environments`: Create **`hostinger-production`** (optionally add deployment branch restriction `main` and required reviewers).
   - `Settings → Variables → Actions`: Keep `HOSTINGER_AUTODEPLOY_ENABLED` unset or `false` initially so pushing `main` does **not** auto-publish `production` until authorized.
4. **Push Backups & Fast-Forward Source History (`No --force` / `No --mirror`):**
   ```bash
   # 1. Push preserved October 2026 company backup + legacy tag first
   git push origin backup/legacy-oct-2026
   git push origin refs/tags/duotek-legacy-main-oct-2026
   git push origin refs/tags/duotek-legacy-main-before-nextjs-2026-12-15

   # 2. Fast-forward main and sync development source branch (with HOSTINGER_AUTODEPLOY_ENABLED disabled first)
   git push origin main
   git push origin development
   ```
5. **Authorize First Production Build & Verify Hostinger Deployment:**
   - Once ready to publish `duotek-tech/duotek-web:production`, trigger **Actions → Build and publish Hostinger static site → Run workflow** on `main` with `approve_production = true`.
   - Confirm Hostinger `duotek.ae → Advanced → Git` points to `duotek-tech/duotek-web`, branch `production`, isolated `duotek.ae` domain directory, and re-run live Phase B verification checks.
