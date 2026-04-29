"use client";

import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";

/*
 * Confetti burst — fires once on first page load, never again.
 * 28 small rectangles in pink + acid-green fall from the top of the hero,
 * drift sideways, rotate, and fade out over ~3.5s. Subtle, not Times Square.
 */

const COLORS = ["#FF2D87", "#D4FF3D", "#FF2D87", "#D4FF3D", "#FF2D87", "#FF2D87", "#D4FF3D"];
const N = 28;

function rand(min: number, max: number) {
  return min + Math.random() * (max - min);
}

interface Piece {
  id: number;
  x: number;        // starting left position in vw
  width: number;
  height: number;
  color: string;
  rotateStart: number;
  rotateEnd: number;
  delay: number;
  duration: number;
  drift: number;    // horizontal drift px during fall
}

function makePieces(): Piece[] {
  return Array.from({ length: N }, (_, i) => ({
    id: i,
    x: rand(2, 98),
    width: rand(5, 9),
    height: rand(8, 14),
    color: COLORS[i % COLORS.length],
    rotateStart: rand(-60, 60),
    rotateEnd: rand(-200, 200),
    delay: rand(0, 1.0),
    duration: rand(2.2, 3.6),
    drift: rand(-80, 80),
  }));
}

export default function Confetti() {
  const [pieces, setPieces] = useState<Piece[]>([]);
  const [alive, setAlive] = useState(true);
  // Use a ref so we only generate pieces once even in Strict Mode double-invoke
  const generated = useRef(false);

  useEffect(() => {
    if (generated.current) return;
    generated.current = true;
    setPieces(makePieces());

    // Unmount the whole layer after the longest possible fall (1s delay + 3.6s fall + small buffer)
    const t = setTimeout(() => setAlive(false), 5200);
    return () => clearTimeout(t);
  }, []);

  if (!alive) return null;

  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 200,
        overflow: "hidden",
      }}
    >
      {pieces.map((p) => (
        <motion.div
          key={p.id}
          style={{
            position: "absolute",
            top: -20,
            left: `${p.x}vw`,
            width: p.width,
            height: p.height,
            background: p.color,
            borderRadius: 2,
            rotate: p.rotateStart,
            opacity: 1,
          }}
          animate={{
            y: "105vh",
            x: p.drift,
            rotate: p.rotateEnd,
            opacity: [1, 1, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            ease: "easeIn",
            opacity: { times: [0, 0.65, 1] },
          }}
        />
      ))}
    </div>
  );
}
