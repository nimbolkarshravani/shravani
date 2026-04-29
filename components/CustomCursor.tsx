"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/*
 * Cursor: an 8px pink dot with a 24px ring that trails ~0.1s behind.
 * Two independent springs — the dot is stiff (near-instant), the ring
 * is soft (lags). The lag is what makes it feel alive without being flashy.
 */

const DOT_SPRING  = { stiffness: 900, damping: 40, mass: 0.4 };
const RING_SPRING = { stiffness: 160, damping: 24, mass: 0.5 };

export default function CustomCursor() {
  const mx = useMotionValue(-100);
  const my = useMotionValue(-100);

  const dotX  = useSpring(mx, DOT_SPRING);
  const dotY  = useSpring(my, DOT_SPRING);
  const ringX = useSpring(mx, RING_SPRING);
  const ringY = useSpring(my, RING_SPRING);

  useEffect(() => {
    const move = (e: MouseEvent) => { mx.set(e.clientX); my.set(e.clientY); };
    document.addEventListener("mousemove", move);
    return () => document.removeEventListener("mousemove", move);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // translateX/Y on a motion.div style prop are Framer Motion motion values,
  // not CSS properties — pass them directly on the motion element, not in a shared object.
  const base = {
    position: "fixed" as const,
    top: 0,
    left: 0,
    borderRadius: "50%",
    pointerEvents: "none" as const,
  };

  return (
    <>
      {/* Trailing ring */}
      <motion.div
        aria-hidden="true"
        style={{
          ...base,
          width: 24,
          height: 24,
          border: "1.5px solid var(--pink)",
          opacity: 0.45,
          zIndex: 99998,
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      />
      {/* Dot */}
      <motion.div
        aria-hidden="true"
        style={{
          ...base,
          width: 8,
          height: 8,
          background: "var(--pink)",
          zIndex: 99999,
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      />
    </>
  );
}
