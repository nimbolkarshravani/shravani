"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/*
 * Custom cursor: a small pink 5-pointed star that tracks the mouse.
 * Spring config (stiffness 600, damping 30) gives a slight lag that
 * feels like the cursor has a tiny bit of weight — reads as "alive".
 *
 * On hover over links/buttons: star rotates 180° and scales up 1.8×.
 */

const SPRING = { stiffness: 600, damping: 30, mass: 0.5 };

export default function CustomCursor() {
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Spring-smoothed position — the lag is what makes it feel wobbly
  const x = useSpring(mouseX, SPRING);
  const y = useSpring(mouseY, SPRING);

  const [hovered, setHovered] = useState(false);
  const observerRef = useRef<MutationObserver | null>(null);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const onEnter = () => setHovered(true);
    const onLeave = () => setHovered(false);

    const attachListeners = () => {
      document.querySelectorAll("a, button, [data-hover]").forEach((el) => {
        el.removeEventListener("mouseenter", onEnter);
        el.removeEventListener("mouseleave", onLeave);
        el.addEventListener("mouseenter", onEnter);
        el.addEventListener("mouseleave", onLeave);
      });
    };

    document.addEventListener("mousemove", onMove);
    attachListeners();

    // Re-attach when new interactive elements are added to the DOM
    observerRef.current = new MutationObserver(attachListeners);
    observerRef.current.observe(document.body, { childList: true, subtree: true });

    return () => {
      document.removeEventListener("mousemove", onMove);
      observerRef.current?.disconnect();
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <motion.div
      id="cursor-dot"
      style={{
        x,
        y,
        // Translate so the star's center sits on the cursor hotspot
        translateX: "-50%",
        translateY: "-50%",
      }}
      animate={{
        scale: hovered ? 1.8 : 1,
        rotate: hovered ? 180 : 0,
      }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
    >
      {/* 5-pointed star in pink */}
      <svg
        width="22"
        height="22"
        viewBox="0 0 22 22"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M11 2 L13.1 8.3 L19.8 8.3 L14.3 12.2 L16.4 18.5 L11 14.6 L5.6 18.5 L7.7 12.2 L2.2 8.3 L8.9 8.3 Z"
          fill="#FF2D87"
        />
      </svg>
    </motion.div>
  );
}
