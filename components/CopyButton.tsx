"use client";

import { useEffect, useRef, useState } from "react";
import { copyText } from "@/lib/clipboard";

type Props = {
  value: string;
  label?: string;
  className?: string;
};

export default function CopyButton({ value, label = "Salin", className = "" }: Props) {
  const [state, setState] = useState<"idle" | "done" | "error">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  async function handleCopy() {
    const ok = await copyText(value);
    setState(ok ? "done" : "error");
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), 2200);
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
        state === "done"
          ? "bg-emerald-600 text-white"
          : state === "error"
            ? "bg-red-100 text-red-700"
            : "bg-navy-800 text-white hover:bg-navy-700"
      } ${className}`}
    >
      {state === "done" ? "Tersalin!" : state === "error" ? "Salin manual" : label}
    </button>
  );
}
