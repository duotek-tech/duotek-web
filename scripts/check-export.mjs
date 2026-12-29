import { access, readFile, readdir } from "node:fs/promises";
import path from "node:path";

const root = path.resolve("out");
const requiredRoutes = [
  "/", "/services/", "/it-services/", "/elv-services/", "/industries/", "/software/", "/about/", "/insights/", "/careers/", "/contact/", "/privacy/", "/terms/",
  "/it-services/it-amc/", "/it-services/networking/", "/it-services/server-installation/", "/it-services/business-email/",
  "/elv-services/structured-cabling/", "/elv-services/network-racks/", "/elv-services/ip-telephony/", "/elv-services/3cx/", "/elv-services/cctv/", "/elv-services/access-control/", "/elv-services/smart-automation/",
  "/insights/cat6-vs-cat6a-structured-cabling/", "/insights/it-amc-scope-for-dubai-businesses/", "/insights/planning-a-maintainable-network-rack/",
  "/insights/benefits-of-3cx-ip-pbx-for-dubai-businesses/", "/insights/choosing-a-3cx-implementation-partner-in-dubai/", "/insights/finovision-accounting-firm-website/", "/insights/connect-mobile-app-to-erp-crm-dubai/", "/insights/office-move-it-checklist-dubai/",
];
const errors = [];
/** Checked by hand on 28 December 2026: each one opens the company's own page. */
const socialProfiles = ["https://www.instagram.com/duotekit/", "https://www.facebook.com/people/Duotek-Information-Technologies-LLC/61566528514041/", "https://www.linkedin.com/company/duotek-international/"];
const outputFile = (route) => path.join(root, route.replace(/^\//, ""), "index.html");
async function exists(file) { try { await access(file); return true; } catch { return false; } }
async function walk(folder) {
  const files = [];
  for (const entry of await readdir(folder, { withFileTypes: true })) {
    const file = path.join(folder, entry.name);
    if (entry.isDirectory()) files.push(...await walk(file)); else files.push(file);
  }
  return files;
}
const exportedRoutes = (await walk(root)).filter((file) => file.endsWith("/index.html") && !file.includes(`${path.sep}_next${path.sep}`)).map((file) => {
  const route = path.relative(root, path.dirname(file)).split(path.sep).join("/");
  return route ? `/${route}/` : "/";
}).filter((route) => route !== "/404/" && route !== "/_not-found/");
const indexNowKeys = (await readdir(root)).filter((name) => /^[0-9a-f]{32}\.txt$/.test(name));
if (indexNowKeys.length !== 1 || (await readFile(path.join(root, indexNowKeys[0]), "utf8")).trim() !== indexNowKeys[0].slice(0, -4)) errors.push("The export needs exactly one IndexNow key file, with its own name as content");
const routeTitles = new Set();
const routeDescriptions = new Set();
const serviceRoutes = requiredRoutes.filter((route) => (route.startsWith("/it-services/") && route !== "/it-services/") || (route.startsWith("/elv-services/") && route !== "/elv-services/"));
const serviceTopics = {
  "/it-services/it-amc/": "IT AMC", "/it-services/networking/": "networking", "/it-services/server-installation/": "server installation", "/it-services/business-email/": "business email",
  "/elv-services/structured-cabling/": "structured cabling", "/elv-services/network-racks/": "network racks", "/elv-services/ip-telephony/": "IP telephony", "/elv-services/3cx/": "3CX", "/elv-services/cctv/": "CCTV", "/elv-services/access-control/": "access control", "/elv-services/smart-automation/": "smart automation", "/software/": "custom software",
};
const retiredPaths = ["/author/it-duotek/", "/author/it-duotek/feed/", "/benefits-of-3cx-ip-pbx-for-your-dubai-business/feed/", "/2/", "/blog-fintech-v1/", "/page/2/", "/elementor-1363/", "/why-choose-duotek-information-technologies-for-your-3cx-needs/feed/"];
const redirectSourcePaths = ["/about", "/contact", "/services", "/index.html", "/services.html", "/software", "/terms", "/careers", "/benefits-of-3cx-ip-pbx-for-your-dubai-business/", "/why-choose-duotek-information-technologies-for-your-3cx-needs/"];
const historicalRedirects = [
  "RewriteRule ^about$", "RewriteRule ^contact$", "RewriteRule ^services$", "RewriteRule ^index\\.html$", "RewriteRule ^services\\.html$", "RewriteRule ^software$", "RewriteRule ^terms$", "RewriteRule ^careers$",
  "benefits-of-3cx-ip-pbx-for-your-dubai-business/?$ https://duotek.ae/insights/benefits-of-3cx-ip-pbx-for-dubai-businesses/",
  "why-choose-duotek-information-technologies-for-your-3cx-needs/?$ https://duotek.ae/insights/choosing-a-3cx-implementation-partner-in-dubai/",
];

for (const route of requiredRoutes) {
  const file = outputFile(route);
  if (!(await exists(file))) { errors.push(`Missing exported route: ${route}`); continue; }
  const html = await readFile(file, "utf8");
  const linkedPaths = [...html.matchAll(/\shref="([^"]+)"/g)].map((match) => { try { return new URL(match[1], "https://duotek.ae").pathname; } catch { return ""; } });
  for (const retired of retiredPaths) if (linkedPaths.includes(retired)) errors.push(`${route} internally links to retired URL ${retired}`);
  for (const source of redirectSourcePaths) if (linkedPaths.includes(source)) errors.push(`${route} internally links to redirect source ${source}`);
  const headings = html.match(/<h1(?:\s|>)/gi) || [];
  const canonicals = html.match(/<link[^>]+rel="canonical"/gi) || [];
  if (headings.length !== 1) errors.push(`${route} contains ${headings.length} H1 elements`);
  if (!/class="floating-whatsapp(?: is-occluded)?"/.test(html)) errors.push(`${route} is missing the global WhatsApp button`);
  if (!html.includes('aria-label="Chat with us on WhatsApp"') || !html.includes('target="_blank" rel="noopener noreferrer"')) errors.push(`${route} has an inaccessible or insecure floating WhatsApp link`);
  const floatingHref = html.match(/<a\b[^>]*class="floating-whatsapp[^>]*>/)?.[0].match(/\bhref="([^"]+)"/)?.[1];
  const whatsappMessage = serviceTopics[route] ? `Hello Duotek Group, I would like to ask about ${serviceTopics[route]}.` : "Hello Duotek Group, I would like to enquire about your IT and ELV services.";
  if (floatingHref !== `https://wa.me/971505049838?text=${encodeURIComponent(whatsappMessage)}`) errors.push(`${route} has the wrong floating WhatsApp destination or message: ${floatingHref}`);
  if (!html.includes('class="footer-socials"') || socialProfiles.some((url) => !html.includes(url))) errors.push(`${route} is missing the verified social footer links`);
  if (!html.includes('aria-label="Chat with Duotek Group on WhatsApp"')) errors.push(`${route} is missing the accessible WhatsApp footer link`);
  if (!html.includes("sameAs") || socialProfiles.some((url) => !html.includes(url))) errors.push(`${route} Organization data is missing the verified social profiles`);
  if (canonicals.length !== 1) errors.push(`${route} contains ${canonicals.length} canonical links`);
  const title = html.match(/<title>(.*?)<\/title>/s)?.[1] || "";
  const description = html.match(/<meta name="description" content="([^"]*)"/)?.[1] || "";
  const ogTitle = html.match(/<meta property="og:title" content="([^"]*)"/)?.[1] || "";
  const twitterTitle = html.match(/<meta name="twitter:title" content="([^"]*)"/)?.[1] || "";
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1] || "";
  if (!title) errors.push(`${route} has no title`);
  if (title.length > 72) errors.push(`${route} title exceeds 72 chars (${title.length}): ${title}`);
  for (const label of [title, ogTitle, twitterTitle]) {
    if (/(?:in Dubai|in the UAE).{0,24}\b(?:in Dubai|in the UAE)\b/i.test(label)) errors.push(`${route} contains duplicate location phrase in metadata: ${label}`);
  }
  if (!description || description.length < 40 || description.length > 170) errors.push(`${route} has a missing or suboptimal meta description length (${description.length} chars)`);
  if (routeTitles.has(title)) errors.push(`${route} duplicates a page title`);
  if (routeDescriptions.has(description)) errors.push(`${route} duplicates a meta description`);
  routeTitles.add(title);
  routeDescriptions.add(description);
  const expectedCanonical = `https://duotek.ae${route}`;
  if (canonical !== expectedCanonical) errors.push(`${route} canonical is ${canonical || "missing"}; expected ${expectedCanonical}`);
  for (const tag of [`property="og:title"`, `property="og:description"`, `property="og:url"`, `name="twitter:card"`]) {
    if (!html.includes(`<meta ${tag}`)) errors.push(`${route} is missing social metadata ${tag}`);
  }
  const ogImage = html.match(/<meta property="og:image" content="([^"]+)"/)?.[1];
  if (!ogImage) errors.push(`${route} has no Open Graph image`);
  else {
    const ogPath = new URL(ogImage, "https://duotek.ae").pathname;
    if (ogPath.startsWith("/images/") && !(await exists(path.join(root, ogPath.slice(1)))) ) errors.push(`${route} references missing Open Graph image ${ogPath}`);
  }
  if (route === "/" && !html.includes('name="google-site-verification"')) errors.push("Homepage lacks the Google Search Console verification meta tag");
  if (!html.includes('"@id":"https://duotek.ae/#organization"') || !html.includes('"subOrganization"') || !html.includes('https://software.duotek.ae/#organization') || !html.includes('"@type":"WebSite"') || !html.includes('"openingHoursSpecification"')) {
    errors.push(`${route} is missing unified Organization/subOrganization/WebSite/openingHours structured data`);
  }
  if (!html.includes('id="mobile-navigation"') || !/<div[^>]+id="mobile-navigation"[^>]+inert=""/.test(html)) {
    errors.push(`${route} #mobile-navigation is missing initial inert attribute`);
  }
  for (const anchor of html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)) {
    const attrs = anchor[1];
    const inner = anchor[2];
    const hasAriaLabel = /\baria-label="[^"]+"/i.test(attrs) || /\baria-labelledby="[^"]+"/i.test(attrs);
    const visibleText = inner.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
    const hasAltText = /\balt="[^"]+"/i.test(inner);
    if (!hasAriaLabel && !visibleText && !hasAltText) errors.push(`${route} contains an empty-name link (${attrs.slice(0, 80)})`);
  }
  if (html.includes('name="robots" content="noindex')) errors.push(`${route} is accidentally noindex`);
  if (/localhost|127\.0\.0\.1/i.test(canonical)) errors.push(`${route} has a development canonical`);
  if (route === "/software/" && !html.includes('href="https://software.duotek.ae/"')) errors.push("/software/ is missing link to https://software.duotek.ae/");
  if (route === "/industries/" && !html.includes('href="/it-services/networking/">Networking<')) errors.push("/industries/ Retail Networking link does not point to /it-services/networking/");
  if (serviceRoutes.includes(route) || route === "/software/") {
    if (!serviceTopics[route]) errors.push(`${route} has no WhatsApp topic in this check`);
    if (!/<section[^>]+id="enquiry"[\s\S]*?<form\b/.test(html)) errors.push(`${route} is missing its enquiry form`);
    for (const schema of ['"@type":"Service"', '"@type":"FAQPage"', '"@type":"BreadcrumbList"']) {
      if (!html.includes(schema)) errors.push(`${route} is missing ${schema} structured data`);
    }
  }
  if (route.startsWith("/insights/") && route !== "/insights/") {
    if (!html.includes('"@type":"Article"')) errors.push(`${route} is missing Article structured data`);
    if (!html.includes('"@type":"BreadcrumbList"')) errors.push(`${route} is missing BreadcrumbList structured data`);
    if (!html.includes("Related services and reading")) errors.push(`${route} is missing related internal service links`);
    if (!route.includes("3cx") && html.includes("Planning a business telephony project?")) errors.push(`${route} still displays unrelated telephony CTA`);
    if (["benefits-of-3cx-ip-pbx-for-dubai-businesses", "choosing-a-3cx-implementation-partner-in-dubai"].some((slug) => route.includes(slug))) {
      for (const target of ["/elv-services/3cx/", "/elv-services/ip-telephony/", "/it-services/networking/"]) if (!html.includes(`href="${target}"`)) errors.push(`${route} is missing related service link ${target}`);
      if (!html.includes("Authoritative references")) errors.push(`${route} is missing its references`);
    }
  }
  for (const image of html.matchAll(/<img\b([^>]*)>/gi)) {
    if (!/\balt="[^"]*"/i.test(image[1])) errors.push(`${route} contains an image missing its alt attribute`);
    if (!/\bwidth="\d+"/i.test(image[1]) || !/\bheight="\d+"/i.test(image[1])) errors.push(`${route} contains an image without intrinsic dimensions`);
  }
  for (const data of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) {
    if (data[1].includes("undefined")) errors.push(`${route} contains "undefined" inside JSON-LD structured data`);
    try {
      const parsed = JSON.parse(data[1]);
      if (parsed["@type"] === "Article") {
        if (!parsed.datePublished || !parsed.dateModified) errors.push(`${route} Article schema missing datePublished/dateModified`);
        const imgUrl = typeof parsed.image === "string" ? parsed.image : parsed.image?.url;
        if (!imgUrl || !imgUrl.startsWith("https://duotek.ae/images/")) errors.push(`${route} Article schema missing valid image URL: ${imgUrl}`);
      }
      if (parsed["@type"] === "BreadcrumbList") {
        const homeItem = parsed.itemListElement?.[0]?.item;
        if (homeItem !== "https://duotek.ae/") errors.push(`${route} BreadcrumbList Home item is "${homeItem}", expected "https://duotek.ae/"`);
      }
    } catch { errors.push(`${route} contains invalid JSON-LD`); }
  }

  for (const match of html.matchAll(/\s(?:src|href)="(\/(?:images|icons|_next)\/[^"?#]+)"/g)) {
    const assetPath = path.join(root, decodeURIComponent(match[1].replace(/^\//, "")));
    if (!(await exists(assetPath))) errors.push(`${route} references missing asset ${match[1]}`);
  }
  for (const match of html.matchAll(/\shref="(\/[^"#]+)"/g)) {
    const href = match[1];
    if (/^\/(?:images|icons|_next)\//.test(href) || /\.(?:ico|png|webp|jpg|jpeg|svg|css|js|woff2?)$/i.test(href)) continue;
    const pathname = new URL(href, "https://duotek.ae").pathname;
    const internalRoute = pathname === "/" ? "/" : `${pathname.replace(/\/+$/, "")}/`;
    if (!(await exists(outputFile(internalRoute)))) errors.push(`${route} links to missing local route ${href}`);
  }
}

for (const required of [".htaccess", "robots.txt", "sitemap.xml", "404.html", "llms.txt"]) {
  if (!(await exists(path.join(root, required)))) errors.push(`Missing static hosting file: ${required}`);
}
for (const errorPage of ["404.html", "404/index.html", "_not-found/index.html"]) {
  const errorPath = path.join(root, errorPage);
  if (await exists(errorPath)) {
    const errorHtml = await readFile(errorPath, "utf8");
    if (!/name="robots"\s+content="noindex/i.test(errorHtml)) errors.push(`${errorPage} is missing noindex robots metadata`);
    if (/<link[^>]+rel="canonical"/i.test(errorHtml)) errors.push(`${errorPage} incorrectly contains a canonical link tag`);
    if (!/<title>Page Not Found/i.test(errorHtml)) errors.push(`${errorPage} is missing dedicated Page Not Found title`);
  }
}
const apacheRules = await readFile(path.join(root, ".htaccess"), "utf8").catch(() => "");
if (/^RewriteRule\s+\^404\\\.html\$/m.test(apacheRules)) errors.push("Exported .htaccess contains recursive ^404\\.html$ rewrite rule");
for (const requiredHeader of ["Strict-Transport-Security", "Content-Security-Policy", "X-Content-Type-Options", "X-Frame-Options", "Referrer-Policy", "Permissions-Policy", "RELEASE\\.txt"]) {
  if (!apacheRules.includes(requiredHeader)) errors.push(`Exported .htaccess is missing Phase B security directive: ${requiredHeader}`);
}
const apacheLines = apacheRules.split("\n");
for (const rule of historicalRedirects) {
  const line = apacheLines.find((candidate) => candidate.includes(rule));
  if (!line) errors.push(`Exported .htaccess is missing historical redirect rule fragment: ${rule}`);
  else if (!line.includes("[R=301,L")) errors.push(`Historical redirect is not permanent/direct: ${line}`);
}
const retiredSources = ["author/it-duotek/", "author/it-duotek/feed/", "benefits-of-3cx-ip-pbx-for-your-dubai-business/feed/", "2/", "blog-fintech-v1/", "page/2/", "elementor-1363/", "why-choose-duotek-information-technologies-for-your-3cx-needs/feed/"];
const retiredPatterns = apacheLines.filter((line) => line.startsWith("RewriteRule") && line.includes("[R=404,L")).map((line) => line.match(/^RewriteRule\s+(\S+)/)?.[1]).filter(Boolean);
for (const retired of retiredSources) {
  if (!retiredPatterns.some((pattern) => { try { return new RegExp(pattern, "i").test(retired); } catch { return false; } })) errors.push(`Exported .htaccess has no genuine 404 rule matching historical URL /${retired}`);
}

if (await exists(path.join(root, "sitemap.xml"))) {
  const sitemap = await readFile(path.join(root, "sitemap.xml"), "utf8");
  const locations = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
  if (locations.length !== exportedRoutes.length) errors.push(`Sitemap has ${locations.length} URLs; exported route inventory has ${exportedRoutes.length}`);
  if (new Set(locations).size !== locations.length) errors.push("Sitemap contains duplicate URLs");
  const sitemapRoutes = locations.map((location) => new URL(location).pathname).sort();
  if (JSON.stringify(sitemapRoutes) !== JSON.stringify([...exportedRoutes].sort())) errors.push("Sitemap does not exactly match generated static route inventory");
  for (const location of locations) {
    const route = new URL(location).pathname;
    if (!(await exists(outputFile(route)))) errors.push(`Sitemap URL does not resolve to static HTML: ${route}`);
    const page = await readFile(outputFile(route), "utf8").catch(() => "");
    const canonical = page.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    if (canonical !== location) errors.push(`Sitemap URL is not the page canonical: ${location}`);
  }
}

const robots = await readFile(path.join(root, "robots.txt"), "utf8").catch(() => "");
if (!robots.includes("Allow: /") || !robots.includes("https://duotek.ae/sitemap.xml")) errors.push("robots.txt does not allow crawling or point to the sitemap");

/** The heading and text fonts only work when the classes on <html> also exist in the stylesheet. */
const homeHtml = await readFile(outputFile("/"), "utf8").catch(() => "");
const fontClasses = (homeHtml.match(/<html[^>]+class="([^"]*)"/)?.[1] ?? "").split(" ").filter(Boolean);
const stylesheets = (await Promise.all([...homeHtml.matchAll(/href="(\/_next\/static\/css\/[^"]+\.css)"/g)].map(([, href]) => readFile(path.join(root, href), "utf8").catch(() => "")))).join("");
if (fontClasses.length !== 2) errors.push("The page must load two fonts: text and headings");
for (const name of fontClasses) if (!stylesheets.includes(`.${name}{--font-`)) errors.push(`Font class ${name} is missing from the stylesheet`);
if (homeHtml.includes("fonts.googleapis.com") || stylesheets.includes("fonts.googleapis.com")) errors.push("Fonts must come from our own domain");

const llms = await readFile(path.join(root, "llms.txt"), "utf8").catch(() => "");
for (const route of requiredRoutes.filter((r) => r.startsWith("/it-services/") || r.startsWith("/elv-services/") || r.startsWith("/insights/"))) {
  if (!llms.includes(`https://duotek.ae${route}`)) errors.push(`llms.txt is missing canonical URL https://duotek.ae${route}`);
}

if (await exists(root)) {
  const htmlFiles = (await walk(root)).filter((file) => file.endsWith(".html"));
  const legacy = htmlFiles.filter((file) => !file.startsWith(path.join(root, "_next")) && !file.endsWith("index.html") && !file.endsWith("404.html"));
  if (legacy.length) errors.push(`Legacy HTML files remain in the export: ${legacy.slice(0, 5).map((file) => path.relative(root, file)).join(", ")}`);
}

if (errors.length) { process.stderr.write(`${errors.map((error) => `✗ ${error}`).join("\n")}\n`); process.exitCode = 1; }
else process.stdout.write(`Export checks passed: ${exportedRoutes.length} generated routes (including all required routes), unique metadata, canonicals, sitemap, schemas, host files, assets, and no legacy HTML.\n`);
