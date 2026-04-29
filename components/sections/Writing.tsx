"use client";

import { useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import FloatingDoodle from "@/components/ui/FloatingDoodle";

/*
 * Writing — "torn paper scraps" aesthetic.
 * Cards are plain cream divs with different rotations and horizontal offsets.
 * No borders, no boxes — a slight drop shadow and rotation reads as a scrap.
 *
 * The slight negative margin-top on cards 2 & 3 creates a gentle overlap
 * that reinforces the "pile of notes on a desk" feeling.
 */

const posts = [
  {
    title:   "Why RAG Is Still Hard (And What I've Learned Building It)",
    excerpt: "Retrieval-Augmented Generation sounds simple on paper. In practice it's a lesson in humility. Here's what actually broke in production.",
    tag:     "engineering · LLMs",
    date:    "coming soon",
    rotate:  -2.2,
    offset:  "0%",   // left offset as % of container
    width:   "72%",  // desktop card width
  },
  {
    title:   "Drawing to Think: How Sketchnotes Make Me a Better Engineer",
    excerpt: "Before I write a single line of code, I draw the system. Not a formal diagram — a messy, annotated sketch. This is why visual thinking is my secret weapon.",
    tag:     "process · creativity",
    date:    "coming soon",
    rotate:  1.4,
    offset:  "18%",
    width:   "68%",
  },
  {
    title:   "Agentic AI: What the Hype Gets Wrong",
    excerpt: "Everyone's building agents. Few are building reliable ones. A look at failure modes nobody talks about and the mental models that actually help.",
    tag:     "AI · opinion",
    date:    "coming soon",
    rotate:  -1,
    offset:  "8%",
    width:   "70%",
  },
];

export default function Writing() {
  const labelRef  = useRef<HTMLSpanElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-15%" });

  useEffect(() => {
    if (inView) labelRef.current?.classList.add("revealed");
  }, [inView]);

  return (
    <section
      ref={sectionRef}
      id="writing"
      className="relative py-28 px-6 md:px-16 lg:px-28 overflow-hidden"
    >
      {/* Floating doodle — pen nib, left side */}
      <FloatingDoodle className="absolute bottom-32 right-10 hidden md:block" period={4.5} amplitude={12}>
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M16 2 L26 12 L18 28 L14 28 L6 12 Z" fill="var(--acid)" opacity="0.6" />
          <path d="M14 28 L16 32 L18 28 Z" fill="var(--ink)" opacity="0.5" />
          <line x1="11" y1="14" x2="21" y2="14" stroke="var(--ink)" strokeWidth="1.5" opacity="0.3" />
        </svg>
      </FloatingDoodle>

      {/* ── Section label ─────────────────────────────────────────── */}
      <div className="mb-20 md:mb-28" style={{ transform: "rotate(1.2deg)", transformOrigin: "left center" }}>
        <span
          ref={labelRef}
          className="font-patrick write-in"
          style={{ fontSize: "clamp(2rem, 5vw, 4.5rem)", color: "var(--ink)", opacity: 0.85 }}
        >
          what I&rsquo;ve been thinking
        </span>
      </div>

      {/* ── Scrap pile ───────────────────────────────────────────────── */}
      <div className="relative flex flex-col gap-0">
        {posts.map((post, i) => (
          <motion.article
            key={post.title}
            className="relative group"
            style={{
              /* Negative top margin creates slight overlap — scrap pile effect */
              marginTop: i === 0 ? 0 : -28,
              /* On mobile: stack normally, full width */
            }}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: i * 0.12, duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
            whileHover={{ y: -10, rotate: 0, zIndex: 10, transition: { duration: 0.25 } }}
          >
            <div
              style={{
                transform: `rotate(${post.rotate}deg)`,
                transformOrigin: "center center",
                /* Desktop: variable width + offset; mobile: full width */
                width: "100%",
                /* Drop shadow — no border, just depth */
                boxShadow: "0 8px 40px rgba(26,22,20,0.10)",
                background: "var(--cream)",
                padding: "clamp(1.5rem, 3vw, 2.5rem)",
                borderRadius: "4px",
              }}
            >
              {/* Tag + date row */}
              <div className="flex items-center gap-4 mb-3">
                <span
                  className="font-patrick text-sm"
                  style={{ color: "var(--pink)", opacity: 0.9 }}
                >
                  {post.tag}
                </span>
                <span
                  className="font-patrick text-sm"
                  style={{ color: "var(--ink)", opacity: 0.35 }}
                >
                  {post.date}
                </span>
              </div>

              {/* Title */}
              <h3
                className="font-fraunces font-black leading-tight relative inline-block"
                style={{ fontSize: "clamp(1.4rem, 3vw, 2.4rem)", color: "var(--ink)" }}
              >
                {post.title}
                {/* Hover underline wipe */}
                <span
                  className="block absolute bottom-0 left-0 h-[2.5px] w-full origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"
                  style={{ background: "var(--acid)" }}
                />
              </h3>

              {/* Excerpt */}
              <p
                className="font-inter text-sm leading-relaxed mt-3 max-w-prose"
                style={{ color: "var(--ink)", opacity: 0.65 }}
              >
                {post.excerpt}
              </p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
