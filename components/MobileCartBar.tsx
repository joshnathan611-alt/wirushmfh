"use client";

import { formatIDR } from "@/lib/format";
import { useCart } from "./use-cart";

export default function MobileCartBar({ onOpen }: { onOpen: () => void }) {
  const { count, total } = useCart();

  if (count === 0) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white/95 px-4 py-3 shadow-[0_-4px_16px_rgba(15,23,42,0.08)] backdrop-blur sm:hidden">
      <div className="flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-[11px] text-slate-500">{count} buku dipilih</p>
          <p className="truncate text-lg font-extrabold tracking-tight text-accent-600">
            {formatIDR(total)}
          </p>
        </div>
        <button
          type="button"
          onClick={onOpen}
          className="shrink-0 cursor-pointer rounded-xl bg-navy-800 px-5 py-3 text-sm font-bold text-white transition hover:bg-navy-700"
        >
          Lihat Keranjang
        </button>
      </div>
    </div>
  );
}
