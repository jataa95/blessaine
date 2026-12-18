import Image from "next/image";
import Link from "next/link";

import type { Work } from "@/content/types";
import { displayTitle } from "@/content/works";

import styles from "./ScaleWall.module.css";

const FIGURE_CM = 170;

/**
 * Hangs works side by side at their true relative size, next to a
 * 170 cm figure, so the scale of the canvases reads at a glance.
 */
export function ScaleWall({ works }: { works: Work[] }) {
  const sized = works.filter((w): w is Work & { dimensions: NonNullable<Work["dimensions"]> } => !!w.dimensions);
  const totalWidth = sized.reduce((sum, w) => sum + w.dimensions.w, 0) + 45 + sized.length * 40;

  return (
    <div className={styles.wall} style={{ ["--total" as string]: totalWidth }}>
      <div className={styles.row}>
        {sized.map((w) => (
          <Link
            key={w.slug}
            href={`/works/${w.slug}`}
            className={`${styles.piece} reveal`}
            data-cursor="View"
            style={{ ["--w" as string]: w.dimensions.w, ["--h" as string]: w.dimensions.h }}
          >
            <Image src={w.image} alt={w.alt} sizes="25vw" placeholder="blur" className={styles.img} />
            <span className={styles.cap}>
              <span>{displayTitle(w)}</span>
              <span className={styles.dim}>
                {w.dimensions.h} × {w.dimensions.w} cm
              </span>
            </span>
          </Link>
        ))}
        <div className={`${styles.figure} reveal`} style={{ ["--h" as string]: FIGURE_CM }} aria-hidden="true">
          <svg viewBox="0 0 40 170" preserveAspectRatio="xMidYMax meet">
            <circle cx="20" cy="11" r="9.5" />
            <rect x="8" y="24" width="24" height="66" rx="8" />
            <rect x="1.5" y="28" width="6" height="56" rx="3" />
            <rect x="32.5" y="28" width="6" height="56" rx="3" />
            <rect x="9" y="80" width="10.5" height="90" rx="4" />
            <rect x="20.5" y="80" width="10.5" height="90" rx="4" />
          </svg>
          <span className={styles.dim}>170 cm</span>
        </div>
      </div>
      <div className={`${styles.floor} reveal-line`} />
    </div>
  );
}
