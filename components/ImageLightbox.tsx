"use client";

import { useState, useEffect, useCallback } from "react";

export default function ImageLightbox({
  images,
  alt,
  whiteBg = false,
  masonry = false,
}: {
  images: string[];
  alt: string;
  whiteBg?: boolean;
  /** Keep each image's natural ratio instead of cropping to squares. "tall" packs 3 columns (long emails). */
  masonry?: boolean | "tall";
}) {
  const [open, setOpen]   = useState(false);
  const [index, setIndex] = useState(0);

  const prev = useCallback(() => setIndex((i) => (i - 1 + images.length) % images.length), [images.length]);
  const next = useCallback(() => setIndex((i) => (i + 1) % images.length), [images.length]);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape")     close();
      if (e.key === "ArrowLeft")  prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, prev, next]);

  // Prevent body scroll while open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      {/* ── Grid ── */}
      <div className={
          masonry === "tall"
            ? "columns-2 md:columns-3 lg:columns-4 gap-3"
            : masonry
              ? "columns-2 lg:columns-3 gap-3"
              : "grid grid-cols-2 lg:grid-cols-3 gap-3"
        }>
        {images.map((src, i) => (
          <button
            key={i}
            onClick={() => { setIndex(i); setOpen(true); }}
            className={`group relative overflow-hidden rounded-2xl border border-white/5 focus:outline-none ${
              masonry ? "block w-full mb-3 break-inside-avoid" : "aspect-square"
            }`}
            style={{ background: whiteBg ? "#fff" : "#111" }}
            aria-label={`View ${alt} image ${i + 1}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt={`${alt} ${i + 1}`}
              loading="lazy"
              decoding="async"
              className={`w-full transition-transform duration-300 ease-out group-hover:scale-[1.04] ${
                masonry ? "h-auto block" : "h-full object-cover"
              }`}
            />
            {/* Hover hint */}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
              <svg
                className="w-6 h-6 text-white opacity-0 group-hover:opacity-70 transition-opacity duration-300"
                fill="none" stroke="currentColor" strokeWidth="1.5"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round"
                  d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15" />
              </svg>
            </div>
          </button>
        ))}
      </div>

      {/* ── Lightbox overlay ── */}
      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center"
          style={{ background: "rgba(0,0,0,0.92)" }}
          onClick={close}
        >
          {/* Image container — stop propagation so clicking image doesn't close */}
          <div
            className="relative flex items-center justify-center w-full h-full px-12 md:px-20"
            onClick={(e) => e.stopPropagation()}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={images[index]}
              alt={`${alt} ${index + 1}`}
              className="max-w-full max-h-[85vh] object-contain rounded-xl"
              style={{ boxShadow: "0 24px 80px rgba(0,0,0,0.7)", background: whiteBg ? "#fff" : "transparent" }}
            />

            {/* Counter */}
            <div
              className="absolute top-6 left-1/2 -translate-x-1/2 text-white/50 text-xs tracking-[0.2em]"
              style={{ fontFamily: "var(--font-dm)" }}
            >
              {index + 1} / {images.length}
            </div>

            {/* Close */}
            <button
              onClick={close}
              className="absolute top-6 right-6 text-white/55 hover:text-white transition-colors duration-200"
              aria-label="Close"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>

            {/* Prev */}
            {images.length > 1 && (
              <button
                onClick={prev}
                className="absolute left-4 md:left-6 text-white/55 hover:text-white transition-colors duration-200 p-2"
                aria-label="Previous"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 18l-6-6 6-6" />
                </svg>
              </button>
            )}

            {/* Next */}
            {images.length > 1 && (
              <button
                onClick={next}
                className="absolute right-4 md:right-6 text-white/55 hover:text-white transition-colors duration-200 p-2"
                aria-label="Next"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </button>
            )}
          </div>
        </div>
      )}
    </>
  );
}
