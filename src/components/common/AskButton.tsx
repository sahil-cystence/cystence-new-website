"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import type { Dictionary } from "@/utils/getDictionary";
import "./ask.css";

type Texts = Dictionary["layout"]["askAi"];
type Msg = { role: "user" | "assistant"; content: string; failed?: boolean };
type Props = { label: string; t: Texts; lang: string };

const STORE = "cy-ask-chat"; // sessionStorage key: the chat survives page loads in the same tab
const MAX_QUESTION = 600; // same limit as /api/ask
const RTL = new Set(["ar", "ur"]);

/* The Cystence mark (same paths as the About page badge), drawn white on the navy avatar. */
function Mark() {
  return (
    <svg viewBox="272 254.5 680 680" fill="none" stroke="currentColor" strokeWidth="96" aria-hidden="true">
      <path d="M758.8 367.8A262 262 0 1 0 543.4 840.6" />
      <path d="M709.6 836.2A262 262 0 0 0 867.7 675.3" />
      <path d="M505 470L632 640V908" />
      <path d="M632 640L872 352" />
    </svg>
  );
}

/* Inline markdown the assistant uses: [text](link) and **bold**. Only links to this site become links. */
function inline(text: string, onLink: () => void): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*/g;
  let at = 0;
  for (let m = re.exec(text); m; m = re.exec(text)) {
    if (m.index > at) out.push(text.slice(at, m.index));
    const [, label, href, bold] = m;
    if (bold) out.push(<strong key={m.index}>{bold}</strong>);
    else if (href.startsWith("/") && !href.startsWith("//")) out.push(<Link key={m.index} href={href} onClick={onLink}>{label}</Link>);
    else if (/^https:\/\/(www\.)?cystence\.com(\/|$)/.test(href)) out.push(<a key={m.index} href={href} target="_blank" rel="noopener noreferrer">{label}</a>);
    else out.push(label);
    at = m.index + m[0].length;
  }
  if (at < text.length) out.push(text.slice(at));
  return out;
}

/* Paragraphs and simple lists, built as React elements (never as HTML), so a reply cannot inject markup. */
function Markdown({ text, onLink }: { text: string; onLink: () => void }) {
  const blocks: ReactNode[] = [];
  let list: { ordered: boolean; items: string[] } | null = null;
  const flush = () => {
    if (!list) return;
    const Tag = list.ordered ? "ol" : "ul";
    blocks.push(<Tag key={blocks.length}>{list.items.map((i, k) => <li key={k}>{inline(i, onLink)}</li>)}</Tag>);
    list = null;
  };
  for (const raw of text.split("\n")) {
    const line = raw.trim();
    const item = /^([*-]|\d+[.)])\s+(.*)$/.exec(line);
    if (item) {
      const ordered = /\d/.test(item[1]);
      if (!list || list.ordered !== ordered) { flush(); list = { ordered, items: [] }; }
      list.items.push(item[2]);
    } else {
      flush();
      if (line) blocks.push(<p key={blocks.length}>{inline(line, onLink)}</p>);
    }
  }
  flush();
  return <>{blocks}</>;
}

/**
 * Floating "Ask" button and the Cystence AI chat panel it opens. Questions go to /api/ask (LangChain + Gemini,
 * answers about Cystence only); the reply streams in as it is written.
 */
