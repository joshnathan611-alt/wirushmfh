export const SITE = {
  title: "Wirausaha HMFH - E-Catalog Buku Hukum",
  shortTitle: "Wirausaha HMFH",
  subtitle:
    "Batch 2 - Koleksi Buku Hukum Pilihan dengan Harga Terjangkau",
  description:
    "E-catalog dan keranjang belanja buku hukum Program Wirausaha HMFH Batch 2. Pilih buku, hitung total otomatis, lalu lanjutkan pemesanan lewat Google Forms.",
} as const;

export const PAYMENT = {
  bank: "BLU",
  accountNumber: "002028618734",
  accountName: "Joshua Nathan",
} as const;

export const GOOGLE_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSdu6dbhGHdWSoL31GElqZHpF0B0u80Fx1S0LT-ia0-fmVmq9Q/viewform";

/**
 * Opsional: kalau mau Google Forms terisi otomatis, buka form -> menu titik tiga
 * -> "Get pre-filled link", isi contoh jawabannya, lalu salin ID `entry.xxxxxxx`
 * dari URL yang dihasilkan ke bawah ini. Kalau dibiarkan kosong, tombol checkout
 * tetap membuka form seperti biasa dan ringkasan pesanan disalin ke clipboard.
 */
export const FORM_PREFILL: { total?: string; items?: string } = {
  total: undefined,
  items: undefined,
};

/** URL Google Forms, lengkap dengan prefill kalau entry ID sudah diisi. */
export function buildFormUrl(items: string, total: string): string {
  const params = new URLSearchParams();
  if (FORM_PREFILL.items) params.set(FORM_PREFILL.items, items);
  if (FORM_PREFILL.total) params.set(FORM_PREFILL.total, total);
  if ([...params.keys()].length === 0) return GOOGLE_FORM_URL;
  params.set("usp", "pp_url");
  return `${GOOGLE_FORM_URL}?${params.toString()}`;
}
