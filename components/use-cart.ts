"use client";

import { useMemo, useSyncExternalStore } from "react";
import {
  addItem,
  clearCart,
  getServerSnapshot,
  getSnapshot,
  removeItem,
  setItemQty,
  subscribe,
  toggleItem,
  toLines,
  type CartLine,
} from "@/lib/cart-store";

export { MAX_QTY, type CartLine } from "@/lib/cart-store";

export function useCart() {
  const entries = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return useMemo(() => {
    const lines: CartLine[] = toLines(entries);
    const ids = new Set(lines.map((line) => line.book.id));

    return {
      lines,
      /** Total buku, sudah dikali kuantitas. */
      count: lines.reduce((sum, line) => sum + line.qty, 0),
      /** Jumlah judul berbeda di keranjang. */
      titleCount: lines.length,
      total: lines.reduce((sum, line) => sum + line.subtotal, 0),
      has: (id: string) => ids.has(id),
      qtyOf: (id: string) => lines.find((line) => line.book.id === id)?.qty ?? 0,
      add: addItem,
      remove: removeItem,
      toggle: toggleItem,
      setQty: setItemQty,
      clear: clearCart,
    };
  }, [entries]);
}
