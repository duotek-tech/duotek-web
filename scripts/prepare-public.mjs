import { mkdir, copyFile, readdir, rm } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = path.join(root, "public");
await mkdir(path.join(publicDir, "images"), { recursive: true });
await mkdir(path.join(publicDir, "icons"), { recursive: true });
// `public/images` and `public/icons` are the canonical checked-in asset locations.
const usedImages = new Set([
  "clients/client-aegon-shipping.png", "clients/client-don-padel-transparent.png", "clients/client-prompt-interiors.png", "clients/client-regale-polyclinic.png",
  "duotek-logo-light.webp", "duotek-logo-transparent.webp", "hero-workspace-v2.webp", "industry-commercial-building.webp", "industry-healthcare.webp", "industry-logistics.webp", "industry-office.webp", "og-duotek-share.jpg",
  "project-finovision-website.webp",
  "service-amc-v2.webp", "service-amc.webp", "service-automation-v2.webp", "service-cabling.webp", "service-cloud.webp", "service-infrastructure-hero.webp", "service-security-v2.webp", "service-security.webp", "service-software-v2.webp", "service-software.webp", "service-telephony.webp", "telephony-options/telephony-03.webp",
  "work-labelled-patch-panels.webp", "work-switches-patch-panels.webp",
]);
async function pruneImages(folder = path.join(publicDir, "images"), prefix = "") {
  for (const entry of await readdir(folder, { withFileTypes: true })) {
    const relative = path.posix.join(prefix, entry.name);
    const file = path.join(folder, entry.name);
    if (entry.isDirectory()) {
      await pruneImages(file, relative);
      if (!(await readdir(file)).length) await rm(file, { recursive: true, force: true });
    } else if (!usedImages.has(relative)) {
      await rm(file, { force: true });
    }
  }
}
await pruneImages();
const usedIcons = new Set(["apple-touch-icon.png", "apple-touch-icon-v2.png", "duotek-mark-v2.png", "favicon-32x32.png", "favicon.svg"]);
for (const entry of await readdir(path.join(publicDir, "icons"))) {
  if (!usedIcons.has(entry)) await rm(path.join(publicDir, "icons", entry), { force: true });
}
for (const file of [".htaccess", "robots.txt", "llms.txt"]) {
  const source = path.join(root, file);
  if (existsSync(source)) await copyFile(source, path.join(publicDir, file));
}

const deployable = new Set([".htaccess", "robots.txt", "llms.txt", "favicon.ico", "images", "icons", "fonts", "media"]);
const indexNowKey = /^[0-9a-f]{32}\.txt$/;
for (const entry of await readdir(publicDir)) {
  if (!deployable.has(entry) && !indexNowKey.test(entry)) await rm(path.join(publicDir, entry), { recursive: true, force: true });
}
