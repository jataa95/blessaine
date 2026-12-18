export interface Word {
  word: string;
  em: boolean;
}

/**
 * Splits a sentence into words, marking runs wrapped in *asterisks*.
 * "Painting the *faces we* know" → faces and we are emphasised.
 */
export function splitEmphasis(text: string): Word[] {
  const out: Word[] = [];
  let em = false;
  for (const raw of text.split(/\s+/)) {
    if (raw.startsWith("*")) em = true;
    out.push({ word: raw.replace(/\*/g, ""), em });
    // A closing asterisk ends the run; punctuation may follow it: *roots*, *wings*.”
    if ((raw.startsWith("*") ? raw.slice(1) : raw).includes("*")) em = false;
  }
  return out;
}
