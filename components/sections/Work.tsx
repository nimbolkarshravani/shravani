"use client";

import { useRef, useEffect } from "react";
import { useInView } from "framer-motion";
import ProjectCard from "@/components/ui/ProjectCard";

const projects = [
  {
    title: "Skan AI — Email Classification with LLMs",
    description:
      "Built an intelligent email triage system that uses large language models to classify, route, and prioritise inbound messages at scale. Reduced manual review time significantly.",
    caption: "LLMs · classification · production",
    illustrationDesc: "email sorting robot with colourful envelopes",
    rotation: -1.8,
  },
  {
    title: "Lung Disease Classifier — Award-Winning Paper",
    description:
      "Developed a deep-learning model for automated lung disease detection from X-ray images. Research was recognised with an award at a national conference.",
    caption: "computer vision · research award",
    illustrationDesc: "X-ray image with glowing lung silhouette",
    rotation: 1.3,
  },
  {
    title: "Coming Soon — New Project",
    description:
      "Something exciting is in the works. A new wrapper will land here once it's ready to show. Stay tuned.",
    caption: "placeholder · watch this space ✦",
    illustrationDesc: "mystery project — placeholder",
    rotation: -0.7,
  },
];

export default function Work() {
  const labelRef = useRef<HTMLSpanElement>(null);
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
      id="work"
      className="relative py-28 px-6 md:px-16 lg:px-24"
      style={{ backgroundColor: "var(--hot-pink)" }}
    >
      {/* Halftone dot pattern overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(42,37,32,0.12) 0.8px, transparent 0.8px)",
          backgroundSize: "14px 14px",
          opacity: 0.4,
        }}
      />

      <div className="relative max-w-7xl mx-auto">
        {/* Section label */}
        <div className="mb-6">
          <span
            ref={labelRef}
            className="font-caveat write-in text-cream text-3xl md:text-4xl"
            style={{ color: "var(--cream)" }}
          >
            the wrapper collection
          </span>
        </div>
        <p
          className="font-inter text-sm mb-14"
          style={{ color: "var(--cream)", opacity: 0.7 }}
        >
          shipped products and published research
        </p>

        {/* Project cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-14 items-start">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.title}
              {...project}
              delay={i * 0.15}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
