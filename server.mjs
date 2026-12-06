import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.join(__dirname, "out");
const PORT = Number(process.env.PORT) || 10000;
const HOST = "0.0.0.0";

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".txt": "text/plain; charset=utf-8",
};

function isAuthorizedMediaRequest(req) {
  const fetchSite = String(req.headers["sec-fetch-site"] || "").toLowerCase();
  const fetchDest = String(req.headers["sec-fetch-dest"] || "").toLowerCase();
  const referer = String(req.headers["referer"] || "");
  const hostHeader = String(req.headers["host"] || "").toLowerCase();

  // Block direct top-level navigation (e.g., pasting image URL into address bar)
  if (fetchDest === "document" || fetchSite === "none" || fetchSite === "cross-site") {
    return false;
  }

  if (fetchSite === "same-origin" || fetchSite === "same-site") {
    return true;
  }

  if (referer && hostHeader) {
    try {
      const refUrl = new URL(referer);
      return refUrl.host.toLowerCase() === hostHeader;
    } catch {
      return false;
    }
  }

  return false;
}

function send403(res) {
  const page403 = path.join(OUT_DIR, "403.html");
  res.writeHead(403, {
    "Content-Type": "text/html; charset=utf-8",
    "Cache-Control": "no-store",
  });
  if (fs.existsSync(page403)) {
    fs.createReadStream(page403).pipe(res);
  } else {
    res.end("403 Forbidden");
  }
}

function resolveStaticFile(urlPath) {
  const cleanPath = decodeURIComponent(urlPath.split("?")[0]);
  const safePath = path.normalize(cleanPath).replace(/^(\.\.[/\\])+/, "");
  let candidate = path.join(OUT_DIR, safePath);

  if (!candidate.startsWith(OUT_DIR)) {
    return null;
  }

  if (fs.existsSync(candidate) && fs.statSync(candidate).isDirectory()) {
    candidate = path.join(candidate, "index.html");
  } else if (!fs.existsSync(candidate) && !path.extname(candidate)) {
    const withIndex = path.join(candidate, "index.html");
    const withHtml = `${candidate}.html`;
    if (fs.existsSync(withIndex)) {
      candidate = withIndex;
    } else if (fs.existsSync(withHtml)) {
      candidate = withHtml;
    }
  }

  if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
    return candidate;
  }
  return null;
}

const server = http.createServer((req, res) => {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Method Not Allowed");
    return;
  }

  const reqPath = (req.url || "/").split("?")[0];

  if (reqPath.startsWith("/media/") && !isAuthorizedMediaRequest(req)) {
    send403(res);
    return;
  }

  const filePath = resolveStaticFile(reqPath);
  if (!filePath) {
    const page404 = path.join(OUT_DIR, "404.html");
    res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
    if (req.method === "HEAD") {
      res.end();
      return;
    }
    if (fs.existsSync(page404)) {
      fs.createReadStream(page404).pipe(res);
    } else {
      res.end("404 Not Found");
    }
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || "application/octet-stream";
  const cacheControl = reqPath.startsWith("/_next/static/")
    ? "public, max-age=31536000, immutable"
    : reqPath.startsWith("/media/")
      ? "private, max-age=3600"
      : "public, max-age=300";

  res.writeHead(200, {
    "Content-Type": contentType,
    "Cache-Control": cacheControl,
    "X-Content-Type-Options": "nosniff",
  });

  if (req.method === "HEAD") {
    res.end();
    return;
  }

  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, HOST, () => {
  console.log(`MY PAIN ZONE® server listening on http://${HOST}:${PORT}`);
});
