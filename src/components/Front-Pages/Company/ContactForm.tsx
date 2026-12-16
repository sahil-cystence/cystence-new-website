"use client";

import { useState, type FormEvent } from "react";

export type FormCopy = {
  eyebrow: string;
  title1: string;
  title2: string;
  body: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  topic: string;
  topics: { sales: string; support: string; careers: string; other: string };
  message: string;
  placeholder: string;
  optional: string;
  send: string;
  sending: string;
  sent: string;
  sentBody: string;
  again: string;
  error: string;
  invalid: string;
};

type State = "idle" | "sending" | "sent" | "error";

/* Contact form: posts JSON to /api/contact (validated and stored server-side). */
export default function ContactForm({ t }: { t: FormCopy }) {
  const [state, setState] = useState<State>("idle");
  const [bad, setBad] = useState<string[]>([]);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    const miss: string[] = [];
    if (String(data.name || "").trim().length < 2) miss.push("name");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(data.email || "").trim())) miss.push("email");
    if (String(data.message || "").trim().length < 10) miss.push("message");
    setBad(miss);
    if (miss.length) return;
    setState("sending");
    try {
      const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const j = await r.json().catch(() => ({}));
      if (r.ok && j.ok) {
        form.reset();
        setState("sent");
      } else {
        if (Array.isArray(j.errors)) setBad(j.errors);
        setState("error");
      }
    } catch {
      setState("error");
    }
  }

  const err = (k: string) => bad.includes(k);

  return (
    <section id="message" className="co-sec co-form-sec" aria-labelledby="co-form-title">
      <div className="co-form-copy" data-rv="">
        <p className="co-eyebrow" dir="auto">
          {t.eyebrow}
        </p>
        <h2 id="co-form-title" className="co-h2" dir="auto">
          <span>{t.title1}</span> <span className="co-h2-mute">{t.title2}</span>
        </h2>
        <p className="co-lead" dir="auto">
          {t.body}
        </p>
      </div>

      <div className="co-form-card" data-rv="">
        {state === "sent" ? (
          <div className="co-form-done" role="status">
            <span className="co-form-tick" aria-hidden="true">
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                <path d="M6 14.5l5.2 5.2L22 8.8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <h3 dir="auto">{t.sent}</h3>
            <p dir="auto">{t.sentBody}</p>
            <button type="button" className="co-btn co-btn-light" onClick={() => setState("idle")}>
              {t.again}
            </button>
          </div>
        ) : (
          <form className="co-form" onSubmit={submit} noValidate>
            <div className="co-field">
              <label htmlFor="cf-name">{t.name}</label>
              <input id="cf-name" name="name" autoComplete="name" required aria-invalid={err("name")} />
            </div>
            <div className="co-field">
              <label htmlFor="cf-email">{t.email}</label>
              <input id="cf-email" name="email" type="email" autoComplete="email" required aria-invalid={err("email")} />
            </div>
            <div className="co-field">
              <label htmlFor="cf-phone">
                {t.phone} <em>{t.optional}</em>
              </label>
              <input id="cf-phone" name="phone" type="tel" autoComplete="tel" />
            </div>
            <div className="co-field">
              <label htmlFor="cf-company">
                {t.company} <em>{t.optional}</em>
              </label>
              <input id="cf-company" name="company" autoComplete="organization" />
            </div>
            <fieldset className="co-field co-field-wide co-topics">
              <legend>{t.topic}</legend>
              {(Object.keys(t.topics) as (keyof FormCopy["topics"])[]).map((k, i) => (
                <label key={k} className="co-chip">
                  <input type="radio" name="topic" value={k} defaultChecked={i === 0} />
                  <span>{t.topics[k]}</span>
                </label>
              ))}
            </fieldset>
            <div className="co-field co-field-wide">
              <label htmlFor="cf-message">{t.message}</label>
              <textarea id="cf-message" name="message" rows={5} placeholder={t.placeholder} required aria-invalid={err("message")} />
            </div>
            {/* honeypot: hidden from people, bots fill it */}
            <input className="co-hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <div className="co-form-foot co-field-wide">
              {bad.length ? (
                <p className="co-form-msg co-form-bad" role="alert" dir="auto">
                  {t.invalid}
                </p>
              ) : state === "error" ? (
                <p className="co-form-msg co-form-bad" role="alert" dir="auto">
                  {t.error}
                </p>
              ) : (
                <span />
              )}
              <button type="submit" className="co-btn co-btn-dark" disabled={state === "sending"}>
                {state === "sending" ? t.sending : t.send}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
