"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";
import { getDict } from "@/lib/i18n";

export function HeroSection() {
  const { lang } = useApp();
  const t = getDict(lang).hero;

  return (
    <section className="gh-hero-glow border-b border-[#d0d7de] py-20 dark:border-[#30363d] sm:py-28">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
        <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#d0d7de] bg-[#f6f8fa] px-3.5 py-1 text-xs font-medium text-[#1f2328] dark:border-[#30363d] dark:bg-[#161b22] dark:text-[#e6edf3]">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="gh-status-pulse absolute inline-flex h-full w-full rounded-full bg-[#3fb950]" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#1a7f37] dark:bg-[#3fb950]" />
          </span>
          {t.badge}
        </div>

        <h1 className="text-4xl font-semibold tracking-tight text-[#1f2328] dark:text-[#e6edf3] sm:text-5xl lg:text-6xl">
          {t.titleStart}{" "}
          <span className="bg-gradient-to-r from-[#0969da] to-[#8250df] bg-clip-text text-transparent dark:from-[#58a6ff] dark:to-[#a371f7]">
            {t.titleAccent}
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#656d76] dark:text-[#8b949e] sm:text-lg">
          {t.subtitle}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 rounded-md border border-[#1f883d] bg-[#1f883d] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#1a7f37] dark:border-[#238636] dark:bg-[#238636] dark:hover:bg-[#2ea043]"
          >
            {t.primaryCta}
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 rounded-md border border-[#d0d7de] bg-[#f6f8fa] px-5 py-2.5 text-sm font-medium text-[#1f2328] transition hover:bg-[#f3f4f6] dark:border-[#30363d] dark:bg-[#21262d] dark:text-[#e6edf3] dark:hover:border-[#8b949e]"
          >
            {t.secondaryCta}
          </Link>
        </div>
      </div>
    </section>
  );
}
