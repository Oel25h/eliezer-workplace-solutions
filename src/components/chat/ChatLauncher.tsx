import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, type UIMessage } from "ai";
import { AnimatePresence, motion } from "framer-motion";
import {
  MessageCircle,
  X,
  Send,
  Minus,
  ExternalLink,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import ReactMarkdown from "react-markdown";
import eliAvatar from "@/assets/eli-avatar.png";
import { WHATSAPP_NUMBER, WHATSAPP_DISPLAY } from "@/lib/eli-knowledge";

const SUGGESTIONS = [
  "What services do you offer?",
  "Tell me about your leadership",
  "I'd like to request a quote",
];

function buildWhatsAppUrl(summary?: string, reason?: string) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  const parts: string[] = ["Hi Eliezer team, I was chatting with Eli on your website."];
  if (reason) parts.push(`I'm reaching out about: ${reason}`);
  if (summary) parts.push(`Context: ${summary}`);
  const text = parts.join("\n\n");
  return `${base}?text=${encodeURIComponent(text)}`;
}

type HandoffPayload = { reason?: string; summary?: string };

function extractHandoff(message: UIMessage): HandoffPayload | null {
  for (const part of message.parts) {
    if (
      typeof part.type === "string" &&
      part.type.startsWith("tool-requestHumanHandoff")
    ) {
      // AI SDK v6 tool part: { type, state, input, output }
      const anyPart = part as unknown as {
        input?: { reason?: string; summary?: string };
        output?: { reason?: string; summary?: string };
      };
      const data = anyPart.output ?? anyPart.input ?? {};
      return { reason: data.reason, summary: data.summary };
    }
  }
  return null;
}

function messageText(message: UIMessage): string {
  return message.parts
    .map((p) => (p.type === "text" ? p.text : ""))
    .join("")
    .trim();
}

