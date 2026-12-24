"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { Language, ThemeMode } from "@/lib/types";

interface AppContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  theme: ThemeMode;
  toggleTheme: () => void;
  prefilledLead: { serviceType?: string; budgetEstimate?: string; estimatePayload?: Record<string, unknown> } | null;
  setPrefilledLead: (
    data: { serviceType?: string; budgetEstimate?: string; estimatePayload?: Record<string, unknown> } | null
  ) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>("ru");
  const [theme, setThemeState] = useState<ThemeMode>("dark");
  const [prefilledLead, setPrefilledLead] = useState<AppContextValue["prefilledLead"]>(null);

  useEffect(() => {
    const savedLang = localStorage.getItem("unix_lang") as Language | null;
    const savedTheme = localStorage.getItem("unix_theme") as ThemeMode | null;
    if (savedLang === "ru" || savedLang === "en") setLangState(savedLang);
    if (savedTheme === "dark" || savedTheme === "light") setThemeState(savedTheme);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("unix_theme", theme);
  }, [theme]);

  const setLang = (next: Language) => {
    setLangState(next);
    localStorage.setItem("unix_lang", next);
  };

  const toggleLang = () => setLang(lang === "ru" ? "en" : "ru");
  const toggleTheme = () => setThemeState((prev) => (prev === "dark" ? "light" : "dark"));

  return (
    <AppContext.Provider
      value={{ lang, setLang, toggleLang, theme, toggleTheme, prefilledLead, setPrefilledLead }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
