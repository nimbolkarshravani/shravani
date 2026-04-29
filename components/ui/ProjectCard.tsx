"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import PlaceholderIllustration from "./PlaceholderIllustration";

interface ProjectCardProps {
  title: string;
  description: string;
  caption: string;
  illustrationDesc: string;
  rotation: number; /* degrees, e.g. -1.5 */
  delay?: number;
}

export default function ProjectCard({
  title,
  description,
  caption,
  illustrationDesc,
  rotation,
  delay = 0,
}: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ delay, duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
      style={{ rotate: rotation }}
      whileHover={{
        scale: 1.04,
        rotate: 0,
        boxShadow: "0 20px 60px rgba(42,37,32,0.22)",
        transition: { duration: 0.25 },
      }}
      data-hover
      className="rounded-xl overflow-hidden cursor-none"
    >
      {/* Polaroid card */}
      <div
        className="p-4 pb-6 flex flex-col gap-3"
        style={{ backgroundColor: "var(--cream)", boxShadow: "0 8px 32px rgba(42,37,32,0.14)" }}
      >
        {/* Illustration area */}
        <PlaceholderIllustration
          description={illustrationDesc}
          className="w-full aspect-square"
          accentColor="rgba(236,72,153,0.07)"
        />

        {/* Text content */}
        <div className="px-1 pt-2 space-y-1.5">
          <h3
            className="font-fraunces font-semibold leading-snug text-xl"
            style={{ color: "var(--ink)" }}
          >
            {title}
          </h3>
          <p
            className="font-inter text-sm leading-relaxed"
            style={{ color: "var(--ink)", opacity: 0.75 }}
          >
            {description}
          </p>
          <p
            className="font-caveat text-base"
            style={{ color: "var(--hot-pink)" }}
          >
            {caption}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
