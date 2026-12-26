"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { findReply, quickQuestions, type ChatLink } from "@/data/chatbot";

type Message = {
  role: "user" | "assistant";
  content: string;
  links?: ChatLink[];
};

function ReplyLink({ link, onNavigate }: { link: ChatLink; onNavigate: () => void }) {
  const className = "link font-semibold text-accent";
  if (link.href.startsWith("/") && !link.download) {
    return (
      <Link href={link.href} onClick={onNavigate} className={className}>
        {link.label}
      </Link>
    );
  }
  const newTab = link.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return (
    <a href={link.href} download={link.download} className={className} {...newTab}>
      {link.label}
      {newTab.target && <span className="sr-only">(opens in a new tab)</span>}
    </a>
  );
}

// Fixed questions, fixed answers (src/data/chatbot.ts). Everything runs in the browser.
export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  // messages state intentionally lives outside the open/close toggle
  // so conversation persists when the panel is closed and reopened (US2)
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const listRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to the latest message. Only the list scrolls, never the page.
  useEffect(() => {
    if (isOpen && listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  function ask(question: string) {
    const reply = findReply(question);
    setMessages((prev) => [
      ...prev,
      { role: "user", content: question },
      { role: "assistant", content: reply.text, links: reply.links },
    ]);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    ask(trimmed);
    setInput("");
  }

  const asked = messages.map((m) => m.content);
  const suggestions = quickQuestions.filter((q) => !asked.includes(q));

  return (
    <>
      {/* ── Floating toggle button ─────────────────────────────────────────── */}
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? "Close chat" : "Ask me about Aliza"}
        aria-expanded={isOpen}
        className="btn-motion fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-accent text-bg shadow-lg shadow-black/40"
      >
        <svg
          className={`chat-icon absolute h-6 w-6 ${isOpen ? "opacity-100 rotate-0" : "opacity-0 -rotate-90"}`}
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
        <svg
          className={`chat-icon absolute h-6 w-6 ${isOpen ? "opacity-0 rotate-90" : "opacity-100 rotate-0"}`}
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
          />
        </svg>
      </button>

      {/* ── Chat panel ────────────────────────────────────────────────────── */}
      <div
        className={`chat-panel fixed bottom-24 right-6 z-50 flex w-[min(20rem,calc(100vw-3rem))] flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl shadow-black/50 md:w-96 ${isOpen ? "is-open" : ""}`}
        style={{ maxHeight: "70vh" }}
      >
            {/* Header */}
            <div className="flex items-center gap-3 border-b border-line bg-surface-2 px-4 py-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent">
                <svg className="h-4 w-4 text-bg" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-semibold text-ink">Ask me about Aliza</p>
                <div className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
                  <span className="text-xs text-muted">Quick answers</span>
                </div>
              </div>
            </div>

            {/* Message list */}
            <div
              ref={listRef}
              role="log"
              aria-label="Chat messages"
              tabIndex={-1}
              className="flex flex-1 flex-col gap-3 overflow-y-auto overscroll-contain scroll-smooth p-4 focus:outline-none"
            >
              {messages.length === 0 && (
                <div className="mt-2 rounded-xl border border-line bg-surface-2 p-4 text-center">
                  <p className="text-xs text-muted leading-relaxed">
                    Hi! Pick a question about Aliza, or type your own.
                  </p>
                </div>
              )}

              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`max-w-[85%] whitespace-pre-line break-words rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                    msg.role === "user"
                      ? "ml-auto rounded-br-sm bg-accent text-bg"
                      : "mr-auto rounded-bl-sm border border-line bg-surface-2 text-ink"
                  }`}
                >
                  {msg.content}
                  {msg.links && (
                    <span className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                      {msg.links.map((link) => (
                        <ReplyLink key={link.href} link={link} onNavigate={() => setIsOpen(false)} />
                      ))}
                    </span>
                  )}
                </div>
              ))}

              {suggestions.length > 0 && (
                <div className="flex flex-wrap gap-2" role="group" aria-label="Suggested questions">
                  {suggestions.map((question) => (
                    <button
                      key={question}
                      type="button"
                      onClick={() => {
                        ask(question);
                        // The clicked button goes away, so keep keyboard focus in the chat.
                        listRef.current?.focus({ preventScroll: true });
                      }}
                      className="rounded-full border border-line-strong px-3 py-2 text-left text-[0.8125rem] leading-tight text-ink transition-colors duration-fast hover:border-accent hover:text-accent"
                    >
                      {question}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Input */}
            <form
              onSubmit={handleSubmit}
              className="flex gap-2 border-t border-line bg-surface p-3"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a question..."
                aria-label="Type a question"
                maxLength={500}
                className="min-w-0 flex-1 rounded-xl border border-line bg-bg px-3 py-2 text-base sm:text-sm text-ink placeholder-subtle focus:border-accent/60 focus:outline-none focus:ring-1 focus:ring-accent/30 disabled:opacity-50 transition-colors"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                aria-label="Send message"
                className="btn-motion flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-accent text-bg disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                </svg>
              </button>
            </form>
      </div>
    </>
  );
}
