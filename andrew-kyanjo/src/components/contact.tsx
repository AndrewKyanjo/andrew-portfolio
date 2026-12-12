"use client";

import { useRef, useState } from "react";
import type { FormEvent } from "react";
import { Section, SectionHeader } from "@/components/section";

type Status =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success"; message: string }
  | { kind: "error"; message: string };

type FieldErrors = { name?: string; email?: string; message?: string };

interface ContactResponse {
  ok: boolean;
  message: string;
  errors?: FieldErrors;
}

const INPUT_CLASSES =
  "w-full rounded-lg border border-border bg-background px-4 py-3 text-[15px] text-foreground placeholder:text-muted-foreground transition-colors focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30";

const LABEL_CLASSES =
  "mb-2 block font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground";

export function Contact() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [errors, setErrors] = useState<FieldErrors>({});
  const formRef = useRef<HTMLFormElement>(null);

  const busy = status.kind === "submitting";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrors({});

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      message: formData.get("message"),
    };

    setStatus({ kind: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as ContactResponse;

      if (!response.ok) {
        setErrors(result.errors ?? {});
        setStatus({ kind: "error", message: result.message });
        return;
      }

      setStatus({ kind: "success", message: result.message });
      form.reset();
    } catch {
      setStatus({
        kind: "error",
        message: "Something went wrong while sending. Please try again.",
      });
    }
  }

  return (
    <Section id="contact">
      <div className="grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
        <div>
          <SectionHeader
            kicker="Contact"
            title="Let's build something reliable."
            lede="Have a data or ML problem worth solving — or a pipeline that keeps you up at night? Send a note and I'll get back to you."
          />
          <p className="mt-8 font-mono text-xs leading-relaxed text-muted-foreground">
            Messages go through a Next.js API route with server-side validation —
            no third-party form service in the middle.
          </p>
        </div>

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          noValidate
          aria-label="Contact form"
        >
          <div className="space-y-5">
            <div>
              <label htmlFor="contact-name" className={LABEL_CLASSES}>
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                maxLength={120}
                autoComplete="name"
                placeholder="Your name"
                aria-invalid={errors.name ? true : undefined}
                aria-describedby={errors.name ? "contact-name-error" : undefined}
                className={INPUT_CLASSES}
                disabled={busy}
              />
              {errors.name && (
                <p id="contact-name-error" className="mt-2 text-sm text-destructive">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="contact-email" className={LABEL_CLASSES}>
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                maxLength={254}
                autoComplete="email"
                placeholder="you@example.com"
                aria-invalid={errors.email ? true : undefined}
                aria-describedby={errors.email ? "contact-email-error" : undefined}
                className={INPUT_CLASSES}
                disabled={busy}
              />
              {errors.email && (
                <p id="contact-email-error" className="mt-2 text-sm text-destructive">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="contact-message" className={LABEL_CLASSES}>
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={5}
                maxLength={5000}
                placeholder="What are you working on?"
                aria-invalid={errors.message ? true : undefined}
                aria-describedby={
                  errors.message ? "contact-message-error" : undefined
                }
                className={`${INPUT_CLASSES} resize-y`}
                disabled={busy}
              />
              {errors.message && (
                <p id="contact-message-error" className="mt-2 text-sm text-destructive">
                  {errors.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={busy}
              className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {busy ? "Sending…" : "Send Message"}
            </button>

            <p aria-live="polite" className="text-sm">
              {status.kind === "success" && (
                <span className="text-foreground">{status.message}</span>
              )}
              {status.kind === "error" && (
                <span className="text-destructive">{status.message}</span>
              )}
            </p>
          </div>
        </form>
      </div>
    </Section>
  );
}
