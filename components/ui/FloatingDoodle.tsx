"use client";

import { motion } from "framer-motion";
import { CSSProperties, ReactNode } from "react";

interface FloatingDoodleProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  /* How far it bobs in px — 14 is the default, feels gentle */
  amplitude?: number;
  /* Duration of one bob cycle in seconds */
  period?: number;
}

/*
 * Wraps any SVG or element and makes it gently bob up and down forever.
 * Used for the small decorative doodles scattered through each section.
 */
export default function FloatingDoodle({
  children,
  className,
  style,
  amplitude = 14,
  period = 3.8,
}: FloatingDoodleProps) {
  return (
    <motion.div
      className={className}
      style={style}
      animate={{ y: [0, -amplitude, 0] }}
      transition={{
        duration: period,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      {children}
    </motion.div>
  );
}
