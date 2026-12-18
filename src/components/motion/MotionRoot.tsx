"use client";

import "lenis/dist/lenis.css";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

const REVEAL = ".reveal, .reveal-mask, .reveal-line";
const STAGGER_MS = 90;
const MAX_STAGGER = 6;

/**
 * One client island that drives the site's motion:
 * - Lenis inertial scrolling (desktop pointers only, off for reduced motion)
 * - reveal-on-enter for .reveal / .reveal-mask / .reveal-line, with siblings staggered
 * - [data-parallax="0.15"] elements drift relative to their parent while scrolling
 */
export function MotionRoot() {
  const pathname = usePathname();

  // Smooth scroll, created once.
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (reduce || coarse) return;

    const lenis = new Lenis({ duration: 1.15, anchors: { offset: -80 }, autoRaf: true, stopInertiaOnNavigate: true });
    // Pause while a modal <dialog> is open so the page underneath stays put.
    const sync = () => (document.querySelector("dialog[open]") ? lenis.stop() : lenis.start());
    const mo = new MutationObserver(sync);
    mo.observe(document.body, { subtree: true, attributes: true, attributeFilter: ["open"] });
    return () => {
      mo.disconnect();
      lenis.destroy();
    };
  }, []);

  // Reveal + parallax, re-scanned on every route.
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // A .reveal-mask starts fully clipped, and browsers report a fully clipped
    // element as not intersecting, so mask reveals are triggered by their parent.
    const targets = new Map<Element, HTMLElement[]>();
    const io = new IntersectionObserver(
      (entries) => {
        const entering = entries
          .filter((e) => e.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top ||
              a.boundingClientRect.left - b.boundingClientRect.left,
          );
        entering.forEach((e, i) => {
          for (const el of targets.get(e.target) ?? []) {
            if (!el.style.getPropertyValue("--d"))
              el.style.setProperty("--d", `${Math.min(i, MAX_STAGGER) * STAGGER_MS}ms`);
            el.classList.add("is-in");
          }
          targets.delete(e.target);
          io.unobserve(e.target);
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0 },
    );

    const observeAll = () =>
      document.querySelectorAll<HTMLElement>(REVEAL).forEach((el) => {
        if (reduce) return el.classList.add("is-in");
        if (el.classList.contains("is-in")) return;
        const target = el.classList.contains("reveal-mask") ? (el.parentElement ?? el) : el;
        const list = targets.get(target) ?? [];
        if (!list.includes(el)) list.push(el);
        targets.set(target, list);
        io.observe(target);
      });
    observeAll();

    // Content that mounts later (filters, view toggles) gets observed too.
    const mo = new MutationObserver(observeAll);
    mo.observe(document.getElementById("main") ?? document.body, { childList: true, subtree: true });

    let parallax: HTMLElement[] = [];
    const collect = () => (parallax = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]")));
    collect();
    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      for (const el of parallax) {
        const box = (el.parentElement ?? el).getBoundingClientRect();
        if (box.bottom < -200 || box.top > vh + 200) continue;
        const speed = Number(el.dataset.parallax) || 0;
        const offset = (box.top + box.height / 2 - vh / 2) * speed;
        el.style.translate = `0 ${offset.toFixed(1)}px`;
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    if (!reduce) {
      update();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
    }
    const pmo = new MutationObserver(() => {
      collect();
      onScroll();
    });
    pmo.observe(document.getElementById("main") ?? document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      pmo.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [pathname]);

  return null;
}
