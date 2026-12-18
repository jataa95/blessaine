"use client";

import { useEffect, useRef } from "react";

import { splitEmphasis } from "./emphasis";
import styles from "./ScrollWords.module.css";

/**
 * A quote whose words light up one by one as it scrolls through the viewport.
 * Words wrapped in *asterisks* are highlighted in the accent colour.
 */
export function ScrollWords({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const words = Array.from(el.querySelectorAll<HTMLElement>("[data-w]"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      words.forEach((w) => w.setAttribute("data-lit", ""));
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the block's top reaches 85% of the viewport, 1 when its bottom reaches 45%.
      const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.4)));
      const lit = Math.round(p * words.length);
      words.forEach((w, i) => w.toggleAttribute("data-lit", i < lit));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const words = splitEmphasis(text);

  return (
    <p ref={ref} className={`${styles.words} ${className}`}>
      {words.map(({ word, em }, i) => (
        <span key={i} data-w="" className={em ? styles.accent : undefined}>
          {word}{" "}
        </span>
      ))}
    </p>
  );
}
