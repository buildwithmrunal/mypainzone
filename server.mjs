import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_OUT_DIR = path.join(__dirname, "out");
const ADMIN_OUT_DIR = path.join(__dirname, "admin", "out");
const PORT = Number(process.env.PORT) || 10000;
const HOST = "0.0.0.0";

const EXPLICIT_ADMIN_HOSTS = new Set(
  (process.env.ADMIN_HOSTS || "")
    .split(",")
    .map((h) => h.trim().toLowerCase())
    .filter(Boolean)
);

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

function getRequestHostname(req) {
  const forwardedHost = String(req.headers["x-forwarded-host"] || "");
  const rawHost = forwardedHost.split(",")[0].trim() || String(req.headers["host"] || "");
  return rawHost.split(":")[0].trim().toLowerCase();
}

function isAdminSubdomainRequest(req) {
  const hostname = getRequestHostname(req);
  if (!hostname) return false;
  if (EXPLICIT_ADMIN_HOSTS.has(hostname)) return true;
  return hostname.startsWith("admin.");
}

function isAuthorizedMediaRequest(req) {
  const fetchSite = String(req.headers["sec-fetch-site"] || "").toLowerCase();
  const fetchDest = String(req.headers["sec-fetch-dest"] || "").toLowerCase();
  const referer = String(req.headers["referer"] || "");
  const hostHeader = String(req.headers["host"] || "").toLowerCase();
  const forwardedHost = String(req.headers["x-forwarded-host"] || "")
    .split(",")[0]
    .trim()
    .toLowerCase();

  // Block direct top-level navigation (e.g., pasting image URL into address bar)
  if (fetchDest === "document" || fetchSite === "none" || fetchSite === "cross-site") {
    return false;
  }

  if (fetchSite === "same-origin" || fetchSite === "same-site") {
    return true;
  }

  if (referer && (hostHeader || forwardedHost)) {
    try {
      const refHost = new URL(referer).host.toLowerCase();
      return refHost === hostHeader || (Boolean(forwardedHost) && refHost === forwardedHost);
    } catch {
      return false;
    }
  }

  return false;
}

function send403(res, baseDir) {
  const page403 = path.join(baseDir, "403.html");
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

function resolveStaticFile(baseDir, urlPath) {
  let cleanPath;
  try {
    cleanPath = decodeURIComponent(urlPath.split("?")[0]);
  } catch {
    return null;
  }
  const safePath = path.normalize(cleanPath).replace(/^(\.\.[/\\])+/, "");
  let candidate = path.join(baseDir, safePath);

  if (!candidate.startsWith(baseDir)) {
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
  const isAdminHost = isAdminSubdomainRequest(req);
  const activeOutDir = isAdminHost ? ADMIN_OUT_DIR : PUBLIC_OUT_DIR;

  if (!isAdminHost && reqPath.startsWith("/media/") && !isAuthorizedMediaRequest(req)) {
    send403(res, PUBLIC_OUT_DIR);
    return;
  }

  const filePath = resolveStaticFile(activeOutDir, reqPath);
  if (!filePath) {
    const page404 = path.join(activeOutDir, "404.html");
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
  const cacheControl = isAdminHost
    ? reqPath.startsWith("/_next/static/")
      ? "public, max-age=31536000, immutable"
      : "no-store"
    : reqPath.startsWith("/_next/static/")
      ? "public, max-age=31536000, immutable"
      : reqPath.startsWith("/media/")
        ? "private, max-age=3600"
        : "public, max-age=300";

  const headers = {
    "Content-Type": contentType,
    "Cache-Control": cacheControl,
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
  };

  if (isAdminHost) {
    headers["X-Robots-Tag"] = "noindex, nofollow";
  }

  res.writeHead(200, headers);

  if (req.method === "HEAD") {
    res.end();
    return;
  }

  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, HOST, () => {
  console.log(`MY PAIN ZONE® server listening on http://${HOST}:${PORT} (public: out/, admin subdomain: admin/out/)`);
});
