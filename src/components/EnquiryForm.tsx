"use client";

import { useState } from "react";

import { mailto } from "@/content/artist";

import styles from "./EnquiryForm.module.css";

const TOPICS = ["Commission a portrait", "Acquire a work", "Exhibition", "Press", "Something else"] as const;

/**
 * No backend: composes the enquiry and opens the visitor's own mail app,
 * so nothing is stored and nothing can silently fail.
 */
export function EnquiryForm() {
  const [topic, setTopic] = useState<(typeof TOPICS)[number]>(TOPICS[0]);
  const [sent, setSent] = useState(false);

  return (
    <form
      className={styles.form}
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const name = String(data.get("name") ?? "").trim();
        const from = String(data.get("email") ?? "").trim();
        const message = String(data.get("message") ?? "").trim();
        const body = `${message}\n\n—\n${name}${from ? `\n${from}` : ""}`;
        window.location.href = mailto(`${topic}${name ? ` — ${name}` : ""}`, body);
        setSent(true);
      }}
    >
      <fieldset className={styles.topics}>
        <legend className="label">I&apos;d like to…</legend>
        <div>
          {TOPICS.map((t) => (
            <label key={t} className={styles.topic}>
              <input type="radio" name="topic" value={t} checked={topic === t} onChange={() => setTopic(t)} />
              <span>{t}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className={styles.field}>
        <span className="label">Your name</span>
        <input name="name" autoComplete="name" required />
      </label>
      <label className={styles.field}>
        <span className="label">Your email</span>
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label className={styles.field}>
        <span className="label">Message</span>
        <textarea
          name="message"
          rows={6}
          required
          placeholder={
            topic === "Commission a portrait"
              ? "Who is in the photograph? What size are you imagining?"
              : "Tell the artist a little about your enquiry."
          }
        />
      </label>

      <div className={styles.submit}>
        <button type="submit" className="btn">
          Write the email <span aria-hidden="true">→</span>
        </button>
        <p className={styles.hint} aria-live="polite">
          {sent
            ? "Your mail app should open with the message ready to send."
            : "Opens your mail app with everything filled in."}
        </p>
      </div>
    </form>
  );
}
