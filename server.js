const http = require("node:http");
const fs = require("node:fs/promises");
const path = require("node:path");

const root = path.resolve(__dirname);
const mimeTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".webp": "image/webp",
};
const pageRoutes = {
  "/about": "/about-us.html",
  "/approach": "/our-approach.html",
  "/contact": "/contact-us.html",
  "/get-involved": "/get-involved.html",
  "/impact": "/impact-and-learning.html",
  "/issues": "/issues-we-address.html",
  "/leadership": "/leadership-and-voice.html",
  "/programs": "/our-programs.html",
  "/resources": "/resources-faqs.html",
  "/safeguarding": "/safeguarding.html",
  "/women-and-communities": "/women-and-communities.html",
};

function respond(res, status, message, headOnly) {
  const body = Buffer.from(message);
  res.writeHead(status, {
    "Content-Length": body.length,
    "Content-Type": "text/plain; charset=utf-8",
    "X-Content-Type-Options": "nosniff",
  });
  res.end(headOnly ? undefined : body);
}

const server = http.createServer(async (req, res) => {
  const headOnly = req.method === "HEAD";
  if (req.method !== "GET" && !headOnly) {
    res.setHeader("Allow", "GET, HEAD");
    respond(res, 405, "Method not allowed", false);
    return;
  }

  let pathname;
  try {
    pathname = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
  } catch {
    respond(res, 400, "Invalid request path", headOnly);
    return;
  }

  if (pathname.includes("\\") || pathname.includes("\0")) {
    respond(res, 400, "Invalid request path", headOnly);
    return;
  }

  if (pathname === "/") pathname = "/index.html";
  pathname = pathname.replace(/^\/(?:pages|assets)(?=\/)/, "");
  pathname = pageRoutes[pathname] || pathname;

  const filePath = path.resolve(root, `.${pathname}`);
  const relativePath = path.relative(root, filePath);
  if (
    relativePath === ".." ||
    relativePath.startsWith(`..${path.sep}`) ||
    path.isAbsolute(relativePath)
  ) {
    respond(res, 403, "Forbidden", headOnly);
    return;
  }

  try {
    const file = await fs.readFile(filePath);
    res.writeHead(200, {
      "Cache-Control": "no-cache",
      "Content-Length": file.length,
      "Content-Type": mimeTypes[path.extname(filePath).toLowerCase()] || "application/octet-stream",
      "Referrer-Policy": "strict-origin-when-cross-origin",
      "X-Content-Type-Options": "nosniff",
    });
    res.end(headOnly ? undefined : file);
  } catch (error) {
    if (error.code === "ENOENT" || error.code === "EISDIR") {
      respond(res, 404, "Not found", headOnly);
      return;
    }

    console.error(`Unable to serve ${pathname}:`, error);
    respond(res, 500, "Unable to serve this page", headOnly);
  }
});

const port = Number(process.env.PORT || 3000);
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("PORT must be an integer between 1 and 65535");
}

server.listen(port, "127.0.0.1", () => {
  console.log(`Jasiri Dada site running at http://localhost:${port}`);
});
