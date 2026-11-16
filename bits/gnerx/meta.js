import { htm } from "../utility.js";

export function Icons(tags) {
  return [
    htm(tags, undefined, "link", {
      rel: "icon", type: "image/png", href: "/cdn/media/ico/favicon-96x96.png", sizes: "96x96"
    }),
    htm(tags, undefined, "link", {
      rel: "icon", type: "image/svg+xml", href: "/cdn/media/ico/favicon.svg"
    }),
    htm(tags, undefined, "link", {
      rel: "shortcut icon", href: "/cdn/media/ico/favicon.ico"
    }),
    htm(tags, undefined, "link", {
      rel: "apple-touch-icon", sizes: "180x180", href: "/cdn/media/ico/apple-touch-icon.png"
    }),
    htm(tags, undefined, "meta", {
      name: "apple-mobile-web-app-title", content: "Ev Music"
    }),
    htm(tags, undefined, "link", {
      rel: "manifest", href: "/cdn/media/ico/site.webmanifest"
    })
  ];
}

function isStylesheet(href) {
  return /\.css(?:[?#].*)?$/i.test(href) || href.includes("fonts.googleapis.com/icon");
}

function isModule(href) {
  return href.startsWith("/src/") && /\.js(?:[?#].*)?$/i.test(href);
}

export default function MetaData(tags, cfg) {
  const head = [
    htm(tags, undefined, "meta", { charset: "UTF-8" }),
    htm(tags, cfg?.title || "Not Found!", "title"),
    ...Icons(tags)
  ];

  for (const entry of cfg?.metadata || []) {
    if (Array.isArray(entry)) {
      head.push(htm(tags, undefined, "meta", { name: entry[0], content: entry[1] }));
      continue;
    }

    if (typeof entry !== "string") continue;

    if (isStylesheet(entry)) {
      head.push(htm(tags, undefined, "link", {
        rel: "stylesheet", type: "text/css", href: entry
      }));
      continue;
    }

    if (isModule(entry)) {
      head.push(htm(tags, undefined, "script", { type: "module", src: entry }));
      continue;
    }

    head.push(htm(tags, undefined, "script", { src: entry }));
  }

  return htm(tags, head, "head");
}
