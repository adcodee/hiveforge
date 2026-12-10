"use server";

import { headers } from "next/headers";
import { Resend } from "resend";
import { clientIpFromHeaders, createLimiter } from "@/lib/rate-limit";
import { MAX_QUESTION, cleanTranscript, escapeHtml, isValidEmail, transcriptToHtml } from "@/lib/chat-email";

// "Email this chat to Adule": the one way to reach Adule from the site, used
// both normally and as the coded fallback when the AI is down.
//
// It emails ONLY Adule. The visitor's address goes in Reply-To, and nothing is
// ever sent to an address a visitor typed. (An automatic confirmation to the
// visitor was removed: it let anyone make hiveforge.co.uk email strangers,
// finding HF2-02.) The visitor's confirmation is shown in the chat instead.

const OWNER = "adulegrant@hiveforge.co.uk";
const FROM = "HiveForge <proposals@hiveforge.co.uk>";
// Best-effort, per serverless instance. It only protects Adule's own inbox now,
// since no third party can be emailed.
const limiter = createLimiter(3, 60 * 60 * 1000); // 3 sends / hour / IP

export type SendResult = { ok: true } | { ok: false; error: string };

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
  if (!isValidEmail(email)) {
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

  // Resend reports failures in `error` rather than throwing, so check both.
  try {
    const { error } = await new Resend(apiKey).emails.send({
      from: FROM,
      to: [OWNER],
      replyTo: email,
      subject: `${input.aiWasDown ? "[AI was down] " : ""}hiveforge.co.uk chat from ${email}`,
      html: `
        <h2>New message from the hiveforge.co.uk chat</h2>
        <p><strong>Reply to:</strong> ${escapeHtml(email)}</p>
        <p><small>The visitor typed this address; it hasn't been verified. Nothing has been sent to it.</small></p>
        ${input.aiWasDown ? "<p><strong>The AI was unavailable, so this came through the coded fallback.</strong></p>" : ""}
        <p><strong>Message:</strong><br>${question ? escapeHtml(question).replace(/\n/g, "<br>") : "<em>(none, see chat)</em>"}</p>
        <hr>
        <h3>Chat</h3>
        ${transcriptToHtml(transcript)}
        <hr>
        <p><small>Sent ${escapeHtml(new Date().toLocaleString("en-GB", { timeZone: "Europe/London" }))}</small></p>
      `,
    });
    if (error) throw new Error(error.name ?? "resend_error");
  } catch (err) {
    console.error("sendChatMessage failed:", err instanceof Error ? err.message : "unknown");
    return { ok: false, error: "That didn't send. Please try again in a few minutes." };
  }

  return { ok: true };
}
