import { PAYMENT, SITE } from "@/lib/config";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-navy-900 px-4 py-8 text-slate-300 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <p className="font-serif text-base font-bold text-white">
          {SITE.shortTitle}
        </p>
        <p className="mt-1 text-xs text-slate-400">{SITE.subtitle}</p>
        <p className="mt-4 text-xs leading-relaxed text-slate-400">
          Pembayaran: transfer ke {PAYMENT.bank}{" "}
          <span className="font-mono">{PAYMENT.accountNumber}</span> a.n.{" "}
          {PAYMENT.accountName}. Konfirmasi pesanan lewat Google Forms setelah
          transfer.
        </p>
      </div>
    </footer>
  );
}
