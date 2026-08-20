"use client";

import { SITE } from "@/lib/config";
import { useCart } from "./use-cart";

export default function Header({ onCartClick }: { onCartClick: () => void }) {
  const { count } = useCart();

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-navy-900/95 backdrop-blur supports-[backdrop-filter]:bg-navy-900/85">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3 sm:gap-4 sm:px-6 sm:py-4">
        <div
          aria-hidden
          className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-gold-400/60 font-serif text-sm font-bold tracking-tight text-gold-300 sm:flex"
        >
          HMFH
        </div>

        <div className="min-w-0 flex-1">
          <h1 className="truncate font-serif text-base font-bold text-white sm:text-xl">
            {SITE.title}
          </h1>
          <p className="mt-0.5 truncate text-[11px] text-slate-300 sm:text-xs">
            {SITE.subtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={onCartClick}
          aria-label={`Buka keranjang${count > 0 ? `, ${count} buku` : ""}`}
          className="relative shrink-0 cursor-pointer rounded-xl bg-gold-400 px-3 py-2.5 text-sm font-bold text-navy-950 transition hover:bg-gold-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-300 sm:px-4"
        >
          <span className="flex items-center gap-2">
            <CartIcon />
            <span className="hidden sm:inline">Keranjang</span>
          </span>

          {count > 0 && (
            <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent-600 px-1 text-[11px] font-bold text-white ring-2 ring-navy-900">
              {count}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}

function CartIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden
    >
      <path d="M3 3h2l.4 2M7 13h10l3-8H5.4M7 13 5.4 5M7 13l-2 5h13" />
      <circle cx="9" cy="20" r="1.5" />
      <circle cx="17" cy="20" r="1.5" />
    </svg>
  );
}
