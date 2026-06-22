const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");

const fsp = fs.promises;
const ROOT = __dirname;

loadEnvironmentFile(path.join(ROOT, ".env"));
loadEnvironmentFile(path.join(ROOT, ".admin.env"));
const PORT = Number(process.env.PORT) || 5500;
process.env.KATIC_STORAGE_MODE ||= "file";
process.env.KATIC_FILE_STORE_DIR ||= path.join(ROOT, ".netlify", "katic-local-data");

const contentTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".webp": "image/webp",
  ".xml": "application/xml; charset=utf-8"
};

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

async function main() {
  const apiRoutes = new Map([
    ["/api/calendar", (await import("./netlify/functions/calendar.mjs")).default],
    ["/api/admin/login", (await import("./netlify/functions/admin-login.mjs")).default],
    ["/api/admin/session", (await import("./netlify/functions/admin-session.mjs")).default],
    ["/api/admin/logout", (await import("./netlify/functions/admin-logout.mjs")).default],
    ["/api/admin/calendar", (await import("./netlify/functions/admin-calendar.mjs")).default]
  ]);

  const server = http.createServer(async (req, res) => {
    try {
      const url = new URL(req.url, `http://${req.headers.host || `127.0.0.1:${PORT}`}`);
      const apiHandler = apiRoutes.get(url.pathname);

      if (url.pathname.startsWith("/api/")) {
        if (!apiHandler) {
          sendJson(res, 404, { error: "API ruta ne postoji." });
          return;
        }
        await runFunction(apiHandler, req, res, url);
        return;
      }

      await serveStatic(req, res, url.pathname);
    } catch (error) {
      console.error(error);
      sendJson(res, 500, { error: "Dogodila se pogreška na serveru." });
    }
  });

  server.on("error", (error) => {
    if (error.code === "EADDRINUSE") {
      console.error(`Port ${PORT} je zauzet. Zaustavi drugi lokalni server ili promijeni PORT.`);
      process.exitCode = 1;
      return;
    }
    throw error;
  });

  server.listen(PORT, "127.0.0.1", () => {
    console.log(`Apartmani Katić: http://127.0.0.1:${PORT}`);
    console.log(`Administracija: http://127.0.0.1:${PORT}/admin.html`);
  });
}

async function runFunction(handler, req, res, url) {
  const headers = new Headers();
  Object.entries(req.headers).forEach(([name, value]) => {
    if (Array.isArray(value)) value.forEach((item) => headers.append(name, item));
    else if (value !== undefined) headers.set(name, value);
  });

  const body = req.method === "GET" || req.method === "HEAD" ? undefined : await readBody(req);
  const request = new Request(url, {
    method: req.method,
    headers,
    body,
    ...(body ? { duplex: "half" } : {})
  });
  const response = await handler(request, { ip: req.socket.remoteAddress || "unknown" });

  res.statusCode = response.status;
  response.headers.forEach((value, name) => res.setHeader(name, value));
  res.end(Buffer.from(await response.arrayBuffer()));
}

async function serveStatic(req, res, pathname) {
  if (req.method !== "GET" && req.method !== "HEAD") {
    sendText(res, 405, "Method Not Allowed");
    return;
  }

  let decodedPath;
  try {
    decodedPath = decodeURIComponent(pathname === "/" ? "/index.html" : pathname);
  } catch {
    sendText(res, 400, "Bad Request");
    return;
  }

  const publicFiles = new Set([
    "/index.html",
    "/style.css",
    "/script.js",
    "/admin.html",
    "/admin.css",
    "/admin.js",
    "/robots.txt",
    "/sitemap.xml"
  ]);
  const isPublicPhoto = decodedPath.startsWith("/photos/logo/")
    || decodedPath.startsWith("/photos/apartmani-web/");

  if (!publicFiles.has(decodedPath) && !isPublicPhoto) {
    sendText(res, 404, "Not Found");
    return;
  }

  const filePath = path.resolve(ROOT, `.${decodedPath}`);
  if (!filePath.startsWith(`${ROOT}${path.sep}`)) {
    sendText(res, 403, "Forbidden");
    return;
  }

  const extension = path.extname(filePath).toLowerCase();
  if (!contentTypes[extension]) {
    sendText(res, 404, "Not Found");
    return;
  }

  let stat;
  try {
    stat = await fsp.stat(filePath);
  } catch {
    sendText(res, 404, "Not Found");
    return;
  }

  if (!stat.isFile()) {
    sendText(res, 404, "Not Found");
    return;
  }

  res.statusCode = 200;
  res.setHeader("Content-Type", contentTypes[extension]);
  res.setHeader("Content-Length", stat.size);
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Cache-Control", extension === ".html" || extension === ".js" ? "no-cache" : "public, max-age=3600");

  if (req.method === "HEAD") {
    res.end();
    return;
  }

  fs.createReadStream(filePath).pipe(res);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on("data", (chunk) => chunks.push(chunk));
    req.on("end", () => resolve(Buffer.concat(chunks)));
    req.on("error", reject);
  });
}

function sendJson(res, status, data) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(data));
}

function sendText(res, status, text) {
  res.statusCode = status;
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.end(text);
}

function loadEnvironmentFile(filePath) {
  if (!fs.existsSync(filePath)) return;

  const lines = fs.readFileSync(filePath, "utf8").split(/\r?\n/);
  lines.forEach((line) => {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) return;
    const separator = trimmed.indexOf("=");
    if (separator < 1) return;
    const key = trimmed.slice(0, separator).trim();
    const value = trimmed.slice(separator + 1).trim();
    if (!(key in process.env)) process.env[key] = value;
  });
}
