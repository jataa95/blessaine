import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";

import type { Work } from "@/content/types";
import { displayTitle } from "@/content/works";

import styles from "./WorkCard.module.css";

interface Props {
  work: Work;
  index?: number;
  sizes?: string;
  /** Crop to a fixed ratio instead of the artwork's own proportions. */
  ratio?: string;
  preload?: boolean;
}

export function WorkCard({ work, index, sizes = "(max-width: 700px) 100vw, 33vw", ratio, preload }: Props) {
  return (
    <Link href={`/works/${work.slug}`} className={styles.card} data-cursor="View">
      <div className={`${styles.frame} reveal-mask`} style={ratio ? { aspectRatio: ratio } : undefined}>
        <span className={styles.corner} aria-hidden="true" />
        <ViewTransition name={`work-${work.slug}`} share="morph" default="none">
          <Image
            src={work.image}
            alt={work.alt}
            sizes={sizes}
            placeholder="blur"
            preload={preload}
            className={ratio ? styles.cover : styles.natural}
          />
        </ViewTransition>
      </div>
      <div className={`${styles.caption} reveal`}>
        {index !== undefined && <span className={styles.num}>{String(index + 1).padStart(2, "0")}</span>}
        <div>
          <h3 className={styles.title}>
            {work.workingTitle ? (
              <>
                Untitled <em>({work.title})</em>
              </>
            ) : (
              work.title
            )}
          </h3>
          <p className="label">{[work.year, work.medium].filter(Boolean).join(" · ")}</p>
        </div>
        <span className={styles.arrow} aria-hidden="true">
          ↗
        </span>
      </div>
      <span className="visually-hidden">View {displayTitle(work)}</span>
    </Link>
  );
}
