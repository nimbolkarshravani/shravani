"use client";

import { useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";

/*
 * Journey — vertical timeline section.
 * Simple left-aligned timeline with dots and connector line.
 */

const milestones = [
  { year: "2021", title: "Started Computer Science", description: "Began the deep-dive into algorithms, systems, and everything in between." },
  { year: "2022", title: "First Hackathon Win", description: "Took first place at Smart City Hackathon — got hooked on building fast under pressure." },
  { year: "2023", title: "Published Research", description: "Lung disease classification paper accepted by Springer. First taste of academic publishing." },
  { year: "2023", title: "Built Skan AI", description: "Shipped an LLM-powered email triage system to production. First real encounter with scale." },
  { year: "2024", title: "AI / Data Scientist", description: "Working with LLMs, RAG pipelines, and agentic systems. The sketchbook still lives next to the terminal." },
];

export default function Journey() {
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
      id="journey"
      className="py-28 px-6 md:px-16 lg:px-24"
      style={{ backgroundColor: "var(--grass-green)" }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section label */}
        <div className="mb-16">
          <span
            ref={labelRef}
            className="font-caveat write-in text-3xl md:text-4xl"
            style={{ color: "var(--ink)" }}
          >
            the journey so far
          </span>
        </div>

        {/* Timeline */}
        <div className="relative pl-8 md:pl-12">
          {/* Vertical connector line */}
          <div
            className="absolute left-3 md:left-5 top-2 bottom-2 w-px"
            style={{ backgroundColor: "var(--ink)", opacity: 0.2 }}
          />

          <div className="flex flex-col gap-12 md:gap-16">
            {milestones.map((m, i) => (
              <motion.div
                key={i}
                className="relative"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: i * 0.1, duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
              >
                {/* Timeline dot */}
                <div
                  className="absolute -left-8 md:-left-12 top-1.5 w-3 h-3 rounded-full border-2"
                  style={{
                    backgroundColor: "var(--cream)",
                    borderColor: "var(--ink)",
                  }}
                />

                {/* Year badge */}
                <span
                  className="font-caveat text-base"
                  style={{ color: "var(--ink)", opacity: 0.5 }}
                >
                  {m.year}
                </span>

                {/* Title */}
                <h3
                  className="font-fraunces font-bold text-xl md:text-2xl mt-1 leading-snug"
                  style={{ color: "var(--ink)" }}
                >
                  {m.title}
                </h3>

                {/* Description */}
                <p
                  className="font-inter text-sm md:text-base mt-2 leading-relaxed max-w-lg"
                  style={{ color: "var(--ink)", opacity: 0.75 }}
                >
                  {m.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
