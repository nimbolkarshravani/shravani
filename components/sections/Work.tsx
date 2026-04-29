"use client";

import { useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";

/*
 * Work — calm single-column list, max 720px wide, centered.
 * No blobs, no asymmetry, no illustration placeholders.
 * Playful touch: on hover, a pink underline wipes in left-to-right
 * and a "→" slides in next to the project title.
 */

const EASE = [0.4, 0, 0.2, 1] as [number, number, number, number];

const projects = [
  {
    title: "Skan AI",
    subtitle: "Email classification with LLMs",
    description:
      "Intelligent email triage that classifies, routes, and prioritises messages at scale. Took manual review from hours to minutes in production.",
    tags: ["LLMs", "NLP", "production"],
  },
  {
    title: "Medbot",
    subtitle: "AI that translates medical reports for patients",
    description:
      "RAG-powered chatbot converting dense clinical language into plain English — giving patients real answers without waiting for an appointment.",
    tags: ["RAG", "healthcare", "accessibility"],
  },
  {
    title: "Lung Disease Classifier",
    subtitle: "Award-winning deep-learning research",
    description:
      "Deep-learning model for automated lung disease detection from X-rays, recognised with a national conference award. Co-authored with two researchers.",
    tags: ["computer vision", "research", "award ✦"],
  },
];

export default function Work() {
  const labelRef  = useRef<HTMLSpanElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-15%" });

  useEffect(() => {
    if (inView) labelRef.current?.classList.add("revealed");
  }, [inView]);

  return (
    <section
      ref={sectionRef}
      id="work"
      className="py-24 px-6"
    >
      {/* Centered column */}
      <div className="mx-auto" style={{ maxWidth: 720 }}>

        {/* Section label */}
        <div className="mb-14">
          <span
            ref={labelRef}
            className="font-patrick write-in"
            style={{ fontSize: "clamp(28px, 4vw, 44px)", color: "var(--ink)", opacity: 0.85 }}
          >
            what I&rsquo;ve been building
          </span>
        </div>

        {/* Project list */}
        <div className="flex flex-col" style={{ gap: 56 }}>
          {projects.map((project, i) => (
            <motion.article
              key={project.title}
              className="group"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.1, duration: 0.6, ease: EASE }}
            >
              {/* Title row — underline + arrow appear on hover */}
              <h3
                className="font-fraunces font-bold leading-tight"
                style={{ fontSize: "clamp(24px, 3vw, 36px)", color: "var(--ink)" }}
              >
                <span className="relative inline-flex items-center gap-2">
                  <span className="relative">
                    {project.title}
                    {/* Pink underline wipes in left-to-right */}
                    <span
                      className="absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"
                      style={{ background: "var(--pink)" }}
                    />
                  </span>
                  {/* Arrow slides in from left on hover */}
                  <span
                    className="font-inter font-normal opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200"
                    style={{ fontSize: "clamp(18px, 2vw, 26px)", color: "var(--pink)" }}
                  >
                    →
                  </span>
                </span>
              </h3>

              {/* Subtitle */}
              <p
                className="font-inter mt-1"
                style={{ fontSize: 14, color: "var(--ink)", opacity: 0.45 }}
              >
                {project.subtitle}
              </p>

              {/* Description */}
              <p
                className="font-inter mt-3 leading-relaxed"
                style={{ fontSize: 16, color: "var(--ink)", opacity: 0.72 }}
              >
                {project.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-4">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-patrick text-sm px-3 py-0.5 rounded-full"
                    style={{
                      background: "rgba(255,45,135,0.08)",
                      color: "var(--ink)",
                      opacity: 0.75,
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>

      </div>
    </section>
  );
}
