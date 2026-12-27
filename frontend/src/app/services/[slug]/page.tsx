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
        <h1 className="text-2xl font-semibold text-[#1f2328] dark:text-[#e6edf3]">
          Service not found
        </h1>
        <Link
          href="/#services"
          className="mt-4 inline-block text-sm text-[#0969da] hover:underline dark:text-[#58a6ff]"
        >
          {t.backBtn}
        </Link>
      </div>
    );
  }

  const Icon = ICON_MAP[service.icon] || Code2;
  const title = lang === "ru" ? service.title_ru : service.title_en;
  const description = lang === "ru" ? service.description_ru : service.description_en;
  const features = lang === "ru" ? service.features_ru : service.features_en;
  const isAi = service.category === "ai";

  const handleDiscuss = () => {
    setPrefilledLead({ serviceType: title });
    router.push("/#contact");
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20">
      <Link
        href="/#services"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#656d76] transition hover:text-[#0969da] dark:text-[#8b949e] dark:hover:text-[#58a6ff]"
      >
        <ArrowLeft className="h-4 w-4" />
        {t.backBtn}
      </Link>

      <div className="mt-8 flex items-center gap-4">
        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-md border ${
            isAi
              ? "border-[#8250df]/30 bg-[#8250df]/10 text-[#8250df] dark:border-[#8957e5]/40 dark:bg-[#8957e5]/15 dark:text-[#a371f7]"
              : "border-[#d0d7de] bg-[#f6f8fa] text-[#0969da] dark:border-[#30363d] dark:bg-[#161b22] dark:text-[#58a6ff]"
          }`}
        >
          <Icon className="h-6 w-6" />
        </div>
        <h1 className="text-3xl font-semibold tracking-tight text-[#1f2328] dark:text-[#e6edf3] sm:text-4xl">
          {title}
        </h1>
      </div>

      <p className="mt-5 text-base leading-relaxed text-[#656d76] dark:text-[#8b949e] sm:text-lg">
        {description}
      </p>

      <div className="mt-8 rounded-md border border-[#d0d7de] bg-white p-6 dark:border-[#30363d] dark:bg-[#161b22]">
        <h2 className="font-mono text-xs font-medium uppercase tracking-wider text-[#656d76] dark:text-[#8b949e]">
          {t.featuresTitle}
        </h2>
        <ul className="mt-4 space-y-3">
          {features.map((feat) => (
            <li
              key={feat}
              className="flex items-start gap-2.5 text-sm text-[#1f2328] dark:text-[#e6edf3]"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1a7f37] dark:text-[#3fb950]" />
              <span>{feat}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8 flex justify-end">
        <button
          type="button"
          onClick={handleDiscuss}
          className="rounded-md border border-[#1f883d] bg-[#1f883d] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#1a7f37] dark:border-[#238636] dark:bg-[#238636] dark:hover:bg-[#2ea043]"
        >
          {t.discussBtn}
        </button>
      </div>
    </div>
  );
}
