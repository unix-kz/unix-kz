"use client";

import React, { useEffect, useState } from "react";
import { Bot, MessageSquare, Send, X } from "lucide-react";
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
        ? ["Сколько стоит проект?", "Расскажи про AI-агентов", "Какой стек используете?"]
        : ["How much does a project cost?", "Tell me about AI agents", "What is your tech stack?"]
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
        <div className="flex h-[480px] w-[350px] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-950 sm:w-[380px]">
          <div className="flex items-center justify-between border-b border-slate-200 bg-slate-900 px-4 py-3 text-white dark:border-slate-800">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-500 to-emerald-500">
                <Bot className="h-4 w-4 text-white" />
              </div>
              <div>
                <div className="text-sm font-bold">{t.title}</div>
                <div className="text-[11px] text-cyan-300">
                  {mode === "llm" ? t.llmBadge : t.fallbackBadge}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
              aria-label="Close AI chat"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-4">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed sm:text-sm ${
                  msg.role === "user"
                    ? "ml-auto bg-gradient-to-r from-cyan-500 to-emerald-500 text-white"
                    : "bg-slate-100 text-slate-800 dark:bg-slate-900 dark:text-slate-200"
                }`}
              >
                {msg.content}
              </div>
            ))}
            {loading && (
              <div className="w-fit rounded-2xl bg-slate-100 px-3.5 py-2 text-xs text-slate-500 dark:bg-slate-900">
                ...
              </div>
            )}
          </div>

          {suggestions.length > 0 && (
            <div className="flex flex-wrap gap-1.5 border-t border-slate-200/70 px-3 py-2 dark:border-slate-800/70">
              {suggestions.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => sendMessage(s)}
                  className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-1 text-[11px] font-medium text-cyan-700 transition hover:bg-cyan-500/20 dark:text-cyan-300"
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
            className="flex items-center gap-2 border-t border-slate-200 p-3 dark:border-slate-800"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.placeholder}
              className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 outline-none focus:border-cyan-500 dark:border-slate-800 dark:bg-slate-900 dark:text-white sm:text-sm"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-500 text-white transition hover:bg-cyan-600 disabled:opacity-50"
              aria-label={t.send}
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-emerald-500 px-4 py-3 text-sm font-semibold text-white shadow-xl shadow-cyan-500/30 transition hover:scale-105"
        >
          <MessageSquare className="h-5 w-5" />
          <span className="hidden sm:inline">AI Assistant</span>
        </button>
      )}
    </div>
  );
}
