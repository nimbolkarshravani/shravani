"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

/*
 * Contact — restrained and simple.
 * "say hi" is the same Fraunces as other section headers (not poster-sized).
 * Links use a hover underline that wipes in left-to-right.
 */

const links = [
  { label: "email",    display: "hello@shravani.dev",                   href: "mailto:hello@shravani.dev" },
  { label: "linkedin", display: "linkedin.com/in/shravani-nimbolkar",   href: "https://linkedin.com/in/shravani-nimbolkar" },
  { label: "github",   display: "github.com/nimbolkarshravani",          href: "https://github.com/nimbolkarshravani" },
];

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-10%" });

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="py-24 px-6"
    >
      <div className="mx-auto" style={{ maxWidth: 720 }}>

        {/* Headline — same scale as other section headers */}
        <motion.h2
          className="font-fraunces font-bold"
          style={{ fontSize: "clamp(28px, 4vw, 44px)", color: "var(--ink)" }}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
        >
          say hi
        </motion.h2>

        <motion.p
          className="font-inter mt-3 leading-relaxed"
          style={{ fontSize: 15, color: "var(--ink)", opacity: 0.55 }}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 0.55 } : {}}
          transition={{ delay: 0.25, duration: 0.5 }}
        >
          I&rsquo;m always happy to talk about AI, creative work, or both at once.
        </motion.p>

        {/* Links */}
        <motion.ul
          className="mt-10 flex flex-col gap-4"
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.35, duration: 0.55 }}
        >
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                target={link.href.startsWith("mailto") ? undefined : "_blank"}
                rel={link.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                data-hover
                className="group inline-flex items-baseline gap-4 font-inter"
                style={{ color: "var(--ink)" }}
              >
                {/* Label — muted, fixed width */}
                <span
                  className="font-patrick shrink-0"
                  style={{ fontSize: 12, opacity: 0.35, width: 56 }}
                >
                  {link.label}
                </span>
                {/* Link text with wipe-in underline */}
                <span className="relative" style={{ fontSize: 16 }}>
                  {link.display}
                  <span
                    className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-250 ease-out"
                    style={{ background: "var(--pink)" }}
                  />
                </span>
              </a>
            </li>
          ))}
        </motion.ul>

        {/* Footer signature */}
        <motion.p
          className="font-patrick mt-20"
          style={{ fontSize: 14, color: "var(--ink)", opacity: 0.28 }}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 0.28 } : {}}
          transition={{ delay: 0.75, duration: 0.5 }}
        >
          made with care by shravani ♥
        </motion.p>

      </div>
    </section>
  );
}
