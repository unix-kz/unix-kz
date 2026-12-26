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
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
            {t.eyebrow}
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            {t.title}
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">{t.subtitle}</p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {services.map((service) => {
            const Icon = ICON_MAP[service.icon] || Code2;
            const title = lang === "ru" ? service.title_ru : service.title_en;
            const desc = lang === "ru" ? service.description_ru : service.description_en;
            const features = lang === "ru" ? service.features_ru : service.features_en;

            return (
              <div
                key={service.id}
                className="group flex flex-col rounded-2xl border border-slate-200/80 bg-white/70 p-6 shadow-sm backdrop-blur transition hover:-translate-y-1 hover:border-cyan-500/60 hover:shadow-xl hover:shadow-cyan-500/10 dark:border-slate-800/80 dark:bg-slate-900/60"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/15 to-emerald-500/15 text-cyan-600 ring-1 ring-cyan-500/20 dark:text-cyan-400">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">{title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {desc}
                </p>
                <ul className="mt-5 flex-1 space-y-2.5 border-t border-slate-200/70 pt-5 dark:border-slate-800/70">
                  {features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300 sm:text-sm"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 border-t border-slate-200/70 pt-4 dark:border-slate-800/70">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-600 transition hover:text-cyan-500 dark:text-cyan-400"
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
