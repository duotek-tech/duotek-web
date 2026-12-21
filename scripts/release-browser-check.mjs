import { mkdir, writeFile } from "node:fs/promises";
import { spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const port = 4173;
const base = `http://localhost:${port}`;
const chromePath = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const evidence = path.join(root, "docs/seo-audit/evidence");
const failures = [];
const results = [];
let server;
let browser;

function record(name, passed, detail = "") {
  results.push({ name, status: passed ? "PASS" : "FAIL", detail });
  if (!passed) failures.push(`${name}: ${detail}`);
}

async function waitForServer() {
  for (let attempt = 0; attempt < 80; attempt += 1) {
    try { const response = await fetch(base); if (response.ok) return; } catch { /* server starting */ }
    await new Promise((resolve) => setTimeout(resolve, 125));
  }
  throw new Error(`Static preview did not start at ${base}`);
}

async function fillAndSubmit(form, { service = "General consultation / site survey" } = {}) {
  await form.locator('[name="name"]').fill("Release Test");
  await form.locator('[name="email"]').fill("release-test@example.invalid");
  const phone = form.locator('[name="phone"]');
  if (await phone.count()) await phone.fill("+971500000000");
  const select = form.locator('[name="service"]');
  if (await select.count()) await select.selectOption({ label: service });
  const message = form.locator('[name="message"]');
  if (await message.count()) await message.fill("Automated mocked release verification; no real enquiry is being sent.");
  await form.getByRole("button", { name: /send enquiry/i }).click();
}

try {
  server = spawn(process.execPath, [path.join(root, "scripts/serve-export.mjs")], { cwd: root, env: { ...process.env, PORT: String(port) }, stdio: "ignore" });
  await waitForServer();
  browser = await chromium.launch({ headless: true, executablePath: chromePath, args: ["--no-sandbox"] });
  try {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "no-preference" });
    const page = await context.newPage();
    const jsErrors = [];
    const hydrationErrors = [];
    page.on("pageerror", (error) => jsErrors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error" && /hydration|did not match|hydrated but/i.test(message.text())) hydrationErrors.push(message.text());
    });
    await page.route("https://api.web3forms.com/submit", async (route) => {
      const body = route.request().postData() || "";
      const career = body.includes("careers application");
      await route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ success: true, message: career ? "Mock application accepted" : "Mock enquiry accepted" }) });
    });

    await page.goto(base, { waitUntil: "domcontentloaded" });
    await page.getByRole("heading", { level: 1 }).waitFor();
    const desktopOverflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
    record("Desktop 1440×900 homepage renders without horizontal overflow", !desktopOverflow);
    await mkdir(evidence, { recursive: true });
    await page.screenshot({ path: path.join(evidence, "desktop-1440x900.png"), fullPage: false });

    const menu = page.locator("details.nav-menu");
    await menu.locator("summary").click();
    const menuVisible = await menu.locator(".mega-menu").isVisible();
    record("Desktop Services mega menu opens", menuVisible);
    await menu.getByRole("link", { name: "3CX IP PBX Solutions" }).click();
    await page.waitForURL("**/elv-services/3cx/");
    record("Mega-menu service link navigates and closes menu", page.url().endsWith("/elv-services/3cx/") && !(await page.locator("details.nav-menu").evaluate((node) => node.open)));

    const detailCta = page.locator(".service-detail-copy .hero-actions button").first();
    await detailCta.click();
    const dialog = page.locator("dialog[open]");
    await dialog.waitFor();
    const selectedService = await dialog.locator('[name="service"]').inputValue();
    const serviceHeading = await page.locator(".service-detail-copy h1").innerText();
    record("Service consultation dialog opens with the page service preselected", selectedService === serviceHeading, `selected=${selectedService}; heading=${serviceHeading}`);
    await fillAndSubmit(dialog.locator("form"));
    await dialog.getByRole("status").waitFor();
    record("Mocked service consultation submission reaches success state", true);
    await dialog.getByRole("button", { name: /close consultation/i }).click();

    await page.goto(`${base}/services/`, { waitUntil: "domcontentloaded" });
    const catalog = page.locator(".service-catalog");
    await catalog.getByRole("tab", { name: /IT services/i }).click();
    const itCount = await catalog.locator(".service-row").count();
    await catalog.getByRole("tab", { name: /ELV systems/i }).click();
    const elvCount = await catalog.locator(".service-row").count();
    await catalog.getByRole("tab", { name: /All solutions/i }).click();
    const allCount = await catalog.locator(".service-row").count();
    record("Service filters show 4 IT, 7 ELV and 11 total routes", itCount === 4 && elvCount === 7 && allCount === 11, `IT=${itCount}, ELV=${elvCount}, all=${allCount}`);

    await page.goto(base, { waitUntil: "domcontentloaded" });
    const industryTabs = page.locator(".industry-tabs");
    await industryTabs.scrollIntoViewIfNeeded();
    await page.waitForTimeout(750);
    await industryTabs.locator('[role="tab"]').nth(1).click();
    const industrySelected = await industryTabs.locator('[role="tab"]').nth(1).getAttribute("aria-selected");
    const industryAlt = await page.locator(".industry-panel img").getAttribute("alt");
    record("Industry tabs update selected state and image", industrySelected === "true" && industryAlt?.includes("Healthcare"), `selected=${industrySelected}; image alt=${industryAlt}`);

    const faq = page.locator(".faq-item").first();
    await faq.scrollIntoViewIfNeeded();
    await page.waitForTimeout(750);
    await faq.locator("summary").click();
    record("Homepage FAQ accordion opens accessibly", await faq.evaluate((node) => node.open));

    await page.locator(".industry-explorer").scrollIntoViewIfNeeded();
    await page.waitForTimeout(800);
    const reveals = await page.locator("[data-reveal]").first().evaluate((node) => getComputedStyle(node).opacity);
    record("Scroll reveal initializes without hiding essential content", Number(reveals) > 0.5, `opacity=${reveals}`);

    // Homepage site-survey form: verify failure does not show success, then success is mocked.
    let mockMode = "failure";
    let enquiryRequests = 0;
    await page.unroute("https://api.web3forms.com/submit");
    await page.route("https://api.web3forms.com/submit", async (route) => {
      enquiryRequests += 1;
      await route.fulfill({ status: mockMode === "success" ? 200 : 400, contentType: "application/json", body: JSON.stringify({ success: mockMode === "success", message: "Mocked failure for release test" }) });
    });
    const homeForm = page.locator("#contact form.enquiry-form");
    await homeForm.scrollIntoViewIfNeeded();
    await homeForm.locator('[name="name"]').fill("Release Test");
    await homeForm.locator('[name="email"]').fill("release-test@example.invalid");
    await homeForm.locator('[name="service"]').selectOption({ label: "General consultation / site survey" });
    await homeForm.locator('[name="message"]').fill("Mock-only failure verification.");
    await homeForm.getByRole("button", { name: /send enquiry/i }).click();
    await homeForm.getByRole("alert").waitFor();
    record("Failed mocked enquiry shows error and no lead-success UI", !(await homeForm.getByRole("status").count()));
    mockMode = "success";
    await homeForm.getByRole("button", { name: /send enquiry/i }).click();
    await page.locator(".contact-form-card .form-success[role='status']").waitFor();
    record("Successful mocked site-survey submission reaches success state", true);
    record("Enquiry retry submits once per user action", enquiryRequests === 2, `mock requests=${enquiryRequests}`);

    await page.goto(`${base}/contact/`, { waitUntil: "domcontentloaded" });
    const contactForm = page.locator("#contact-form form.enquiry-form");
    await fillAndSubmit(contactForm);
    await page.locator(".contact-page-section .form-success[role='status']").waitFor();
    record("Contact-page enquiry form submits through mocked Web3Forms", true);

    await page.goto(`${base}/careers/`, { waitUntil: "domcontentloaded" });
    const careerForm = page.locator("form.enquiry-form");
    await careerForm.locator("#career-name").fill("Release Test");
    await careerForm.locator("#career-email").fill("release-test@example.invalid");
    await careerForm.locator("#career-message").fill("Mock-only career application verification.");
    await careerForm.getByRole("button", { name: /submit application/i }).click();
    await page.locator(".career-form-section .form-success[role='status']").waitFor();
    record("Careers application submits through mocked Web3Forms", true);

    // Test every canonical URL in the generated sitemap through the running static export.
    const sitemap = await (await fetch(`${base}/sitemap.xml`)).text();
    const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
    const routeStatuses = await Promise.all(urls.map(async (url) => {
      const response = await context.request.get(url.replace("https://duotek.ae", base));
      return response.status();
    }));
    record("All sitemap URLs return static HTTP 200", urls.length > 0 && routeStatuses.length === urls.length && routeStatuses.every((status) => status === 200), `urls=${urls.length}; non-200=${routeStatuses.filter((status) => status !== 200).join(",") || "none"}`);

    // Mobile navigation, responsive overflow and reduced-motion behavior.
    const mobile = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: "reduce" });
    const mobilePage = await mobile.newPage();
    mobilePage.on("pageerror", (error) => jsErrors.push(error.message));
    mobilePage.on("console", (message) => {
      if (message.type() === "error" && /hydration|did not match|hydrated but/i.test(message.text())) hydrationErrors.push(message.text());
    });
    await mobilePage.goto(base, { waitUntil: "domcontentloaded" });
    await mobilePage.getByRole("heading", { level: 1 }).waitFor();
    const mobileOverflow = await mobilePage.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
    record("Mobile 390×844 homepage renders without horizontal overflow", !mobileOverflow);
    await mobilePage.screenshot({ path: path.join(evidence, "mobile-390x844.png"), fullPage: false });
    const viewportResults = [];
    for (const width of [320, 360, 390, 414, 768, 1024, 1440, 1920]) {
      await mobilePage.setViewportSize({ width, height: 844 });
      viewportResults.push({ width, overflow: await mobilePage.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1) });
    }
    record("Responsive widths 320–1920px have no horizontal overflow", viewportResults.every((item) => !item.overflow), JSON.stringify(viewportResults));
    await mobilePage.setViewportSize({ width: 390, height: 844 });
    const closedInert = await mobilePage.locator("#mobile-navigation").evaluate((node) => ({
      inert: node.hasAttribute("inert") && node.inert,
      ariaHidden: node.getAttribute("aria-hidden"),
    }));
    record("Closed mobile drawer has inert and aria-hidden=true", closedInert.inert && closedInert.ariaHidden === "true", JSON.stringify(closedInert));

    const menuButton = mobilePage.getByRole("button", { name: "Open navigation" });
    await menuButton.click();
    const mobileNavOpen = await mobilePage.locator("#mobile-navigation").evaluate((node) => node.classList.contains("is-open") && !node.hasAttribute("inert") && node.getAttribute("aria-hidden") === "false");
    await mobilePage.keyboard.press("Escape");
    const restoredAfterEsc = await mobilePage.evaluate(() => ({
      open: document.getElementById("mobile-navigation")?.classList.contains("is-open"),
      inert: document.getElementById("mobile-navigation")?.hasAttribute("inert"),
      focusedMenuToggle: document.activeElement?.classList.contains("menu-toggle"),
    }));
    record("Mobile drawer Escape closes menu, restores inert and returns focus", !restoredAfterEsc.open && !!restoredAfterEsc.inert && !!restoredAfterEsc.focusedMenuToggle, JSON.stringify(restoredAfterEsc));

    await menuButton.click();
    await mobilePage.locator("#mobile-navigation").getByRole("link", { name: /Industries/i }).click();
    await mobilePage.waitForURL("**/industries/");
    const mobileNavClosed = !(await mobilePage.locator("#mobile-navigation").evaluate((node) => node.classList.contains("is-open")));
    record("Mobile drawer opens, navigates and closes", mobileNavOpen && mobileNavClosed);
    await mobilePage.goto(base, { waitUntil: "domcontentloaded" });
    const reducedOpacity = await mobilePage.locator(".hero-copy h1").evaluate((node) => getComputedStyle(node).opacity);
    record("Reduced-motion mode leaves hero content visible", Number(reducedOpacity) > 0.99, `opacity=${reducedOpacity}`);

    record("No uncaught client-side JavaScript errors", jsErrors.length === 0, jsErrors.join(" | "));
    record("No hydration mismatch in clean Playwright profile", hydrationErrors.length === 0, hydrationErrors.join(" | "));
    await mobile.close();
    await context.close();
    await browser.close();
    browser = undefined;
  } finally {
    if (server && !server.killed) server.kill("SIGTERM");
  }
} catch (error) {
  failures.push(error instanceof Error ? error.stack || error.message : String(error));
  results.push({ name: "Browser harness", status: "FAIL", detail: failures.at(-1) });
} finally {
  if (browser) await browser.close().catch(() => {});
  if (server && !server.killed) server.kill("SIGTERM");
}

const report = { base, testedAt: new Date().toISOString(), results, failures, screenshots: ["docs/seo-audit/evidence/desktop-1440x900.png", "docs/seo-audit/evidence/mobile-390x844.png"] };
process.stdout.write(`${JSON.stringify(report, null, 2)}\n`);
await writeFile(path.join(evidence, "browser-test-results.json"), `${JSON.stringify(report, null, 2)}\n`).catch(() => {});
if (failures.length) process.exitCode = 1;
