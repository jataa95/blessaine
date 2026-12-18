import type { CSSProperties } from "react";

import { splitEmphasis } from "./emphasis";

interface Props {
  /** Text to split into words. Wrap words in *asterisks* to italicise them. */
  text: string;
  className?: string;
  emClassName?: string;
  /** Extra delay before the first word, e.g. "300ms". */
  delay?: string;
  /** Animate on page load instead of when scrolled into view. */
  onLoad?: boolean;
}

/**
 * Splits a heading into masked words that rise into place one after another.
 * Screen readers get the plain sentence via aria-label.
 */
export function SplitText({ text, className = "", emClassName, delay, onLoad = false }: Props) {
  const plain = text.replace(/\*/g, "");
  const words = splitEmphasis(text);

  return (
    <span
      className={`split ${onLoad ? "split--load" : "reveal"} ${className}`}
      aria-label={plain}
      role="text"
      style={delay ? ({ "--d": delay } as CSSProperties) : undefined}
    >
      {words.map(({ word, em }, i) => (
        <span key={i} aria-hidden="true">
          <span className="w">
            <span style={{ "--i": i } as CSSProperties}>{em ? <em className={emClassName}>{word}</em> : word}</span>
          </span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </span>
  );
}
