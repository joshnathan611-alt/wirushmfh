export type Book = {
  /** Nomor urut yang tampil di katalog (1-8). */
  no: number;
  id: string;
  title: string;
  /** Judul ringkas untuk cover & keranjang. */
  coverTitle: string;
  author: string;
  price: number;
  category: Category;
  /** Warna gradasi cover generatif: [dari, ke]. */
  accent: [string, string];
  /**
   * Opsional. Isi dengan path gambar di folder `public/`,
   * contoh: "/covers/ilmu-negara.jpg". Kalau kosong, cover
   * gradasi otomatis yang dipakai.
   */
  coverUrl?: string;
};

export const CATEGORIES = [
  "Hukum Tata Negara",
  "Pengantar & Teori",
  "Hukum Pidana",
  "Hukum Perdata",
] as const;

export type Category = (typeof CATEGORIES)[number];

export const BOOKS: Book[] = [
  {
    no: 1,
    id: "ilmu-negara",
    title: "Ilmu Negara",
    coverTitle: "Ilmu Negara",
    author: "Prof. Dr. Bintan R. Saragih, S.H.",
    price: 162000,
    category: "Hukum Tata Negara",
    accent: ["#12305b", "#0a1a33"],
  },
  {
    no: 2,
    id: "desain-konstitusi-keseimbangan-bermartabat",
    title:
      "Desain Konstitusi Keseimbangan Bermartabat: Rekonstruksi Pengaturan Politik Identitas dalam Pemilihan Kepala Pemerintah Daerah",
    coverTitle: "Desain Konstitusi Keseimbangan Bermartabat",
    author: "Dr. Dwi Putra Nugraha, S.H., M.H.",
    price: 155000,
    category: "Hukum Tata Negara",
    accent: ["#1d3f6e", "#0c2140"],
  },
  {
    no: 3,
    id: "pengantar-hukum-indonesia",
    title: "Pengantar Hukum Indonesia",
    coverTitle: "Pengantar Hukum Indonesia",
    author: "Catherine Susantio, dkk.",
    price: 115000,
    category: "Pengantar & Teori",
    accent: ["#1c4c4a", "#0b2726"],
  },
  {
    no: 4,
    id: "filsafat-teori-ilmu-hukum",
    title: "Filsafat, Teori, & Ilmu Hukum",
    coverTitle: "Filsafat, Teori, & Ilmu Hukum",
    author:
      "Prof. Dr. Teguh Prasetyo, S.H., M.Si. & Dr. Abdul Halim Barkatullah, S.Ag., S.H., M.Hum",
    price: 120000,
    category: "Pengantar & Teori",
    accent: ["#3f2b56", "#1d1330"],
  },
  {
    no: 5,
    id: "hukum-pidana-edisi-revisi",
    title: "Hukum Pidana (Edisi Revisi)",
    coverTitle: "Hukum Pidana",
    author: "Prof. Dr. Teguh Prasetyo, S.H., M.Si., dkk.",
    price: 132000,
    category: "Hukum Pidana",
    accent: ["#5c1f24", "#2a0d10"],
  },
  {
    no: 6,
    id: "hukum-perikatan",
    title: "Hukum Perikatan",
    coverTitle: "Hukum Perikatan",
    author: "Dr. Serlika Aprita, S.H., M.H. & Mona Wulandari, S.H., M.H.",
    price: 115000,
    category: "Hukum Perdata",
    accent: ["#1a4a63", "#0a2430"],
  },
  {
    no: 7,
    id: "kuh-perdata",
    title: "KUH Perdata (Burgerlijk Wetboek)",
    coverTitle: "KUH Perdata",
    author: "Prof. R. Subekti, S.H. & R. Tjitrosudibjo",
    price: 165000,
    category: "Hukum Perdata",
    accent: ["#4a3316", "#241809"],
  },
  {
    no: 8,
    id: "kuhp-2023-kuhap-2025",
    title: "KUHP 2023 & KUHAP 2025 (Kitab Lengkap Hukum Pidana)",
    coverTitle: "KUHP 2023 & KUHAP 2025",
    author: "Sinar Grafika",
    price: 155000,
    category: "Hukum Pidana",
    accent: ["#57181c", "#2b0a0c"],
  },
];

const BOOK_INDEX = new Map(BOOKS.map((book) => [book.id, book]));

export function getBook(id: string): Book | undefined {
  return BOOK_INDEX.get(id);
}
