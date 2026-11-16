import { htm } from "../utility.js";

const svgBase = {
  xmlns: "http://www.w3.org/2000/svg",
  width: "24",
  height: "24",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "2",
  "stroke-linecap": "round",
  "stroke-linejoin": "round"
};

function svg(tags, attrs, children) {
  return htm(tags, children, "svg", { ...svgBase, ...attrs });
}

export function ChevronsUp(tags, attrs = {}) {
  return svg(tags, attrs, [
    htm(tags, undefined, "polyline", { points: "17 11 12 6 7 11", "pointer-events": "none" }),
    htm(tags, undefined, "polyline", { points: "17 18 12 13 7 18", "pointer-events": "none" })
  ]);
}

export function Loader(tags, attrs = {}) {
  return svg(tags, attrs, [
    htm(tags, undefined, "line", { x1: "12", y1: "2", x2: "12", y2: "6" }),
    htm(tags, undefined, "line", { x1: "12", y1: "18", x2: "12", y2: "22" }),
    htm(tags, undefined, "line", { x1: "4.93", y1: "4.93", x2: "7.76", y2: "7.76" }),
    htm(tags, undefined, "line", { x1: "16.24", y1: "16.24", x2: "19.07", y2: "19.07" }),
    htm(tags, undefined, "line", { x1: "2", y1: "12", x2: "6", y2: "12" }),
    htm(tags, undefined, "line", { x1: "18", y1: "12", x2: "22", y2: "12" }),
    htm(tags, undefined, "line", { x1: "4.93", y1: "19.07", x2: "7.76", y2: "16.24" }),
    htm(tags, undefined, "line", { x1: "16.24", y1: "7.76", x2: "19.07", y2: "4.93" })
  ]);
}

export function Instagram(tags, attrs = {}) {
  return svg(tags, attrs, [
    htm(tags, undefined, "rect", {
      x: "2", y: "2", width: "20", height: "20", rx: "5", ry: "5",
      fill: "url(#gradi-ig)", stroke: "none"
    }),
    htm(tags, undefined, "path", {
      d: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z",
      fill: "none", stroke: "#FFFFFF"
    }),
    htm(tags, undefined, "line", {
      x1: "17.5", y1: "6.5", x2: "17.51", y2: "6.5", stroke: "#FFFFFF"
    })
  ]);
}

export function Youtube(tags, attrs = {}) {
  return svg(tags, attrs, [
    htm(tags, undefined, "path", {
      d: "M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"
    }),
    htm(tags, undefined, "polygon", {
      points: "9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02",
      style: "stroke: #FFFFFF;"
    })
  ]);
}

export function Linktree(tags, attrs = {}) {
  return htm(tags, htm(tags, undefined, "path", {
    fill: "url(#gradi-lnk)",
    d: "m13.7 5.9 4-4.2 2.4 2.4-4.2 4h5.9v3.3h-6l4.3 4.1-2.4 2.4L12 12l-5.7 5.8-2.4-2.4 4.3-4h-6V8h6L3.9 4l2.4-2.4 4 4.2V0h3.4zm-3.4 10.3h3.4V24h-3.4z"
  }), "svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    ...attrs
  });
}

export function Heart(tags, attrs = {}) {
  return svg(tags, attrs, [
    htm(tags, undefined, "path", {
      d: "M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
    })
  ]);
}
