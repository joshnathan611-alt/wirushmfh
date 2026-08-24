"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { BOOKS, getBook } from "@/lib/books";
import { formatIDR } from "@/lib/format";
import { copyText } from "@/lib/clipboard";

const STORAGE_KEY = "hmfh-pesanan-v2";
const MAX_QTY = 99;

type Jumlah = Record<string, number>;

/** Baca localStorage, buang data rusak atau buku yang sudah tidak ada. */
function parseJumlah(raw: string | null): Jumlah {
  if (!raw) return {};
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null) return {};

    const hasil: Jumlah = {};
    for (const [id, nilai] of Object.entries(parsed as Record<string, unknown>)) {
      if (!getBook(id)) continue;
      if (typeof nilai !== "number" || !Number.isFinite(nilai)) continue;
      const n = Math.floor(nilai);
      if (n >= 1) hasil[id] = Math.min(n, MAX_QTY);
    }
    return hasil;
  } catch {
    return {};
  }
}

export default function Calculator() {
  const [jumlah, setJumlah] = useState<Jumlah>({});
  const [hydrated, setHydrated] = useState(false);
  const [status, setStatus] = useState<"idle" | "total" | "rincian" | "gagal">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Sengaja dibaca setelah mount, bukan saat render: server tidak punya
  // localStorage, jadi kalau dibaca lebih awal HTML server dan browser beda
  // dan React melempar hydration error. Satu render tambahan di awal itu wajar.
  useEffect(() => {
    /* eslint-disable react-hooks/set-state-in-effect */
    setJumlah(parseJumlah(window.localStorage.getItem(STORAGE_KEY)));
    setHydrated(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(jumlah));
    } catch {
      // localStorage diblokir (mode privat) - kalkulator tetap jalan untuk sesi ini.
    }
  }, [jumlah, hydrated]);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  function toggle(id: string) {
    setJumlah((prev) => {
      const next = { ...prev };
      if (next[id]) delete next[id];
      else next[id] = 1;
      return next;
    });
  }

  function ubahJumlah(id: string, nilai: number) {
    setJumlah((prev) => {
      const next = { ...prev };
      if (nilai < 1) delete next[id];
      else next[id] = Math.min(nilai, MAX_QTY);
      return next;
    });
  }

  const dipilih = BOOKS.filter((book) => (jumlah[book.id] ?? 0) > 0);
  const totalBuku = dipilih.reduce((sum, book) => sum + jumlah[book.id], 0);
  const total = dipilih.reduce((sum, book) => sum + book.price * jumlah[book.id], 0);
  const totalTeks = formatIDR(total);

  function tandai(hasil: boolean, jenis: "total" | "rincian") {
    setStatus(hasil ? jenis : "gagal");
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus("idle"), 2500);
  }

  async function salinTotal() {
    tandai(await copyText(totalTeks), "total");
  }

  async function salinRincian() {
    const teks = [
      // Penulis ikut disebut supaya buku berjudul sama tetap bisa dibedakan
      // oleh penerima pesanan.
      ...dipilih.map(
        (book) =>
          `${book.title} (${book.author}) - ${jumlah[book.id]}x - ${formatIDR(
            book.price * jumlah[book.id],
          )}`,
      ),
      `TOTAL: ${totalTeks}`,
    ].join("\n");
    tandai(await copyText(teks), "rincian");
  }

  return (
    <>
      <ul className="space-y-2.5">
        {BOOKS.map((book) => {
          const n = jumlah[book.id] ?? 0;
          const dipakai = n > 0;

          return (
            <li
              key={book.id}
              className={`overflow-hidden rounded-2xl border bg-white transition ${
                dipakai
                  ? "border-gold-500 shadow-sm ring-1 ring-gold-500/40"
                  : "border-cream-200"
              }`}
            >
              <label className="flex cursor-pointer items-start gap-3 p-3">
                <input
                  type="checkbox"
                  checked={dipakai}
                  onChange={() => toggle(book.id)}
                  aria-label={`${book.title} - ${formatIDR(book.price)}`}
                  className="sr-only"
                />

                <span
                  aria-hidden
                  className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 transition ${
                    dipakai
                      ? "border-gold-500 bg-gold-500 text-white"
                      : "border-cream-200 bg-white"
                  }`}
                >
                  {dipakai && (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5">
                      <path d="m5 13 4 4L19 7" />
                    </svg>
                  )}
                </span>

                {book.cover ? (
                  <Image
                    src={book.cover}
                    alt=""
                    width={48}
                    height={68}
                    className="h-[68px] w-12 shrink-0 rounded-md object-cover"
                  />
                ) : (
                  <span
                    aria-hidden
                    className="flex h-[68px] w-12 shrink-0 items-center justify-center rounded-md bg-cream-100 font-serif text-lg font-bold text-gold-600"
                  >
                    {book.no}
                  </span>
                )}

                <span className="min-w-0 flex-1">
                  <span className="block font-serif text-[15px] font-bold leading-snug text-ink-900">
                    {book.no}. {book.shortTitle ?? book.title}
                  </span>
                  <span className="mt-0.5 block line-clamp-2 text-xs leading-snug text-ink-700">
                    {book.author}
                  </span>
                  <span className="mt-1 block text-base font-extrabold text-flame-600">
                    {formatIDR(book.price)}
                  </span>
                </span>
              </label>

              {dipakai && (
                <div className="flex items-center justify-between gap-3 border-t border-cream-100 bg-cream-50 px-3 py-2">
                  <div className="flex items-center gap-1 rounded-lg border border-cream-200 bg-white">
                    <button
                      type="button"
                      onClick={() => ubahJumlah(book.id, n - 1)}
                      aria-label={`Kurangi jumlah ${book.title}`}
                      className="cursor-pointer px-3 py-1 text-lg leading-none text-ink-900 transition hover:bg-cream-100"
                    >
                      &minus;
                    </button>
                    <span className="min-w-8 text-center text-sm font-bold" aria-live="polite">
                      {n}
                    </span>
                    <button
                      type="button"
                      onClick={() => ubahJumlah(book.id, n + 1)}
                      disabled={n >= MAX_QTY}
                      aria-label={`Tambah jumlah ${book.title}`}
                      className="cursor-pointer px-3 py-1 text-lg leading-none text-ink-900 transition hover:bg-cream-100 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      +
                    </button>
                  </div>

                  <span className="text-sm font-bold text-ink-900">
                    {formatIDR(book.price * n)}
                  </span>
                </div>
              )}
            </li>
          );
        })}
      </ul>

      {hydrated && totalBuku > 0 && (
        <button
          type="button"
          onClick={() => setJumlah({})}
          className="mt-4 w-full cursor-pointer rounded-xl py-2 text-xs font-semibold text-ink-700 underline underline-offset-4 transition hover:text-flame-600"
        >
          Kosongkan pilihan
        </button>
      )}

      {/* Bar total menempel di bawah layar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-cream-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-xl items-center gap-3 px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <div className="min-w-0 flex-1">
            <p className="text-[11px] text-ink-700">
              {hydrated && totalBuku > 0
                ? `${totalBuku} buku dipilih`
                : "Belum ada buku dipilih"}
            </p>
            <p className="truncate font-serif text-2xl font-extrabold leading-tight text-flame-600">
              {hydrated ? totalTeks : formatIDR(0)}
            </p>
            {hydrated && totalBuku > 0 && (
              <button
                type="button"
                onClick={salinRincian}
                className="mt-0.5 cursor-pointer text-[11px] font-semibold text-ink-700 underline underline-offset-2 transition hover:text-gold-600"
              >
                {status === "rincian" ? "Rincian tersalin!" : "Salin rincian buku"}
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={salinTotal}
            disabled={!hydrated || totalBuku === 0}
            className={`shrink-0 cursor-pointer rounded-xl px-5 py-3.5 text-sm font-bold text-white shadow-sm transition disabled:cursor-not-allowed disabled:bg-cream-200 disabled:text-ink-700 ${
              status === "total"
                ? "bg-emerald-600"
                : status === "gagal"
                  ? "bg-flame-700"
                  : "bg-flame-600 hover:bg-flame-700"
            }`}
          >
            {status === "total"
              ? "Tersalin!"
              : status === "gagal"
                ? "Salin manual"
                : "Salin Total"}
          </button>
        </div>
      </div>
    </>
  );
}
