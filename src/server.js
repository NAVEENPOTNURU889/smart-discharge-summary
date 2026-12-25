const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const { generateSummary, validateInput } = require("./summary");

const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = path.join(__dirname, "..", "public");

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
};

function sendJson(res, status, data) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(data, null, 2));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
      if (body.length > 1_000_000) reject(new Error("Request body too large"));
    });
    req.on("end", () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch {
        reject(new Error("Invalid JSON body"));
      }
    });
    req.on("error", reject);
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  if (req.method === "GET" && url.pathname === "/api/health") {
    return sendJson(res, 200, { status: "ok", service: "smart-discharge-summary" });
  }

  if (req.method === "POST" && url.pathname === "/api/summary") {
    try {
      const input = await readBody(req);
      const errors = validateInput(input);
      if (errors.length) return sendJson(res, 400, { errors });
      return sendJson(res, 200, generateSummary(input));
    } catch (error) {
      return sendJson(res, 400, { errors: [error.message] });
    }
  }

  if (req.method === "GET") {
    const fileName = url.pathname === "/" ? "index.html" : url.pathname.slice(1);
    const filePath = path.join(PUBLIC_DIR, fileName);
    if (filePath.startsWith(PUBLIC_DIR) && fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
      res.writeHead(200, { "Content-Type": MIME[path.extname(filePath)] || "text/plain" });
      return res.end(fs.readFileSync(filePath));
    }
  }

  return sendJson(res, 404, { error: "Not found" });
});

if (require.main === module) {
  server.listen(PORT, () => {
    console.log(`Smart Discharge Summary running at http://localhost:${PORT}`);
  });
}

module.exports = server;
