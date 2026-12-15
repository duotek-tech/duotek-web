const base = process.env.DUOTEK_STAGING_URL;
if (!base) {
  process.stderr.write("Set DUOTEK_STAGING_URL to the deployed staging origin, for example https://staging.example.com\n");
  process.exit(2);
}

const cases = [
  ["redirect", "/about", "/about/"],
  ["redirect", "/contact", "/contact/"],
  ["redirect", "/services", "/services/"],
  ["redirect", "/index.html", "/"],
  ["redirect", "/services.html", "/services/"],
  ["redirect", "/software", "/software/"],
  ["redirect", "/terms", "/terms/"],
  ["retire", "/author/it-duotek/"],
  ["retire", "/author/it-duotek/feed/"],
  ["retire", "/benefits-of-3cx-ip-pbx-for-your-dubai-business/feed/"],
  ["retire", "/2/"],
  ["retire", "/blog-fintech-v1/"],
  ["retire", "/page/2/"],
  ["retire", "/elementor-1363/"],
  ["redirect", "/benefits-of-3cx-ip-pbx-for-your-dubai-business/", "/insights/benefits-of-3cx-ip-pbx-for-dubai-businesses/"],
  ["redirect", "/why-choose-duotek-information-technologies-for-your-3cx-needs/", "/insights/choosing-a-3cx-implementation-partner-in-dubai/"],
  ["retire", "/why-choose-duotek-information-technologies-for-your-3cx-needs/feed/"],
  ["redirect", "/careers", "/careers/"],
];

const origin = new URL(base);
const canonicalOrigin = new URL(process.env.DUOTEK_CANONICAL_ORIGIN || "https://duotek.ae");
const errors = [];
const check = async ([kind, source, destination]) => {
  const target = new URL(source, origin);
  target.searchParams.set("redirect_audit", "preserve-me");
  const response = await fetch(target, { redirect: "manual", headers: { "cache-control": "no-cache" } });
  if (kind === "redirect") {
    if (![301, 308].includes(response.status)) {
      errors.push(`${source}: expected 301/308, received ${response.status}`);
      return;
    }
    const location = response.headers.get("location");
    const expected = new URL(destination, canonicalOrigin);
    expected.searchParams.set("redirect_audit", "preserve-me");
    if (!location || new URL(location, origin).href !== expected.href) {
      errors.push(`${source}: expected direct Location ${expected.href}, received ${location || "none"}`);
      return;
    }
    const landing = await fetch(expected, { redirect: "manual", headers: { "cache-control": "no-cache" } });
    if (landing.status !== 200) errors.push(`${source}: final destination ${destination} returned ${landing.status}, expected 200`);
    else {
      const html = await landing.text();
      const canonical = html.match(/<link rel="canonical" href="([^"]+)"/i)?.[1];
      if (canonical !== `${canonicalOrigin.origin}${destination}`) errors.push(`${destination}: expected canonical ${canonicalOrigin.origin}${destination}, received ${canonical || "none"}`);
    }
    return;
  }
  if (![404, 410].includes(response.status)) {
    errors.push(`${source}: expected genuine 404/410, received ${response.status}`);
    return;
  }
  const html = await response.text();
  if (!/couldn.?t be found|page not found|404\s*\/\s*route not found/i.test(html)) errors.push(`${source}: 404/410 response body does not identify a not-found page (possible soft 404)`);
};

for (const item of cases) {
  try { await check(item); }
  catch (error) { errors.push(`${item[1]}: request failed (${error instanceof Error ? error.message : String(error)})`); }
}

if (errors.length) {
  process.stderr.write(`${errors.join("\n")}\n`);
  process.exitCode = 1;
} else {
  process.stdout.write(`Historical GSC URL checks passed: ${cases.length} URLs, redirect destinations/canonicals and genuine 404/410 responses.\n`);
}
