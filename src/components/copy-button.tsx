"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type CopyButtonProps = {
  text: string;
  label?: string;
  copiedLabel?: string;
  className?: string;
  variant?: "ink" | "outline" | "light" | "cobalt";
  onCopied?: () => void;
};

const variants: Record<NonNullable<CopyButtonProps["variant"]>, string> = {
  ink: "bg-ink text-paper border-2 border-ink hover:bg-cobalt hover:border-cobalt",
  outline: "bg-transparent text-ink border-2 border-ink hover:bg-ink hover:text-paper",
  light: "bg-paper text-ink border-2 border-paper hover:bg-cobalt-dim",
  cobalt: "bg-cobalt text-white border-2 border-cobalt hover:bg-ink hover:border-ink",
};

export function CopyButton({
  text,
  label = "Copiar",
  copiedLabel = "Copiado!",
  className = "",
  variant = "outline",
  onCopied,
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const copy = useCallback(async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const area = document.createElement("textarea");
        area.value = text;
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        const ok = document.execCommand("copy");
        document.body.removeChild(area);
        if (!ok) throw new Error("copy failed");
      }
      setFailed(false);
      setCopied(true);
      onCopied?.();
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2200);
    } catch {
      setFailed(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setFailed(false), 3000);
    }
  }, [onCopied, text]);

  return (
    <button
      type="button"
      onClick={copy}
      aria-live="polite"
      className={`u-label inline-flex min-h-11 items-center justify-center gap-2 px-5 py-3 u-ease ${variants[variant]} ${className}`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-4 w-4 shrink-0"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        {copied ? (
          <path d="M20 6 9 17l-5-5" strokeLinecap="square" />
        ) : (
          <>
            <rect x="9" y="9" width="11" height="11" />
            <path d="M5 15V4h11" />
          </>
        )}
      </svg>
      <span>{failed ? "Selecione e copie" : copied ? copiedLabel : label}</span>
    </button>
  );
}
