"use client";

import { motion } from "framer-motion";

interface WritingCardProps {
  title: string;
  excerpt: string;
  tag: string;
  delay?: number;
}

export default function WritingCard({ title, excerpt, tag, delay = 0 }: WritingCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay, duration: 0.65, ease: [0.4, 0, 0.2, 1] }}
      whileHover={{ y: -4, boxShadow: "0 16px 48px rgba(42,37,32,0.14)" }}
      data-hover
      className="rounded-xl p-7 space-y-3 cursor-none"
      style={{ backgroundColor: "var(--cream)", boxShadow: "0 4px 20px rgba(42,37,32,0.08)" }}
    >
      <span
        className="font-caveat text-base"
        style={{ color: "var(--grass-green)", filter: "brightness(0.75)" }}
      >
        {tag}
      </span>
      <h3
        className="font-fraunces font-semibold text-xl leading-snug"
        style={{ color: "var(--ink)" }}
      >
        {title}
      </h3>
      <p
        className="font-inter text-sm leading-relaxed"
        style={{ color: "var(--ink)", opacity: 0.7 }}
      >
        {excerpt}
      </p>
      <p className="font-caveat text-base" style={{ color: "var(--ink)", opacity: 0.45 }}>
        coming soon ✦
      </p>
    </motion.article>
  );
}
