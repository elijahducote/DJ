import { htm } from "../../bits/utility.js";

export default function Subscribe(tags) {
  return htm(tags, undefined, "div", { id: "subscribe-form-root" });
}
