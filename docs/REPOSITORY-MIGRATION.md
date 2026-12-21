# Duotek Main Website — Repository Migration Record (Option A)

**Date:** December 17, 2026  
**Migration Path:** `https://github.com/nadeerep07/duotek-web.git` → `https://github.com/duotek-tech/duotek-web.git`  
**Status:** **Complete.** Canonical source history (`main` / `development`), legacy backup branch/tags (`backup/legacy-oct-2026`, `duotek-legacy-main-oct-2026`, `duotek-legacy-main-before-nextjs-2026-12-15`), and `production` release branch (`1a21ea69`) are hosted on `duotek-tech/duotek-web` and verified live on `https://duotek.ae/`. `HOSTINGER_AUTODEPLOY_ENABLED=true` is active on `duotek-tech/duotek-web` (`false` on `nadeerep07/duotek-web`), and Hostinger automatic deployment is restored for `duotek.ae`.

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

## 3. CI/CD Inspection (`deploy.yml`), Auto-Deploy & Isolation State

- **Dynamic Workflow Targets:** Verified `.github/workflows/deploy.yml` uses `${{ github.repository }}` and `${{ github.server_url }}` — no `nadeerep07` hardcoding exists in CI YAML.
- **Active Automatic Deployment Governance:**
  - `duotek-tech/duotek-web`: **`HOSTINGER_AUTODEPLOY_ENABLED=true`** (pushes to `main` automatically build `out/`, push to `production`, and trigger Hostinger automatic deployment to `domains/duotek.ae/public_html`).
  - `nadeerep07/duotek-web`: **`HOSTINGER_AUTODEPLOY_ENABLED=false`** (personal backup repository only; prevented from publishing).
- **Subdomain & Domain Isolation Confirmed:** Hostinger File Manager confirms `duotek.ae` and `software.duotek.ae` sit in separate domain directories (`software-duotek-web` and `software.duotek.ae` remain completely untouched).
- **ARCH-02 Status:** `www.duotek.ae` CNAME (`www -> duotek.ae`, TTL `300`) resolves publicly via DNS; Hostinger SSL certificate SAN reissue for `www.duotek.ae` remains pending.

---

## 4. Executed Migration & Verification Timeline

1. **Collaborator Access & Safeguards Applied:** Collaborator write access configured on `duotek-tech/duotek-web`, `hostinger-production` environment restricted to `main`, and `HOSTINGER_AUTODEPLOY_ENABLED=false` set on `nadeerep07/duotek-web`.
2. **Legacy Backup & Source History Pushed (`e9ab701c`):** Preserved `backup/legacy-oct-2026` (`c590786b`), `duotek-legacy-main-oct-2026`, `duotek-legacy-main-before-nextjs-2026-12-15`, and fast-forwarded `main` and `development` with zero force-push.
3. **First Company-Owned Build & Live Hostinger Verification (`Dec 17, 2026`):**
   - Triggered workflow run `49883801209` on `duotek-tech/duotek-web:main` (`e9ab701c`) with `approve_production=true`, publishing validated `production` commit `1a21ea69df40b9332649e349bc14383b6723bdd2` (`220` files, zero leaked source/`RELEASE.txt`).
   - Following Hostinger Git connection refresh and manual deployment at `01:15`, independent live HTTP and Chromium verification confirmed `https://duotek.ae/` matches `origin/production` (`1a21ea69`) byte-for-byte on `index.html` and `404.html`, `/RELEASE.txt` returns `HTTP 404`, all 6 security headers + CSP Report-Only are active, `28/28` routes & `18/18` historical checks pass, and `software.duotek.ae` remains unchanged.
4. **Automatic Deployment Restored:** `HOSTINGER_AUTODEPLOY_ENABLED=true` enabled on `duotek-tech/duotek-web` and Hostinger auto-deploy restored on `duotek.ae` ahead of Phase C release review.
