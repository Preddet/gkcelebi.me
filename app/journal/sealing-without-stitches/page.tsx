import type { Metadata } from "next";
import SlideDeck from "@/components/SlideDeck";

export const metadata: Metadata = {
  title: "Sealing without stitches",
  description: "Wet-tissue bioadhesives as an alternative to surgical sutures. A presentation for ENG 301.",
  alternates: { canonical: "/journal/sealing-without-stitches" },
};

const DIR = "/images/sealing-without-stitches";

const SLIDES = [
  "Title: Sealing without stitches. Wet-tissue bioadhesives as an alternative to surgical sutures",
  "Outline",
  "The problem",
  "Causes and current approaches",
  "The engineering solution",
  "Feasibility and limitations",
  "Benefits and expected impact",
  "Conclusion",
  "References",
  "References (continued)",
].map((alt, n) => ({ src: `${DIR}/${String(n + 1).padStart(2, "0")}.webp`, alt: `Slide ${n + 1}: ${alt}` }));

export default function SealingWithoutStitchesPage() {
  return <SlideDeck slides={SLIDES} title="Sealing without stitches" exitHref="/journal" />;
}
