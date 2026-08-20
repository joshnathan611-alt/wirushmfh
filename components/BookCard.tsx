"use client";

import type { Book } from "@/lib/books";
import { formatIDR } from "@/lib/format";
import { useCart } from "./use-cart";
import BookCover from "./BookCover";

export default function BookCard({ book }: { book: Book }) {
  const { has, toggle } = useCart();
  const selected = has(book.id);

  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-2xl border bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-xl ${
        selected ? "border-gold-400 ring-2 ring-gold-400/60" : "border-slate-200"
      }`}
    >
      <div className="relative">
        <BookCover book={book} className="aspect-[3/4] w-full" />

        <span className="absolute left-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-white/95 text-xs font-bold text-navy-900 shadow-sm">
          {book.no}
        </span>

        {selected && (
          <span className="absolute right-3 top-3 rounded-full bg-gold-400 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-navy-950 shadow-sm">
            Dipilih
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-1.5 p-3 sm:gap-2 sm:p-4">
        <span className="w-fit rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-600">
          {book.category}
        </span>

        <h3 className="font-serif text-sm leading-snug font-bold text-navy-900 sm:text-base">
          {book.title}
        </h3>

        <p className="text-xs leading-snug text-slate-500 sm:text-sm">{book.author}</p>

        <div className="mt-auto pt-2 sm:pt-3">
          <p className="text-lg font-extrabold tracking-tight text-accent-600 sm:text-xl">
            {formatIDR(book.price)}
          </p>

          <button
            type="button"
            onClick={() => toggle(book.id)}
            aria-pressed={selected}
            className={`mt-2.5 w-full cursor-pointer rounded-xl px-3 py-2 text-xs font-semibold transition sm:mt-3 sm:px-4 sm:py-2.5 sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-700 ${
              selected
                ? "border border-red-200 bg-red-50 text-red-700 hover:bg-red-100"
                : "bg-navy-800 text-white hover:bg-navy-700 active:bg-navy-900"
            }`}
          >
            {selected ? (
              <>
                <span className="sm:hidden">Hapus</span>
                <span className="hidden sm:inline">Hapus dari Keranjang</span>
              </>
            ) : (
              "Pilih Buku"
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
