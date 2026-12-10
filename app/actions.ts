"use server";

import { headers } from "next/headers";
import { Resend } from "resend";
import { clientIpFromHeaders, createLimiter } from "@/lib/rate-limit";

// "Email this chat to Adule": the one way to reach Adule from the site, used
// both normally and as the coded fallback when the AI is down.
//
// The acknowledgement goes to an address the visitor typed, so it is a fixed
// text with nothing user-supplied in it, and sends are capped per IP. That
// keeps the form from being used to send spam to third parties.

const OWNER = "adulegrant@hiveforge.co.uk";
const FROM = "HiveForge <proposals@hiveforge.co.uk>";
const limiter = createLimiter(3, 60 * 60 * 1000); // 3 sends / hour / IP

const MAX_EMAIL = 254;
const MAX_QUESTION = 2000;
const MAX_TRANSCRIPT_TURNS = 30;
const MAX_TURN_CHARS = 1000;
const EMAIL_RE = /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[^\s@<>()",;:]{2,}$/;

export type SendResult = { ok: true } | { ok: false; error: string };

type Turn = { role: "user" | "assistant"; content: string };

function esc(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function cleanTranscript(raw: unknown): Turn[] {
  if (!Array.isArray(raw)) return [];
  const out: Turn[] = [];
  for (const t of raw.slice(-MAX_TRANSCRIPT_TURNS)) {
    if (!t || typeof t !== "object") continue;
    const { role, content } = t as { role?: unknown; content?: unknown };
    if ((role !== "user" && role !== "assistant") || typeof content !== "string") continue;
    out.push({ role, content: content.slice(0, MAX_TURN_CHARS) });
  }
  return out;
}

export async function sendChatMessage(input: {
  email: string;
  question: string;
  transcript: unknown;
  website?: string; // honeypot: real visitors never see or fill it
  aiWasDown: boolean;
}): Promise<SendResult> {
  // A filled honeypot is a bot. Pretend it worked and send nothing.
  if (input.website) return { ok: true };

  const email = String(input.email ?? "").trim();
  const question = String(input.question ?? "").trim();
  if (!email || email.length > MAX_EMAIL || !EMAIL_RE.test(email)) {
    return { ok: false, error: "That email address doesn't look right." };
  }
  if (question.length > MAX_QUESTION) {
    return { ok: false, error: "That message is a bit long. Please keep it under 2,000 characters." };
  }
  const transcript = cleanTranscript(input.transcript);
  if (!question && !transcript.some((t) => t.role === "user")) {
    return { ok: false, error: "Add a message so Adule knows what you're asking." };
  }

  const limit = limiter.check(clientIpFromHeaders(await headers()));
  if (!limit.allowed) {
    return { ok: false, error: "Too many messages from here. Please try again in an hour." };
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("sendChatMessage: RESEND_API_KEY is not set");
    return { ok: false, error: "Email isn't working right now. Please try again later." };
  }
  const resend = new Resend(apiKey);

  const transcriptHtml = transcript.length
    ? transcript
        .map(
          (t) =>
            `<p style="margin:0 0 8px"><strong>${t.role === "user" ? "Visitor" : "AI"}:</strong> ${esc(t.content).replace(/\n/g, "<br>")}</p>`,
        )
        .join("")
    : "<p><em>No chat before this message.</em></p>";

  // Resend reports failures in `error` rather than throwing, so check both.
  try {
    const { error } = await resend.emails.send({
      from: FROM,
      to: [OWNER],
      replyTo: email,
      subject: `${input.aiWasDown ? "[AI was down] " : ""}hiveforge.co.uk chat from ${email}`,
      html: `
        <h2>New message from the hiveforge.co.uk chat</h2>
        <p><strong>Reply to:</strong> ${esc(email)}</p>
        ${input.aiWasDown ? "<p><strong>The AI was unavailable, so this came through the coded fallback.</strong></p>" : ""}
        <p><strong>Message:</strong><br>${question ? esc(question).replace(/\n/g, "<br>") : "<em>(none, see chat)</em>"}</p>
        <hr>
        <h3>Chat</h3>
        ${transcriptHtml}
        <hr>
        <p><small>Sent ${esc(new Date().toLocaleString("en-GB", { timeZone: "Europe/London" }))}</small></p>
      `,
    });
    if (error) throw new Error(error.name ?? "resend_error");
  } catch (err) {
    console.error("sendChatMessage owner email failed:", err instanceof Error ? err.message : "unknown");
    return { ok: false, error: "That didn't send. Please try again in a few minutes." };
  }

  // Acknowledgement: fixed wording only. A failure here doesn't fail the send,
  // because Adule already has the message.
  try {
    await resend.emails.send({
      from: FROM,
      to: [email],
      subject: "Got your message, HiveForge",
      text:
        "Thanks for getting in touch through hiveforge.co.uk.\n\n" +
        "Adule has your message and will reply to this address by email. He builds around a full-time driving job, so it may take a day or two.\n\n" +
        "If you didn't send a message on hiveforge.co.uk, you can ignore this email.\n\n" +
        "HiveForge\nhttps://hiveforge.co.uk",
    });
  } catch (err) {
    console.error("sendChatMessage acknowledgement failed:", err instanceof Error ? err.message : "unknown");
  }

  return { ok: true };
}
