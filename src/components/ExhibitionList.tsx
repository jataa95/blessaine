import Link from "next/link";

import { exhibitions } from "@/content/exhibitions";
import { displayTitle, getWork } from "@/content/works";

import styles from "./ExhibitionList.module.css";

export function ExhibitionList() {
  return (
    <ol className={styles.list}>
      {exhibitions.map((e, i) => (
        <li key={e.slug} className={`${styles.row} reveal`}>
          <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
          <div>
            <h3 className={styles.title}>
              <em>{e.title}</em>
            </h3>
            <ul className={styles.works}>
              {e.works.map((slug) => {
                const w = getWork(slug);
                return w ? (
                  <li key={slug}>
                    <Link href={`/works/${slug}`} className="link">
                      {displayTitle(w)}
                      {w.year ? `, ${w.year}` : ""}
                    </Link>
                  </li>
                ) : null;
              })}
              {e.otherWorks?.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          <span className={styles.when}>{e.when}</span>
        </li>
      ))}
    </ol>
  );
}
