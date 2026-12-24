"use client";

import React from "react";
import { Terminal } from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";
import { getDict } from "@/lib/i18n";

export function Footer() {
  const { lang } = useApp();
  const t = getDict(lang).footer;

  return (
    <footer className="border-t border-slate-200/80 bg-white py-10 dark:border-slate-800/80 dark:bg-slate-950">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6">
        <div>
          <div className="flex items-center gap-2 font-mono text-base font-bold text-slate-900 dark:text-white">
            <Terminal className="h-4 w-4 text-cyan-500" />
            Unix<span className="text-cyan-500">.kz</span>
          </div>
          <p className="mt-2 max-w-md text-xs text-slate-600 dark:text-slate-400">{t.tagline}</p>
        </div>
        <div className="text-xs text-slate-500 dark:text-slate-400">
          © {new Date().getFullYear()} Unix.kz. {t.rights}
        </div>
      </div>
    </footer>
  );
}
