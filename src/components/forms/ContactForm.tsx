"use client";

import { useRef, useState } from "react";
import Script from "next/script";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertTriangle, CheckCircle2, Loader2, Paperclip } from "lucide-react";
import {
  ALLOWED_FILE_TYPES,
  MAX_FILE_BYTES,
  budgetOptions,
  contactSchema,
  serviceOptions,
  type ContactValues,
} from "@/lib/validation";
import { cn } from "@/lib/utils";

type Status =
  | { kind: "idle" }
  | { kind: "success" }
  | { kind: "not_configured" }
  | { kind: "error"; message: string };

const turnstileKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

const field =
  "w-full border border-white/15 bg-ink-2 px-4 py-3.5 text-base text-white placeholder:text-mist/60 transition-colors focus:border-gold-warm focus:outline-none";

function Field({ label, error, optional, children, htmlFor }: { label: string; error?: string; optional?: boolean; children: React.ReactNode; htmlFor: string }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-white">
        {label} {optional && <span className="font-normal normal-case tracking-normal text-mist">(optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${htmlFor}-error`} role="alert" className="mt-1.5 text-sm text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactForm({ defaultService }: { defaultService?: string }) {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [file, setFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string>();
  const [token, setToken] = useState("");
  const startedAt = useRef(Date.now());
  const fileInput = useRef<HTMLInputElement>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { service: (defaultService as ContactValues["service"]) || undefined, budget: "", phone: "", location: "" },
  });

  const onFile = (f: File | null) => {
    setFileError(undefined);
    if (!f) return setFile(null);
    if (!(ALLOWED_FILE_TYPES as readonly string[]).includes(f.type)) {
      setFileError("Please upload a PDF, JPG, PNG or WebP file.");
      setFile(null);
      if (fileInput.current) fileInput.current.value = "";
      return;
    }
    if (f.size > MAX_FILE_BYTES) {
      setFileError("The file must be smaller than 5 MB.");
      setFile(null);
      if (fileInput.current) fileInput.current.value = "";
      return;
    }
    setFile(f);
  };

  const onSubmit = async (values: ContactValues) => {
    setStatus({ kind: "idle" });
    const body = new FormData();
    Object.entries(values).forEach(([k, v]) => body.append(k, String(v ?? "")));
    body.append("website", (document.getElementById("website") as HTMLInputElement | null)?.value ?? "");
    body.append("startedAt", String(startedAt.current));
    if (token) body.append("turnstileToken", token);
    if (file) body.append("file", file);

    try {
      const res = await fetch("/api/contact", { method: "POST", body });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.delivered) {
        setStatus({ kind: "success" });
        reset();
        setFile(null);
        if (fileInput.current) fileInput.current.value = "";
      } else if (res.status === 503 && data.code === "not_configured") {
        setStatus({ kind: "not_configured" });
      } else {
        setStatus({ kind: "error", message: data.error || "Something went wrong. Please try again." });
      }
    } catch {
      setStatus({ kind: "error", message: "Network error. Please check your connection and try again." });
    }
  };

  if (status.kind === "success") {
    return (
      <div role="status" className="border border-gold/40 bg-ink-2 p-10 text-center">
        <CheckCircle2 className="mx-auto h-14 w-14 text-gold" aria-hidden="true" />
        <h3 className="mt-5 font-[family-name:var(--font-display)] text-3xl font-semibold uppercase text-white">Thank you</h3>
        <p className="mt-3 text-mist">Your enquiry has been sent. A member of the team will get back to you shortly.</p>
        <button type="button" onClick={() => setStatus({ kind: "idle" })} className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-gold hover:text-gold-warm">
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6" aria-describedby="form-status">
      {/* Honeypot: hidden from people, attractive to bots */}
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Full name" htmlFor="name" error={errors.name?.message}>
          <input id="name" autoComplete="name" className={field} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined} {...register("name")} />
        </Field>
        <Field label="Email" htmlFor="email" error={errors.email?.message}>
          <input id="email" type="email" autoComplete="email" className={field} aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} {...register("email")} />
        </Field>
        <Field label="Phone number" htmlFor="phone" optional error={errors.phone?.message}>
          <input id="phone" type="tel" autoComplete="tel" className={field} aria-invalid={!!errors.phone} {...register("phone")} />
        </Field>
        <Field label="Service required" htmlFor="service" error={errors.service?.message}>
          <select id="service" className={cn(field, "appearance-none")} aria-invalid={!!errors.service} {...register("service")}>
            <option value="">Select a service</option>
            {serviceOptions.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Project location" htmlFor="location" optional error={errors.location?.message}>
          <input id="location" className={field} {...register("location")} />
        </Field>
        <Field label="Estimated budget" htmlFor="budget" optional error={errors.budget?.message}>
          <select id="budget" className={cn(field, "appearance-none")} {...register("budget")}>
            <option value="">Select a range</option>
            {budgetOptions.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field label="Project description" htmlFor="message" error={errors.message?.message}>
        <textarea id="message" rows={6} className={field} aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-error" : undefined} {...register("message")} />
      </Field>

      <div>
        <label htmlFor="file" className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-white">
          Attachment <span className="font-normal normal-case tracking-normal text-mist">(optional, PDF/JPG/PNG/WebP, max 5 MB)</span>
        </label>
        <label className="flex min-h-12 cursor-pointer items-center gap-3 border border-dashed border-white/25 bg-ink-2 px-4 py-3 text-sm text-mist transition-colors hover:border-gold-warm">
          <Paperclip className="h-4 w-4 text-gold" aria-hidden="true" />
          <span className="truncate">{file ? file.name : "Choose a file"}</span>
          <input
            ref={fileInput}
            id="file"
            type="file"
            accept=".pdf,.jpg,.jpeg,.png,.webp"
            className="sr-only"
            onChange={(e) => onFile(e.target.files?.[0] ?? null)}
          />
        </label>
        {fileError && (
          <p role="alert" className="mt-1.5 text-sm text-red-400">
            {fileError}
          </p>
        )}
      </div>

      {turnstileKey && <TurnstileWidget siteKey={turnstileKey} onToken={setToken} />}

      <div id="form-status" aria-live="polite">
        {status.kind === "error" && (
          <p role="alert" className="flex gap-2 border border-red-500/40 bg-red-500/10 p-4 text-sm text-red-300">
            <AlertTriangle className="h-5 w-5 shrink-0" aria-hidden="true" />
            {status.message}
          </p>
        )}
        {status.kind === "not_configured" && (
          <p role="alert" className="flex gap-2 border border-gold/40 bg-gold/10 p-4 text-sm text-gold-light">
            <AlertTriangle className="h-5 w-5 shrink-0" aria-hidden="true" />
            Online enquiries are not yet switched on for this website, so your message was not sent. Please contact us by phone, WhatsApp or email instead.
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting || (!!turnstileKey && !token)}
        className="inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-gold-light via-gold-warm to-gold px-8 text-xs font-semibold uppercase tracking-[0.2em] text-ink transition-all hover:shadow-[0_8px_30px_-6px_rgba(242,184,75,0.55)] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
        {isSubmitting ? "Sending..." : "Send Enquiry"}
      </button>
    </form>
  );
}

declare global {
  interface Window {
    turnstile?: { render: (el: HTMLElement, opts: Record<string, unknown>) => void };
  }
}

function TurnstileWidget({ siteKey, onToken }: { siteKey: string; onToken: (t: string) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const mounted = useRef(false);
  const mount = () => {
    if (mounted.current || !ref.current || !window.turnstile) return;
    mounted.current = true;
    window.turnstile.render(ref.current, { sitekey: siteKey, callback: onToken, theme: "dark" });
  };
  return (
    <>
      <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" strategy="afterInteractive" onLoad={mount} />
      <div
        ref={(el) => {
          ref.current = el;
          mount();
        }}
      />
    </>
  );
}
