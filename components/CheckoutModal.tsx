"use client";

import { useState } from "react";
import { buildFormUrl, PAYMENT } from "@/lib/config";
import { formatIDR } from "@/lib/format";
import { buildItemsText, buildOrderSummary } from "@/lib/order";
import { copyText } from "@/lib/clipboard";
import CopyButton from "./CopyButton";
import { useCart } from "./use-cart";
import { useDialog } from "./use-dialog";

/** Dipasang hanya saat dibuka, supaya state-nya bersih tiap kali dibuka lagi. */
type Props = {
  onClose: () => void;
};

export default function CheckoutModal({ onClose }: Props) {
  const { lines, count, total } = useCart();
  const panelRef = useDialog<HTMLDivElement>(true, onClose);
  const [copiedOnSubmit, setCopiedOnSubmit] = useState(false);

  const totalText = formatIDR(total);
  const summary = buildOrderSummary(lines, total);
  const formUrl = buildFormUrl(buildItemsText(lines), totalText);

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center">
      <div onClick={onClose} className="absolute inset-0 bg-navy-950/70 backdrop-blur-sm" />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="checkout-title"
        tabIndex={-1}
        className="relative flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-t-2xl bg-white shadow-2xl focus:outline-none sm:rounded-2xl"
      >
        <div className="flex items-start justify-between gap-3 border-b border-slate-200 px-5 py-4">
          <div>
            <h2 id="checkout-title" className="font-serif text-lg font-bold text-navy-900">
              Ringkasan Pesanan
            </h2>
            <p className="text-xs text-slate-500">
              Periksa pesananmu sebelum lanjut ke formulir.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup ringkasan"
            className="cursor-pointer rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-navy-900"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="h-5 w-5" aria-hidden>
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-4">
          {lines.length === 0 ? (
            <p className="py-8 text-center text-sm text-slate-500">
              Keranjang kosong. Tutup jendela ini dan pilih buku dulu.
            </p>
          ) : (
            <>
              <ul className="divide-y divide-slate-100">
                {lines.map((line, index) => (
                  <li key={line.book.id} className="flex gap-3 py-2.5">
                    <span className="w-4 shrink-0 text-sm text-slate-400">
                      {index + 1}.
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold leading-snug text-navy-900">
                        {line.book.title}
                      </p>
                      <p className="text-xs text-slate-500">
                        {line.qty} x {formatIDR(line.book.price)}
                      </p>
                    </div>
                    <p className="shrink-0 text-sm font-bold text-navy-900">
                      {formatIDR(line.subtotal)}
                    </p>
                  </li>
                ))}
              </ul>

              <div className="mt-3 flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3">
                <div>
                  <p className="font-serif text-base font-bold text-navy-900">
                    Total Harga
                  </p>
                  <p className="text-xs text-slate-500">{count} buku</p>
                </div>
                <p className="text-2xl font-extrabold tracking-tight text-accent-600">
                  {totalText}
                </p>
              </div>

              <div className="mt-4 rounded-xl border border-gold-400/40 bg-navy-900 p-4 text-white">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-300">
                  Informasi Pembayaran
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-200">
                  Transfer ke rekening{" "}
                  <span className="font-bold text-white">{PAYMENT.bank}</span>{" "}
                  <span className="font-mono font-bold text-white">
                    {PAYMENT.accountNumber}
                  </span>{" "}
                  a.n.{" "}
                  <span className="font-bold text-white">{PAYMENT.accountName}</span>{" "}
                  sebesar{" "}
                  <span className="font-bold text-gold-300">{totalText}</span>
                </p>

                <div className="mt-3 flex flex-wrap gap-2">
                  <CopyButton
                    value={PAYMENT.accountNumber}
                    label="Salin No. Rekening"
                    className="bg-white/15 hover:bg-white/25"
                  />
                  <CopyButton
                    value={totalText}
                    label="Salin Total"
                    className="bg-white/15 hover:bg-white/25"
                  />
                  <CopyButton
                    value={summary}
                    label="Salin Ringkasan"
                    className="bg-white/15 hover:bg-white/25"
                  />
                </div>
              </div>

              <ol className="mt-4 space-y-2 text-xs leading-relaxed text-slate-600">
                <li className="flex gap-2">
                  <Step n={1} />
                  <span>Transfer sesuai total di atas dan simpan bukti transfernya.</span>
                </li>
                <li className="flex gap-2">
                  <Step n={2} />
                  <span>
                    Klik tombol di bawah untuk membuka Google Forms (tab baru).
                    Ringkasan pesanan otomatis disalin ke clipboard, tinggal tempel
                    di kolom daftar buku.
                  </span>
                </li>
                <li className="flex gap-2">
                  <Step n={3} />
                  <span>
                    Isi data diri, tempel ringkasan, unggah bukti transfer, lalu kirim.
                  </span>
                </li>
              </ol>
            </>
          )}
        </div>

        {lines.length > 0 && (
          <div className="border-t border-slate-200 bg-white px-5 py-4">
            <a
              href={formUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                void copyText(summary).then((ok) => setCopiedOnSubmit(ok));
              }}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-accent-600 px-4 py-3.5 text-center text-sm font-bold text-white shadow-sm transition hover:bg-accent-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-600"
            >
              Klik di sini untuk melanjutkan pemesanan
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden>
                <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
              </svg>
            </a>

            <p className="mt-2 text-center text-[11px] text-slate-500" aria-live="polite">
              {copiedOnSubmit
                ? "Ringkasan pesanan sudah disalin. Tempel (Ctrl/Cmd + V) di Google Forms."
                : "Formulir terbuka di tab baru dan meminta login Google."}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

function Step({ n }: { n: number }) {
  return (
    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-navy-800 text-[10px] font-bold text-white">
      {n}
    </span>
  );
}
