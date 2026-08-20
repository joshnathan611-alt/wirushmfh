"use client";

import { useEffect, useRef } from "react";

/**
 * Perilaku dasar dialog: kunci scroll body, tutup dengan Escape,
 * pindahkan fokus ke panel, lalu kembalikan fokus saat ditutup.
 */
export function useDialog<T extends HTMLElement>(open: boolean, onClose: () => void) {
  const ref = useRef<T>(null);

  useEffect(() => {
    if (!open) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    ref.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;

      // Jangan kembalikan fokus ke elemen yang sudah hilang atau sudah
      // disembunyikan (misal panel keranjang yang ikut tertutup).
      if (
        previouslyFocused?.isConnected &&
        !previouslyFocused.closest('[aria-hidden="true"]')
      ) {
        previouslyFocused.focus?.();
      }
    };
  }, [open, onClose]);

  return ref;
}
