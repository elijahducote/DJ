import { htm } from "../../bits/utility.js";

export default function Booking(tags) {
  return htm(tags, undefined, "div", { id: "booking-form-root" });
}
