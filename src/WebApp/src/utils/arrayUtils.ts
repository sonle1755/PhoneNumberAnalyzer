export function not(a: readonly number[], b: readonly number[]) {
  return a.filter((value) => !b.includes(value));
}

export function intersection(a: readonly number[], b: readonly number[]) {
  return a.filter((value) => b.includes(value));
}

export function generateNumberRange(a: number, b: number) {
  const step = Math.sign(b - a);
  return Array.from({ length: Math.abs(b - a) + 1 }, (_, i) => a + i * step);
}
