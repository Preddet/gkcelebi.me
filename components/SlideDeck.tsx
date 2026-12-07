"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";

type Slide = { src: string; alt: string };

// Full-screen viewer for a deck exported from PowerPoint as one image per slide.
export default function SlideDeck({
  slides,
  title,
  exitHref,
}: {
  slides: Slide[];
  title: string;
  exitHref: string;
}) {
  const router = useRouter();
  const [i, setI] = useState(0);
  const last = slides.length - 1;
  const touchX = useRef<number | null>(null);
  const [full, setFull] = useState(false);

  useEffect(() => {
    const onChange = () => setFull(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  const next = useCallback(() => setI((n) => Math.min(n + 1, last)), [last]);
  const prev = useCallback(() => setI((n) => Math.max(n - 1, 0)), []);

  // Warm the cache so no slide waits on an image mid-presentation.
  useEffect(() => {
    slides.forEach(({ src }) => {
      const img = new window.Image();
      img.src = src;
    });
  }, [slides]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown" || e.key === " " || e.key === "PageDown") {
        e.preventDefault();
        next();
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        prev();
      } else if (e.key === "Home") {
        setI(0);
      } else if (e.key === "End") {
        setI(last);
      } else if (e.key === "Escape" && !document.fullscreenElement) {
        router.push(exitHref);
      } else if (e.key === "f") {
        toggleFullscreen();
      }
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [next, prev, last, router, exitHref]);

  return (
    <div
      className={`fixed inset-0 z-[60] flex flex-col ${full ? "bg-black" : "bg-background"}`}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (dx < -40) next();
        else if (dx > 40) prev();
        touchX.current = null;
      }}
    >
      <div className={`${full ? "hidden" : "flex"} items-center justify-between gap-4 px-6 py-4 sm:px-10`}>
        <Link
          href={exitHref}
          className="font-[family-name:var(--font-label)] text-xs text-muted transition-colors hover:text-foreground"
        >
          &larr; Exit
        </Link>
        <span className="hidden truncate font-[family-name:var(--font-label)] text-xs text-muted sm:block">{title}</span>
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={toggleFullscreen}
            className="font-[family-name:var(--font-label)] text-xs text-muted transition-colors hover:text-foreground"
          >
            Fullscreen
          </button>
          <span className="font-[family-name:var(--font-mono)] text-xs tabular-nums text-muted">
            {i + 1} / {slides.length}
          </span>
        </div>
      </div>

      <div className={`relative flex min-h-0 flex-1 items-center justify-center ${full ? "" : "px-4 sm:px-10 lg:px-16"}`}>
        {/* Click the left or right half of the slide to step through it. */}
        <div
          className={`relative aspect-video max-h-full w-full overflow-hidden ${
            full
              ? "max-w-[min(100%,calc(100vh*16/9))]"
              : "max-w-[min(100%,calc((100vh-9rem)*16/9))] rounded-sm shadow-sm ring-1 ring-border"
          }`}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="absolute inset-0"
            >
              <Image
                src={slides[i].src}
                alt={slides[i].alt}
                fill
                priority={i === 0}
                sizes="(max-width: 1024px) 100vw, 90vw"
                unoptimized
                className="object-contain"
              />
            </motion.div>
          </AnimatePresence>
          <button type="button" aria-label="Previous slide" onClick={prev} className="absolute inset-y-0 left-0 w-1/2 cursor-w-resize" />
          <button type="button" aria-label="Next slide" onClick={next} className="absolute inset-y-0 right-0 w-1/2 cursor-e-resize" />
        </div>
      </div>

      <div className={`${full ? "hidden" : "flex"} items-center justify-between px-6 py-4 sm:px-10`}>
        <button
          type="button"
          onClick={prev}
          disabled={i === 0}
          className="font-[family-name:var(--font-label)] text-sm text-muted transition-colors hover:text-foreground disabled:opacity-30"
        >
          &larr; Back
        </button>
        <div className="flex items-center gap-2">
          {slides.map((_, n) => (
            <button
              key={n}
              type="button"
              aria-label={`Go to slide ${n + 1}`}
              onClick={() => setI(n)}
              className={`h-1.5 rounded-full transition-all ${
                n === i ? "w-6 bg-foreground" : "w-1.5 bg-border hover:bg-muted"
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={next}
          disabled={i === last}
          className="font-[family-name:var(--font-label)] text-sm text-muted transition-colors hover:text-foreground disabled:opacity-30"
        >
          Next &rarr;
        </button>
      </div>
    </div>
  );
}

function toggleFullscreen() {
  if (document.fullscreenElement) document.exitFullscreen();
  else document.documentElement.requestFullscreen?.();
}
