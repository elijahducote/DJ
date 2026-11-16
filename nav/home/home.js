import { htm } from "../../bits/utility.js";
import { Heart } from "../../bits/layout/icons.js";

export default function Home(tags) {
  return htm(tags, [
    htm(tags, "Looking for a DJ?", "span", { class: "home-heading" }),
    htm(tags, undefined, "div", { class: "home-separator" }),
    htm(tags, htm(tags, "Book Us", "span", { class: "button-text" }), "button", { class: "button" }),
    htm(tags, undefined, "div", { id: "carousel" }),
    htm(tags, "Houston’s LoFi/Downtempo Maestro", "span", { class: "home-heading" }),
    htm(tags, undefined, "div", { class: "home-separator" }),
    htm(tags, [
      htm(tags, "Ev", "span", { style: "font-weight:400" }),
      ", a ",
      htm(tags, "Houston", "a", {
        style: "font-weight:400;font-style:italic;",
        href: "https://en.wikipedia.org/wiki/Houston"
      }),
      htm(tags, "-based ", "span", { style: "font-style:italic;" }),
      htm(tags, "electronic music artist", "span", { style: "font-weight:400;" }),
      ", weaves sonic tapestries from the vibrant threads of ",
      htm(tags, [
        "Lo-Fi, chillwave, downtempo, jazz, dream pop, ambient, & electronica.",
        htm(tags, undefined, "br")
      ], "span", { style: "font-weight:400;font-style:italic" }),
      "Drawing from a rich palette of influences, Ev crafts immersive soundscapes that invite listeners to drift, dream, & vibe in the",
      Heart(tags, { class: "icon", style: "fill:#F00;stroke:#FFF;width:1em;height:1em" }),
      htm(tags, "of Texas", "span", {style: "font-weight:400"})
    ], "span", { class: "home-description" })
  ], "div", { class: "home-about" });
}
