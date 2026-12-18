import type { ReactNode } from "react";

import styles from "./SectionHead.module.css";

interface Props {
  index?: string;
  title: ReactNode;
  children?: ReactNode;
  aside?: ReactNode;
  id?: string;
  as?: "h1" | "h2";
}

export function SectionHead({ index, title, children, aside, id, as: Heading = "h2" }: Props) {
  return (
    <header className={`${styles.head} reveal-line`} id={id}>
      {index && <span className={`${styles.index} reveal`}>{index}</span>}
      <Heading className={styles.title}>{title}</Heading>
      {(children || aside) && (
        <div className={`${styles.side} reveal`}>
          {children && <p className={styles.text}>{children}</p>}
          {aside && <div className={styles.aside}>{aside}</div>}
        </div>
      )}
    </header>
  );
}
