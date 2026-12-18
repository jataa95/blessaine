"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useRef, useState } from "react";

import type { Series, Work } from "@/content/types";
import { formatDimensions } from "@/content/works";

import { WorkCard } from "./WorkCard";
import styles from "./WorksBrowser.module.css";

type View = "grid" | "list";

interface Props {
  works: Work[];
  series: Series[];
}

export function WorksBrowser({ works, series }: Props) {
  const params = useSearchParams();
  const initial = params.get("series") as Series | null;
  const [active, setActive] = useState<Series | "All">(initial && series.includes(initial) ? initial : "All");
  const [view, setView] = useState<View>(params.get("view") === "list" ? "list" : "grid");
  const [hovered, setHovered] = useState<Work | null>(null);
  const preview = useRef<HTMLDivElement>(null);

  const sync = (next: { series?: Series | "All"; view?: View }) => {
    const s = next.series ?? active;
    const v = next.view ?? view;
    const q = new URLSearchParams();
    if (s !== "All") q.set("series", s);
    if (v !== "grid") q.set("view", v);
    const qs = q.toString();
    window.history.replaceState(null, "", qs ? `?${qs}` : window.location.pathname);
  };

  const shown = active === "All" ? works : works.filter((w) => w.series === active);

  return (
    <div>
      <div className={styles.toolbar}>
        <div className={styles.filters} role="group" aria-label="Filter by series">
          {(["All", ...series] as const).map((s) => {
            const count = s === "All" ? works.length : works.filter((w) => w.series === s).length;
            return (
              <button
                key={s}
                type="button"
                className={styles.chip}
                aria-pressed={active === s}
                onClick={() => {
                  setActive(s);
                  sync({ series: s });
                }}
              >
                {s}
                <sup>{count}</sup>
              </button>
            );
          })}
        </div>
        <div className={styles.views} role="group" aria-label="View">
          {(["grid", "list"] as const).map((v) => (
            <button
              key={v}
              type="button"
              aria-pressed={view === v}
              className={styles.viewBtn}
              onClick={() => {
                setView(v);
                sync({ view: v });
              }}
            >
              {v === "grid" ? "Grid" : "Index"}
            </button>
          ))}
        </div>
      </div>

      {view === "grid" ? (
        <div className={styles.grid} key={active}>
          {shown.map((w, i) => (
            <WorkCard
              key={w.slug}
              work={w}
              index={works.indexOf(w)}
              preload={i < 3}
              sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
            />
          ))}
        </div>
      ) : (
        <div
          className={styles.listWrap}
          onMouseMove={(e) => {
            const el = preview.current;
            if (el) el.style.translate = `${e.clientX + 24}px ${e.clientY - 120}px`;
          }}
          onMouseLeave={() => setHovered(null)}
        >
          <div className={styles.listHead} aria-hidden="true">
            <span>No.</span>
            <span>Title</span>
            <span>Series</span>
            <span>Medium</span>
            <span>Size</span>
            <span>Year</span>
          </div>
          <ol className={styles.list} key={active}>
            {shown.map((w) => (
              <li key={w.slug} className="reveal">
                <Link
                  href={`/works/${w.slug}`}
                  className={styles.row}
                  data-cursor="View"
                  onMouseEnter={() => setHovered(w)}
                  onFocus={() => setHovered(null)}
                >
                  <span className={styles.no}>{String(works.indexOf(w) + 1).padStart(2, "0")}</span>
                  <span className={styles.rowTitle}>
                    {w.workingTitle ? (
                      <>
                        Untitled <em>({w.title})</em>
                      </>
                    ) : (
                      <em>{w.title}</em>
                    )}
                  </span>
                  <span className={styles.meta}>{w.series}</span>
                  <span className={styles.meta}>{w.medium}</span>
                  <span className={styles.meta}>{formatDimensions(w)?.split(" (")[0] ?? "—"}</span>
                  <span className={`${styles.meta} ${styles.year}`}>{w.year ?? "—"}</span>
                </Link>
              </li>
            ))}
          </ol>
          <div ref={preview} className={styles.preview} data-visible={hovered ? "" : undefined} aria-hidden="true">
            {hovered && <Image src={hovered.image} alt="" sizes="240px" placeholder="blur" />}
          </div>
        </div>
      )}

      {shown.length === 0 && <p className={styles.empty}>No works in this series yet.</p>}
    </div>
  );
}
