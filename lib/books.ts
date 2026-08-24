export type Book = {
  /** Nomor urut di daftar (1-8). */
  no: number;
  id: string;
  title: string;
  /** Judul ringkas untuk tampilan daftar. Kosong = pakai `title`. */
  shortTitle?: string;
  author: string;
  price: number;
  /** Gambar cover di folder public/. Kosong = pakai placeholder. */
  cover?: string;
};

export const BOOKS: Book[] = [
  {
    no: 1,
    id: "ilmu-negara",
    title: "Ilmu Negara",
    author: "Prof. Dr. Bintan R. Saragih, S.H.",
    price: 162000,
    cover: "/covers/ilmu-negara.jpg",
  },
  {
    no: 2,
    id: "desain-konstitusi",
    title:
      "Desain Konstitusi Keseimbangan Bermartabat: Rekonstruksi Pengaturan Politik Identitas dalam Pemilihan Kepala Pemerintah Daerah",
    shortTitle: "Desain Konstitusi Keseimbangan Bermartabat",
    author: "Dr. Dwi Putra Nugraha, S.H., M.H.",
    price: 155000,
    cover: "/covers/desain-konstitusi.jpg",
  },
  {
    no: 3,
    id: "pengantar-hukum-indonesia",
    title: "Pengantar Hukum Indonesia",
    author: "Catherine Susantio, dkk.",
    price: 115000,
    cover: "/covers/pengantar-hukum-indonesia.png",
  },
  {
    no: 4,
    id: "filsafat-teori-ilmu-hukum",
    title: "Filsafat, Teori, & Ilmu Hukum",
    author:
      "Prof. Dr. Teguh Prasetyo, S.H., M.Si. & Dr. Abdul Halim Barkatullah, S.Ag., S.H., M.Hum",
    price: 120000,
    cover: "/covers/filsafat-teori-ilmu-hukum.jpg",
  },
  {
    no: 5,
    id: "hukum-pidana",
    title: "Hukum Pidana (Edisi Revisi)",
    author: "Prof. Dr. Teguh Prasetyo, S.H., M.Si., dkk.",
    price: 132000,
    cover: "/covers/hukum-pidana.jpg",
  },
  {
    no: 6,
    id: "hukum-perikatan",
    title: "Hukum Perikatan",
    author: "Dr. Serlika Aprita, S.H., M.H. & Mona Wulandari, S.H., M.H.",
    price: 115000,
    cover: "/covers/hukum-perikatan.jpg",
  },
  {
    no: 7,
    id: "kuh-perdata",
    title: "KUH Perdata (Burgerlijk Wetboek)",
    author: "Prof. R. Subekti, S.H. & R. Tjitrosudibjo",
    price: 165000,
    cover: "/covers/kuh-perdata.jpg",
  },
  {
    no: 8,
    id: "kuhp-kuhap",
    title: "KUHP 2023 & KUHAP 2025 (Kitab Lengkap Hukum Pidana)",
    author: "Sinar Grafika",
    price: 155000,
    cover: "/covers/kuhp-kuhap.jpg",
  },
  {
    no: 9,
    id: "ilmu-negara-hertanto",
    title: "Ilmu Negara",
    author: "Dr. Ari Wahyudi Hertanto, S.H., M.H.",
    price: 160000,
    cover: "/covers/ilmu-negara-hertanto.jpg",
  },
];

const BY_ID = new Map(BOOKS.map((book) => [book.id, book]));

export function getBook(id: string): Book | undefined {
  return BY_ID.get(id);
}
