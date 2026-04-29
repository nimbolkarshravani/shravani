"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

const STAGGER = 0.12;

const headlineWords = [
  { text: "Hi,",      special: false },
  { text: "I'm",      special: false },
  { text: "Shravani", special: true  },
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

  useEffect(() => {
    const t = setTimeout(() => squiggleRef.current?.classList.add("drawn"), 900);
    return () => clearTimeout(t);
  }, []);

  return (
    /*
     * 100vh, flex column, justify-center so the content group sits
     * in the vertical middle. Left-half width via max-w on the inner div.
     * Padding: 80px desktop (px-20), 24px mobile (px-6).
     */
    <section
      id="hero"
      className="relative h-screen flex flex-col justify-center px-6 md:px-20"
    >
      {/* Content group — left half only */}
      <div className="w-full md:w-1/2">

        {/* ── Headline ───────────────────────────────────────────── */}
        <motion.h1
          className="font-fraunces font-black leading-[0.95] tracking-tight"
          style={{ fontSize: "clamp(72px, 13vw, 196px)" }}
          variants={container}
          initial="hidden"
          animate="show"
        >
          {headlineWords.map((w) =>
            w.special ? (
              <motion.span
                key={w.text}
                variants={word}
                className="relative inline-block italic"
                style={{ color: "var(--pink)" }}
              >
                {w.text}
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

        {/* ── Subtitle — 24px below name ────────────────────────── */}
        <motion.p
          className="font-patrick leading-snug"
          style={{
            fontSize: "clamp(1.3rem, 2.8vw, 2.1rem)",
            color: "var(--ink)",
            opacity: 0.65,
            marginTop: "24px",
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 0.65, y: 0 }}
          transition={{ delay: 0.9, duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
        >
          AI engineer who draws, writes,
          <br />
          and thinks out loud
        </motion.p>

        {/* ── CTAs — 32px below subtitle ───────────────────────── */}
        <motion.div
          className="flex flex-wrap gap-5"
          style={{ marginTop: "32px" }}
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

      </div>

      {/* ── Scroll cue ─────────────────────────────────────────── */}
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
