/**
 * Format rupiah tanpa `Intl` supaya hasil di server dan di browser
 * selalu identik (menghindari hydration mismatch di Next.js).
 */
export function formatIDR(value: number): string {
  const safe = Number.isFinite(value) ? Math.round(value) : 0;
  const digits = Math.abs(safe).toString();
  let out = "";
  for (let i = 0; i < digits.length; i += 1) {
    if (i > 0 && (digits.length - i) % 3 === 0) out += ".";
    out += digits[i];
  }
  return `${safe < 0 ? "-" : ""}Rp${out}`;
}
