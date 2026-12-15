import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../out");
const port = Number(process.env.PORT || 3000);
const mime = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".woff2": "font/woff2", ".txt": "text/plain" };

createServer(async (request, response) => {
  const pathname = decodeURIComponent(new URL(request.url || "/", "http://localhost").pathname);
  const safePath = path.resolve(root, `.${pathname}`);
  if (!safePath.startsWith(root)) { response.writeHead(403).end(); return; }
  const candidates = [safePath, path.join(safePath, "index.html"), `${safePath}.html`];
  for (const candidate of candidates) {
    try {
      if ((await stat(candidate)).isFile()) {
        response.writeHead(200, { "Content-Type": mime[path.extname(candidate)] || "application/octet-stream" });
        response.end(await readFile(candidate));
        return;
      }
    } catch { /* try the next static-export convention */ }
  }
  try {
    response.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
    response.end(await readFile(path.join(root, "404.html")));
  } catch { response.writeHead(404).end("Not found"); }
}).listen(port, () => process.stdout.write(`Static export preview: http://localhost:${port}\n`));
