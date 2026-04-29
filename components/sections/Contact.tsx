"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import FloatingDoodle from "@/components/ui/FloatingDoodle";

/*
 * Contact — big, minimal.
 * "say hi" in massive pink Fraunces is the entire visual statement.
 * Links below in clean Inter; hover reveals an underline that wipes in.
 * Footer signature in Patrick Hand with a tiny hand-drawn doodle.
 */

const links = [
  {
    label: "hello@shravani.dev",
    display: "hello@shravani.dev",
    href: "mailto:hello@shravani.dev",
  },
  {
    label: "linkedin",
    display: "linkedin.com/in/shravani-nimbolkar",
    href: "https://linkedin.com/in/shravani-nimbolkar",
  },
  {
    label: "github",
    display: "github.com/nimbolkarshravani",
    href: "https://github.com/nimbolkarshravani",
  },
];

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-10%" });

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative py-32 px-6 md:px-16 lg:px-28"
    >
      {/* Floating doodle — small wavy line */}
      <FloatingDoodle className="absolute top-20 right-20 hidden md:block" period={4} amplitude={16}>
        <svg width="48" height="24" viewBox="0 0 48 24" fill="none" aria-hidden="true">
          <path
            d="M2 12 C8 4, 14 20, 20 12 S32 4, 38 12 S44 20, 46 12"
            stroke="var(--acid)"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </FloatingDoodle>

      {/* ── Big "say hi" ──────────────────────────────────────────── */}
      <motion.h2
        className="font-fraunces font-black italic leading-none"
        style={{
          fontSize: "clamp(5rem, 18vw, 18rem)",
          color: "var(--pink)",
          /* Slight negative letter-spacing for dramatic display text */
          letterSpacing: "-0.02em",
        }}
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
      >
        say hi
      </motion.h2>

      {/* ── Links ─────────────────────────────────────────────────── */}
      <motion.ul
        className="flex flex-col gap-3 mt-10"
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.4, duration: 0.65 }}
      >
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              target={link.href.startsWith("mailto") ? undefined : "_blank"}
              rel={link.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
              data-hover
              className="group inline-flex items-center gap-3 font-inter text-base md:text-lg relative"
              style={{ color: "var(--ink)" }}
            >
              {/* Label in Patrick Hand on the left */}
              <span className="font-patrick text-sm opacity-40 w-20 shrink-0">{link.label}</span>
              {/* Link text with swipe-in underline */}
              <span className="relative">
                {link.display}
                <span
                  className="absolute bottom-0 left-0 w-full h-px origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"
                  style={{ background: "var(--pink)" }}
                />
              </span>
            </a>
          </li>
        ))}
      </motion.ul>

      {/* ── Footer signature ──────────────────────────────────────── */}
      <motion.footer
        className="mt-24 flex items-center gap-3"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 0.9, duration: 0.7 }}
      >
        <span className="font-patrick text-lg" style={{ color: "var(--ink)", opacity: 0.35 }}>
          made with care by shravani
        </span>
        {/* Tiny heart doodle next to the signature */}
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path
            d="M8 13 C8 13, 2 9, 2 5.5 C2 3.6, 3.5 2.5, 5 3 C6 3.4, 7 4.5, 8 4.5 C9 4.5, 10 3.4, 11 3 C12.5 2.5, 14 3.6, 14 5.5 C14 9, 8 13, 8 13 Z"
            fill="var(--pink)"
            opacity="0.5"
          />
        </svg>
      </motion.footer>
    </section>
  );
}
