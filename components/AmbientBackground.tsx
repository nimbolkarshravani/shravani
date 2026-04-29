"use client";

import { motion } from "framer-motion";

/*
 * Three large radial-gradient blobs drift slowly across the viewport.
 * They're fixed so they move independent of scroll.
 * Opacity: 7–9% so they're felt, not seen.
 *
 * Keyframe arrays define a lazy path: start → wander → return.
 * Using ease:"linear" so the motion never rushes or stutters.
 */

const blobs = [
  {
    // Pink blob — top-right, drifts toward center-left
    style: {
      width: "70vw",
      height: "70vw",
      top: "-20%",
      right: "-15%",
      background: "radial-gradient(circle, rgba(255,45,135,0.09) 0%, transparent 70%)",
    },
    animate: {
      x: [0, -180, -80, 60, 0],
      y: [0, 120, 280, 100, 0],
    },
    duration: 50,
  },
  {
    // Acid blob — bottom-left, drifts toward center-right
    style: {
      width: "55vw",
      height: "55vw",
      bottom: "-15%",
      left: "-10%",
      background: "radial-gradient(circle, rgba(212,255,61,0.07) 0%, transparent 70%)",
    },
    animate: {
      x: [0, 200, 100, -80, 0],
      y: [0, -150, -300, -100, 0],
    },
    duration: 62,
  },
  {
    // Pink blob — mid-center, slow drift
    style: {
      width: "45vw",
      height: "45vw",
      top: "40%",
      left: "30%",
      background: "radial-gradient(circle, rgba(255,45,135,0.06) 0%, transparent 70%)",
    },
    animate: {
      x: [0, 120, -60, 40, 0],
      y: [0, -80, 60, -40, 0],
    },
    duration: 45,
  },
];

export default function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none", overflow: "hidden" }}
    >
      {blobs.map((blob, i) => (
        <motion.div
          key={i}
          style={{ position: "absolute", borderRadius: "50%", ...blob.style }}
          animate={blob.animate}
          transition={{
            duration: blob.duration,
            repeat: Infinity,
            ease: "linear",
            // Offset each blob so they don't all start moving together
            delay: i * 8,
          }}
        />
      ))}
    </div>
  );
}
