import Image from "next/image";
import Calculator from "@/components/Calculator";
import { GOOGLE_FORM_URL, PAYMENT, SITE } from "@/lib/config";

export default function Home() {
  return (
    <main className="mx-auto max-w-xl px-4 pb-40 pt-8">
      <header className="text-center">
        <Image
          src="/logo.jpg"
          alt={`Logo ${SITE.cabinet}`}
          width={200}
          height={200}
          priority
          className="mx-auto h-28 w-28 mix-blend-multiply"
        />

        <h1 className="mt-2 font-serif text-2xl font-bold text-ink-900">
          {SITE.heading}
        </h1>

        <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-gold-600">
          {SITE.org} &middot; {SITE.batch}
        </p>

        <p className="mx-auto mt-4 max-w-sm rounded-xl bg-cream-100 px-4 py-3 text-sm leading-relaxed text-ink-700">
          Centang buku yang mau dibeli, atur jumlahnya, lalu tekan{" "}
          <span className="font-bold text-ink-900">Salin Total</span> dan tempel
          di Google Forms.
        </p>
      </header>

      <div className="mt-6">
        <Calculator />
      </div>

      <footer className="mt-10 space-y-3 text-center text-xs leading-relaxed text-ink-700">
        <p>
          Pembayaran transfer ke {PAYMENT.bank}{" "}
          <span className="font-mono font-bold text-ink-900">
            {PAYMENT.accountNumber}
          </span>{" "}
          a.n. {PAYMENT.accountName}
        </p>
        <p>
          <a
            href={GOOGLE_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-gold-600 underline underline-offset-4 transition hover:text-flame-600"
          >
            Buka Google Forms pemesanan
          </a>
        </p>
        <p className="pt-2 text-[11px] text-ink-700/70">{SITE.cabinet}</p>
      </footer>
    </main>
  );
}
