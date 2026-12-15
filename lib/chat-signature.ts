import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";

// The chat is stateless: the browser holds the conversation and sends it back
// each turn. Without a check, a caller could invent earlier "assistant" turns
// to talk the model out of its rules (finding HF2-03). So the server signs the
// exact conversation it hands back, and refuses any history whose signature
// doesn't match. Only the newest user message is unsigned, which is fine: the
// visitor typed it, and the system prompt still governs the reply.

export type Turn = { role: "user" | "assistant"; content: string };

function key(): Buffer | null {
  // A dedicated secret if set; otherwise derive one from the xAI key, which the
  // chat needs anyway. Either way it never leaves the server.
  const base = process.env.CHAT_SIGNING_SECRET || process.env.XAI_API_KEY;
  if (!base) return null;
  return createHmac("sha256", base).update("hiveforge-chat-transcript-v1").digest();
}

function canonical(turns: Turn[]): string {
  // Only role and content, in a fixed order, so the same conversation always
  // produces the same signature regardless of extra fields or key order.
  return JSON.stringify(turns.map((t) => [t.role, t.content]));
}

export function signTranscript(turns: Turn[]): string | null {
  const k = key();
  if (!k) return null;
  return createHmac("sha256", k).update(canonical(turns)).digest("base64url");
}

export function verifyTranscript(turns: Turn[], sig: unknown): boolean {
  // An empty history needs no signature: that's a brand-new conversation.
  if (turns.length === 0) return true;
  if (typeof sig !== "string" || sig.length === 0 || sig.length > 100) return false;
  const expected = signTranscript(turns);
  if (!expected) return false;
  const a = Buffer.from(expected);
  const b = Buffer.from(sig);
  return a.length === b.length && timingSafeEqual(a, b);
}
