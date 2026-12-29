// Tells Bing and the other IndexNow search engines which pages have new text. Google does not take part.
// Usage: node scripts/notify-indexnow.mjs <folder with the previous website> <folder with the new website>
// The key file in public/ proves that the website is ours. Rules: https://www.indexnow.org/documentation
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { setTimeout as pause } from "node:timers/promises";

const [previousFolder, currentFolder] = process.argv.slice(2);
const keyFile = (await readdir("public")).find((name) => /^[0-9a-f]{32}\.txt$/.test(name));
const key = (await readFile(path.join("public", keyFile), "utf8")).trim();

const read = (folder, file) => readFile(path.join(folder, file), "utf8").catch(() => "");
const addresses = async (folder) => [...(await read(folder, "sitemap.xml")).matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
/** Title, description and the text between header and footer. File names change with every build, so they do not count. */
function textOf(html) {
  const head = html.match(/<title>.*?<\/title>|<meta name="description"[^>]*>/gs) ?? [];
  const body = html.slice(html.indexOf('id="main-content"'), html.lastIndexOf("<footer"));
  return head.join(" ") + body.replace(/<(script|style)\b.*?<\/\1>/gs, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
}

const changed = [];
let sample;
for (const url of new Set([...await addresses(currentFolder), ...await addresses(previousFolder)])) {
  const file = path.join(new URL(url).pathname, "index.html");
  const newText = textOf(await read(currentFolder, file));
  if (newText === textOf(await read(previousFolder, file))) continue;
  changed.push(url);
  if (newText) sample ??= { url, newText };
}
if (!changed.length) {
  console.log("No page has new text, nothing to report.");
  process.exit();
}

// Hostinger needs a minute or two to show the new version. After five minutes we report anyway.
for (let attempt = 0; sample && attempt < 30; attempt++) {
  const html = await fetch(sample.url).then((response) => response.text()).catch(() => "");
  if (textOf(html) === sample.newText) break;
  await pause(10_000);
}

const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: new URL(changed[0]).host, key, urlList: changed }),
});
if (![200, 202].includes(response.status)) throw new Error(`IndexNow answered ${response.status}: ${await response.text()}`);
console.log(`Reported to IndexNow (answer ${response.status}):\n${changed.join("\n")}`);
