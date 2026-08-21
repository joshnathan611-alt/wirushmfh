# Kalkulator Pesanan Buku — Wirausaha HMFH

Halaman satu-layar untuk disematkan di Google Forms pemesanan buku
Program Wirausaha HMFH (Kabinet Prakarsa, Batch 2).

Alur pemakainya: centang buku → atur jumlah → tekan **Salin Total** →
tempel angkanya di Google Forms.

## Menjalankan di lokal

```bash
npm install
npm run dev
```

Buka http://localhost:3000

Perintah lain:

```bash
npm run build   # build produksi
npm run lint    # eslint
```

## Struktur

| Berkas | Isi |
| --- | --- |
| `lib/books.ts` | Daftar 8 buku: judul, penulis, harga, cover |
| `lib/config.ts` | Nama program, rekening pembayaran, link Google Forms |
| `components/Calculator.tsx` | Seluruh tampilan & logika kalkulator |
| `app/page.tsx` | Header (logo), kalkulator, footer |
| `public/covers/` | Gambar cover buku |
| `public/logo.jpg` | Logo Kabinet Prakarsa |

## Mengubah isi

**Ganti harga / judul / penulis** — edit `lib/books.ts`.

**Tambah atau ganti cover** — simpan gambar di `public/covers/`, lalu isi
kolom `cover` pada buku terkait:

```ts
cover: "/covers/nama-file.jpg",
```

Buku tanpa `cover` otomatis menampilkan kotak bernomor. Saat ini buku
nomor 1 (Ilmu Negara) dan nomor 2 (Desain Konstitusi) belum ada covernya.

**Ganti rekening atau link form** — edit `lib/config.ts`.

## Catatan teknis

- Pilihan pembeli disimpan di `localStorage`, jadi tidak hilang saat
  halaman di-refresh atau saat pindah tab ke Google Forms lalu kembali.
  Data yang rusak atau menunjuk buku yang sudah dihapus akan diabaikan.
- Font Inter & Lora disimpan di `app/fonts/` dan dimuat lewat
  `next/font/local`, bukan `next/font/google`. Ini disengaja: mengunduh
  font saat build membuat build bergantung pada koneksi ke Google dan
  sempat menggagalkan build.
- `vercel.json` hanya berisi `{"framework": "nextjs"}`. Jangan menambahkan
  `outputDirectory` — mengisinya membuat Vercel memperlakukan hasil build
  sebagai situs statis, mematikan adapter Next.js, dan semua halaman
  jadi 404.

## Deploy

Push ke branch `main`; Vercel membangun dan merilis otomatis.

```bash
git push origin main
```
