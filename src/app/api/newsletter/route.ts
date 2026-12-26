import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";

/*
 * Newsletter sign-up endpoint. Appends each address as one JSON line to
 * <project>/storage/newsletter.jsonl (git-ignored), like the contact form.
 * TODO(newsletter): connect a mailing service once Cystence picks one; nothing is emailed from here.
 */
export async function POST(req: Request) {
  let body: Record<string, unknown> | null;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: "bad-json" }, { status: 400 });
  }
  if (body?.website) return Response.json({ ok: true }); // honeypot: silently drop bots
  const email = typeof body?.email === "string" ? body.email.trim().slice(0, 160) : "";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return Response.json({ ok: false, errors: ["email"] }, { status: 422 });

  const dir = path.join(process.cwd(), "storage");
  await mkdir(dir, { recursive: true });
  await appendFile(path.join(dir, "newsletter.jsonl"), JSON.stringify({ at: new Date().toISOString(), email }) + "\n", "utf8");
  return Response.json({ ok: true });
}
