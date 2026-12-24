"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, Terminal } from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";
import { getDict } from "@/lib/i18n";

export function HeroSection() {
  const { lang } = useApp();
  const t = getDict(lang).hero;

  return (
    <section className="relative overflow-hidden border-b border-slate-200/70 bg-tech-grid py-20 dark:border-slate-800/70 sm:py-28">
      <div className="pointer-events-none absolute -top-24 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-cyan-500/15 blur-3xl" />
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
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

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
            {t.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/#estimator"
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

          <div className="mt-12 grid grid-cols-3 gap-4 border-t border-slate-200/80 pt-8 dark:border-slate-800/80">
            {t.stats.map((stat) => (
              <div key={stat.label}>
                <div className="font-mono text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs text-slate-600 dark:text-slate-400 sm:text-sm">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-slate-200/90 bg-slate-950 p-1 shadow-2xl shadow-cyan-500/10 dark:border-slate-800">
            <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-rose-500/80" />
                <span className="h-3 w-3 rounded-full bg-amber-500/80" />
                <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
              </div>
              <span className="flex items-center gap-1.5 font-mono text-xs text-slate-400">
                <Terminal className="h-3.5 w-3.5 text-cyan-400" />
                {t.terminalTitle}
              </span>
            </div>
            <div className="space-y-3 p-5 font-mono text-xs leading-relaxed sm:text-sm">
              {t.terminalLines.map((line, idx) => (
                <div
                  key={idx}
                  className={
                    idx === 0
                      ? "text-cyan-300"
                      : idx === t.terminalLines.length - 1
                        ? "text-emerald-400 font-semibold"
                        : "text-slate-300"
                  }
                >
                  {line}
                </div>
              ))}
              <div className="pt-2 text-xs text-slate-500">
                <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-emerald-400 mr-2" />
                Next.js · TypeScript · FastAPI · Docker
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
