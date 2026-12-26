"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";
import { getDict } from "@/lib/i18n";

export function HeroSection() {
  const { lang } = useApp();
  const t = getDict(lang).hero;

  return (
    <section className="relative overflow-hidden border-b border-slate-200/70 bg-tech-grid py-20 dark:border-slate-800/70 sm:py-28">
      <div className="pointer-events-none absolute -top-24 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-cyan-500/15 blur-3xl" />
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1.5 text-xs font-semibold text-cyan-700 dark:text-cyan-300">
          <Sparkles className="h-3.5 w-3.5" />
          {t.badge}
        </div>

        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
          {t.titleStart}{" "}
          <span className="bg-gradient-to-r from-cyan-500 via-emerald-400 to-violet-500 bg-clip-text text-transparent">
            {t.titleAccent}
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
          {t.subtitle}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/estimator"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/25 transition hover:opacity-95"
          >
            {t.primaryCta}
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/80 px-6 py-3.5 text-sm font-semibold text-slate-800 backdrop-blur transition hover:border-cyan-500 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-200"
          >
            {t.secondaryCta}
          </Link>
        </div>
      </div>
    </section>
  );
}
