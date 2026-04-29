"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Confetti from "@/components/Confetti";

/*
 * Hero — calm, left-aligned, vertically centered.
 * Name at clamp(40px, 6vw, 72px) — restrained, not poster-sized.
 * Playful touches:
 *   - Confetti burst on load (via <Confetti />)
 *   - Sparkle dots burst from "Shravani" on hover
 *   - CTA buttons wiggle on hover + acid dot appears
 *   - Acid squiggle underline draws itself under "Shravani"
 */

function rand(min: number, max: number) {
  return min + Math.random() * (max - min);
}

interface Sparkle { id: number; x: number; y: number; size: number }

const STAGGER = 0.1;
const EASE = [0.4, 0, 0.2, 1] as [number, number, number, number];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: STAGGER, delayChildren: 0.15 } },
};
const wordVariant = {
  hidden: { opacity: 0, y: 24 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
};

// CTA variant: text wiggles, acid dot pops in
const ctaVariants = {
  rest:  {},
  hover: {},
};
const ctaTextVariants = {
  rest:  { rotate: 0 },
  hover: { rotate: [-2, 2, -1, 0], transition: { duration: 0.35, ease: "easeInOut" as const } },
};
const ctaDotVariants = {
  rest:  { scale: 0, opacity: 0 },
  hover: { scale: 1, opacity: 1, transition: { type: "spring" as const, stiffness: 500, damping: 20 } },
};

export default function Hero() {
  const squiggleRef = useRef<SVGPathElement>(null);
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);

  // Draw the squiggle after words finish animating
  useEffect(() => {
    const t = setTimeout(() => squiggleRef.current?.classList.add("drawn"), 750);
    return () => clearTimeout(t);
  }, []);

  const fireSparkles = () => {
    const next: Sparkle[] = Array.from({ length: 7 }, (_, i) => ({
      id: Date.now() + i,
      x: rand(-36, 36),
      y: rand(-36, 36),
      size: rand(4, 8),
    }));
    setSparkles(next);
    setTimeout(() => setSparkles([]), 700);
  };

  return (
    <>
      <Confetti />
      <section
        id="hero"
        className="relative h-screen flex flex-col justify-center px-6 md:px-20"
      >
        {/* Content group — left half on desktop */}
        <div className="w-full md:w-1/2" style={{ maxWidth: 580 }}>

          {/* ── Headline ─────────────────────────────────────────── */}
          <motion.h1
            className="font-fraunces font-bold leading-tight tracking-tight"
            style={{ fontSize: "clamp(40px, 6vw, 72px)", color: "var(--ink)" }}
            variants={container}
            initial="hidden"
            animate="show"
          >
            <motion.span variants={wordVariant} className="inline-block mr-[0.18em]">Hi,</motion.span>
            <motion.span variants={wordVariant} className="inline-block mr-[0.18em]">I&rsquo;m</motion.span>

            {/* "Shravani" — italic pink, hover fires sparkles */}
            <motion.span
              variants={wordVariant}
              className="relative inline-block italic"
              style={{ color: "var(--pink)" }}
              onMouseEnter={fireSparkles}
            >
              Shravani
              {/* Acid squiggle underline */}
              <svg
                viewBox="0 0 300 14"
                fill="none"
                aria-hidden="true"
                className="absolute w-full"
                style={{ bottom: "-4px", left: 0 }}
              >
                <path
                  ref={squiggleRef}
                  className="squiggle-path"
                  d="M2 7 C20 2,38 12,56 7 S92 2,110 7 S146 12,164 7 S200 2,218 7 S254 12,272 7 S292 4,298 7"
                  stroke="var(--acid)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
              {/* Sparkles burst from this word on hover */}
              <AnimatePresence>
                {sparkles.map((s) => (
                  <motion.span
                    key={s.id}
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      top: "50%",
                      left: "50%",
                      width: s.size,
                      height: s.size,
                      borderRadius: "50%",
                      background: "var(--pink)",
                      pointerEvents: "none",
                    }}
                    initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                    animate={{ x: s.x, y: s.y, opacity: 0, scale: 0 }}
                    exit={{}}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                  />
                ))}
              </AnimatePresence>
            </motion.span>
          </motion.h1>

          {/* ── Subtitle — 24px below name ───────────────────────── */}
          <motion.p
            className="font-patrick leading-relaxed"
            style={{
              fontSize: "clamp(1.05rem, 2vw, 1.35rem)",
              color: "var(--ink)",
              opacity: 0.6,
              marginTop: 24,
            }}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 0.6, y: 0 }}
            transition={{ delay: 0.7, duration: 0.55, ease: EASE }}
          >
            AI engineer who draws, writes, and thinks out loud
          </motion.p>

          {/* ── CTAs — 32px below subtitle ───────────────────────── */}
          <motion.div
            className="flex flex-wrap gap-4"
            style={{ marginTop: 32 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.05, duration: 0.5 }}
          >
            {/* Primary CTA */}
            <motion.a
              href="#work"
              data-hover
              variants={ctaVariants}
              initial="rest"
              whileHover="hover"
              className="relative inline-flex items-center gap-2 font-inter font-medium text-sm tracking-wide px-6 py-2.5 rounded-full"
              style={{ background: "var(--ink)", color: "var(--cream)" }}
            >
              <motion.span variants={ctaTextVariants} style={{ display: "inline-block" }}>
                see my work
              </motion.span>
              {/* Acid dot that pops in on hover */}
              <motion.span
                variants={ctaDotVariants}
                style={{
                  display: "inline-block",
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: "var(--acid)",
                  flexShrink: 0,
                }}
              />
            </motion.a>

            {/* Secondary CTA */}
            <motion.a
              href="#contact"
              data-hover
              variants={ctaVariants}
              initial="rest"
              whileHover="hover"
              className="relative inline-flex items-center gap-2 font-inter font-medium text-sm tracking-wide px-6 py-2.5 rounded-full border"
              style={{ borderColor: "var(--ink)", color: "var(--ink)" }}
            >
              <motion.span variants={ctaTextVariants} style={{ display: "inline-block" }}>
                say hi
              </motion.span>
              <motion.span
                variants={ctaDotVariants}
                style={{
                  display: "inline-block",
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: "var(--acid)",
                  flexShrink: 0,
                }}
              />
            </motion.a>
          </motion.div>

        </div>

        {/* ── Scroll cue ─────────────────────────────────────────── */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 0.5 }}
        >
          <span className="font-patrick text-xs" style={{ color: "var(--ink)", opacity: 0.35 }}>
            scroll
          </span>
          <motion.div
            className="w-px h-8 origin-top"
            style={{ background: "var(--ink)", opacity: 0.2 }}
            animate={{ scaleY: [0.3, 1, 0.3] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          />
        </motion.div>
      </section>
    </>
  );
}
