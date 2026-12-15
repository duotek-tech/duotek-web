import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { spawn } from "node:child_process";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const execFileAsync = promisify(execFile);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const port = 4173;
const base = `http://localhost:${port}`;
const chromePath = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const evidence = path.join(root, "docs/seo-audit/evidence");
const server = spawn(process.execPath, [path.join(root, "scripts/serve-export.mjs")], { cwd: root, env: { ...process.env, PORT: String(port) }, stdio: "ignore" });
const temporary = await mkdtemp(path.join(os.tmpdir(), "duotek-lighthouse-"));

async function waitForServer() {
  for (let attempt = 0; attempt < 80; attempt += 1) {
    try { if ((await fetch(base)).ok) return; } catch { /* server starting */ }
    await new Promise((resolve) => setTimeout(resolve, 125));
  }
  throw new Error(`Static preview did not start at ${base}`);
}

try {
  await waitForServer();
  const output = {};
  for (const formFactor of ["desktop", "mobile"]) {
    const reportPath = path.join(temporary, `${formFactor}.json`);
    const args = [base, "--output=json", `--output-path=${reportPath}`, `--chrome-path=${chromePath}`, '--chrome-flags=--headless=new --no-sandbox', "--only-categories=performance,accessibility,best-practices,seo"];
    if (formFactor === "desktop") args.push("--preset=desktop");
    else args.push("--form-factor=mobile");
    await execFileAsync(path.join(root, "node_modules/.bin/lighthouse"), args, { cwd: root, maxBuffer: 5 * 1024 * 1024, timeout: 180_000 });
    const report = JSON.parse(await readFile(reportPath, "utf8"));
    const audits = report.audits;
    output[formFactor] = {
      scores: Object.fromEntries(Object.entries(report.categories).map(([key, value]) => [key, value.score === null ? null : Math.round(value.score * 100)])),
      metrics: Object.fromEntries(["largest-contentful-paint", "cumulative-layout-shift", "interaction-to-next-paint", "total-blocking-time", "first-contentful-paint"].map((key) => [key, audits[key]?.displayValue ?? "not reported"])),
      failedAudits: Object.values(report.categories).flatMap((category) => category.auditRefs).filter((ref) => audits[ref.id]?.scoreDisplayMode !== "notApplicable" && audits[ref.id]?.score !== null && audits[ref.id]?.score < 1).map((ref) => ({ id: ref.id, title: audits[ref.id]?.title, score: audits[ref.id]?.score, displayValue: audits[ref.id]?.displayValue, summary: audits[ref.id]?.details?.summary?.wastedBytes ? `potential savings ${audits[ref.id].details.summary.wastedBytes} bytes` : undefined, nodes: Array.isArray(audits[ref.id]?.details?.items) ? audits[ref.id].details.items.slice(0, 5).map((item) => ({ selector: item.node?.selector, snippet: item.node?.snippet, summary: item.node?.explanation ?? item.reason })) : [] })).filter((value, index, all) => all.findIndex((item) => item.id === value.id) === index),
    };
    await rm(reportPath, { force: true });
  }
  await writeFile(path.join(evidence, "lighthouse-summary.json"), `${JSON.stringify({ testedAt: new Date().toISOString(), url: "static export via localhost preview", results: output }, null, 2)}\n`);
  process.stdout.write(`${JSON.stringify(output, null, 2)}\n`);
} finally {
  server.kill("SIGTERM");
  await rm(temporary, { recursive: true, force: true });
}
