"use client";

import { useRef, useEffect } from "react";
import { useInView } from "framer-motion";
import WritingCard from "@/components/ui/WritingCard";

const posts = [
  {
    title: "Why RAG Is Still Hard (And What I've Learned Building It)",
    excerpt:
      "Retrieval-Augmented Generation sounds simple on paper — fetch context, stuff it in a prompt. In practice, it's a lesson in humility. Here's what actually broke in production.",
    tag: "engineering · LLMs",
  },
  {
    title: "Drawing to Think: How Sketchnotes Make Me a Better Engineer",
    excerpt:
      "Before I write a single line of code, I draw the system. Not a formal diagram — a messy, annotated sketch. This is why visual thinking is my secret weapon.",
    tag: "process · creativity",
  },
  {
    title: "Agentic AI: What the Hype Gets Wrong",
    excerpt:
      "Everyone's building agents. Few are building reliable ones. A look at the failure modes nobody talks about and the mental models that actually help.",
    tag: "AI · opinion",
  },
];

export default function Writing() {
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
      id="writing"
      className="py-28 px-6 md:px-16 lg:px-24"
      style={{ backgroundColor: "var(--grass-green)" }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section label */}
        <div className="mb-16">
          <span
            ref={labelRef}
            className="font-caveat write-in text-3xl md:text-4xl"
            style={{ color: "var(--ink)" }}
          >
            what I&rsquo;ve been thinking
          </span>
        </div>

        {/* Writing cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, i) => (
            <WritingCard key={post.title} {...post} delay={i * 0.12} />
          ))}
        </div>
      </div>
    </section>
  );
}
