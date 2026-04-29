"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import FloatingDoodle from "@/components/ui/FloatingDoodle";

/*
 * Hero — full viewport.
 * Typography does all the heavy lifting; the right side is intentionally
 * empty whitespace (broken by a small floating doodle).
 *
 * Word-by-word fade: each word is a separate motion.span that staggers in.
 * Squiggle: SVG path whose stroke-dashoffset starts at 400 (hidden) and
 * transitions to 0 (fully drawn) once .drawn is toggled on.
 */

const STAGGER = 0.12; // seconds between each word appearing

// Words in the headline — "Shravani" gets special italic pink treatment
const headlineWords = [
  { text: "Hi,",       special: false },
  { text: "I'm",       special: false },
  { text: "Shravani",  special: true  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: STAGGER, delayChildren: 0.2 } },
};

const EASE = [0.4, 0, 0.2, 1] as [number, number, number, number];

const word = {
  hidden: { opacity: 0, y: 40 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASE } },
};

export default function Hero() {
  const squiggleRef = useRef<SVGPathElement>(null);

  // Draw the squiggle after the headline words have settled (~1s)
  useEffect(() => {
    const t = setTimeout(() => squiggleRef.current?.classList.add("drawn"), 900);
    return () => clearTimeout(t);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center px-6 md:px-16 lg:px-28 py-24"
    >
      {/* ── Main headline ─────────────────────────────────────────── */}
      <motion.h1
        className="font-fraunces font-black leading-[0.95] tracking-tight"
        style={{ fontSize: "clamp(72px, 13vw, 196px)" }}
        variants={container}
        initial="hidden"
        animate="show"
      >
        {headlineWords.map((w) =>
          w.special ? (
            /* "Shravani" — italic, pink, with animated squiggle below */
            <motion.span
              key={w.text}
              variants={word}
              className="relative inline-block italic"
              style={{ color: "var(--pink)" }}
            >
              {w.text}
              {/* Squiggle drawn in by CSS transition once .drawn is added */}
              <svg
                viewBox="0 0 520 22"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="absolute w-full"
                style={{ bottom: "-6px", left: 0 }}
              >
                <path
                  ref={squiggleRef}
                  className="squiggle-path"
                  d="M4 11 C30 4, 55 18, 80 11 S130 4, 160 11 S210 18, 240 11 S290 4, 320 11 S370 18, 400 11 S450 4, 480 11 S508 7, 516 11"
                  stroke="var(--acid)"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </motion.span>
          ) : (
            <motion.span
              key={w.text}
              variants={word}
              className="inline-block mr-[0.2em]"
              style={{ color: "var(--ink)" }}
            >
              {w.text}
            </motion.span>
          )
        )}
      </motion.h1>

      {/* ── Handwritten subtitle ───────────────────────────────────── */}
      <motion.p
        className="font-patrick mt-8 leading-snug"
        style={{
          fontSize: "clamp(1.3rem, 2.8vw, 2.1rem)",
          color: "var(--ink)",
          opacity: 0.65,
          maxWidth: "34ch",
        }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 0.65, y: 0 }}
        transition={{ delay: 0.9, duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
      >
        AI engineer who draws, writes,
        <br />
        and thinks out loud
      </motion.p>

      {/* ── CTA ────────────────────────────────────────────────────── */}
      <motion.div
        className="flex flex-wrap gap-5 mt-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 0.6 }}
      >
        <a
          href="#work"
          data-hover
          className="font-inter font-medium text-sm tracking-wide px-7 py-3 rounded-full transition-transform hover:scale-105 active:scale-95"
          style={{ background: "var(--ink)", color: "var(--cream)" }}
        >
          see my work
        </a>
        <a
          href="#contact"
          data-hover
          className="font-inter font-medium text-sm tracking-wide px-7 py-3 rounded-full border transition-transform hover:scale-105 active:scale-95"
          style={{ borderColor: "var(--ink)", color: "var(--ink)" }}
        >
          say hi
        </a>
      </motion.div>

      {/* ── Floating doodle in the empty right space ──────────────── */}
      {/* Hidden on small screens where there's no room */}
      <FloatingDoodle
        className="absolute hidden md:block"
        style={{ right: "12%", top: "38%" } as React.CSSProperties}
        amplitude={18}
        period={4.2}
      >
        {/* Hand-drawn asterisk / six-spoke star */}
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <line x1="32" y1="6"  x2="32" y2="58" stroke="var(--acid)"     strokeWidth="3.5" strokeLinecap="round" />
          <line x1="6"  y1="32" x2="58" y2="32" stroke="var(--acid)"     strokeWidth="3.5" strokeLinecap="round" />
          <line x1="12" y1="12" x2="52" y2="52" stroke="var(--pink)"     strokeWidth="3.5" strokeLinecap="round" />
          <line x1="52" y1="12" x2="12" y2="52" stroke="var(--pink)"     strokeWidth="3.5" strokeLinecap="round" />
          {/* Small dots at tips */}
          <circle cx="32" cy="5"  r="3" fill="var(--acid)" />
          <circle cx="32" cy="59" r="3" fill="var(--acid)" />
          <circle cx="5"  cy="32" r="3" fill="var(--acid)" />
          <circle cx="59" cy="32" r="3" fill="var(--acid)" />
        </svg>
      </FloatingDoodle>

      {/* ── Scroll cue ─────────────────────────────────────────────── */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.6 }}
      >
        <span className="font-patrick text-sm" style={{ color: "var(--ink)", opacity: 0.4 }}>
          scroll
        </span>
        <motion.div
          className="w-px h-10 origin-top"
          style={{ background: "var(--ink)", opacity: 0.25 }}
          animate={{ scaleY: [0.3, 1, 0.3] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}
