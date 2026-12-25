import { isEqualWith } from "lodash";
import { normalize } from "./stringUtils";

export function isEqualIgnoringWhitespace(a: unknown, b: unknown) {
  return isEqualWith(a, b, (x, y) => {
    if (typeof x === "string" && typeof y === "string") {
      return normalize(x) === normalize(y);
    }
    return undefined; // fall back to default comparison
  });
}
