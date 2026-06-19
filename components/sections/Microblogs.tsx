"use client";

import { useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";

/*
 * Microblogs — short-form thought snippets.
 * Same visual language as the rest of the site — cream cards on a
 * coloured section background, Fraunces titles, Inter body.
 */

const posts = [
  {
    title: "Why RAG Is Still Hard",
    excerpt:
      "Retrieval-Augmented Generation sounds simple on paper — fetch context, stuff it in a prompt. In practice, it's a lesson in humility.",
    tag: "engineering · LLMs",
  },
  {
    title: "Drawing to Think",
    excerpt:
      "Before I write a single line of code, I draw the system. Not a formal diagram — a messy, annotated sketch. Visual thinking is my secret weapon.",
    tag: "process · creativity",
  },
  {
    title: "Agentic AI: What the Hype Gets Wrong",
    excerpt:
      "Everyone's building agents. Few are building reliable ones. A look at the failure modes nobody talks about.",
    tag: "AI · opinion",
  },
];

export default function Microblogs() {
  const labelRef  = useRef<HTMLSpanElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-15%" });

  useEffect(() => {
    if (inView && labelRef.current) {
      labelRef.current.classList.add("revealed");
    }
  }, [inView]);

  return (
    <section
      ref={sectionRef}
      id="microblogs"
      className="py-28 px-6 md:px-16 lg:px-24"
      style={{ backgroundColor: "var(--cream)" }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section label */}
        <div className="mb-16">
          <span
            ref={labelRef}
            className="font-caveat write-in text-3xl md:text-4xl"
            style={{ color: "var(--ink)" }}
          >
            micro thoughts
          </span>
        </div>

        {/* Post cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, i) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.12, duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
              whileHover={{ y: -4, boxShadow: "0 16px 48px rgba(42,37,32,0.14)" }}
              className="rounded-xl p-7 space-y-3"
              style={{
                backgroundColor: "var(--cream)",
                boxShadow: "0 4px 20px rgba(42,37,32,0.08)",
                border: "1px solid rgba(42,37,32,0.06)",
              }}
            >
              <span
                className="font-caveat text-base"
                style={{ color: "var(--hot-pink)" }}
              >
                {post.tag}
              </span>
              <h3
                className="font-fraunces font-semibold text-xl leading-snug"
                style={{ color: "var(--ink)" }}
              >
                {post.title}
              </h3>
              <p
                className="font-inter text-sm leading-relaxed"
                style={{ color: "var(--ink)", opacity: 0.7 }}
              >
                {post.excerpt}
              </p>
              <p className="font-caveat text-base" style={{ color: "var(--ink)", opacity: 0.4 }}>
                coming soon ✦
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
