import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  website?: unknown;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, code: "INVALID_JSON", message: "Invalid request payload." },
      { status: 400 }
    );
  }

  // Honeypot trap for automated bots
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json(
      { ok: false, code: "REJECTED", message: "Submission rejected." },
      { status: 400 }
    );
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const subject = typeof body.subject === "string" ? body.subject.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (name.length < 2 || name.length > 100) {
    return NextResponse.json(
      {
        ok: false,
        code: "VALIDATION_ERROR",
        message: "Please enter your name (2–100 characters).",
      },
      { status: 400 }
    );
  }

  if (!EMAIL_REGEX.test(email) || email.length > 160) {
    return NextResponse.json(
      {
        ok: false,
        code: "VALIDATION_ERROR",
        message: "Please enter a valid email address.",
      },
      { status: 400 }
    );
  }

  if (subject.length < 3 || subject.length > 150) {
    return NextResponse.json(
      {
        ok: false,
        code: "VALIDATION_ERROR",
        message: "Please enter a subject (3–150 characters).",
      },
      { status: 400 }
    );
  }

  if (message.length < 10 || message.length > 4000) {
    return NextResponse.json(
      {
        ok: false,
        code: "VALIDATION_ERROR",
        message: "Please enter a message (at least 10 characters).",
      },
      { status: 400 }
    );
  }

  const smtpHost = process.env.SMTP_HOST?.trim();
  const smtpPort = Number(process.env.SMTP_PORT || 587);
  const smtpSecure = process.env.SMTP_SECURE === "true";
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  const toEmail =
    process.env.CONTACT_TO_EMAIL?.trim() || "sakshamkasar@gmail.com";
  const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim() || smtpUser;

  if (!smtpHost || !smtpUser || !smtpPass || !fromEmail) {
    return NextResponse.json(
      {
        ok: false,
        code: "EMAIL_NOT_CONFIGURED",
        message:
          "Server SMTP delivery is not configured in this environment yet. Your message was NOT sent automatically—please use the direct email button below to send via your mail client.",
      },
      { status: 503 }
    );
  }

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpSecure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const safeName = sanitizeHeaderValue(name);
    const safeSubject = sanitizeHeaderValue(subject);

    await transporter.sendMail({
      from: `"Portfolio Contact · ${safeName}" <${fromEmail}>`,
      to: toEmail,
      replyTo: email,
      subject: `[Portfolio] ${safeSubject}`,
      text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #111827;">
          <h2 style="margin-bottom: 12px;">New Portfolio Contact Message</h2>
          <p><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
          <hr style="margin: 16px 0; border: 0; border-top: 1px solid #e5e7eb;" />
          <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
        </div>
      `,
    });

    return NextResponse.json(
      {
        ok: true,
        message: "Thank you! Your message has been sent to Saksham Kasar.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact form SMTP error:", error);
    return NextResponse.json(
      {
        ok: false,
        code: "SEND_FAILED",
        message:
          "Unable to deliver the message through the mail server right now. Please try again or email sakshamkasar@gmail.com directly.",
      },
      { status: 502 }
    );
  }
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
