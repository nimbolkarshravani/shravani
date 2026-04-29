"use client";

import { useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import PlaceholderIllustration from "@/components/ui/PlaceholderIllustration";

const currentlyInto = [
  { emoji: "🤖", text: "Agentic AI systems and multi-step reasoning" },
  { emoji: "✏️", text: "Sketchnoting and visual thinking" },
  { emoji: "📚", text: "Literary fiction — currently reading Ursula K. Le Guin" },
  { emoji: "🎵", text: "Making playlists for every possible mood" },
  { emoji: "🌱", text: "Growing the tiniest windowsill herb garden" },
];

export default function About() {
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
      id="about"
      className="py-28 px-6 md:px-16 lg:px-24"
      style={{ backgroundColor: "var(--sunshine)" }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section label */}
        <div className="mb-16">
          <span
            ref={labelRef}
            className="font-caveat write-in text-3xl md:text-4xl"
            style={{ color: "var(--ink)" }}
          >
            the human behind the code
          </span>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left — illustration */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.75, ease: [0.4, 0, 0.2, 1] }}
          >
            <PlaceholderIllustration
              description="self-portrait — Shravani drawing at her desk"
              className="w-full aspect-[3/4]"
              accentColor="rgba(255,217,61,0.25)"
            />
          </motion.div>

          {/* Right — text */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.75, ease: [0.4, 0, 0.2, 1], delay: 0.1 }}
          >
            {/* Bio paragraphs */}
            <div className="space-y-5">
              <p
                className="font-inter text-base leading-loose"
                style={{ color: "var(--ink)", opacity: 0.85 }}
              >
                I&rsquo;m an AI / Data Scientist who spends most of her days wrangling large language
                models, building RAG pipelines, and figuring out why agentic systems do the
                opposite of what you expect. I find the messy middle between research and
                production the most interesting place to be.
              </p>
              <p
                className="font-inter text-base leading-loose"
                style={{ color: "var(--ink)", opacity: 0.85 }}
              >
                But I&rsquo;m not just a tech person. I draw (mostly ink and watercolour), I write
                (essays, not just code comments), and I think out loud — in notebooks, diagrams,
                and occasionally on the internet. The sketchbook and the terminal live on the
                same desk.
              </p>
              <p
                className="font-inter text-base leading-loose"
                style={{ color: "var(--ink)", opacity: 0.85 }}
              >
                I believe the best engineers are also curious humans. I&rsquo;m trying to be both.
              </p>
            </div>

            {/* Currently into */}
            <div className="space-y-4">
              <h4
                className="font-fraunces font-medium text-lg"
                style={{ color: "var(--ink)" }}
              >
                currently into
              </h4>
              <ul className="space-y-3">
                {currentlyInto.map((item) => (
                  <motion.li
                    key={item.text}
                    className="flex items-start gap-3 font-inter text-sm"
                    style={{ color: "var(--ink)", opacity: 0.8 }}
                    whileHover={{ x: 4, opacity: 1 }}
                    transition={{ duration: 0.15 }}
                  >
                    <span className="text-xl leading-none mt-0.5 shrink-0">{item.emoji}</span>
                    <span className="leading-relaxed">{item.text}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
