"use client";

import React, { useEffect, useState } from "react";
import { Bot, Send, Sparkles, X } from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";
import { api } from "@/lib/api";
import { getDict } from "@/lib/i18n";
import { ChatMessage } from "@/lib/types";

export function AiAssistantWidget() {
  const { lang } = useApp();
  const t = getDict(lang).chat;

  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<"llm" | "fallback">("fallback");
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: t.welcome },
  ]);
  const [suggestions, setSuggestions] = useState<string[]>([]);

  useEffect(() => {
    setMessages([{ role: "assistant", content: t.welcome }]);
    setSuggestions(
      lang === "ru"
        ? ["Сколько стоит проект?", "Какие боты вы делаете?", "Какой стек используете?"]
        : ["How does pricing work?", "What bots do you build?", "What is your tech stack?"]
    );
  }, [lang, t.welcome]);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const nextHistory: ChatMessage[] = [...messages, { role: "user", content: trimmed }];
    setMessages(nextHistory);
    setInput("");
    setLoading(true);

    try {
      const res = await api.sendChat(trimmed, lang, messages);
      setMode(res.mode);
      setMessages([...nextHistory, { role: "assistant", content: res.reply }]);
      setSuggestions(res.suggested_actions || []);
    } catch {
      setMessages([
        ...nextHistory,
        {
          role: "assistant",
          content:
            lang === "ru"
              ? "Сервер временно недоступен. Вы можете оставить заявку через форму контактов!"
              : "Server is temporarily unreachable. Please use the contact form below!",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open ? (
        <div className="flex h-[480px] w-[350px] flex-col overflow-hidden rounded-md border border-[#d0d7de] bg-white shadow-xl dark:border-[#30363d] dark:bg-[#0d1117] sm:w-[380px]">
          <div className="flex items-center justify-between border-b border-[#d0d7de] bg-[#f6f8fa] px-4 py-3 dark:border-[#30363d] dark:bg-[#010409]">
            <div className="flex items-center gap-2.5">
              <div className="flex h-7 w-7 items-center justify-center rounded-md border border-[#8250df]/30 bg-[#8250df]/10 text-[#8250df] dark:border-[#8957e5]/40 dark:bg-[#8957e5]/15 dark:text-[#a371f7]">
                <Bot className="h-4 w-4" />
              </div>
              <div>
                <div className="text-sm font-semibold text-[#1f2328] dark:text-[#e6edf3]">
                  {t.title}
                </div>
                <div className="text-[11px] font-medium text-[#8250df] dark:text-[#a371f7]">
                  {mode === "llm" ? t.llmBadge : t.fallbackBadge}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-md p-1 text-[#656d76] transition hover:bg-[#e6edf3] hover:text-[#1f2328] dark:text-[#8b949e] dark:hover:bg-[#21262d] dark:hover:text-[#e6edf3]"
              aria-label="Close AI chat"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-4">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`max-w-[85%] rounded-md px-3 py-2 text-xs leading-relaxed sm:text-sm ${
                  msg.role === "user"
                    ? "ml-auto border border-[#1f6feb]/40 bg-[#0969da] text-white dark:bg-[#1f6feb]"
                    : "border border-[#d0d7de] bg-[#f6f8fa] text-[#1f2328] dark:border-[#30363d] dark:bg-[#161b22] dark:text-[#e6edf3]"
                }`}
              >
                {msg.content}
              </div>
            ))}
            {loading && (
              <div className="w-fit rounded-md border border-[#d0d7de] bg-[#f6f8fa] px-3 py-1.5 text-xs text-[#656d76] dark:border-[#30363d] dark:bg-[#161b22] dark:text-[#8b949e]">
                ...
              </div>
            )}
          </div>

          {suggestions.length > 0 && (
            <div className="flex flex-wrap gap-1.5 border-t border-[#d0d7de] px-3 py-2 dark:border-[#30363d]">
              {suggestions.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => sendMessage(s)}
                  className="rounded-full border border-[#d0d7de] bg-[#f6f8fa] px-2.5 py-1 text-[11px] font-medium text-[#0969da] transition hover:border-[#0969da] dark:border-[#30363d] dark:bg-[#161b22] dark:text-[#58a6ff] dark:hover:border-[#58a6ff]"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="flex items-center gap-2 border-t border-[#d0d7de] bg-[#f6f8fa] p-3 dark:border-[#30363d] dark:bg-[#010409]"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.placeholder}
              className="flex-1 rounded-md border border-[#d0d7de] bg-white px-3 py-1.5 text-xs text-[#1f2328] outline-none focus:border-[#0969da] dark:border-[#30363d] dark:bg-[#0d1117] dark:text-[#e6edf3] dark:focus:border-[#58a6ff] sm:text-sm"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#1f883d] bg-[#1f883d] text-white transition hover:bg-[#1a7f37] disabled:opacity-50 dark:border-[#238636] dark:bg-[#238636] dark:hover:bg-[#2ea043]"
              aria-label={t.send}
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 rounded-full border border-[#8250df]/40 bg-[#f6f8fa] px-4 py-2.5 text-sm font-medium text-[#1f2328] shadow-md transition hover:border-[#8250df] dark:border-[#8957e5]/50 dark:bg-[#161b22] dark:text-[#e6edf3] dark:hover:border-[#a371f7]"
        >
          <Sparkles className="h-4 w-4 text-[#8250df] dark:text-[#a371f7]" />
          <span className="hidden sm:inline">AI Assistant</span>
        </button>
      )}
    </div>
  );
}
