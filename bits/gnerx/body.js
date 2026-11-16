import { htm } from "../utility.js";
import Interface, { Content } from "../layout/interface.js";

export default function Body(tags, cfg, content) {
  const ui = Interface(tags, cfg);

  return htm(tags, [
    ui.top,
    ui.nav,
    ui.pdf,
    Content(tags, content, cfg),
    ui.defs
  ], "body");
}
