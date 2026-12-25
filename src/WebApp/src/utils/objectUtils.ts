import { isEqual } from "lodash";

export function getDiffKeys<T extends object>(a: T, b: T): (keyof T)[] {
  return (Object.keys(a) as (keyof T)[]).filter((key) => {
    const valueA = a[key];
    const valueB = b[key];
    if (typeof valueA === "string" && typeof valueB === "string") {
      return !isEqual(valueA.trim(), valueB.trim());
    }
    return !isEqual(valueA, valueB);
  });
}
