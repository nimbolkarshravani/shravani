"use client";

import { motion } from "framer-motion";

/*
 * AmbientBackground — two soft blobs that drift slowly in the background,
 * plus one tiny shape that floats across the viewport every 30 seconds.
 *
 * The floater: a small pink ✦ that drifts from left to right at 45% viewport
 * height. It takes 10s to cross, then waits 20s before repeating.
 * Opacity 0.18 — very easy to miss, which is the whole point.
 *
 * Blobs: reduced to two (less overwhelming), opacity 5-7%.
 */

const blobs = [
  {
    style: {
      width: "55vw",
      height: "55vw",
      top: "-15%",
      right: "-10%",
      background: "radial-gradient(circle, rgba(255,45,135,0.07) 0%, transparent 70%)",
    },
    animate: { x: [0, -120, -40, 80, 0], y: [0, 100, 220, 80, 0] },
    duration: 52,
  },
  {
    style: {
      width: "45vw",
      height: "45vw",
      bottom: "-10%",
      left: "-8%",
      background: "radial-gradient(circle, rgba(212,255,61,0.05) 0%, transparent 70%)",
    },
    animate: { x: [0, 160, 80, -60, 0], y: [0, -120, -260, -80, 0] },
    duration: 65,
  },
];

export default function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none", overflow: "hidden" }}
    >
      {/* Soft background blobs */}
      {blobs.map((blob, i) => (
        <motion.div
          key={i}
          style={{ position: "absolute", borderRadius: "50%", ...blob.style }}
          animate={blob.animate}
          transition={{ duration: blob.duration, repeat: Infinity, ease: "linear", delay: i * 10 }}
        />
      ))}

      {/*
       * The one unexpected delight: a tiny ✦ that slowly floats across
       * the page. It takes 10s to cross, disappears, reappears 20s later.
       * Lives at ~45% viewport height — below the fold initially, so you
       * encounter it while scrolling through the site.
       */}
      <motion.div
        style={{
          position: "fixed",
          top: "45%",
          left: 0,
          fontSize: 14,
          color: "var(--pink)",
          opacity: 0.18,
          userSelect: "none",
        }}
        animate={{ x: ["-24px", "calc(100vw + 24px)"] }}
        transition={{
          duration: 10,
          repeat: Infinity,
          /* 10s crossing + 20s wait = 30s total cycle */
          repeatDelay: 20,
          ease: "linear",
          /* Start 8s after page load so it doesn't compete with confetti */
          delay: 8,
        }}
      >
        ✦
      </motion.div>
    </div>
  );
}
