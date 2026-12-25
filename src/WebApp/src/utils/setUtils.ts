export function intersection(
  a: ReadonlySet<number>,
  b: ReadonlySet<number>,
): Set<number> {
  return new Set([...a].filter((i) => b.has(i)));
}
