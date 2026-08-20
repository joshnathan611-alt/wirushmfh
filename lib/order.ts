import type { CartLine } from "@/lib/cart-store";
import { PAYMENT, SITE } from "./config";
import { formatIDR } from "./format";

/** Daftar buku dalam satu baris, dipakai untuk prefill Google Forms. */
export function buildItemsText(lines: CartLine[]): string {
  return lines
    .map((line) => `${line.book.title} (${line.qty}x)`)
    .join("; ");
}

/** Teks ringkasan yang bisa disalin lalu ditempel ke Google Forms. */
export function buildOrderSummary(lines: CartLine[], total: number): string {
  const items = lines.map(
    (line, index) =>
      `${index + 1}. ${line.book.title} - ${line.qty}x ${formatIDR(
        line.book.price,
      )} = ${formatIDR(line.subtotal)}`,
  );
  const count = lines.reduce((sum, line) => sum + line.qty, 0);

  return [
    `Pesanan Buku - ${SITE.shortTitle} (${SITE.subtitle})`,
    "",
    ...items,
    "",
    `Jumlah: ${count} buku (${lines.length} judul)`,
    `TOTAL: ${formatIDR(total)}`,
    "",
    `Transfer ke ${PAYMENT.bank} ${PAYMENT.accountNumber} a.n. ${PAYMENT.accountName}`,
  ].join("\n");
}
