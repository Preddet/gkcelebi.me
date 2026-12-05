"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";

const BOX_W = 240;
const BOX_H = 180;
const OFFSET = 20;

/**
 * Wraps a list and floats a cover image next to the cursor while it is over
 * any descendant marked with `data-preview="/path/to/image"`. Only active on
 * devices with a real hover pointer; touch screens never see it.
 */
export default function HoverPreview({
  images,
  children,
}: {
  images: string[];
  children: ReactNode;
}) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<string | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const place = (x: number, y: number) => {
    const box = boxRef.current;
    if (!box) return;
    // Sit to the right of the cursor; flip left near the edge.
    let left = x + OFFSET;
    if (left + BOX_W > window.innerWidth - 8) left = x - OFFSET - BOX_W;
    const top = Math.min(Math.max(y - BOX_H / 2, 8), window.innerHeight - BOX_H - 8);
    box.style.transform = `translate3d(${left}px, ${top}px, 0)`;
  };

  const onMove = (e: React.PointerEvent) => {
    if (!enabled) return;
    const el = (e.target as HTMLElement).closest<HTMLElement>("[data-preview]");
    const src = el?.dataset.preview || null;
    if (src) place(e.clientX, e.clientY);
    if (src !== active) setActive(src);
  };

  const unique = [...new Set(images)];

  return (
    <div onPointerMove={onMove} onPointerLeave={() => setActive(null)}>
      {children}
      {enabled && unique.length > 0 && (
        <div
          ref={boxRef}
          aria-hidden
          className={`pointer-events-none fixed left-0 top-0 z-50 overflow-hidden rounded-md bg-border shadow-lg transition-opacity duration-200 ${
            active ? "opacity-100" : "opacity-0"
          }`}
          style={{ width: BOX_W, height: BOX_H }}
        >
          {unique.map((src) => (
            <Image
              key={src}
              src={src}
              alt=""
              fill
              sizes={`${BOX_W}px`}
              className={`object-cover transition-opacity duration-200 ${
                src === active ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
