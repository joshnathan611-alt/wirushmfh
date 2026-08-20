import { BOOKS } from "@/lib/books";
import { formatIDR } from "@/lib/format";
import { SITE } from "@/lib/config";

export default function Hero() {
  const cheapest = Math.min(...BOOKS.map((book) => book.price));

  return (
    <section className="border-b border-slate-200 bg-navy-900 bg-[radial-gradient(circle_at_15%_-10%,rgba(200,162,74,0.22),transparent_45%)]">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-300">
          Program Wirausaha HMFH
        </p>
        <h2 className="mt-3 max-w-2xl font-serif text-2xl font-bold leading-tight text-white sm:text-4xl">
          {SITE.subtitle}
        </h2>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
          Pilih buku yang kamu butuhkan, total harga dihitung otomatis, lalu
          lanjutkan pemesanan lewat Google Forms.
        </p>

        <dl className="mt-7 flex flex-wrap gap-3">
          <Stat label="Judul tersedia" value={`${BOOKS.length} buku`} />
          <Stat label="Harga mulai" value={formatIDR(cheapest)} />
          <Stat label="Pembayaran" value="Transfer BLU" />
        </dl>

        <a
          href="#katalog"
          className="mt-7 inline-flex cursor-pointer rounded-xl bg-gold-400 px-5 py-3 text-sm font-bold text-navy-950 transition hover:bg-gold-300"
        >
          Lihat Katalog Buku
        </a>
      </div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-2.5">
      <dt className="text-[10px] uppercase tracking-wide text-slate-400">{label}</dt>
      <dd className="mt-0.5 text-sm font-bold text-white">{value}</dd>
    </div>
  );
}
