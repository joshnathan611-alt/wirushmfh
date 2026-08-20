"use client";

import { formatIDR } from "@/lib/format";
import { MAX_QTY, useCart } from "./use-cart";
import BookCover from "./BookCover";
import { useDialog } from "./use-dialog";

type Props = {
  open: boolean;
  onClose: () => void;
  onCheckout: () => void;
};

export default function CartDrawer({ open, onClose, onCheckout }: Props) {
  const { lines, count, titleCount, total, setQty, remove, clear } = useCart();
  const panelRef = useDialog<HTMLDivElement>(open, onClose);
  const isEmpty = lines.length === 0;

  return (
    <div
      className={`fixed inset-0 z-50 ${open ? "" : "pointer-events-none"}`}
      aria-hidden={!open}
    >
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-navy-950/60 transition-opacity duration-300 ${
          open ? "opacity-100" : "opacity-0"
        }`}
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Keranjang belanja"
        tabIndex={-1}
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-slate-50 shadow-2xl transition-transform duration-300 ease-out focus:outline-none ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-slate-200 bg-navy-900 px-4 py-4 text-white sm:px-5">
          <div>
            <h2 className="font-serif text-lg font-bold">Keranjang Belanja</h2>
            <p className="text-xs text-slate-300">
              {count} buku - {titleCount} judul
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup keranjang"
            className="cursor-pointer rounded-lg p-2 text-slate-300 transition hover:bg-white/10 hover:text-white"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="h-5 w-5" aria-hidden>
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto overscroll-contain px-4 py-4 sm:px-5">
          {isEmpty ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 px-6 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-200 text-slate-500">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7" aria-hidden>
                  <path d="M3 3h2l.4 2M7 13h10l3-8H5.4M7 13 5.4 5M7 13l-2 5h13" />
                  <circle cx="9" cy="20" r="1.5" />
                  <circle cx="17" cy="20" r="1.5" />
                </svg>
              </div>
              <p className="font-serif text-lg font-semibold text-navy-900">
                Keranjang masih kosong
              </p>
              <p className="text-sm text-slate-500">
                Pilih buku di katalog, lalu totalnya dihitung otomatis di sini.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-2 cursor-pointer rounded-xl bg-navy-800 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-navy-700"
              >
                Lihat Katalog
              </button>
            </div>
          ) : (
            <ul className="space-y-3">
              {lines.map((line) => (
                <li
                  key={line.book.id}
                  className="flex gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-sm"
                >
                  <BookCover
                    book={line.book}
                    size="thumb"
                    className="h-24 w-[4.5rem] shrink-0 rounded-md"
                  />

                  <div className="flex min-w-0 flex-1 flex-col">
                    <h3 className="line-clamp-2 font-serif text-sm font-bold leading-snug text-navy-900">
                      {line.book.title}
                    </h3>
                    <p className="mt-0.5 line-clamp-1 text-xs text-slate-500">
                      {line.book.author}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {formatIDR(line.book.price)} / buku
                    </p>

                    <div className="mt-auto flex items-center justify-between gap-2 pt-2">
                      <div className="flex items-center rounded-lg border border-slate-300 bg-white">
                        <button
                          type="button"
                          onClick={() => setQty(line.book.id, line.qty - 1)}
                          aria-label={`Kurangi jumlah ${line.book.title}`}
                          className="cursor-pointer px-2.5 py-1 text-base leading-none text-navy-800 transition hover:bg-slate-100"
                        >
                          &minus;
                        </button>
                        <span
                          aria-live="polite"
                          className="min-w-8 px-1 text-center text-sm font-semibold text-navy-900"
                        >
                          {line.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => setQty(line.book.id, line.qty + 1)}
                          disabled={line.qty >= MAX_QTY}
                          aria-label={`Tambah jumlah ${line.book.title}`}
                          className="cursor-pointer px-2.5 py-1 text-base leading-none text-navy-800 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          +
                        </button>
                      </div>

                      <p className="text-sm font-extrabold text-accent-600">
                        {formatIDR(line.subtotal)}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => remove(line.book.id)}
                    aria-label={`Hapus ${line.book.title} dari keranjang`}
                    className="h-fit cursor-pointer rounded-lg p-1.5 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden>
                      <path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" />
                    </svg>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {!isEmpty && (
          <div className="border-t border-slate-200 bg-white px-4 py-4 sm:px-5">
            <dl className="space-y-1.5 text-sm">
              <div className="flex justify-between text-slate-600">
                <dt>Jumlah buku</dt>
                <dd>{count} buku</dd>
              </div>
              <div className="flex justify-between text-slate-600">
                <dt>Subtotal</dt>
                <dd>{formatIDR(total)}</dd>
              </div>
              <div className="flex items-center justify-between border-t border-dashed border-slate-200 pt-2">
                <dt className="font-serif text-base font-bold text-navy-900">
                  Total Harga
                </dt>
                <dd className="text-xl font-extrabold tracking-tight text-accent-600">
                  {formatIDR(total)}
                </dd>
              </div>
            </dl>

            <p className="mt-2 text-[11px] leading-snug text-slate-400">
              Harga belum termasuk ongkos kirim. Detail pengambilan/pengiriman
              diisi di Google Forms.
            </p>

            <button
              type="button"
              onClick={onCheckout}
              className="mt-3 w-full cursor-pointer rounded-xl bg-accent-600 px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-accent-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-600"
            >
              Lanjut ke Pemesanan
            </button>

            <button
              type="button"
              onClick={() => {
                if (window.confirm("Kosongkan semua buku di keranjang?")) clear();
              }}
              className="mt-2 w-full cursor-pointer rounded-xl px-4 py-2 text-xs font-semibold text-slate-500 transition hover:bg-slate-100 hover:text-red-600"
            >
              Kosongkan Keranjang
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
