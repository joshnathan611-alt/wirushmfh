import Image from "next/image";
import type { Book } from "@/lib/books";

type Props = {
  book: Book;
  /** "card" untuk grid, "thumb" untuk daftar di keranjang. */
  size?: "card" | "thumb";
  className?: string;
};

/**
 * Cover generatif: gradasi + tipografi. Kalau `book.coverUrl` diisi
 * (gambar di folder public/), gambar itu yang dipakai.
 */
export default function BookCover({ book, size = "card", className = "" }: Props) {
  const isThumb = size === "thumb";

  if (book.coverUrl) {
    return (
      <div className={`relative overflow-hidden bg-navy-900 ${className}`}>
        <Image
          src={book.coverUrl}
          alt={`Cover buku ${book.title}`}
          fill
          sizes={isThumb ? "80px" : "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"}
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{
        backgroundImage: `linear-gradient(150deg, ${book.accent[0]} 0%, ${book.accent[1]} 100%)`,
      }}
      role="img"
      aria-label={`Cover buku ${book.title}`}
    >
      {/* punggung buku */}
      <div className="absolute inset-y-0 left-0 w-[6%] bg-black/25" />
      <div className="absolute inset-y-0 left-[6%] w-px bg-white/15" />

      {/* kilau halus */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_12%,rgba(255,255,255,0.18),transparent_58%)]" />

      <div
        className={`absolute inset-0 flex flex-col ${
          isThumb ? "px-2 py-2 pl-3" : "px-3 py-4 pl-5 sm:px-5 sm:py-5 sm:pl-7"
        }`}
      >
        <div className={`flex flex-1 items-center ${isThumb ? "" : "pt-6"}`}>
          <p
            className={`font-serif font-semibold leading-tight text-white drop-shadow-sm ${
              isThumb
                ? "line-clamp-3 text-[9px]"
                : "line-clamp-5 text-sm sm:text-lg"
            }`}
          >
            {book.coverTitle}
          </p>
        </div>

        {!isThumb && (
          <div className="space-y-2">
            <div className="h-px w-10 bg-gold-400/80" />
            <p className="line-clamp-2 text-[10px] leading-snug text-white/75">
              {book.author}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
