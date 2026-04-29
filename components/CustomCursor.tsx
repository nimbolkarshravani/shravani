"use client";

import { useEffect } from "react";

export default function CustomCursor() {
  useEffect(() => {
    const cursor = document.getElementById("custom-cursor");
    if (!cursor) return;

    const onMove = (e: MouseEvent) => {
      cursor.style.left = `${e.clientX}px`;
      cursor.style.top  = `${e.clientY}px`;
    };

    const onEnter = () => cursor.classList.add("hovered");
    const onLeave = () => cursor.classList.remove("hovered");

    document.addEventListener("mousemove", onMove);

    const hoverTargets = document.querySelectorAll("a, button, [data-hover]");
    hoverTargets.forEach((el) => {
      el.addEventListener("mouseenter", onEnter);
      el.addEventListener("mouseleave", onLeave);
    });

    // MutationObserver keeps hover targets updated as DOM changes
    const observer = new MutationObserver(() => {
      const targets = document.querySelectorAll("a, button, [data-hover]");
      targets.forEach((el) => {
        el.removeEventListener("mouseenter", onEnter);
        el.removeEventListener("mouseleave", onLeave);
        el.addEventListener("mouseenter", onEnter);
        el.addEventListener("mouseleave", onLeave);
      });
    });

    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      document.removeEventListener("mousemove", onMove);
      observer.disconnect();
    };
  }, []);

  return <div id="custom-cursor" aria-hidden="true" />;
}
