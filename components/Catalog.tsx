"use client";

import { useMemo, useState } from "react";
import { BOOKS, CATEGORIES, type Category } from "@/lib/books";
import BookCard from "./BookCard";

type Filter = Category | "Semua";

export default function Catalog() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("Semua");

  const books = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    return BOOKS.filter((book) => {
      const matchCategory = filter === "Semua" || book.category === filter;
      const matchKeyword =
        keyword === "" ||
        book.title.toLowerCase().includes(keyword) ||
        book.author.toLowerCase().includes(keyword) ||
        book.category.toLowerCase().includes(keyword);
      return matchCategory && matchKeyword;
    });
  }, [query, filter]);

  const filters: Filter[] = ["Semua", ...CATEGORIES];

  return (
    <section id="katalog" className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
      <div className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-serif text-xl font-bold text-navy-900 sm:text-2xl">
            Katalog Buku
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            {books.length} dari {BOOKS.length} buku ditampilkan
          </p>
        </div>

        <div className="relative w-full sm:max-w-xs">
          <SearchIcon />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Cari judul atau penulis..."
            aria-label="Cari buku"
            className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-3 text-sm text-navy-900 placeholder:text-slate-400 focus:border-navy-700 focus:outline-none focus:ring-2 focus:ring-navy-700/20"
          />
        </div>
      </div>

      <div className="-mx-4 mb-6 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
        {filters.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setFilter(item)}
            aria-pressed={filter === item}
            className={`shrink-0 cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
              filter === item
                ? "border-navy-800 bg-navy-800 text-white"
                : "border-slate-300 bg-white text-slate-600 hover:border-navy-700 hover:text-navy-800"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {books.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
          <p className="font-serif text-lg font-semibold text-navy-900">
            Buku tidak ditemukan
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Coba kata kunci lain atau pilih kategori &ldquo;Semua&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setFilter("Semua");
            }}
            className="mt-4 cursor-pointer rounded-xl bg-navy-800 px-4 py-2 text-sm font-semibold text-white transition hover:bg-navy-700"
          >
            Reset pencarian
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 xl:grid-cols-4">
          {books.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      )}
    </section>
  );
}

function SearchIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
      aria-hidden
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}
