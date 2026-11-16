import { htm } from "../../bits/utility.js";

export default function Payment(tags) {
  return htm(tags, undefined, "div", { id: "payment-form-root" });
}
