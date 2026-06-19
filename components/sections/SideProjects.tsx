"use client";

import { useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";

/*
 * "what I'm building on the side" — comic-zine style venture cards.
 * 5 cards in a 2-col grid (1-col on mobile), each with a thin colored
 * top border, slight rotation for a casual feel, and a hover that
 * straightens, lifts, and thickens the top border.
 */

const BORDER_COLORS = ["#EC4899", "#F97316", "#FFD93D", "#3B82F6", "#EC4899"];

const ventures = [
  { name: "Medbot",          tagline: "AI that translates medical reports for patients" },
  { name: "Ideary",          tagline: "your digital diary" },
  { name: "Optimax",         tagline: "helps you optimize for your objective" },
  { name: "Token Optimizer", tagline: "say no to tokenmaxing" },
  { name: "Notabot",         tagline: "for those annoying Workday applications" },
];

/* Slight random-ish rotations for each card — hard-coded for consistency */
const ROTATIONS = [-1.3, 1.0, -0.8, 1.4, -1.1];

export default function SideProjects() {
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
      id="side-projects"
      className="relative py-28 px-6 md:px-16 lg:px-24"
      style={{ backgroundColor: "var(--cream)" }}
    >
      {/* Halftone dot pattern — matches the wrapper collection */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(42,37,32,0.10) 0.8px, transparent 0.8px)",
          backgroundSize: "14px 14px",
          opacity: 0.35,
        }}
      />

      <div className="relative max-w-7xl mx-auto">
        {/* Section header */}
        <div className="mb-6">
          <h2
            className="font-inter font-bold text-2xl md:text-3xl lg:text-4xl"
            style={{ color: "var(--ink)" }}
          >
            what I&rsquo;m building on the side
          </h2>
        </div>
        <p
          className="font-caveat text-xl md:text-2xl mb-14"
          style={{ color: "var(--ink)", opacity: 0.55 }}
        >
          personal ventures, POCs, independent R&amp;D
        </p>

        {/* Card grid: 2 cols desktop, 1 col mobile */}
        <div className="grid md:grid-cols-2 gap-8 md:gap-10">
          {ventures.map((venture, i) => (
            <motion.div
              key={venture.name}
              className="group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.1, duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
              /* Resting rotation — straightens to 0 on hover */
              style={{ rotate: ROTATIONS[i] }}
              whileHover={{
                rotate: 0,
                y: -6,
                transition: { duration: 0.2 },
              }}
            >
              <div
                className="rounded-lg p-6 md:p-7 flex flex-col gap-3 transition-shadow duration-200 group-hover:shadow-lg"
                style={{
                  backgroundColor: "var(--cream)",
                  /* 4px colored top border — thickens to 6px on hover via inline override */
                  borderTop: `4px solid ${BORDER_COLORS[i]}`,
                  boxShadow: "0 4px 20px rgba(42,37,32,0.08)",
                }}
              >
                {/* Thicker border on hover — overlay trick */}
                <div
                  className="absolute top-0 left-0 right-0 h-0 group-hover:h-[6px] transition-all duration-200 rounded-t-lg"
                  style={{ backgroundColor: BORDER_COLORS[i] }}
                />

                {/* Product name */}
                <h3
                  className="font-inter font-bold text-lg md:text-xl"
                  style={{ color: "var(--ink)" }}
                >
                  {venture.name}
                </h3>

                {/* Tagline */}
                <p
                  className="font-inter italic text-sm md:text-base leading-relaxed"
                  style={{ color: "var(--ink)", opacity: 0.65 }}
                >
                  {venture.tagline}
                </p>

                {/* Explore link */}
                <span
                  className="font-inter text-sm font-medium mt-1"
                  style={{ color: "var(--hot-pink)" }}
                >
                  → explore
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
