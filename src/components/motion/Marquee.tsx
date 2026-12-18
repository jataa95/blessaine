import styles from "./Marquee.module.css";

const COLORS = ["var(--pink)", "var(--lime)", "var(--cobalt)", "var(--orange)"];

/** An endless band of words separated by neon squares. Decorative only. */
export function Marquee({
  items,
  reverse = false,
  outline = false,
}: {
  items: string[];
  reverse?: boolean;
  outline?: boolean;
}) {
  const run = (key: string) => (
    <div className={styles.run} key={key}>
      {items.map((t, i) => (
        <span key={i} className={styles.item}>
          <span className={outline && i % 2 ? styles.outline : undefined}>{t}</span>
          <i className={styles.sq} style={{ background: COLORS[i % COLORS.length] }} />
        </span>
      ))}
    </div>
  );
  return (
    <div className={`${styles.marquee} ${reverse ? styles.reverse : ""}`} aria-hidden="true">
      <div className={styles.track}>{[run("a"), run("b")]}</div>
    </div>
  );
}
