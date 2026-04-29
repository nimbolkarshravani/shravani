"use client";

import { useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";

/*
 * Writing — calm single-column, same max-width as Work.
 * Removed the giant tilted header and rotated scraps.
 * Posts are simple text units with a pink tag and "coming soon" note.
 */

const EASE = [0.4, 0, 0.2, 1] as [number, number, number, number];

const posts = [
  {
    title: "Why RAG Is Still Hard (And What I've Learned Building It)",
    excerpt:
      "Retrieval-Augmented Generation sounds simple on paper. In practice it's a lesson in humility. Here's what actually broke in production.",
    tag: "engineering · LLMs",
  },
  {
    title: "Drawing to Think: How Sketchnotes Make Me a Better Engineer",
    excerpt:
      "Before I write a single line of code, I draw the system. Not a formal diagram — a messy, annotated sketch.",
    tag: "process · creativity",
  },
  {
    title: "Agentic AI: What the Hype Gets Wrong",
    excerpt:
      "Everyone's building agents. Few are building reliable ones. A look at failure modes nobody talks about.",
    tag: "AI · opinion",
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
      className="py-24 px-6"
    >
      <div className="mx-auto" style={{ maxWidth: 720 }}>

        {/* Section label */}
        <div className="mb-14">
          <span
            ref={labelRef}
            className="font-patrick write-in"
            style={{ fontSize: "clamp(28px, 4vw, 44px)", color: "var(--ink)", opacity: 0.85 }}
          >
            what I&rsquo;ve been thinking
          </span>
        </div>

        <div className="flex flex-col" style={{ gap: 48 }}>
          {posts.map((post, i) => (
            <motion.article
              key={post.title}
              className="group"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.1, duration: 0.55, ease: EASE }}
            >
              {/* Tag */}
              <p
                className="font-patrick mb-2"
                style={{ fontSize: 13, color: "var(--pink)", opacity: 0.85 }}
              >
                {post.tag}
              </p>

              {/* Title */}
              <h3
                className="font-fraunces font-bold leading-snug"
                style={{ fontSize: "clamp(20px, 2.5vw, 28px)", color: "var(--ink)" }}
              >
                {post.title}
              </h3>

              {/* Excerpt */}
              <p
                className="font-inter mt-2 leading-relaxed"
                style={{ fontSize: 15, color: "var(--ink)", opacity: 0.65 }}
              >
                {post.excerpt}
              </p>

              {/* Coming soon note */}
              <p
                className="font-patrick mt-3"
                style={{ fontSize: 13, color: "var(--ink)", opacity: 0.35 }}
              >
                coming soon
              </p>
            </motion.article>
          ))}
        </div>

      </div>
    </section>
  );
}
