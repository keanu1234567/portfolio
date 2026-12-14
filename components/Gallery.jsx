"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { FiImage } from "react-icons/fi";

export default function Gallery({ images, label = "View Gallery" }) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [touchX, setTouchX] = useState(null);

  const count = images.length;
  const next = useCallback(() => setIndex((i) => (i + 1) % count), [count]);
  const prev = useCallback(() => setIndex((i) => (i - 1 + count) % count), [count]);
  const close = useCallback(() => {
    setOpen(false);
    setPlaying(false);
  }, []);

  // Keyboard controls and page scroll lock while open
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = oldOverflow;
    };
  }, [open, next, prev, close]);

  // Autoplay
  useEffect(() => {
    if (!open || !playing) return;
    const id = setInterval(next, 3500);
    return () => clearInterval(id);
  }, [open, playing, next]);

  if (count === 0) return null;

  const onTouchEnd = (e) => {
    if (touchX === null) return;
    const diff = e.changedTouches[0].clientX - touchX;
    if (diff > 50) prev();
    if (diff < -50) next();
    setTouchX(null);
  };

  const arrow =
    "absolute top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-xl text-white transition hover:bg-orange-500";

  return (
    <>
    <button
      type="button"
      onClick={() => {
        setIndex(0);
        setOpen(true);
      }}
      className="inline-flex items-center gap-2 rounded-full border-2 border-orange-500 px-5 py-2 text-sm font-semibold text-orange-500 transition hover:-translate-y-0.5 hover:bg-orange-500 hover:text-white"
    >
      <FiImage className="h-4 w-4" aria-hidden="true" />
      {label}
    </button>

      {open &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Project screenshots"
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
            onClick={close}
          >
            <div
              className="relative w-full max-w-4xl"
              onClick={(e) => e.stopPropagation()}
              onTouchStart={(e) => setTouchX(e.touches[0].clientX)}
              onTouchEnd={onTouchEnd}
            >
              <button
                type="button"
                onClick={close}
                aria-label="Close gallery"
                className="absolute -top-12 right-0 rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-white transition hover:bg-orange-500"
              >
                ✕ Close
              </button>

              <div className="relative aspect-video overflow-hidden rounded-2xl bg-stone-900 shadow-2xl">
                <Image
                  key={index}
                  src={images[index].src}
                  alt={images[index].alt}
                  fill
                  sizes="(min-width: 1024px) 896px, 100vw"
                  className="object-contain"
                />
                {count > 1 && (
                  <>
                    <button type="button" onClick={prev} aria-label="Previous photo" className={`${arrow} left-3`}>
                      ‹
                    </button>
                    <button type="button" onClick={next} aria-label="Next photo" className={`${arrow} right-3`}>
                      ›
                    </button>
                  </>
                )}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-white">
                <p className="text-sm">
                  {images[index].caption}
                  <span className="ml-2 text-white/50">
                    {index + 1} / {count}
                  </span>
                </p>
                <div className="flex items-center gap-3">
                  <div className="flex gap-2">
                    {images.map((img, i) => (
                      <button
                        key={img.src}
                        type="button"
                        onClick={() => setIndex(i)}
                        aria-label={`Go to photo ${i + 1}`}
                        className={`h-2.5 rounded-full transition-all ${
                          i === index ? "w-6 bg-orange-500" : "w-2.5 bg-white/40 hover:bg-white/70"
                        }`}
                      />
                    ))}
                  </div>
                  {count > 1 && (
                    <button
                      type="button"
                      onClick={() => setPlaying(!playing)}
                      className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold transition hover:bg-orange-500"
                    >
                      {playing ? "⏸ Pause" : "▶ Play"}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}