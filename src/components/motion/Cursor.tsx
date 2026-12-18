"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

import styles from "./Cursor.module.css";

/**
 * A soft follower that grows into a labelled disc over anything with
 * data-cursor="Label". Fine pointers only; the system cursor stays visible.
 */
const QUERY = "(pointer: fine) and (prefers-reduced-motion: no-preference)";
const subscribe = (cb: () => void) => {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  const enabled = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );

  useEffect(() => {
    if (!enabled) return;

    let x = -100,
      y = -100,
      cx = x,
      cy = y,
      raf = 0,
      visible = false;

    const tick = () => {
      cx += (x - cx) * 0.18;
      cy += (y - cy) * 0.18;
      if (dot.current) dot.current.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!visible) {
        visible = true;
        cx = x;
        cy = y;
        dot.current?.setAttribute("data-visible", "");
      }
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-cursor]");
      setLabel(target?.dataset.cursor ?? null);
    };
    const onLeave = () => {
      visible = false;
      dot.current?.removeAttribute("data-visible");
    };
    const onDown = () => dot.current?.setAttribute("data-down", "");
    const onUp = () => dot.current?.removeAttribute("data-down");

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <div ref={dot} className={styles.cursor} data-label={label ? "" : undefined} aria-hidden="true">
      <span className={styles.disc}>
        <span className={styles.text}>{label}</span>
      </span>
    </div>
  );
}
