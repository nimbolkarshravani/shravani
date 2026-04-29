"use client";

import { useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";

/*
 * About — two columns (prose left, list right), max 1100px wide.
 * Header is the same size as every other section header.
 * No illustration blob — just text.
 *
 * Playful touch on "currently into" list:
 * Each item bounces in on scroll with a small spring, and a tiny
 * shape (asterisk / dot / plus) animates in ahead of the text.
 */

const currentlyInto = [
  { symbol: "✦", text: "Agentic AI systems and multi-step reasoning" },
  { symbol: "○", text: "Sketchnoting and visual thinking" },
  { symbol: "+", text: "Literary fiction — currently reading Ursula K. Le Guin" },
  { symbol: "✦", text: "Making playlists for every possible mood" },
  { symbol: "○", text: "Growing a tiny windowsill herb garden" },
];

export default function About() {
  const labelRef  = useRef<HTMLSpanElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-15%" });

  useEffect(() => {
    if (inView) labelRef.current?.classList.add("revealed");
  }, [inView]);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="py-24 px-6"
    >
      <div className="mx-auto" style={{ maxWidth: 1100 }}>

        {/* Section label — same size as Work and Writing headers */}
        <div className="mb-14">
          <span
            ref={labelRef}
            className="font-patrick write-in"
            style={{ fontSize: "clamp(28px, 4vw, 44px)", color: "var(--ink)", opacity: 0.85 }}
          >
            the human behind the code
          </span>
        </div>

        {/* Two-column layout */}
        <div className="grid md:grid-cols-[1.1fr_0.9fr] gap-16 items-start">

          {/* Left — bio */}
          <motion.div
            className="space-y-5"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          >
            <p className="font-inter leading-relaxed" style={{ fontSize: 16, color: "var(--ink)", opacity: 0.78 }}>
              I&rsquo;m an AI / Data Scientist who spends most of her days wrangling large language
              models, building RAG pipelines, and figuring out why agentic systems do the opposite
              of what you expect. The messy middle between research and production is where I live.
            </p>
            <p className="font-inter leading-relaxed" style={{ fontSize: 16, color: "var(--ink)", opacity: 0.78 }}>
              But I&rsquo;m not only a tech person. I draw (mostly ink and watercolour), I write
              (essays, not just code comments), and I think out loud — in notebooks, diagrams, and
              occasionally on the internet.
            </p>
            <p className="font-inter leading-relaxed" style={{ fontSize: 16, color: "var(--ink)", opacity: 0.78 }}>
              The sketchbook and the terminal live on the same desk. I believe the best engineers
              are also curious humans. I&rsquo;m trying to be both.
            </p>
          </motion.div>

          {/* Right — currently into, with bouncing scroll-in items */}
          <div>
            <h4
              className="font-fraunces font-semibold mb-6"
              style={{ fontSize: "clamp(18px, 2vw, 24px)", color: "var(--ink)" }}
            >
              currently into
            </h4>
            <ul className="space-y-4">
              {currentlyInto.map((item, i) => (
                <motion.li
                  key={i}
                  className="flex items-start gap-3"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  /* Spring bounce — stiffness 380, damping 18 gives a satisfying little pop */
                  transition={{
                    delay: i * 0.08,
                    type: "spring",
                    stiffness: 380,
                    damping: 18,
                  }}
                >
                  {/* Tiny symbol that itself bounces in slightly ahead of the text */}
                  <motion.span
                    aria-hidden="true"
                    className="font-patrick shrink-0 mt-0.5"
                    style={{ fontSize: 14, color: "var(--pink)", lineHeight: 1.6 }}
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      delay: i * 0.08,
                      type: "spring",
                      stiffness: 500,
                      damping: 16,
                    }}
                  >
                    {item.symbol}
                  </motion.span>
                  <span
                    className="font-patrick leading-relaxed"
                    style={{ fontSize: 17, color: "var(--ink)", opacity: 0.78 }}
                  >
                    {item.text}
                  </span>
                </motion.li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}
