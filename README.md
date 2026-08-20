# Wirausaha HMFH - E-Catalog Buku Hukum

E-catalog dan keranjang belanja untuk penjualan buku hukum Program Wirausaha
HMFH Batch 2. Pembeli memilih buku, total harga dihitung otomatis, lalu
pemesanan diselesaikan lewat Google Forms.

Dibuat dengan **Next.js 16 (App Router) + TypeScript + Tailwind CSS v4**, tanpa
database dan tanpa environment variable, jadi bisa langsung di-deploy ke Vercel.

## Fitur

- **Katalog 8 buku** dengan nomor urut, cover, judul, penulis, dan harga.
- **Pencarian & filter kategori** (judul, penulis, atau kategori).
- **Keranjang belanja**: tombol "Pilih Buku" berubah jadi "Hapus", ada penghitung
  di header, atur jumlah per judul, dan total harga diperbarui real-time.
- **Keranjang tersimpan di `localStorage`** sehingga tidak hilang saat halaman
  di-refresh, dan otomatis sinkron kalau situs dibuka di lebih dari satu tab.
- **Halaman checkout** berisi ringkasan pesanan, instruksi transfer, tombol salin
  (nomor rekening / total / ringkasan), dan tombol besar menuju Google Forms.
- **Responsif** dari layar HP sampai desktop, termasuk bar keranjang yang menempel
  di bawah layar HP.

## Menjalankan di komputer sendiri

```bash
npm install
```

```bash
npm run dev
```

Buka <http://localhost:3000>.

Perintah lain:

```bash
npm run build
```

```bash
npm run lint
```

## Deploy ke Vercel

1. Push repositori ini ke GitHub/GitLab/Bitbucket.
2. Buka [vercel.com/new](https://vercel.com/new), pilih repositori tersebut.
3. Biarkan semua pengaturan default (Vercel otomatis mengenali Next.js), lalu
   klik **Deploy**. Tidak ada environment variable yang perlu diisi.

Setiap push berikutnya ke branch utama akan otomatis ter-deploy.

## Cara mengubah isi situs

### Data buku

Semua buku ada di [`lib/books.ts`](lib/books.ts). Satu buku satu objek:

```ts
{
  no: 1,                                   // nomor urut di katalog
  id: "ilmu-negara",                       // harus unik, dipakai kunci keranjang
  title: "Ilmu Negara",                    // judul lengkap di kartu & ringkasan
  coverTitle: "Ilmu Negara",               // judul ringkas di cover
  author: "Prof. Dr. Bintan R. Saragih, S.H.",
  price: 162000,                           // angka polos, tanpa titik/Rp
  category: "Hukum Tata Negara",           // harus salah satu dari CATEGORIES
  accent: ["#12305b", "#0a1a33"],          // gradasi cover [dari, ke]
}
```

> Kalau `id` sebuah buku diubah atau bukunya dihapus, entri lama di keranjang
> pembeli otomatis diabaikan — tidak akan bikin error.

### Cover buku asli

Cover saat ini digambar otomatis (gradasi + judul). Untuk memakai foto asli:

1. Simpan gambarnya di `public/covers/`, misalnya `public/covers/ilmu-negara.jpg`.
2. Tambahkan `coverUrl: "/covers/ilmu-negara.jpg"` pada buku tersebut di
   `lib/books.ts`.

### Rekening, judul situs, dan link Google Forms

Semuanya ada di [`lib/config.ts`](lib/config.ts): `SITE`, `PAYMENT`, dan
`GOOGLE_FORM_URL`.

### (Opsional) Google Forms terisi otomatis

Secara default tombol checkout membuka Google Forms di tab baru dan menyalin
ringkasan pesanan ke clipboard, supaya pembeli tinggal menempelnya.

Kalau mau kolom form terisi sendiri:

1. Buka Google Forms → menu titik tiga → **Get pre-filled link**.
2. Isi contoh jawaban untuk kolom "daftar buku" dan "total", lalu **Get link**.
3. Dari URL yang muncul, salin ID `entry.1234567890` masing-masing kolom.
4. Isi ke `FORM_PREFILL` di `lib/config.ts`:

```ts
export const FORM_PREFILL: { total?: string; items?: string } = {
  total: "entry.1234567890",
  items: "entry.9876543210",
};
```

Catatan: form ini meminta login Google, jadi ID kolomnya hanya bisa diambil oleh
pemilik form.

## Struktur proyek

```
app/
  layout.tsx        # font, metadata, kerangka halaman
  page.tsx          # halaman utama
  globals.css       # token warna (navy/gold/accent) + Tailwind
components/
  StoreShell.tsx    # menyatukan header, katalog, keranjang, checkout
  Catalog.tsx       # pencarian, filter kategori, grid buku
  BookCard.tsx      # kartu buku + tombol pilih/hapus
  BookCover.tsx     # cover generatif atau gambar dari public/
  CartDrawer.tsx    # panel keranjang + total
  CheckoutModal.tsx # ringkasan pesanan, info transfer, tombol ke Google Forms
  use-cart.ts       # hook keranjang (useSyncExternalStore)
lib/
  books.ts          # data 8 buku
  config.ts         # judul situs, rekening, link Google Forms
  cart-store.ts     # state keranjang + penyimpanan localStorage
  order.ts          # teks ringkasan pesanan untuk disalin
```
# Deploy test
# Deploy test
# Deploy test
# test
# test
# test
# Updated
