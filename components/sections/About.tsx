"use client";

import { useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import IllustrationSpot from "@/components/ui/IllustrationSpot";
import FloatingDoodle from "@/components/ui/FloatingDoodle";

/*
 * About — asymmetric two-column.
 * Left: 3 short paragraphs + small self-portrait blob tucked in the corner.
 * Right: "currently into" list with handwritten bullets + tiny inline SVG icons.
 *
 * The illustration spot is intentionally small and in the corner — it's a
 * margin note, not the hero of this section.
 */

const currentlyInto = [
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
        <circle cx="9" cy="9" r="7" stroke="var(--pink)" strokeWidth="1.5" />
        <path d="M6 9 L8 11 L12 7" stroke="var(--pink)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    text: "Agentic AI systems and multi-step reasoning",
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
        <rect x="3" y="3" width="12" height="14" rx="2" stroke="var(--acid)" strokeWidth="1.5" />
        <line x1="6" y1="7"  x2="12" y2="7"  stroke="var(--acid)" strokeWidth="1.2" strokeLinecap="round" />
        <line x1="6" y1="10" x2="12" y2="10" stroke="var(--acid)" strokeWidth="1.2" strokeLinecap="round" />
        <line x1="6" y1="13" x2="9"  y2="13" stroke="var(--acid)" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
    text: "Sketchnoting and visual thinking",
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
        <path d="M3 14 L9 4 L15 14 Z" stroke="var(--ink)" strokeWidth="1.5" strokeLinejoin="round" opacity="0.5" />
        <circle cx="9" cy="4" r="1.5" fill="var(--pink)" />
      </svg>
    ),
    text: "Literary fiction — currently reading Ursula K. Le Guin",
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
        <path d="M9 3 C5 3, 2 6, 2 9 C2 13, 5 15.5, 9 15.5 C13 15.5, 16 13, 16 9 C16 6, 13 3, 9 3 Z"
              stroke="var(--acid)" strokeWidth="1.5" />
        <path d="M9 5.5 L10 8.5 L13 8.5 L10.5 10.5 L11.5 13.5 L9 11.5 L6.5 13.5 L7.5 10.5 L5 8.5 L8 8.5 Z"
              fill="var(--acid)" opacity="0.6" />
      </svg>
    ),
    text: "Making playlists for every possible mood",
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
        <path d="M9 15 C9 15, 3 11, 3 7 C3 4.8, 5 3, 7 4 C8 4.5, 9 5.5, 9 5.5 C9 5.5, 10 4.5, 11 4 C13 3, 15 4.8, 15 7 C15 11, 9 15, 9 15 Z"
              fill="var(--pink)" opacity="0.4" stroke="var(--pink)" strokeWidth="1" />
      </svg>
    ),
    text: "Growing a tiny windowsill herb garden",
  },
];

export default function About() {
  const labelRef  = useRef<HTMLHeadingElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-15%" });

  useEffect(() => {
    if (inView) labelRef.current?.classList.add("revealed");
  }, [inView]);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-28 px-6 md:px-16 lg:px-28"
    >
      {/* Floating doodle — small flower */}
      <FloatingDoodle className="absolute top-20 right-12 hidden md:block" period={5.5} amplitude={10}>
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
          {[0, 60, 120, 180, 240, 300].map((deg, i) => (
            <ellipse
              key={i}
              cx={20 + 10 * Math.cos((deg * Math.PI) / 180)}
              cy={20 + 10 * Math.sin((deg * Math.PI) / 180)}
              rx="5" ry="7"
              fill={i % 2 === 0 ? "var(--pink)" : "var(--acid)"}
              opacity="0.45"
              transform={`rotate(${deg}, ${20 + 10 * Math.cos((deg * Math.PI) / 180)}, ${20 + 10 * Math.sin((deg * Math.PI) / 180)})`}
            />
          ))}
          <circle cx="20" cy="20" r="5" fill="var(--acid)" opacity="0.8" />
        </svg>
      </FloatingDoodle>

      {/* ── Section headline ──────────────────────────────────────── */}
      <h2
        ref={labelRef}
        className="font-fraunces font-black write-in mb-16 md:mb-20"
        style={{ fontSize: "clamp(2.5rem, 6vw, 6rem)", color: "var(--ink)" }}
      >
        the human behind the code
      </h2>

      {/* ── Two-column body ───────────────────────────────────────── */}
      <div className="grid md:grid-cols-[1.1fr_0.9fr] gap-16 md:gap-24 items-start">

        {/* Left — bio paragraphs + small portrait blob in corner */}
        <motion.div
          className="relative space-y-6"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.75, ease: [0.4, 0, 0.2, 1] }}
        >
          {/* Self-portrait blob — tucked top-right of this column */}
          <div className="float-right ml-6 mb-4">
            <IllustrationSpot
              description="self-portrait"
              size={100}
              tint="rgba(212,255,61,0.15)"
            />
          </div>

          <p className="font-inter text-base leading-loose" style={{ color: "var(--ink)", opacity: 0.8 }}>
            I&rsquo;m an AI / Data Scientist who spends most of her days wrangling large language
            models, building RAG pipelines, and figuring out why agentic systems do the opposite
            of what you expect. I find the messy middle between research and production the most
            interesting place to be.
          </p>
          <p className="font-inter text-base leading-loose" style={{ color: "var(--ink)", opacity: 0.8 }}>
            But I&rsquo;m not just a tech person. I draw (mostly ink and watercolour), I write
            (essays, not just code comments), and I think out loud — in notebooks, diagrams, and
            occasionally on the internet. The sketchbook and the terminal live on the same desk.
          </p>
          <p className="font-inter text-base leading-loose" style={{ color: "var(--ink)", opacity: 0.8 }}>
            I believe the best engineers are also curious humans. I&rsquo;m trying to be both.
          </p>
        </motion.div>

        {/* Right — currently into list */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.75, ease: [0.4, 0, 0.2, 1], delay: 0.1 }}
        >
          <h4
            className="font-fraunces font-semibold mb-7"
            style={{ fontSize: "clamp(1.4rem, 2.5vw, 2rem)", color: "var(--ink)" }}
          >
            currently into
          </h4>
          <ul className="space-y-5">
            {currentlyInto.map((item, i) => (
              <motion.li
                key={i}
                className="flex items-start gap-3"
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.08, duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
                whileHover={{ x: 4, transition: { duration: 0.15 } }}
              >
                <span className="mt-0.5 shrink-0">{item.icon}</span>
                <span className="font-patrick text-lg leading-snug" style={{ color: "var(--ink)", opacity: 0.8 }}>
                  {item.text}
                </span>
              </motion.li>
            ))}
          </ul>
        </motion.div>

      </div>
    </section>
  );
}
