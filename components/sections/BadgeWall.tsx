"use client";

import { useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";

/*
 * Badge Wall / "the trophy shelf" — two badge clusters in a horizontal
 * scroll row, separated by a small visual gap.
 *
 * Each badge is a sticker-style pill: rounded, solid palette color bg,
 * bold text. Hover triggers a wiggle animation (rotate ±4deg).
 *
 * Cluster 1: "wins & recognition" (3 badges)
 * Cluster 2: "hackathons" (4 badges)
 */

const PALETTE = ["#EC4899", "#6BCB77", "#FFD93D", "#3B82F6", "#F97316", "#EC4899", "#6BCB77"];

const cluster1 = {
  label: "wins & recognition",
  badges: [
    "1st Prize — Smart City Hackathon",
    "Springer Publication — Lung Disease paper",
    "Berkeley Merit Scholarship",
  ],
};

const cluster2 = {
  label: "hackathons",
  badges: [
    "uHack 2.0 — 5th place",
    "Beat the Heat — 11th place",
    "Purplle Hackathon — round 2 selection",
    "Simplify Hackathon — participated",
  ],
};

function BadgeSticker({ text, color, delay }: { text: string; color: string; delay: number }) {
  return (
    <motion.div
      className="shrink-0"
      initial={{ opacity: 0, scale: 0.85 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
      whileHover={{
        rotate: [0, -4, 4, -2, 0],
        transition: { duration: 0.4 },
      }}
    >
      <div
        className="px-5 py-2.5 rounded-full font-inter font-bold text-xs md:text-sm whitespace-nowrap select-none"
        style={{
          backgroundColor: color,
          color: "var(--ink)",
          boxShadow: "0 2px 8px rgba(42,37,32,0.12)",
        }}
      >
        {text}
      </div>
    </motion.div>
  );
}

export default function BadgeWall() {
  const labelRef  = useRef<HTMLSpanElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-15%" });

  useEffect(() => {
    if (inView && labelRef.current) {
      labelRef.current.classList.add("revealed");
    }
  }, [inView]);

  return (
    <section
      ref={sectionRef}
      id="badges"
      className="py-28 px-6 md:px-16 lg:px-24"
      style={{ backgroundColor: "var(--sunshine)" }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section label */}
        <div className="mb-16">
          <span
            ref={labelRef}
            className="font-caveat write-in text-3xl md:text-4xl"
            style={{ color: "var(--ink)" }}
          >
            the trophy shelf
          </span>
        </div>

        {/* Horizontal scroll row containing both clusters */}
        <div
          className="overflow-x-auto pb-4 -mx-6 px-6 md:-mx-16 md:px-16 lg:-mx-24 lg:px-24"
          style={{ scrollbarWidth: "thin", scrollbarColor: "rgba(42,37,32,0.15) transparent" }}
        >
          <div className="flex items-start gap-0">

            {/* ── Cluster 1: wins & recognition ──────────────────── */}
            <div className="flex flex-col gap-3 shrink-0">
              <span
                className="font-caveat text-base md:text-lg"
                style={{ color: "var(--ink)", opacity: 0.55 }}
              >
                {cluster1.label}
              </span>
              <div className="flex gap-3">
                {cluster1.badges.map((badge, i) => (
                  <BadgeSticker
                    key={badge}
                    text={badge}
                    color={PALETTE[i % PALETTE.length]}
                    delay={i * 0.08}
                  />
                ))}
              </div>
            </div>

            {/* Visual gap between clusters */}
            <div className="shrink-0 w-10 md:w-16" />

            {/* ── Cluster 2: hackathons ───────────────────────────── */}
            <div className="flex flex-col gap-3 shrink-0">
              <span
                className="font-caveat text-base md:text-lg"
                style={{ color: "var(--ink)", opacity: 0.55 }}
              >
                {cluster2.label}
              </span>
              <div className="flex gap-3">
                {cluster2.badges.map((badge, i) => (
                  <BadgeSticker
                    key={badge}
                    text={badge}
                    /* Offset into the palette so cluster 2 starts on different colours */
                    color={PALETTE[(i + 3) % PALETTE.length]}
                    delay={0.24 + i * 0.08}
                  />
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