export default function AskButton({ label, t, lang }: Props) {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const field = useRef<HTMLTextAreaElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLElement>(null);
  const request = useRef<AbortController | null>(null);
  const loaded = useRef(false);

  // restore the chat of this tab once, then keep it saved
  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(STORE) ?? "[]");
      // eslint-disable-next-line react-hooks/set-state-in-effect -- sessionStorage only exists after mount
      if (Array.isArray(saved)) setMsgs(saved.filter((m) => m && typeof m.content === "string" && m.content));
    } catch {}
    loaded.current = true;
    return () => request.current?.abort();
  }, []);
  useEffect(() => {
    if (!loaded.current || busy) return;
    try { sessionStorage.setItem(STORE, JSON.stringify(msgs.slice(-20))); } catch {}
  }, [msgs, busy]);

  // keep the newest text in view while a reply streams in
  useEffect(() => {
    const el = log.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [msgs, open]);

  useEffect(() => {
    if (open) field.current?.focus();
  }, [open]);

  // Phones: the panel covers the screen. Lock the page behind it, and size it to the part of the screen the keyboard
  // leaves visible (visualViewport), so the message field stays above the iPhone keyboard.
  useEffect(() => {
    const el = panel.current, vv = window.visualViewport;
    if (!open || !el || !window.matchMedia("(max-width: 600px)").matches) return;
    const root = document.documentElement, overflow = root.style.overflow;
    root.style.overflow = "hidden";
    const fit = () => {
      if (!vv) return;
      el.style.setProperty("--cy-chat-top", `${vv.offsetTop}px`);
      el.style.setProperty("--cy-chat-h", `${vv.height}px`);
      if (log.current) log.current.scrollTop = log.current.scrollHeight;
    };
    fit();
    vv?.addEventListener("resize", fit);
    vv?.addEventListener("scroll", fit);
    return () => {
      root.style.overflow = overflow;
      vv?.removeEventListener("resize", fit);
      vv?.removeEventListener("scroll", fit);
    };
  }, [open]);

  const close = () => { setOpen(false); button.current?.focus(); };
  // on phones the panel covers the page, so following a link in a reply closes it
  const onLink = () => { if (window.matchMedia("(max-width: 600px)").matches) setOpen(false); };

  const setReply = (content: string, failed = false) =>
    setMsgs((m) => [...m.slice(0, -1), { role: "assistant", content, failed }]);

  async function send(text: string) {
    const question = text.trim().slice(0, MAX_QUESTION);
    if (!question || busy) return;
    const history = msgs.filter((m) => !m.failed && m.content).slice(-10);
    const turns: Msg[] = [...history, { role: "user", content: question }];
    setMsgs([...msgs, { role: "user", content: question }, { role: "assistant", content: "" }]);
    setInput("");
    setBusy(true);
    const ctrl = new AbortController();
    request.current = ctrl;
    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lang, messages: turns.map(({ role, content }) => ({ role, content })) }),
        signal: ctrl.signal,
      });
      if (!res.ok || !res.body) { setReply(res.status === 429 ? t.busy : t.error, true); return; }
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let reply = "";
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        reply += decoder.decode(value, { stream: true });
        setReply(reply);
      }
      if (!reply.trim()) setReply(t.error, true);
    } catch {
      if (!ctrl.signal.aborted) setReply(t.error, true);
    } finally {
      if (request.current === ctrl) request.current = null;
      setBusy(false);
    }
  }

  const restart = () => {
    request.current?.abort();
    setMsgs([]);
    setBusy(false);
    field.current?.focus();
  };

  const onKey = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      send(input);
    }
  };

  return (
    <>
      <button
        ref={button}
        type="button"
        className="cy-ask cy-ui"
        aria-label={label}
        aria-expanded={open}
        aria-controls="cy-chat"
        data-open={open || undefined}
        onClick={() => (open ? close() : setOpen(true))}
      >
        <span className="cy-ask__icon" aria-hidden="true" />
        <span className="cy-ask__label">{label}</span>
      </button>

      <section
        ref={panel}
        id="cy-chat"
        className="cy-chat cy-ui"
        role="dialog"
        aria-label={t.title}
        dir={RTL.has(lang) ? "rtl" : "ltr"}
        lang={lang}
        hidden={!open}
        onKeyDown={(e) => { if (e.key === "Escape") close(); }}
      >
        <header className="cy-chat__head">
          <span className="cy-chat__avatar"><Mark /></span>
          <div className="cy-chat__who">
            <h2>{t.title}</h2>
            <p>{t.subtitle}</p>
          </div>
          {msgs.length > 0 && (
            <button type="button" className="cy-chat__icon" onClick={restart} aria-label={t.newChat} title={t.newChat}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4.5h4.5" /></svg>
            </button>
          )}
          <button type="button" className="cy-chat__icon" onClick={close} aria-label={t.close} title={t.close}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
        </header>

        <div className="cy-chat__log" ref={log} role="log" aria-live="polite" aria-busy={busy}>
          <div className="cy-chat__msg cy-chat__msg--bot"><p>{t.intro}</p></div>
          {msgs.length === 0 && (
            <div className="cy-chat__chips">
              {t.suggestions.map((s) => (
                <button key={s} type="button" onClick={() => send(s)}>{s}</button>
              ))}
            </div>
          )}
          {msgs.map((m, i) =>
            m.role === "user" ? (
              <div key={i} className="cy-chat__msg cy-chat__msg--me"><p>{m.content}</p></div>
            ) : m.content ? (
              <div key={i} className={`cy-chat__msg cy-chat__msg--bot${m.failed ? " cy-chat__msg--failed" : ""}`}>
                <Markdown text={m.content} onLink={onLink} />
              </div>
            ) : (
              <div key={i} className="cy-chat__msg cy-chat__msg--bot cy-chat__typing" aria-label={t.thinking}>
                <i /><i /><i />
              </div>
            ),
          )}
        </div>

        <form className="cy-chat__form" onSubmit={(e) => { e.preventDefault(); send(input); }}>
          <div className="cy-chat__box">
            <textarea
              ref={field}
              rows={1}
              value={input}
              maxLength={MAX_QUESTION}
              placeholder={t.placeholder}
              aria-label={t.placeholder}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKey}
            />
            <button type="submit" className="cy-chat__send" disabled={busy || !input.trim()} aria-label={t.send} title={t.send}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6" /></svg>
            </button>
          </div>
          <p className="cy-chat__note">{t.note}</p>
        </form>
      </section>
    </>
  );
}
