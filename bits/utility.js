// A tiny, dependency-free stand-in for the template's mini-van-plate tags.
// htm() keeps the same signature the template pages already use:
//   htm(tags, content, nomer, attr)

const VOID_ELEMENTS = new Set([
  "area", "base", "br", "col", "embed", "hr", "img", "input", "link",
  "meta", "param", "source", "track", "wbr"
]);

const BOOLEAN_ATTRIBUTES = new Set([
  "allowfullscreen", "async", "autofocus", "autoplay", "checked", "controls",
  "default", "defer", "disabled", "formnovalidate", "hidden", "inert", "ismap",
  "itemscope", "loop", "multiple", "muted", "nomodule", "novalidate", "open",
  "playsinline", "readonly", "required", "reversed", "selected", "truespeed"
]);

export class Raw {
  constructor(value) {
    this.value = value === undefined || value === null ? "" : String(value);
  }
}

export function raw(value) {
  return new Raw(value);
}

function isNode(value) {
  return Boolean(value) && typeof value === "object" && typeof value.tag === "string";
}

function isAttributes(value) {
  return Boolean(value)
    && typeof value === "object"
    && !Array.isArray(value)
    && !(value instanceof Raw)
    && !isNode(value);
}

function makeNode(tag, args) {
  const attrs = isAttributes(args[0]) ? args[0] : {};
  const children = isAttributes(args[0]) ? args.slice(1) : args;
  return { tag, attrs, children };
}

export function createTags() {
  const cache = new Map();

  return new Proxy({}, {
    get(_target, name) {
      if (typeof name !== "string") return undefined;
      if (!cache.has(name)) {
        cache.set(name, (...args) => makeNode(name, args));
      }
      return cache.get(name);
    }
  });
}

export function htm(tags, content, nomer, attr) {
  const args = [];
  if (attr) args[0] = attr;
  if (!nomer) nomer = "span";
  if (Array.isArray(content)) args.push(...content);
  else args.push(content);
  return tags[nomer].apply(null, args);
}

function escapeText(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function escapeAttribute(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;");
}

function renderAttributes(attrs) {
  let output = "";

  for (const [name, value] of Object.entries(attrs)) {
    if (value === undefined || value === null || value === false) continue;
    if (typeof value === "function") continue;

    if (BOOLEAN_ATTRIBUTES.has(name.toLowerCase())) {
      if (value !== false) output += ` ${name}`;
      continue;
    }

    let rendered = value;
    if (Array.isArray(rendered)) rendered = rendered.join(" ");
    if (name === "style" && isAttributes(value)) {
      rendered = Object.entries(value)
        .map(([property, propertyValue]) => `${property}:${propertyValue}`)
        .join(";");
    }

    output += ` ${name}="${escapeAttribute(rendered)}"`;
  }

  return output;
}

export function render(node) {
  if (node === undefined || node === null || node === false) return "";
  if (node instanceof Raw) return node.value;
  if (Array.isArray(node)) return node.map(render).join("");
  if (!isNode(node)) return escapeText(String(node));

  const { tag, attrs, children } = node;
  const attributes = renderAttributes(attrs);
  if (VOID_ELEMENTS.has(tag.toLowerCase())) return `<${tag}${attributes}>`;

  return `<${tag}${attributes}>${children.map(render).join("")}</${tag}>`;
}

export function document(tags, head, body) {
  return `<!DOCTYPE html>${render(htm(tags, [head, body], "html"))}`;
}
