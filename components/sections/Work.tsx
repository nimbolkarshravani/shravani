"use client";

import { useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import IllustrationSpot from "@/components/ui/IllustrationSpot";
import FloatingDoodle from "@/components/ui/FloatingDoodle";

/*
 * Work — asymmetric layout, no cards, no borders.
 * Three projects float on the cream canvas at different horizontal positions.
 * Layout rhythm:
 *   P1 — left-aligned, 60% wide
 *   P2 — right-aligned, 50% wide, pushed down
 *   P3 — centered, 65% wide, very slight tilt
 *
 * The pink underline on title uses CSS group-hover + scale-x transform
 * (origin-left) so it "wipes in" from left to right on hover.
 */

const projects = [
  {
    title: "Skan AI",
    subtitle: "Email classification with LLMs",
    description:
      "Built an intelligent email triage system that classifies, routes, and prioritises messages at scale using large language models. Took manual review time from hours to minutes.",
    caption: "prod LLMs · NLP · automation",
    illustrationDesc: "robot sorting colourful envelopes",
    tint: "rgba(255,45,135,0.08)",
    align: "left",   // 60% width, left-aligned
  },
  {
    title: "Medbot",
    subtitle: "AI that translates medical reports for patients",
    description:
      "RAG-powered chatbot that converts dense clinical language into plain English, giving patients real answers about their own health without waiting for an appointment.",
    caption: "RAG · healthcare · accessibility",
    illustrationDesc: "friendly robot with a stethoscope",
    tint: "rgba(212,255,61,0.12)",
    align: "right",  // 50% width, right-aligned, offset down
  },
  {
    title: "Lung Disease Classifier",
    subtitle: "Award-winning deep-learning paper",
    description:
      "Deep-learning model for automated lung disease detection from X-ray images. Research recognised with an award at a national conference. Co-authored with two researchers.",
    caption: "computer vision · research · award ✦",
    illustrationDesc: "X-ray with glowing lung silhouette",
    tint: "rgba(255,45,135,0.06)",
    align: "center", // 65% wide, slight tilt
  },
];

const EASE = [0.4, 0, 0.2, 1] as [number, number, number, number];

/* Fade-up entrance shared across all three projects */
const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
};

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
      className="relative py-28 px-6 md:px-16 lg:px-28 overflow-hidden"
    >
      {/* Floating doodle — pencil shape, top-right */}
      <FloatingDoodle className="absolute top-12 right-16 hidden md:block" period={5}>
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <rect x="16" y="2" width="5" height="24" rx="2" fill="var(--ink)" opacity="0.3" />
          <polygon points="16,26 21,26 18.5,34" fill="var(--pink)" opacity="0.6" />
          <rect x="16" y="2" width="5" height="5" rx="1" fill="var(--acid)" opacity="0.7" />
        </svg>
      </FloatingDoodle>

      {/* ── Section label — angled, handwritten ─────────────────────── */}
      <div className="mb-20 md:mb-28" style={{ transform: "rotate(-1.8deg)", transformOrigin: "left center" }}>
        <span
          ref={labelRef}
          className="font-patrick write-in"
          style={{ fontSize: "clamp(2rem, 5vw, 4.5rem)", color: "var(--ink)", opacity: 0.85 }}
        >
          what I&rsquo;ve been building
        </span>
      </div>

      {/* ── Projects ─────────────────────────────────────────────────── */}
      <div className="flex flex-col gap-20 md:gap-28">

        {/* Project 1 — left-aligned, 60% */}
        <motion.article
          className="group w-full md:w-[60%]"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          whileHover={{ rotate: -0.5, y: -6, transition: { duration: 0.3 } }}
        >
          <ProjectInner project={projects[0]} />
        </motion.article>

        {/* Project 2 — right-aligned, 50%, pushed down */}
        <motion.article
          className="group w-full md:w-[50%] md:self-end"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          whileHover={{ rotate: 0.5, y: -6, transition: { duration: 0.3 } }}
        >
          <ProjectInner project={projects[1]} />
        </motion.article>

        {/* Project 3 — centered, 65%, slight tilt at rest */}
        <motion.article
          className="group w-full md:w-[65%] md:mx-auto"
          style={{ rotate: -0.8 }}
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          whileHover={{ rotate: 0, y: -6, transition: { duration: 0.3 } }}
        >
          <ProjectInner project={projects[2]} />
        </motion.article>

      </div>
    </section>
  );
}

/* ── Shared inner layout for a single project ────────────────────── */
function ProjectInner({ project }: { project: typeof projects[number] }) {
  return (
    <div className="flex flex-col gap-4">
      {/* Tiny illustration blob */}
      <IllustrationSpot
        description={project.illustrationDesc}
        size={110}
        tint={project.tint}
      />

      {/* Title with pink swipe-in underline on hover */}
      <div className="mt-2">
        <h3
          className="font-fraunces font-black leading-tight relative inline-block"
          style={{ fontSize: "clamp(2rem, 4.5vw, 3.8rem)", color: "var(--ink)" }}
        >
          {project.title}
          {/* Underline: scaleX 0→1 on parent group hover, wipes left-to-right */}
          <span
            className="block absolute bottom-0 left-0 h-[3px] w-full origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"
            style={{ background: "var(--pink)" }}
          />
        </h3>
        <p className="font-inter font-medium text-base mt-1" style={{ color: "var(--ink)", opacity: 0.45 }}>
          {project.subtitle}
        </p>
      </div>

      <p
        className="font-inter text-base leading-relaxed max-w-prose"
        style={{ color: "var(--ink)", opacity: 0.7 }}
      >
        {project.description}
      </p>

      {/* Handwritten margin-note caption, slightly rotated */}
      <p
        className="font-patrick text-base -rotate-1"
        style={{ color: "var(--pink)", opacity: 0.8 }}
      >
        {project.caption}
      </p>
    </div>
  );
}
