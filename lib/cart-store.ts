import { BOOKS, getBook, type Book } from "./books";

const STORAGE_KEY = "hmfh-cart-v1";
export const MAX_QTY = 99;

export type CartEntry = { id: string; qty: number };
export type CartLine = { book: Book; qty: number; subtotal: number };

const EMPTY: CartEntry[] = [];
const ORDER = new Map(BOOKS.map((book, index) => [book.id, index]));

/**
 * Sumber kebenaran keranjang ada di memori; localStorage cuma dipakai supaya
 * isi keranjang tidak hilang saat halaman di-refresh. Kalau localStorage
 * diblokir (mode privat), keranjang tetap jalan selama sesi berlangsung.
 */
let state: CartEntry[] | null = null;
const listeners = new Set<() => void>();

function sortByCatalog(entries: CartEntry[]): CartEntry[] {
  return [...entries].sort((a, b) => (ORDER.get(a.id) ?? 0) - (ORDER.get(b.id) ?? 0));
}

/** Buang data rusak, duplikat, atau buku yang sudah tidak ada di katalog. */
export function parseEntries(raw: string | null): CartEntry[] {
  if (!raw) return EMPTY;

  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return EMPTY;

    const seen = new Set<string>();
    const entries: CartEntry[] = [];

    for (const item of parsed) {
      if (typeof item !== "object" || item === null) continue;
      const { id, qty } = item as { id?: unknown; qty?: unknown };
      if (typeof id !== "string" || !getBook(id) || seen.has(id)) continue;

      const rawQty =
        typeof qty === "number" && Number.isFinite(qty) ? Math.floor(qty) : 1;
      seen.add(id);
      entries.push({ id, qty: Math.min(Math.max(rawQty, 1), MAX_QTY) });
    }

    return sortByCatalog(entries);
  } catch {
    return EMPTY;
  }
}

function load(): CartEntry[] {
  try {
    return parseEntries(window.localStorage.getItem(STORAGE_KEY));
  } catch {
    return EMPTY;
  }
}

function persist(entries: CartEntry[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  } catch {
    // Penyimpanan penuh atau diblokir: cukup abaikan, state memori tetap valid.
  }
}

function emit() {
  for (const listener of listeners) listener();
}

function setState(next: CartEntry[]) {
  state = next;
  persist(next);
  emit();
}

function current(): CartEntry[] {
  if (state === null) state = load();
  return state;
}

export function subscribe(listener: () => void): () => void {
  listeners.add(listener);

  // Sinkronkan keranjang antar tab.
  function onStorage(event: StorageEvent) {
    if (event.key !== null && event.key !== STORAGE_KEY) return;
    state = load();
    emit();
  }

  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

/** Referensinya stabil sampai ada perubahan, aman untuk useSyncExternalStore. */
export function getSnapshot(): CartEntry[] {
  return current();
}

/** Di server keranjang selalu kosong; isi asli dibaca setelah hydration. */
export function getServerSnapshot(): CartEntry[] {
  return EMPTY;
}

export function addItem(id: string) {
  if (!getBook(id)) return;
  const entries = current();
  if (entries.some((entry) => entry.id === id)) return;
  setState(sortByCatalog([...entries, { id, qty: 1 }]));
}

export function removeItem(id: string) {
  const entries = current();
  if (!entries.some((entry) => entry.id === id)) return;
  setState(entries.filter((entry) => entry.id !== id));
}

export function toggleItem(id: string) {
  if (!getBook(id)) return;
  if (current().some((entry) => entry.id === id)) removeItem(id);
  else addItem(id);
}

export function setItemQty(id: string, qty: number) {
  const entries = current();
  if (!entries.some((entry) => entry.id === id)) return;

  const safe = Number.isFinite(qty) ? Math.floor(qty) : 1;
  if (safe < 1) {
    setState(entries.filter((entry) => entry.id !== id));
    return;
  }

  const capped = Math.min(safe, MAX_QTY);
  setState(
    entries.map((entry) => (entry.id === id ? { ...entry, qty: capped } : entry)),
  );
}

export function clearCart() {
  if (current().length === 0) return;
  setState(EMPTY);
}

/** Ubah daftar id+qty jadi baris keranjang lengkap dengan data buku. */
export function toLines(entries: CartEntry[]): CartLine[] {
  return entries.flatMap((entry) => {
    const book = getBook(entry.id);
    if (!book) return [];
    return [{ book, qty: entry.qty, subtotal: book.price * entry.qty }];
  });
}
