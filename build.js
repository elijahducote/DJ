// Build: bundle per-page CSS/JS and prerender each page's HTML.
import { existsSync } from "node:fs";
import { mkdir, readFile, rm, stat, writeFile } from "node:fs/promises";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

import sitemap from "./sitemap.json";
import { createTags, document } from "./bits/utility.js";
import { Body, MetaData } from "./bits/ntry.js";
import { notFoundDocument } from "./bits/notfound.js";
import { print } from "./lib/utility.js";

const root = dirname(fileURLToPath(import.meta.url));
const navDir = join(root, "nav");
const outDir = join(root, "dploy");

const NAMING = {
  entry: "[dir]/[name].[ext]",
  chunk: "[name]-[hash].[ext]",
  asset: "[name]-[hash].[ext]"
};

function pageList(pageName) {
  if (!pageName) return sitemap.paths.slice();

  if (!sitemap.paths.includes(pageName)) {
    print(`Page "${pageName}" not found in sitemap, skipping build`, 0);
    return [];
  }

  return [pageName];
}

function entryFor(pageName, ...parts) {
  const file = join(navDir, pageName, ...parts);
  return existsSync(file) ? file : null;
}

async function bundleCSS(pages) {
  const entrypoints = [];
  const sharedStyles = join(navDir, "shared/index.css");

  // Shared styles are bundled once for the whole site.
  if (existsSync(sharedStyles)) entrypoints.push(sharedStyles);

  for (const pageName of pages) {
    const css = entryFor(pageName, "main.css");
    if (css) entrypoints.push(css);
  }

  if (!entrypoints.length) return;

  const result = await Bun.build({
    entrypoints,
    outdir: outDir,
    root: navDir,
    naming: NAMING,
    target: "browser",
    minify: true,
    external: ["/cdn/*"]
  });

  if (!result.success) {
    for (const log of result.logs) print(String(log), 0);
    throw new Error("CSS build failed");
  }

  // Bun's CSS parser drops at-rules it does not know, so prepend this one.
  // Both sides of a cross-document navigation must opt in, and the opt-in is
  // skipped for reduced-motion users so they keep plain instant navigation.
  const sharedOut = join(outDir, "shared/index.css");
  if (existsSync(sharedOut)) {
    const css = await readFile(sharedOut, "utf8");
    if (!css.includes("@view-transition")) {
      await writeFile(
        sharedOut,
        `@media (prefers-reduced-motion: no-preference){@view-transition{navigation:auto}}${css}`
      );
    }
  }
}

async function bundleJS(pages) {
  const entrypoints = [];
  const sharedScript = join(navDir, "shared/script/index.js");

  if (existsSync(sharedScript)) entrypoints.push(sharedScript);

  for (const pageName of pages) {
    const script = entryFor(pageName, "script/index.js");
    if (script) entrypoints.push(script);
  }

  if (!entrypoints.length) return;

  const result = await Bun.build({
    entrypoints,
    outdir: outDir,
    root: navDir,
    naming: NAMING,
    target: "browser",
    format: "esm",
    splitting: true,
    minify: true,
    drop: ["debugger"]
  });

  if (!result.success) {
    for (const log of result.logs) print(String(log), 0);
    throw new Error("JavaScript build failed");
  }
}

async function pageMarkup(pageName) {
  const modulePath = join(navDir, pageName, `${pageName}.js`);
  if (!existsSync(modulePath)) {
    print(`No page module for "${pageName}"`, 3);
    return null;
  }

  const version = (await stat(modulePath)).mtimeMs;
  const url = new URL(`./nav/${pageName}/${pageName}.js`, import.meta.url);
  const module = await import(`${url.href}?v=${version}`);
  const page = sitemap[pageName] || {};
  const tags = createTags();

  return document(
    tags,
    MetaData(tags, page),
    Body(tags, page, module.default(tags))
  );
}

async function renderPages(pages) {
  for (const pageName of pages) {
    const config = sitemap[pageName];
    if (!config) continue;

    if (config.raw) {
      const raw = join(navDir, pageName, "index.html");
      if (!existsSync(raw)) print(`Missing raw page for "${pageName}"`, 3);
      continue;
    }

    const markup = await pageMarkup(pageName);
    if (markup === null) continue;

    const output = join(navDir, pageName, "index.html");
    await mkdir(dirname(output), { recursive: true });
    await writeFile(output, markup);

    print(`Built ${relative(root, output)}`, 1);
  }
}

export async function build(pageName = null) {
  const pages = pageList(pageName);
  if (!pages.length) return false;

  // A full build starts clean so no stale chunks survive.
  if (pageName === null) await rm(outDir, { recursive: true, force: true });

  await mkdir(outDir, { recursive: true });
  await bundleCSS(pages);
  await bundleJS(pages);
  await renderPages(pages);

  // nginx serves this file for any 404 in production.
  if (pageName === null) {
    await writeFile(join(root, "404.html"), notFoundDocument);
    print("Built 404.html", 1);
  }

  return true;
}

if (import.meta.main) {
  await build(process.argv[2] || null);
}
