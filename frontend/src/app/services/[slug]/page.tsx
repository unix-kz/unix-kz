"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Bot, CheckCircle2, Code2, MessageSquare, Workflow } from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";
import { api } from "@/lib/api";
import { FALLBACK_SERVICES } from "@/lib/fallbackData";
import { getDict } from "@/lib/i18n";
import { ServiceItem } from "@/lib/types";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Bot,
  Code2,
  MessageSquare,
  Workflow,
};

export default function ServiceDetailPage() {
  const params = useParams<{ slug: string }>();
  const router = useRouter();
  const slug = params?.slug || "";
  const { lang, setPrefilledLead } = useApp();
  const t = getDict(lang).services;

  const [service, setService] = useState<ServiceItem | null>(
    FALLBACK_SERVICES.find((s) => s.slug === slug) || null
  );

  useEffect(() => {
    if (!slug) return;
    api
      .getService(slug)
      .then(setService)
      .catch(() => {});
  }, [slug]);

  if (!service) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-24 text-center">
        <h1 className="text-2xl font-bold">Service not found</h1>
        <Link href="/#services" className="mt-4 inline-block text-cyan-500 hover:underline">
          {t.backBtn}
        </Link>
      </div>
    );
  }

  const Icon = ICON_MAP[service.icon] || Code2;
  const title = lang === "ru" ? service.title_ru : service.title_en;
  const description = lang === "ru" ? service.description_ru : service.description_en;
  const features = lang === "ru" ? service.features_ru : service.features_en;

  const handleDiscuss = () => {
    setPrefilledLead({ serviceType: title });
    router.push("/#contact");
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20">
      <Link
        href="/#services"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-cyan-500 dark:text-slate-400"
      >
        <ArrowLeft className="h-4 w-4" />
        {t.backBtn}
      </Link>

      <div className="mt-8 flex items-center gap-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500/15 to-emerald-500/15 text-cyan-600 ring-1 ring-cyan-500/20 dark:text-cyan-400">
          <Icon className="h-7 w-7" />
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          {title}
        </h1>
      </div>

      <p className="mt-5 text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
        {description}
      </p>

      <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/60">
        <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
          {t.featuresTitle}
        </h2>
        <ul className="mt-4 space-y-3">
          {features.map((feat) => (
            <li
              key={feat}
              className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
              <span>{feat}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8 flex justify-end">
        <button
          type="button"
          onClick={handleDiscuss}
          className="rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-cyan-500/20 transition hover:opacity-95"
        >
          {t.discussBtn}
        </button>
      </div>
    </div>
  );
}
