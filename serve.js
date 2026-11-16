// Bun + Hono server: prerendered pages, per-page bundles, shared media.
import { dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { readFile, readdir, stat } from "node:fs/promises";

import { Hono } from "hono";
import { serveStatic } from "hono/bun";
import { logger } from "hono/logger";
import { cors } from "hono/cors";

import { notFoundDocument } from "./bits/notfound.js";

import sitemap from "./sitemap.json";
import { build } from "./build.js";
import { print } from "./lib/utility.js";
import { wrapper } from "./lib/wrapr.js";
import { subscribe } from "./xter/djev/subscribe/func.js";

const app = new Hono();
const cwd = dirname(fileURLToPath(import.meta.url));
const navDir = join(cwd, "nav");
const sharedMedia = join(navDir, "shared/media");
const isDev = process.env.NODE_ENV !== "production";
const sourceDirs = [navDir, join(cwd, "bits")];
const sourceFiles = [join(cwd, "sitemap.json")];
const sourceExtensions = new Set([".js", ".css", ".json"]);
const pageCache = new Map();
let lastBuilt = 0;

if (isDev) app.use("*", logger());
app.use("*", cors());

// Static files are content-stable; skip revalidation on every navigation.
// Only hashed chunk names are immutable: the fixed entry names must stay fresh
// so a redeploy cannot point browsers at chunks that no longer exist.
app.use("/src/*", async (c, next) => {
  await next();
  if (isDev || !c.res.ok) return;

  const immutable = /-[a-z0-9]{6,}\.[a-z0-9]+$/i.test(c.req.path);
  c.res.headers.set(
    "Cache-Control",
    immutable ? "public, max-age=31536000, immutable" : "no-cache"
  );
});

app.use("/cdn/*", async (c, next) => {
  await next();
  if (!isDev && c.res.ok) {
    c.res.headers.set("Cache-Control", "public, max-age=3600, stale-while-revalidate=86400");
  }
});

// Bundled styles and scripts.
app.get(
  "/src/*",
  serveStatic({
    root: join(cwd, "dploy"),
    rewriteRequestPath: (path) => path.replace(/^\/src/, "")
  })
);

// Shared media: /cdn/media/... and per-page media: /cdn/<page>/...
app.get("/cdn/*", async (c, next) => {
  const path = c.req.path.replace(/^\/cdn\//, "");
  const [namespace, ...rest] = path.split("/");

  if (namespace === "media") {
    return serveStatic({
      root: sharedMedia,
      rewriteRequestPath: (requestPath) => requestPath.replace(/^\/cdn\/media/, "")
    })(c, next);
  }

  if (namespace && sitemap.paths.includes(namespace)) {
    return serveStatic({
      root: join(navDir, namespace, "media"),
      rewriteRequestPath: (requestPath) =>
        requestPath.replace(new RegExp(`^/cdn/${namespace}`), "")
    })(c, next);
  }

  return next();
});

// Server functions.
app.post("/go/subscribe", wrapper(subscribe, "HONO"));

// Pages.
async function walk(dir, out = []) {
  let entries;

  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch {
    return out;
  }

  for (const entry of entries) {
    // Media and generated HTML never affect the build, so skip them.
    if (entry.isDirectory()) {
      if (entry.name !== "media") await walk(join(dir, entry.name), out);
    } else if (sourceExtensions.has(extname(entry.name))) {
      out.push(join(dir, entry.name));
    }
  }

  return out;
}

async function newestSourceMtime() {
  const files = [...sourceFiles];

  for (const dir of sourceDirs) files.push(...(await walk(dir)));

  let latest = 0;

  for (const file of files) {
    try {
      latest = Math.max(latest, (await stat(file)).mtimeMs);
    } catch {}
  }

  return latest;
}

// In development, rebuild only when a source file changed.
async function ensureBuilt() {
  const newest = await newestSourceMtime();
  if (newest <= lastBuilt) return;

  try {
    await build();
  } catch (error) {
    print(`Build failed: ${error?.message || error}`, 0);
  }

  lastBuilt = newest;
}

// Page HTML is rebuilt on deploy, so browsers must revalidate it rather than
// guess a lifetime. Hashed /src chunks and media keep their long cache lives.
function html(c, body, status = 200) {
  const response = c.html(body, status);
  response.headers.set("Cache-Control", "no-cache");
  return response;
}

function notFound(c) {
  return html(c, notFoundDocument, 404);
}

async function servePage(c, next, pageName) {
  if (isDev) await ensureBuilt();

  if (!isDev) {
    const cached = pageCache.get(pageName);
    if (cached !== undefined) return html(c, cached);
  }

  const file = join(navDir, pageName, "index.html");

  try {
    const body = await readFile(file, "utf8");
    if (!isDev) pageCache.set(pageName, body);
    return html(c, body);
  } catch {
    return notFound(c);
  }
}

for (const pageName of sitemap.paths) {
  if (pageName === "shop") continue;

  const route = pageName === "home" ? "/" : `/${pageName}`;

  app.get(route, (c, next) => servePage(c, next, pageName));
  app.get(`${route}/`, (c, next) => servePage(c, next, pageName));
}

app.get("/home", (c, next) => servePage(c, next, "home"));

// Shop is a standalone, unwrapped page with its own embed.
app.get("/shop", (c, next) => servePage(c, next, "shop"));
app.get("/shop/", (c, next) => servePage(c, next, "shop"));

app.notFound((c) => notFound(c));

// Build everything before the server accepts requests.
try {
  await build();
} catch (error) {
  print(`Build failed: ${error?.message || error}`, 0);
}

lastBuilt = await newestSourceMtime();

const port = Number(process.env.PORT) || 3000;
const hostname = process.env.HOST || "127.0.0.1";

print(`Running on http://${hostname}:${port}`, 1);

export default {
  hostname,
  port,
  fetch: app.fetch
};
