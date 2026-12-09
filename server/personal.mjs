import { createServer } from "node:http";
import { createHash, timingSafeEqual } from "node:crypto";
import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { resolve, extname, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const token = process.env.FOLIO_SYNC_KEY;
if (!token || token.length < 16)
  throw new Error("Configura FOLIO_SYNC_KEY con al menos 16 caracteres.");
const root = fileURLToPath(new URL("../dist/", import.meta.url));
const file = resolve(process.env.FOLIO_DB || "data/usage.sqlite");
mkdirSync(dirname(file), { recursive: true });
const db = new DatabaseSync(file);
db.exec(
  "PRAGMA journal_mode=WAL; CREATE TABLE IF NOT EXISTS usage (seq INTEGER PRIMARY KEY, id TEXT UNIQUE NOT NULL, frame TEXT NOT NULL)",
);
const insert = db.prepare(
  "INSERT INTO usage(id, frame) VALUES (?, ?) ON CONFLICT(id) DO NOTHING",
);
const list = db.prepare(
  "SELECT seq, id, frame FROM usage WHERE seq > ? ORDER BY seq LIMIT 201",
);
const digest = (value) => createHash("sha256").update(value).digest();
const auth = digest("Bearer " + token);
const mime = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".txt": "text/plain",
  ".svg": "image/svg+xml",
};
const app = createServer(async (req, res) => {
  const end = (code, value = "") => {
    res.statusCode = code;
    res.end(value);
  };
  try {
    const path = new URL(req.url, "http://localhost").pathname;
    if (path !== "/api/usage") {
      if (req.method !== "GET" && req.method !== "HEAD") return end(405);
      const name = path === "/" ? "index.html" : path.slice(1);
      if (!/^(index\.html|(assets|licenses)\/[a-zA-Z0-9_.-]+)$/.test(name))
        return end(404);
      const content = await readFile(resolve(root, name)).catch(() => null);
      if (!content) return end(404);
      res.setHeader(
        "content-type",
        mime[extname(name)] || "application/octet-stream",
      );
      return end(200, req.method === "HEAD" ? "" : content);
    }
    res.setHeader("cache-control", "no-store");
    res.setHeader("content-type", "application/json");
    if (req.method !== "POST") return end(405);
    if (!timingSafeEqual(auth, digest(req.headers.authorization || "")))
      return end(401);
    let body = "";
    for await (const chunk of req) {
      body += chunk;
      if (body.length > 64_000) return end(413);
    }
    let data;
    try {
      data = JSON.parse(body);
    } catch {
      return end(400);
    }
    if (
      !Number.isSafeInteger(data?.cursor) ||
      data.cursor < 0 ||
      !Array.isArray(data.events) ||
      data.events.length > 200 ||
      !data.events.every(
        (e) =>
          typeof e?.id === "string" &&
          /^[a-f0-9-]{36}$/i.test(e.id) &&
          typeof e.frame === "string" &&
          /^[a-z0-9_]{1,80}$/i.test(e.frame),
      )
    )
      return end(400);
    db.exec("BEGIN");
    try {
      for (const e of data.events) insert.run(e.id, e.frame);
      db.exec("COMMIT");
    } catch (error) {
      db.exec("ROLLBACK");
      throw error;
    }
    const rows = list.all(data.cursor);
    const events = rows.slice(0, 200);
    end(
      200,
      JSON.stringify({
        events,
        cursor: events.at(-1)?.seq ?? data.cursor,
        more: rows.length > 200,
      }),
    );
  } catch {
    end(500);
  }
});
app.listen(Number(process.env.PORT || 4174), "127.0.0.1", () => {
  console.log("Folio personal en http://127.0.0.1:" + app.address().port);
});
