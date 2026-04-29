"use client";

import { useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import PlaceholderIllustration from "@/components/ui/PlaceholderIllustration";

export default function Hero() {
  const nameRef  = useRef<SVGPathElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-10%" });

  // Draw the squiggle underline when the section is in view
  useEffect(() => {
    if (inView && nameRef.current) {
      nameRef.current.classList.add("drawn");
    }
  }, [inView]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="min-h-screen flex items-center px-6 md:px-16 lg:px-24 py-24"
      style={{ backgroundColor: "var(--cream)" }}
    >
      <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">

        {/* Left — text */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
          className="space-y-6"
        >
          {/* Pre-title */}
          <motion.p
            className="font-caveat text-2xl md:text-3xl"
            style={{ color: "var(--hot-pink)" }}
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            hi there 👋
          </motion.p>

          {/* Main headline with squiggle */}
          <div>
            <h1
              className="font-fraunces font-bold leading-tight"
              style={{
                fontSize: "clamp(3rem, 7vw, 5.5rem)",
                color: "var(--ink)",
              }}
            >
              I&rsquo;m{" "}
              <span className="relative inline-block">
                Shravani
                {/* Hand-drawn squiggle underline */}
                <svg
                  viewBox="0 0 320 18"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="absolute -bottom-2 left-0 w-full"
                  aria-hidden="true"
                >
                  <path
                    ref={nameRef}
                    className="squiggle-path"
                    d="M2 9 C20 3, 40 15, 60 9 S100 3, 120 9 S160 15, 180 9 S220 3, 240 9 S280 15, 300 9 S316 5, 318 9"
                    stroke="var(--hot-pink)"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>
          </div>

          {/* Handwritten subtitle */}
          <motion.p
            className="font-caveat leading-snug"
            style={{
              fontSize: "clamp(1.4rem, 3vw, 2rem)",
              color: "var(--ink)",
              opacity: 0.8,
            }}
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 0.8, y: 0 } : {}}
            transition={{ delay: 0.5, duration: 0.7 }}
          >
            AI engineer who draws, writes,
            <br />
            and thinks out loud
          </motion.p>

          {/* CTA row */}
          <motion.div
            className="flex flex-wrap gap-4 pt-4"
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.75, duration: 0.6 }}
          >
            <a
              href="#work"
              data-hover
              className="inline-block font-inter font-medium px-7 py-3 rounded-full text-cream text-sm tracking-wide transition-all hover:scale-105 active:scale-95"
              style={{ backgroundColor: "var(--hot-pink)", color: "var(--cream)" }}
            >
              see my work
            </a>
            <a
              href="#contact"
              data-hover
              className="inline-block font-inter font-medium px-7 py-3 rounded-full text-sm tracking-wide border-2 transition-all hover:scale-105 active:scale-95"
              style={{ borderColor: "var(--ink)", color: "var(--ink)" }}
            >
              say hi
            </a>
          </motion.div>
        </motion.div>

        {/* Right — illustration placeholder */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.9, ease: [0.4, 0, 0.2, 1] }}
        >
          <PlaceholderIllustration
            description="hero portrait — Shravani with laptop + sketchbook"
            className="w-full aspect-[4/5] md:aspect-square"
            accentColor="rgba(236,72,153,0.08)"
          />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 1.2, duration: 0.6 }}
      >
        <span className="font-caveat text-sm" style={{ color: "var(--ink)", opacity: 0.5 }}>
          scroll
        </span>
        <motion.div
          className="w-px h-10 origin-top"
          style={{ backgroundColor: "var(--ink)", opacity: 0.3 }}
          animate={{ scaleY: [0.3, 1, 0.3] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}
