import { NextResponse } from "next/server";
import { Resend } from "resend";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MESSAGE_MAX_LENGTH = 5000;
const GENERIC_SEND_ERROR =
  "Sorry, we couldn't send your message right now. Please try again later or call us at +1 (613) 513-5537.";

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function logFailedSubmission(reason, fields) {
  console.error("CONTACT_FORM_FAILED", {
    reason,
    name: fields.name,
    company: fields.company,
    phone: fields.phone,
    email: fields.email,
    subject: fields.subject,
    message: fields.message,
  });
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const {
    name = "",
    company = "",
    phone = "",
    email = "",
    subject = "",
    message = "",
    website = "",
  } = body ?? {};

  // Honeypot: bots that fill this hidden field get a fake success, no email sent.
  if (typeof website === "string" && website.trim() !== "") {
    return NextResponse.json({ success: true });
  }

  if (!phone.trim() || !email.trim() || !subject.trim() || !message.trim()) {
    return NextResponse.json(
      { error: "Phone, email, subject, and message are required." },
      { status: 400 }
    );
  }

  if (!EMAIL_REGEX.test(email.trim())) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  const trimmedMessage = message.trim().slice(0, MESSAGE_MAX_LENGTH);

  const html = `
    <table style="width:100%; max-width:600px; border-collapse:collapse; font-family:sans-serif; font-size:14px;">
      <tbody>
        <tr>
          <td style="padding:8px 12px; border:1px solid #ddd; background:#f7f7f7; width:140px;"><strong>Name</strong></td>
          <td style="padding:8px 12px; border:1px solid #ddd;">${escapeHtml(name.trim())}</td>
        </tr>
        <tr>
          <td style="padding:8px 12px; border:1px solid #ddd; background:#f7f7f7;"><strong>Company</strong></td>
          <td style="padding:8px 12px; border:1px solid #ddd;">${escapeHtml(company.trim())}</td>
        </tr>
        <tr>
          <td style="padding:8px 12px; border:1px solid #ddd; background:#f7f7f7;"><strong>Phone</strong></td>
          <td style="padding:8px 12px; border:1px solid #ddd;">${escapeHtml(phone.trim())}</td>
        </tr>
        <tr>
          <td style="padding:8px 12px; border:1px solid #ddd; background:#f7f7f7;"><strong>Email</strong></td>
          <td style="padding:8px 12px; border:1px solid #ddd;">${escapeHtml(email.trim())}</td>
        </tr>
        <tr>
          <td style="padding:8px 12px; border:1px solid #ddd; background:#f7f7f7;"><strong>Subject</strong></td>
          <td style="padding:8px 12px; border:1px solid #ddd;">${escapeHtml(subject.trim())}</td>
        </tr>
      </tbody>
    </table>
    <p style="font-family:sans-serif; font-size:14px; white-space:pre-wrap; margin-top:16px;">${escapeHtml(trimmedMessage)}</p>
  `;

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: process.env.CONTACT_FROM,
      to: process.env.CONTACT_TO,
      replyTo: email.trim(),
      subject: `[Website] ${subject.trim()}`,
      html,
    });

    if (error) {
      console.error("Resend API error:", error);
      logFailedSubmission("resend_error", {
        name,
        company,
        phone,
        email,
        subject,
        message: trimmedMessage,
      });
      return NextResponse.json({ error: GENERIC_SEND_ERROR }, { status: 502 });
    }
  } catch (err) {
    console.error("Contact form send failed:", err);
    logFailedSubmission("exception", {
      name,
      company,
      phone,
      email,
      subject,
      message: trimmedMessage,
    });
    return NextResponse.json({ error: GENERIC_SEND_ERROR }, { status: 502 });
  }

  return NextResponse.json({ success: true });
}
