/** Hanya bilangan bulat desimal; jangan potong desimal atau notasi eksponen. */
export function wholeNumber(value: string): number | null {
  const text = value.trim();
  if (!/^\d+$/.test(text)) return null;
  const n = Number(text);
  return Number.isSafeInteger(n) ? n : null;
}
