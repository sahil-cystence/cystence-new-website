import { askCystence, type ChatTurn } from "@/lib/ask/assistant";
import { i18n, type Locale } from "@/config/i18n";
import { getDictionary } from "@/utils/getDictionary";

/*
 * Ask assistant endpoint (the chat behind the floating "Ask" button, AskButton.tsx).
 * POST { lang, messages: [{ role: "user" | "assistant", content }] }, last message from the user.
 * Replies with the assistant's text as a plain-text stream. Errors are JSON { error } with a status:
 * 400 bad input, 429 too many messages, 503 no API key set.
 *
 * Limits keep one visitor from running up the Gemini bill: short messages, a short history, and at most
 * RATE_MAX questions per RATE_WINDOW per IP address. The counter lives in this server's memory, so it resets on
 * restart and is per instance; put a shared store (Redis, Upstash) behind it if the site runs on several servers.
 */
const MAX_QUESTION = 600; // characters
const MAX_TURN = 3000; // characters per earlier turn
const MAX_HISTORY = 10; // earlier turns sent to the model
const RATE_MAX = 20;
const RATE_WINDOW = 10 * 60 * 1000; // ms
const TIME_LIMIT = 45_000; // ms for the whole reply

const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW);
  if (recent.length >= RATE_MAX) return true;
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.some((t) => now - t < RATE_WINDOW)) hits.delete(k);
  return false;
}

export async function POST(req: Request) {
  if (!process.env.GOOGLE_API_KEY) return Response.json({ error: "not-configured" }, { status: 503 });

  let body: { lang?: unknown; messages?: unknown };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "bad-json" }, { status: 400 });
  }
  const lang = (i18n.locales as readonly string[]).includes(String(body.lang)) ? (body.lang as Locale) : i18n.defaultLocale;
  const turns = Array.isArray(body.messages)
    ? body.messages
        .filter((m): m is ChatTurn => !!m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
        .map((m) => ({ role: m.role, content: m.content.trim() }))
        .filter((m) => m.content)
    : [];
  const last = turns.at(-1);
  if (!last || last.role !== "user") return Response.json({ error: "no-question" }, { status: 400 });
  if (last.content.length > MAX_QUESTION) return Response.json({ error: "too-long" }, { status: 400 });

  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || req.headers.get("x-real-ip") || "local";
  if (limited(ip)) return Response.json({ error: "rate-limited" }, { status: 429 });

  const t = (await getDictionary(lang)).layout.askAi;
  const history = turns.slice(0, -1).slice(-MAX_HISTORY).map((m) => ({ role: m.role, content: m.content.slice(0, MAX_TURN) }));
  const signal = AbortSignal.any([req.signal, AbortSignal.timeout(TIME_LIMIT)]);
  const encoder = new TextEncoder();

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      let sent = false;
      try {
        for await (const chunk of askCystence({ question: last.content, history, lang, offTopic: t.offTopic, signal })) {
          if (!chunk) continue;
          sent = true;
          controller.enqueue(encoder.encode(chunk));
        }
        if (!sent) controller.enqueue(encoder.encode(t.error));
      } catch (err) {
        if (!req.signal.aborted) {
          console.error("[ask] reply failed:", err instanceof Error ? err.message : err);
          controller.enqueue(encoder.encode(sent ? `\n\n${t.error}` : t.error));
        }
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" },
  });
}
