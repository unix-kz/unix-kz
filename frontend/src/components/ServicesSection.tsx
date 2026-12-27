"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Bot, CheckCircle2, Code2, MessageSquare, Workflow } from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";
import { getDict } from "@/lib/i18n";
import { ServiceItem } from "@/lib/types";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Bot,
  Code2,
  MessageSquare,
  Workflow,
};

export function ServicesSection({ services }: { services: ServiceItem[] }) {
  const { lang } = useApp();
  const t = getDict(lang).services;

  return (
    <section id="services" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#8250df] dark:text-[#a371f7]">
            {t.eyebrow}
          </span>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#1f2328] dark:text-[#e6edf3] sm:text-4xl">
            {t.title}
          </h2>
          <p className="mt-3 text-base text-[#656d76] dark:text-[#8b949e]">{t.subtitle}</p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {services.map((service) => {
            const Icon = ICON_MAP[service.icon] || Code2;
            const title = lang === "ru" ? service.title_ru : service.title_en;
            const desc = lang === "ru" ? service.description_ru : service.description_en;
            const features = lang === "ru" ? service.features_ru : service.features_en;
            const isAi = service.category === "ai";

            return (
              <div
                key={service.id}
                className="flex flex-col rounded-md border border-[#d0d7de] bg-white p-6 transition hover:border-[#0969da] dark:border-[#30363d] dark:bg-[#161b22] dark:hover:border-[#58a6ff]"
              >
                <div
                  className={`mb-4 flex h-10 w-10 items-center justify-center rounded-md border ${
                    isAi
                      ? "border-[#8250df]/30 bg-[#8250df]/10 text-[#8250df] dark:border-[#8957e5]/40 dark:bg-[#8957e5]/15 dark:text-[#a371f7]"
                      : "border-[#d0d7de] bg-[#f6f8fa] text-[#0969da] dark:border-[#30363d] dark:bg-[#0d1117] dark:text-[#58a6ff]"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold text-[#1f2328] dark:text-[#e6edf3]">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#656d76] dark:text-[#8b949e]">
                  {desc}
                </p>
                <ul className="mt-5 flex-1 space-y-2 border-t border-[#d0d7de] pt-4 dark:border-[#30363d]">
                  {features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2 text-sm text-[#1f2328] dark:text-[#e6edf3]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1a7f37] dark:text-[#3fb950]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 border-t border-[#d0d7de] pt-4 dark:border-[#30363d]">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1 text-sm font-medium text-[#0969da] hover:underline dark:text-[#58a6ff]"
                  >
                    {t.detailsBtn}
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
