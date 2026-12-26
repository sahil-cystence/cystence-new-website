"use client";

import { useState, type FormEvent } from "react";

export type NewsletterCopy = { placeholder: string; button: string; sending: string; sent: string; error: string };

/** E-mail sign-up pill; posts to /api/newsletter. */
export default function NewsletterForm({ t }: { t: NewsletterCopy }) {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setState("sending");
    try {
      const res = await fetch("/api/newsletter", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      setState(res.ok ? "sent" : "error");
    } catch {
      setState("error");
    }
  }
  return (
    <>
      {state === "sent" ? null : (
        <form className="al-form" onSubmit={submit}>
          <input type="email" name="email" required maxLength={160} autoComplete="email" placeholder={t.placeholder} aria-label={t.placeholder} />
          <input type="text" name="website" className="al-hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <button type="submit" disabled={state === "sending"}>{state === "sending" ? t.sending : t.button}</button>
        </form>
      )}
      <p className="al-note" role="status">{state === "sent" ? t.sent : state === "error" ? t.error : ""}</p>
    </>
  );
}
