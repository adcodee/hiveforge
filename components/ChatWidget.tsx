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
          className="fixed bottom-20 right-4 sm:right-6 z-50 w-[360px] max-w-[calc(100vw-2rem)] flex flex-col rounded-2xl shadow-2xl border border-white/10 overflow-hidden"
          role="dialog"
          aria-label="Chat with the HiveForge AI"
        >
          {/* Header */}
          <div className="bg-forge-navy px-4 py-3 flex items-center gap-3 shrink-0">
            <div className="w-8 h-8 rounded-full bg-hive-orange flex items-center justify-center text-white font-bold text-xs shrink-0">
              AI
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white font-bold text-sm leading-tight">HiveForge AI</p>
              <p className={`text-xs flex items-center gap-1 ${aiDown ? "text-amber-300" : "text-green-400"}`}>
                <span className={`w-1.5 h-1.5 rounded-full inline-block ${aiDown ? "bg-amber-300" : "bg-green-400"}`} />
                {aiDown ? "Offline: replies by email" : "Built with AI, answers with AI"}
              </p>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="text-white/50 hover:text-white transition-colors p-1"
              aria-label="Close chat"
            >
              <X size={18} />
            </button>
          </div>

          {/* Messages */}
          <div className="bg-gray-50 flex-1 overflow-y-auto p-4 space-y-3 max-h-80" aria-live="polite">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[85%] text-xs px-3 py-2 rounded-2xl leading-relaxed whitespace-pre-wrap ${
                    msg.role === "user"
                      ? "bg-hive-orange text-white rounded-br-sm"
                      : "bg-white text-forge-black shadow-sm border border-gray-100 rounded-bl-sm"
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-white border border-gray-100 shadow-sm rounded-2xl rounded-bl-sm px-3 py-2">
                  <span className="flex gap-1 items-center">
                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0ms]" />
                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:150ms]" />
                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:300ms]" />
                  </span>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Email panel: normal "talk to Adule" path and the AI-down fallback */}
          {emailState === "open" || emailState === "sending" ? (
            <form
              className="bg-white border-t border-gray-100 p-3 space-y-2"
              onSubmit={(e) => {
                e.preventDefault();
                submitEmail();
              }}
            >
              <p className="text-[11px] font-semibold text-forge-black/60">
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
                className="w-full text-xs bg-gray-100 rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-hive-orange text-forge-black"
              />
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Your question (optional if it's in the chat)"
                rows={2}
                maxLength={2000}
                className="w-full text-xs bg-gray-100 rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-hive-orange text-forge-black resize-none"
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
                  className="flex-1 inline-flex items-center justify-center gap-1.5 bg-hive-orange text-white text-xs font-bold py-2 rounded-lg disabled:opacity-50"
                >
                  <Mail size={13} />
                  {emailState === "sending" ? "Sending…" : "Send to Adule"}
                </button>
                {!aiDown && (
                  <button
                    type="button"
                    onClick={() => setEmailState("closed")}
                    className="text-xs font-semibold text-forge-black/50 px-3"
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
                className="bg-white border-t border-gray-100 px-4 py-2 flex items-center gap-2 text-xs text-forge-black/50 hover:text-hive-orange transition-colors"
              >
                <Mail size={13} className="text-hive-orange shrink-0" />
                Email this chat to Adule
              </button>
            )
          )}

          {/* Input */}
          <div className="bg-white border-t border-gray-100 flex items-center gap-2 p-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder={aiDown ? "Add to your message…" : "Ask about the projects…"}
              maxLength={1000}
              className="flex-1 text-xs bg-gray-100 rounded-full px-3 py-2 focus:outline-none focus:ring-1 focus:ring-hive-orange text-forge-black"
              disabled={loading}
              aria-label="Message"
            />
            <button
              onClick={send}
              disabled={loading || !input.trim()}
              className="w-8 h-8 bg-hive-orange rounded-full flex items-center justify-center disabled:opacity-40 hover:bg-hive-orange/90 transition-colors"
              aria-label="Send message"
            >
              <Send size={13} className="text-white" />
            </button>
          </div>
        </div>
      )}

      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close chat" : "Open chat"}
        className="fixed bottom-6 right-4 sm:right-6 z-50 flex items-center gap-2 bg-hive-orange text-white font-bold px-5 py-3.5 rounded-full shadow-lg animate-pulse-glow hover:scale-105 transition-transform"
      >
        {open ? <X size={20} /> : <MessageCircle size={20} />}
        <span className="hidden sm:inline">{open ? "Close" : "Ask the AI"}</span>
      </button>
    </>
  );
}
