import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";

/*
 * Contact form endpoint. Validates the message and appends it as one JSON line to
 * <project>/storage/contact-messages.jsonl (git-ignored).
 * TODO(contact): also forward each message by email (SMTP / Resend / a CRM) once Cystence picks one.
 */
const TOPICS = ["sales", "support", "careers", "other"];
const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: "bad-json" }, { status: 400 });
  }
  if (clean(body.website, 200)) return Response.json({ ok: true }); // honeypot: silently drop bots

  const msg = {
    at: new Date().toISOString(),
    name: clean(body.name, 120),
    email: clean(body.email, 160),
    phone: clean(body.phone, 40),
    company: clean(body.company, 160),
    topic: TOPICS.includes(clean(body.topic, 20)) ? clean(body.topic, 20) : "other",
    message: clean(body.message, 5000),
  };
  const errors: string[] = [];
  if (msg.name.length < 2) errors.push("name");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(msg.email)) errors.push("email");
  if (msg.message.length < 10) errors.push("message");
  if (errors.length) return Response.json({ ok: false, errors }, { status: 422 });

  const dir = path.join(process.cwd(), "storage");
  await mkdir(dir, { recursive: true });
  await appendFile(path.join(dir, "contact-messages.jsonl"), JSON.stringify(msg) + "\n", "utf8");
  return Response.json({ ok: true });
}
