"use client";

import { useEffect, useRef, useState } from "react";
import { Mail, MessageCircle, Send, X } from "lucide-react";
import { sendChatMessage } from "@/app/actions";

interface Message {
  role: "user" | "assistant";
  content: string;
  // Notes the widget shows itself (greeting, offline reply, "sent"). They are
  // never sent to the AI, because the server only accepts the exact history it
  // signed.
  local?: boolean;
}

const GREETING: Message = {
  role: "assistant",
  local: true,
  content:
    "Hi, I'm the AI on this site, set up by Adule. Ask me about Patch Access, Brass, Lang, how he builds with AI agents, or the build log.",
};

// Shown in place of an AI answer whenever the AI can't reply. Written in code,
// not generated, so it works even when the AI is completely down.
const FALLBACK: Message = {
  role: "assistant",
  local: true,
  content:
    "I'm offline right now. Leave your email and your question below, and Adule will reply by email.",
};

const TOO_LONG: Message = {
  role: "assistant",
  local: true,
  content:
    "This chat has reached its length limit. If you'd like to keep talking, email this chat to Adule below.",
};

type EmailState = "closed" | "open" | "sending" | "sent";

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([GREETING]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [aiDown, setAiDown] = useState(false);
  // Signature for the conversation so far, issued by /api/chat.
  const [sig, setSig] = useState<string | null>(null);

  const [emailState, setEmailState] = useState<EmailState>("closed");
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [emailError, setEmailError] = useState<string | null>(null);

  const bottomRef = useRef<HTMLDivElement>(null);

  // Lets the navbar's "Ask the AI" button open the chat from any page.
  useEffect(() => {
    const openChat = () => setOpen(true);
    window.addEventListener("hiveforge:open-chat", openChat);
    return () => window.removeEventListener("hiveforge:open-chat", openChat);
  }, []);

  useEffect(() => {
    if (open) {
      const t = setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: "smooth" }), 50);
      return () => clearTimeout(t);
    }
  }, [messages, open, emailState]);

  const goOffline = (next: Message[], lastQuestion: string, note: Message = FALLBACK) => {
    setAiDown(true);
    setMessages([...next, note]);
    setNote((n) => n || lastQuestion);
    setEmailState((s) => (s === "sent" ? s : "open"));
  };

  const send = async () => {
    const text = input.trim();
    if (!text || loading) return;
    setInput("");

    const next: Message[] = [...messages, { role: "user", content: text }];
    setMessages(next);

    if (aiDown) {
      // Already offline: don't keep hitting the API, just add to the email.
      setNote((n) => (n ? `${n}\n${text}` : text));
      setEmailState((s) => (s === "sent" ? s : "open"));
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: next.filter((m) => !m.local).map(({ role, content }) => ({ role, content })),
          sig,
        }),
      });
      const data = (await res.json().catch(() => null)) as {
        reply?: string | null;
        sig?: string | null;
        fallback?: boolean;
      } | null;
      if (res.status === 400 || res.status === 409) {
        // Too long, or the history no longer matches what the server signed.
        goOffline(next, text, TOO_LONG);
      } else if (!data || data.fallback || !data.reply) {
        goOffline(next, text);
      } else {
        setSig(data.sig ?? null);
        setMessages([...next, { role: "assistant", content: data.reply }]);
      }
    } catch {
      goOffline(next, text);
    } finally {
      setLoading(false);
    }
  };

  const submitEmail = async () => {
    if (emailState === "sending") return;
    setEmailError(null);
    setEmailState("sending");
    const result = await sendChatMessage({
      email,
      question: note,
      transcript: messages.filter((m) => !m.local).map(({ role, content }) => ({ role, content })),
      website: honeypot,
      aiWasDown: aiDown,
    }).catch(() => ({ ok: false as const, error: "That didn't send. Please try again in a few minutes." }));
    if (result.ok) {
      setEmailState("sent");
      setMessages((m) => [
        ...m,
        {
          role: "assistant",
          local: true,
          content: `Sent. Adule has your message and will reply to ${email} by email, usually within a day or two.`,
        },
      ]);
    } else {
      setEmailState("open");
      setEmailError(result.error);
    }
  };

  return (
    <>
      {open && (
        <div
          className="fixed bottom-20 right-4 sm:right-6 z-50 flex w-[360px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden border border-line bg-field"
          role="dialog"
          aria-label="Chat with the HiveForge AI"
        >
          {/* Header */}
          <div className="flex shrink-0 items-center gap-3 border-b border-line bg-surface px-4 py-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center bg-gold-fill text-xs font-semibold text-gold-ink">
              AI
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-ink font-semibold text-sm leading-tight">HiveForge AI</p>
              <p className="flex items-center gap-1 text-xs text-muted">
                <span className={`inline-block h-1.5 w-1.5 rounded-full ${aiDown ? "bg-amber-400" : "bg-gold-fill"}`} />
                {aiDown ? "Offline: replies by email" : "Built with AI, answers with AI"}
              </p>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="text-muted hover:text-ink p-1"
              aria-label="Close chat"
            >
              <X size={18} />
            </button>
          </div>

          {/* Messages */}
          <div className="bg-field flex-1 overflow-y-auto p-4 space-y-3 max-h-80" aria-live="polite">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[85%] whitespace-pre-wrap px-3 py-2 text-xs leading-relaxed ${
                    msg.role === "user"
                      ? "bg-gold-fill text-gold-ink"
                      : "border border-line bg-surface text-ink"
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="border border-line bg-surface px-3 py-2">
                  <span className="flex gap-1 items-center">
                    <span className="w-1.5 h-1.5 bg-gold-fill rounded-full animate-bounce [animation-delay:0ms]" />
                    <span className="w-1.5 h-1.5 bg-gold-fill rounded-full animate-bounce [animation-delay:150ms]" />
                    <span className="w-1.5 h-1.5 bg-gold-fill rounded-full animate-bounce [animation-delay:300ms]" />
                  </span>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Email panel: normal "talk to Adule" path and the AI-down fallback */}
          {emailState === "open" || emailState === "sending" ? (
            <form
              className="bg-surface border-t border-line p-3 space-y-2"
              onSubmit={(e) => {
                e.preventDefault();
                submitEmail();
              }}
            >
              <p className="text-[11px] font-semibold text-muted">
                Email this chat to Adule. He&apos;ll reply by email.
              </p>
              <input
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                maxLength={254}
                className="w-full text-xs bg-field border border-line px-3 py-2 text-ink"
              />
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Your question (optional if it's in the chat)"
                rows={2}
                maxLength={2000}
                className="w-full text-xs bg-field border border-line px-3 py-2 text-ink resize-none"
              />
              {/* Honeypot: hidden from people, tempting to bots */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                className="hidden"
                aria-hidden="true"
              />
              {emailError && <p className="text-[11px] text-red-600">{emailError}</p>}
              <div className="flex gap-2">
                <button
                  type="submit"
                  disabled={emailState === "sending"}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 bg-gold-fill text-gold-ink text-xs font-semibold py-2 disabled:opacity-50"
                >
                  <Mail size={13} />
                  {emailState === "sending" ? "Sending…" : "Send to Adule"}
                </button>
                {!aiDown && (
                  <button
                    type="button"
                    onClick={() => setEmailState("closed")}
                    className="text-xs font-semibold text-muted px-3"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          ) : (
            emailState === "closed" && (
              <button
                type="button"
                onClick={() => setEmailState("open")}
                className="bg-surface border-t border-line px-4 py-2 flex items-center gap-2 text-xs text-muted hover:text-gold"
              >
                <Mail size={13} className="text-gold shrink-0" />
                Email this chat to Adule
              </button>
            )
          )}

          {/* Input */}
          <div className="bg-surface border-t border-line flex items-center gap-2 p-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder={aiDown ? "Add to your message…" : "Ask about the projects…"}
              maxLength={1000}
              className="flex-1 text-xs bg-field border border-line px-3 py-2 text-ink"
              disabled={loading}
              aria-label="Message"
            />
            <button
              onClick={send}
              disabled={loading || !input.trim()}
              className="w-8 h-8 bg-gold-fill flex items-center justify-center disabled:opacity-40 hover:opacity-90"
              aria-label="Send message"
            >
              <Send size={13} className="text-gold-ink" />
            </button>
          </div>
        </div>
      )}

      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close chat" : "Open chat"}
        className="fixed bottom-6 right-4 z-50 flex items-center gap-2 bg-gold-fill px-4 py-3 text-sm font-semibold text-gold-ink hover:opacity-90 sm:right-6"
      >
        {open ? <X size={20} /> : <MessageCircle size={20} />}
        <span className="hidden sm:inline">{open ? "Close" : "Ask the AI"}</span>
      </button>
    </>
  );
}
