// Pure helpers for "Email this chat to Adule" (app/actions.ts). Kept out of the
// "use server" file so they can be unit-tested.

export const MAX_EMAIL = 254;
export const MAX_QUESTION = 2000;
export const MAX_TRANSCRIPT_TURNS = 30;
export const MAX_TURN_CHARS = 1000;

// No whitespace (so no CR/LF header injection), no angle brackets, quotes,
// commas or semicolons (so one address, not a list), and a dot in the domain.
const EMAIL_RE = /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[^\s@<>()",;:]{2,}$/;

export type Turn = { role: "user" | "assistant"; content: string };

export function isValidEmail(email: string): boolean {
  return email.length > 0 && email.length <= MAX_EMAIL && EMAIL_RE.test(email);
}

export function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function cleanTranscript(raw: unknown): Turn[] {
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

export function transcriptToHtml(transcript: Turn[]): string {
  if (transcript.length === 0) return "<p><em>No chat before this message.</em></p>";
  return transcript
    .map(
      (t) =>
        `<p style="margin:0 0 8px"><strong>${t.role === "user" ? "Visitor" : "AI"}:</strong> ${escapeHtml(t.content).replace(/\n/g, "<br>")}</p>`,
    )
    .join("");
}
