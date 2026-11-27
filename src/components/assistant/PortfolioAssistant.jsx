"use client";

import { useEffect, useState } from "react";
import { Bot, Send, Sparkles, X } from "lucide-react";
import { siteConfig } from "@/config/site";

/**
 * Optional AI Portfolio Assistant Widget.
 * Safely checks the server (`/api/assistant`) to see whether a server-side
 * API key (`GEMINI_API_KEY`) has been configured. Never touches or stores API keys
 * in browser code!
 */
export default function PortfolioAssistant() {
  const [open, setOpen] = useState(false);
  const [configured, setConfigured] = useState(false);
  const [checkedStatus, setCheckedStatus] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: siteConfig.features.aiAssistant.welcomeMessage,
    },
  ]);

  useEffect(() => {
    if (!open || checkedStatus) return;

    fetch("/api/assistant")
      .then((res) => res.json())
      .then((data) => {
        setConfigured(Boolean(data.configured));
        setCheckedStatus(true);
      })
      .catch(() => {
        setConfigured(false);
        setCheckedStatus(true);
      });
  }, [open, checkedStatus]);

  if (!siteConfig.features.aiAssistant.enabled) {
    return null;
  }

  const handleSend = async (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || loading || !configured) return;

    const nextMessages = [...messages, { role: "user", content: trimmed }];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: trimmed }),
      });
      const data = await response.json();

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            data.reply ||
            "Sorry, I could not generate a response right now. Please use the Contact form instead.",
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Unable to reach the assistant endpoint. Please reach Guru via email.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {open ? (
        <div
          role="dialog"
          aria-label={siteConfig.features.aiAssistant.assistantName}
          className="w-[330px] sm:w-[370px] rounded-3xl glass-panel shadow-subtle dark:shadow-subtle-dark overflow-hidden border border-zinc-200 dark:border-zinc-800"
        >
          {/* Header */}
          <div className="px-4 py-3.5 border-b border-zinc-200/80 dark:border-zinc-800/80 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="h-7 w-7 rounded-full bg-accent-soft dark:bg-accent-darkSoft text-accent dark:text-accent-dark flex items-center justify-center">
                <Bot className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold text-ink-light dark:text-ink-dark">
                  {siteConfig.features.aiAssistant.assistantName}
                </p>
                <p className="font-mono text-[10px] text-ink-lightMuted dark:text-ink-darkMuted">
                  {checkedStatus
                    ? configured
                      ? "Online · Server API"
                      : "Disabled · Key Not Set"
                    : "Checking status..."}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close AI Assistant"
              className="rounded-full p-1 text-ink-lightMuted dark:text-ink-darkMuted hover:text-ink-light dark:hover:text-ink-dark"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Body */}
          <div className="max-h-72 overflow-y-auto p-4 space-y-3 text-xs leading-relaxed">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`rounded-2xl px-3.5 py-2.5 ${
                  msg.role === "user"
                    ? "ml-8 bg-ink-light text-white dark:bg-ink-dark dark:text-ink-light"
                    : "mr-6 bg-zinc-100 dark:bg-zinc-800/80 text-ink-light dark:text-ink-dark"
                }`}
              >
                {msg.content}
              </div>
            ))}

            {checkedStatus && !configured ? (
              <div className="rounded-2xl border border-dashed border-zinc-300 dark:border-zinc-700 p-3 text-[11px] text-ink-lightMuted dark:text-ink-darkMuted">
                The AI assistant is safely disabled until{" "}
                <code className="font-mono text-accent dark:text-accent-dark">
                  GEMINI_API_KEY
                </code>{" "}
                is configured on the server (`.env.local` or Vercel Environment Variables).
              </div>
            ) : null}
          </div>

          {/* Input */}
          <form
            onSubmit={handleSend}
            className="p-3 border-t border-zinc-200/80 dark:border-zinc-800/80 flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={!configured || loading}
              placeholder={
                configured
                  ? "Ask about skills, services..."
                  : "Assistant offline (API key not set)"
              }
              aria-label="Ask a question about Guru Sajjan"
              className="flex-1 rounded-full border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3.5 py-2 text-xs text-ink-light dark:text-ink-dark disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={!configured || loading || !input.trim()}
              aria-label="Send question"
              className="h-8 w-8 rounded-full bg-accent dark:bg-accent-dark text-white dark:text-zinc-950 flex items-center justify-center disabled:opacity-40"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open optional AI Portfolio Assistant"
          className="inline-flex items-center gap-2 rounded-full border border-zinc-200 dark:border-zinc-800 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-xl px-4 py-2.5 text-xs font-medium text-ink-light dark:text-ink-dark shadow-subtle dark:shadow-subtle-dark hover:border-accent dark:hover:border-accent-dark transition-colors"
        >
          <Sparkles className="h-3.5 w-3.5 text-accent dark:text-accent-dark" aria-hidden="true" />
          <span>AI Assistant</span>
        </button>
      )}
    </div>
  );
}