export default function ChatLauncher() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const transport = useMemo(() => new DefaultChatTransport({ api: "/api/chat" }), []);
  const { messages, sendMessage, status, error } = useChat({
    transport,
  });

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Auto-scroll on new messages
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages, status]);

  // Focus input when opened
  useEffect(() => {
    if (open) {
      const t = setTimeout(() => inputRef.current?.focus(), 250);
      return () => clearTimeout(t);
    }
  }, [open]);

  // ESC to close
  useEffect(() => {
    if (!open) return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isBusy = status === "submitted" || status === "streaming";

  function submit(text: string) {
    const v = text.trim();
    if (!v || isBusy) return;
    sendMessage({ text: v });
    setInput("");
  }

  function onFormSubmit(e: FormEvent) {
    e.preventDefault();
    submit(input);
  }

  function onTextareaKey(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      submit(input);
    }
  }

  return (
    <>
      {/* Floating launcher */}
      <AnimatePresence>
        {!open && (
          <motion.button
            key="launcher"
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            onClick={() => setOpen(true)}
            aria-label="Open chat with Eli"
            className="group fixed bottom-5 right-5 z-[60] flex h-14 w-14 items-center justify-center rounded-full text-white shadow-2xl sm:bottom-6 sm:right-6"
            style={{
              background: "linear-gradient(135deg, #2E2A86 0%, #1E1A66 100%)",
              boxShadow:
                "0 10px 30px -8px rgba(46,42,134,0.55), 0 0 0 1px rgba(255,255,255,0.06) inset",
            }}
          >
            <span
              aria-hidden
              className="absolute inset-0 rounded-full opacity-60 transition-opacity group-hover:opacity-100"
              style={{
                background:
                  "radial-gradient(circle at 30% 30%, rgba(240,83,28,0.35), transparent 60%)",
              }}
            />
            <span
              aria-hidden
              className="absolute -inset-1 animate-ping rounded-full opacity-30"
              style={{ background: "rgba(240,83,28,0.25)" }}
            />
            <MessageCircle className="relative h-6 w-6" strokeWidth={2.2} />
            <span className="sr-only">Chat with Eli</span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="panel"
            role="dialog"
            aria-label="Chat with Eli"
            aria-modal="false"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 280, damping: 26 }}
            className="fixed inset-x-0 bottom-0 z-[60] flex h-[100dvh] flex-col overflow-hidden bg-white shadow-2xl sm:inset-auto sm:bottom-6 sm:right-6 sm:h-[620px] sm:max-h-[calc(100dvh-3rem)] sm:w-[400px] sm:rounded-2xl sm:border sm:border-black/5"
            style={{
              boxShadow:
                "0 30px 60px -20px rgba(15,15,40,0.35), 0 0 0 1px rgba(0,0,0,0.04)",
            }}
          >
            {/* Header */}
            <div
              className="relative flex items-center gap-3 px-4 py-3 text-white"
              style={{ background: "linear-gradient(135deg, #2E2A86 0%, #1E1A66 100%)" }}
            >
              <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full bg-white/10 ring-2 ring-white/20">
                <img
                  src={eliAvatar}
                  alt=""
                  width={40}
                  height={40}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <p className="truncate text-sm font-semibold leading-tight">Eli</p>
                  <span className="flex items-center gap-1 text-[10px] font-medium uppercase tracking-wider text-white/70">
                    <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.9)]" />
                    Online
                  </span>
                </div>
                <p className="truncate text-[11px] text-white/60">
                  Eliezer's digital concierge
                </p>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label="Minimize chat"
                className="hidden h-8 w-8 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white sm:flex"
              >
                <Minus className="h-4 w-4" />
              </button>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="flex h-8 w-8 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Messages */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto overscroll-contain bg-[#FAFAFB] px-4 py-5"
            >
              {messages.length === 0 && <WelcomeState onPick={submit} />}

              <div className="space-y-5">
                {messages.map((m) => {
                  const text = messageText(m);
                  const handoff = extractHandoff(m);

                  if (m.role === "user") {
                    return (
                      <div key={m.id} className="flex justify-end">
                        <div
                          className="max-w-[85%] rounded-2xl rounded-br-md px-3.5 py-2 text-sm text-white shadow-sm"
                          style={{ background: "#2E2A86" }}
                        >
                          {text}
                        </div>
                      </div>
                    );
                  }

                  return (
                    <div key={m.id} className="flex gap-2.5">
                      <div className="mt-0.5 h-7 w-7 shrink-0 overflow-hidden rounded-full bg-[#2E2A86] ring-1 ring-black/5">
                        <img src={eliAvatar} alt="" width={28} height={28} className="h-full w-full object-cover" />
                      </div>
                      <div className="min-w-0 flex-1 space-y-2">
                        {text && (
                          <div className="prose prose-sm max-w-none text-[14px] leading-relaxed text-neutral-800 [&_a]:text-[#2E2A86] [&_a]:underline [&_p]:my-1 [&_ul]:my-1.5 [&_ul]:pl-5 [&_strong]:text-neutral-900">
                            <ReactMarkdown>{text}</ReactMarkdown>
                          </div>
                        )}
                        {handoff && (
                          <WhatsAppCard reason={handoff.reason} summary={handoff.summary} />
                        )}
                      </div>
                    </div>
                  );
                })}

                {status === "submitted" && (
                  <div className="flex gap-2.5">
                    <div className="mt-0.5 h-7 w-7 shrink-0 overflow-hidden rounded-full bg-[#2E2A86]">
                      <img src={eliAvatar} alt="" width={28} height={28} className="h-full w-full object-cover" />
                    </div>
                    <div className="flex items-center gap-1.5 pt-2">
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-neutral-400 [animation-delay:-0.3s]" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-neutral-400 [animation-delay:-0.15s]" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-neutral-400" />
                    </div>
                  </div>
                )}

                {error && (
                  <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                    Sorry — something went wrong. Try again, or message us on WhatsApp ({WHATSAPP_DISPLAY}).
                  </div>
                )}
              </div>
            </div>

            {/* Composer */}
            <form
              onSubmit={onFormSubmit}
              className="border-t border-black/5 bg-white px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3"
            >
              <div className="flex items-end gap-2 rounded-2xl border border-neutral-200 bg-white px-3 py-2 shadow-sm focus-within:border-[#2E2A86] focus-within:ring-2 focus-within:ring-[#2E2A86]/15">
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={onTextareaKey}
                  placeholder="Message Eli…"
                  rows={1}
                  className="max-h-32 flex-1 resize-none bg-transparent text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none"
                  style={{ minHeight: 22 }}
                />
                <button
                  type="submit"
                  disabled={isBusy || !input.trim()}
                  aria-label="Send message"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white transition-all disabled:cursor-not-allowed disabled:opacity-40"
                  style={{
                    background: "linear-gradient(135deg, #F0531C 0%, #E11B22 100%)",
                  }}
                >
                  <Send className="h-3.5 w-3.5" />
                </button>
              </div>
              <p className="mt-1.5 text-center text-[10px] text-neutral-400">
                Eli is an AI assistant. For urgent matters, message{" "}
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#2E2A86] hover:underline"
                >
                  WhatsApp
                </a>
                .
              </p>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function WelcomeState({ onPick }: { onPick: (text: string) => void }) {
  return (
    <div className="mb-5">
      <div className="flex items-start gap-2.5">
        <div className="mt-0.5 h-7 w-7 shrink-0 overflow-hidden rounded-full bg-[#2E2A86] ring-1 ring-black/5">
          <img src={eliAvatar} alt="" width={28} height={28} className="h-full w-full object-cover" />
        </div>
        <div className="flex-1 text-[14px] leading-relaxed text-neutral-800">
          <p className="font-medium text-neutral-900">Hi, I'm Eli 👋</p>
          <p className="mt-1 text-neutral-700">
            I can answer questions about Eliezer's services, leadership, or help you get in touch
            with our team. What would you like to know?
          </p>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2 pl-9">
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => onPick(s)}
            className="rounded-full border border-neutral-200 bg-white px-3 py-1.5 text-xs text-neutral-700 transition-all hover:border-[#2E2A86] hover:bg-[#2E2A86] hover:text-white"
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}

