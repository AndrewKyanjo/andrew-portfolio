import type { NextRequest } from "next/server";

/**
 * Contact form endpoint for the portfolio.
 *
 * - Validates name / email / message on the server (the client's checks are
 *   convenience only) and answers with JSON in every case.
 * - Delivery is pluggable: set RESEND_API_KEY and CONTACT_EMAIL and messages are
 *   sent through the Resend HTTP API (no SDK dependency). Without them the
 *   message is logged server-side and the visitor still gets a confirmation,
 *   which keeps the form honest during development.
 */

const MAX_NAME = 120;
const MAX_EMAIL = 254;
const MAX_MESSAGE = 5000;

// Simple, permissive shape check; the real guard against header injection is
// that the address is only ever used as a JSON value / Resend reply_to field.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

interface ValidatedMessage {
  name: string;
  email: string;
  message: string;
}

function validate(payload: unknown): {
  errors: FieldErrors;
  data: ValidatedMessage | null;
} {
  const errors: FieldErrors = {};
  const source =
    payload && typeof payload === "object"
      ? (payload as Record<string, unknown>)
      : {};

  const name = typeof source.name === "string" ? source.name.trim() : "";
  const email = typeof source.email === "string" ? source.email.trim() : "";
  const message = typeof source.message === "string" ? source.message.trim() : "";

  if (!name) {
    errors.name = "Please enter your name.";
  } else if (name.length > MAX_NAME) {
    errors.name = `Please keep your name to ${MAX_NAME} characters or fewer.`;
  }

  if (!email) {
    errors.email = "Please enter your email address.";
  } else if (email.length > MAX_EMAIL || !EMAIL_PATTERN.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!message) {
    errors.message = "Please write a short message.";
  } else if (message.length > MAX_MESSAGE) {
    errors.message = `Please keep your message to ${MAX_MESSAGE} characters or fewer.`;
  }

  if (Object.keys(errors).length > 0) {
    return { errors, data: null };
  }

  return { errors: {}, data: { name, email, message } };
}

/**
 * Where a message actually goes.
 *
 * Configured (`RESEND_API_KEY` + `CONTACT_EMAIL` set): sends through Resend and
 * throws on failure so the route can answer honestly with a 502.
 * Not configured: logs the message server-side (visible in dev/build logs).
 */
async function deliver(message: ValidatedMessage): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_EMAIL;

  if (!apiKey || !to) {
    console.info(
      `[contact] Email delivery not configured (set RESEND_API_KEY + CONTACT_EMAIL).\n` +
        `From: ${message.name} <${message.email}>\n${message.message}`
    );
    return;
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      // Replace with a verified domain on your Resend account, e.g.
      // "Andrew Kyanjo <andrew@andrewkyanjo.xyz>".
      from: "Portfolio Contact <onboarding@resend.dev>",
      to: [to],
      reply_to: message.email,
      subject: `Portfolio message from ${message.name}`,
      text: `From: ${message.name} <${message.email}>\n\n${message.message}`,
    }),
  });

  if (!response.ok) {
    console.error(
      `[contact] Resend rejected the email (${response.status}): ${await response.text()}`
    );
    throw new Error("Email delivery failed");
  }
}

export async function POST(request: NextRequest) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return Response.json(
      { ok: false, message: "Invalid request body." },
      { status: 400 }
    );
  }

  const { errors, data } = validate(payload);

  if (!data) {
    return Response.json(
      { ok: false, message: "Please fix the errors below and try again.", errors },
      { status: 400 }
    );
  }

  try {
    await deliver(data);
  } catch {
    return Response.json(
      {
        ok: false,
        message:
          "Your message couldn't be delivered right now. Please try again in a moment.",
      },
      { status: 502 }
    );
  }

  return Response.json({
    ok: true,
    message:
      "Thanks — your message was received. I'll get back to you within a day.",
  });
}
