import { NextResponse } from "next/server";
import { ALLOWED_FILE_TYPES, MAX_FILE_BYTES, contactSchema } from "@/lib/validation";

export const runtime = "nodejs";

// In-memory limiter: adequate for a single instance; use a shared store (e.g. Upstash) when scaling horizontally.
const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 5;

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) for (const [k, v] of hits) if (v.every((t) => now - t > WINDOW_MS)) hits.delete(k);
  return recent.length > MAX_HITS;
}

const clean = (s: string) => s.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").replace(/[<>]/g, "").trim();
const escapeHtml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function matchesSignature(type: string, b: Uint8Array) {
  const startsWith = (...sig: number[]) => sig.every((v, i) => b[i] === v);
  switch (type) {
    case "application/pdf":
      return startsWith(0x25, 0x50, 0x44, 0x46);
    case "image/png":
      return startsWith(0x89, 0x50, 0x4e, 0x47);
    case "image/jpeg":
      return startsWith(0xff, 0xd8, 0xff);
    case "image/webp":
      return startsWith(0x52, 0x49, 0x46, 0x46) && b[8] === 0x57 && b[9] === 0x45 && b[10] === 0x42 && b[11] === 0x50;
    default:
      return false;
  }
}

const json = (body: Record<string, unknown>, status = 200) => NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) return json({ error: "Too many requests. Please try again in a few minutes." }, 429);

  const length = Number(req.headers.get("content-length") ?? 0);
  if (length > MAX_FILE_BYTES + 200_000) return json({ error: "The submission is too large." }, 413);

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return json({ error: "Invalid submission." }, 400);
  }

  // Honeypot: bots fill the hidden field. Respond as if handled without delivering anything.
  if (String(form.get("website") ?? "").trim() !== "") return json({ ok: true, delivered: false });

  const startedAt = Number(form.get("startedAt"));
  if (!Number.isFinite(startedAt) || Date.now() - startedAt < 2500) {
    return json({ error: "Please take a moment to complete the form and try again." }, 400);
  }

  const parsed = contactSchema.safeParse({
    name: clean(String(form.get("name") ?? "")),
    email: clean(String(form.get("email") ?? "")),
    phone: clean(String(form.get("phone") ?? "")),
    service: String(form.get("service") ?? ""),
    location: clean(String(form.get("location") ?? "")),
    budget: String(form.get("budget") ?? ""),
    message: clean(String(form.get("message") ?? "")),
  });
  if (!parsed.success) {
    return json({ error: parsed.error.issues[0]?.message ?? "Please check the form and try again." }, 422);
  }
  const data = parsed.data;

  let attachment: { filename: string; content: string } | undefined;
  const file = form.get("file");
  if (file instanceof File && file.size > 0) {
    if (file.size > MAX_FILE_BYTES) return json({ error: "The attachment must be smaller than 5 MB." }, 422);
    if (!(ALLOWED_FILE_TYPES as readonly string[]).includes(file.type)) {
      return json({ error: "Attachments must be PDF, JPG, PNG or WebP files." }, 422);
    }
    const buf = new Uint8Array(await file.arrayBuffer());
    if (!matchesSignature(file.type, buf)) return json({ error: "The attachment does not match its file type." }, 422);
    const ext = { "application/pdf": "pdf", "image/png": "png", "image/jpeg": "jpg", "image/webp": "webp" }[file.type]!;
    attachment = { filename: `attachment.${ext}`, content: Buffer.from(buf).toString("base64") };
  }

  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL, TURNSTILE_SECRET_KEY } = process.env;

  if (TURNSTILE_SECRET_KEY) {
    const token = String(form.get("turnstileToken") ?? "");
    const check = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: new URLSearchParams({ secret: TURNSTILE_SECRET_KEY, response: token, remoteip: ip }),
    })
      .then((r) => r.json() as Promise<{ success?: boolean }>)
      .catch(() => ({ success: false }));
    if (!check.success) return json({ error: "Spam check failed. Please try again." }, 400);
  }

  // Never report success unless an email provider is configured and accepted the message.
  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL) {
    return json({ code: "not_configured", error: "Email delivery is not configured." }, 503);
  }

  const rows: [string, string][] = [
    ["Name", data.name],
    ["Email", data.email],
    ["Phone", data.phone || "-"],
    ["Service", data.service],
    ["Location", data.location || "-"],
    ["Budget", data.budget || "-"],
  ];
  const html = `<h2>New website enquiry</h2><table cellpadding="6">${rows
    .map(([k, v]) => `<tr><td><strong>${k}</strong></td><td>${escapeHtml(v)}</td></tr>`)
    .join("")}</table><h3>Project description</h3><p style="white-space:pre-wrap">${escapeHtml(data.message)}</p>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: CONTACT_FROM_EMAIL,
        to: [CONTACT_TO_EMAIL],
        reply_to: data.email,
        subject: `Website enquiry: ${data.service} - ${data.name}`,
        html,
        ...(attachment ? { attachments: [attachment] } : {}),
      }),
    });
    if (!res.ok) {
      console.error("Email provider rejected the message", res.status);
      return json({ error: "We could not send your enquiry right now. Please try again or contact us directly." }, 502);
    }
    return json({ ok: true, delivered: true });
  } catch (err) {
    console.error("Email delivery failed", err);
    return json({ error: "We could not send your enquiry right now. Please try again or contact us directly." }, 502);
  }
}

export function GET() {
  return json({ error: "Method not allowed" }, 405);
}
