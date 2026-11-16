import { htm } from "../../bits/utility.js";

export default function Requests(tags) {
  return htm(tags, undefined, "div", { id: "request-form-root" });
}
