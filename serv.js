// Utility
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { readdir, stat } from "node:fs/promises";
import {
  wrapper,
  print,
  runCmd,
  sendHTMLResponse
} from "./lib/ntry.js";

// Functions
import {subscribe} from "./xter/djev/subscribe/func.js";
//import {flyerUpdate} from "./xter/djev/flyer-update/func.js";
//import {createIntent} from "./xter/djev/create-intent/func.js";
//import {message} from "./xter/djev/message/func.js";
//import {contract} from "./xter/djev/contract/func.js";

// Network
import { Hono } from "hono";
import { serve } from "@hono/node-server";
import { serveStatic } from "@hono/node-server/serve-static";
import { cors } from "hono/cors";
import { logger } from "hono/logger";

// Initialization
const app = new Hono(),
workingDir = dirname(fileURLToPath(import.meta.url)),
publicDir = join(workingDir, "ntra"),
routes = [
  "cdn",
  "go"
];


app.all(cors());
app.all(logger());

app.get(
  "/cdn/*",
  serveStatic({
    root: "ntra/src",
    rewriteRequestPath: (path) => path.replace(/^\/cdn/, "/"),
  })
);

app.post(
  "/go/subscribe",
  wrapper(subscribe, "HONO")
);

// Serve static files for non-/cdn/* paths
let lastBuilt = null;
app.use("*", async (c, next) => {
  if (isReserved(c.req.path)) {
    if (lastBuilt === null || await isBuildStale()) {
      await runCmd(
        `esbuild "${publicDir}/script/*.js" --keep-names --drop:debugger --pure:console --tree-shaking=true --legal-comments=none --charset=utf8 --format=iife --bundle --platform=browser --minify --target=chrome131,safari18.2,edge131,firefox133,opera115 --outdir="${publicDir}/src/js" && esbuild "${publicDir}/ravel.css" --loader:.css=css --loader:.ttf=file --tree-shaking=true --legal-comments=none --charset=utf8 --bundle --platform=browser --minify --target=chrome131,safari18.2,edge131,firefox133,opera115 --outfile="${publicDir}/src/css/ravel.css"`
      );
      lastBuilt = await newestSourceMtime();
    }
    return await serveStatic({ root: "ntra", path:"index.html" })(c, next);
  }
  await next();
});

async function walk (dir, out = []) {
  let entries;
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch {
    return out;
  }
  for (const entry of entries) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) await walk(full, out);
    else out.push(full);
  }
  return out;
}

async function newestSourceMtime () {
  const sources = [
    ...(await walk(join(publicDir, "script"))),
    ...(await walk(join(publicDir, "style"))),
    join(publicDir, "ravel.css")
  ];
  let latest = 0;
  for (const file of sources) {
    try {
      latest = Math.max(latest, (await stat(file)).mtimeMs);
    } catch {}
  }
  return latest;
}

async function isBuildStale () {
  return (await newestSourceMtime()) > lastBuilt;
}

function isReserved (path) {
  let i = routes.length;
  for (;i;--i) {
    if (path.startsWith(`/${routes[i - 1]}`)) return false;
  }
  return true;
}


serve(app, (info) =>
{
  print(`Running on http://127.0.0.1:${info.port}`);
});