function WhatsAppCard({ reason, summary }: { reason?: string; summary?: string }) {
  const url = buildWhatsAppUrl(summary, reason);
  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      className="group block overflow-hidden rounded-xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-white p-3 transition-all hover:border-emerald-400 hover:shadow-md"
    >
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white">
          <WhatsAppIcon className="h-4.5 w-4.5" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[13px] font-semibold text-neutral-900">
            Continue on WhatsApp
          </p>
          <p className="truncate text-[11px] text-neutral-600">
            Speak with our team directly — {WHATSAPP_DISPLAY}
          </p>
        </div>
        <ExternalLink className="h-3.5 w-3.5 shrink-0 text-neutral-400 transition-colors group-hover:text-emerald-600" />
      </div>
    </a>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M17.5 14.4c-.3-.1-1.7-.8-1.9-.9-.3-.1-.5-.1-.6.1-.2.3-.7.9-.9 1.1-.2.2-.3.2-.6.1-.3-.2-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6.1-.1.3-.3.4-.5.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5 0-.1-.6-1.5-.9-2.1-.2-.5-.4-.5-.6-.5h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2 0 1.3.9 2.5 1.1 2.7.1.2 1.8 2.7 4.3 3.8.6.3 1.1.4 1.5.5.6.2 1.2.2 1.7.1.5-.1 1.6-.7 1.9-1.3.2-.6.2-1.2.2-1.3-.1-.1-.3-.2-.6-.3zM12 2C6.5 2 2 6.5 2 12c0 1.8.5 3.5 1.3 4.9L2 22l5.3-1.4c1.4.7 3 1.2 4.7 1.2 5.5 0 10-4.5 10-10S17.5 2 12 2zm0 18c-1.5 0-3-.4-4.3-1.1l-.3-.2-3.1.8.8-3-.2-.3C4.3 14.9 4 13.5 4 12c0-4.4 3.6-8 8-8s8 3.6 8 8-3.6 8-8 8z" />
    </svg>
  );
}
