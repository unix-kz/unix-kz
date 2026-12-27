"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, CheckCircle2, ExternalLink, Layers } from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";
import { api } from "@/lib/api";
import { FALLBACK_PROJECTS } from "@/lib/fallbackData";
import { getDict } from "@/lib/i18n";
import { ProjectItem } from "@/lib/types";

export default function ProjectDetailPage() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug || "";
  const { lang } = useApp();
  const t = getDict(lang).projects;

  const [project, setProject] = useState<ProjectItem | null>(
    FALLBACK_PROJECTS.find((p) => p.slug === slug) || null
  );

  useEffect(() => {
    if (!slug) return;
    api
      .getProject(slug)
      .then(setProject)
      .catch(() => {});
  }, [slug]);

  if (!project) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-24 text-center">
        <h1 className="text-2xl font-semibold text-[#1f2328] dark:text-[#e6edf3]">
          Project not found
        </h1>
        <Link
          href="/#projects"
          className="mt-4 inline-block text-sm text-[#0969da] hover:underline dark:text-[#58a6ff]"
        >
          {t.backBtn}
        </Link>
      </div>
    );
  }

  const title = lang === "ru" ? project.title_ru : project.title_en;
  const summary = lang === "ru" ? project.summary_ru : project.summary_en;
  const challenge = lang === "ru" ? project.challenge_ru : project.challenge_en;
  const solution = lang === "ru" ? project.solution_ru : project.solution_en;
  const results = lang === "ru" ? project.results_ru : project.results_en;
  const isAi = project.category === "ai";

  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20">
      <Link
        href="/#projects"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#656d76] transition hover:text-[#0969da] dark:text-[#8b949e] dark:hover:text-[#58a6ff]"
      >
        <ArrowLeft className="h-4 w-4" />
        {t.backBtn}
      </Link>

      <div className="mt-8">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-xs font-medium ${
            isAi
              ? "border-[#8250df]/30 bg-[#8250df]/10 text-[#8250df] dark:border-[#8957e5]/40 dark:bg-[#8957e5]/15 dark:text-[#a371f7]"
              : "border-[#0969da]/30 bg-[#0969da]/10 text-[#0969da] dark:border-[#58a6ff]/30 dark:bg-[#58a6ff]/10 dark:text-[#58a6ff]"
          }`}
        >
          <Layers className="h-3 w-3" />
          {isAi ? "AI & Automation" : "Web App"}
        </span>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-3xl font-semibold tracking-tight text-[#1f2328] dark:text-[#e6edf3] sm:text-4xl">
            {title}
          </h1>
          {project.external_url && (
            <a
              href={project.external_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-[#d0d7de] bg-[#f6f8fa] px-3.5 py-2 text-sm font-medium text-[#1f2328] transition hover:border-[#0969da] hover:text-[#0969da] dark:border-[#30363d] dark:bg-[#21262d] dark:text-[#e6edf3] dark:hover:border-[#58a6ff] dark:hover:text-[#58a6ff]"
            >
              {t.liveBtn}
              <ExternalLink className="h-4 w-4" />
            </a>
          )}
        </div>

        <p className="mt-4 text-base leading-relaxed text-[#656d76] dark:text-[#8b949e] sm:text-lg">
          {summary}
        </p>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        <div className="rounded-md border border-[#d0d7de] bg-white p-6 dark:border-[#30363d] dark:bg-[#161b22]">
          <h2 className="font-mono text-xs font-medium uppercase tracking-wider text-[#0969da] dark:text-[#58a6ff]">
            {t.challenge}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#1f2328] dark:text-[#e6edf3]">
            {challenge}
          </p>
        </div>

        <div className="rounded-md border border-[#d0d7de] bg-white p-6 dark:border-[#30363d] dark:bg-[#161b22]">
          <h2 className="font-mono text-xs font-medium uppercase tracking-wider text-[#1a7f37] dark:text-[#3fb950]">
            {t.solution}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#1f2328] dark:text-[#e6edf3]">
            {solution}
          </p>
        </div>
      </div>

      <div className="mt-5 rounded-md border border-[#d0d7de] bg-white p-6 dark:border-[#30363d] dark:bg-[#161b22]">
        <h2 className="font-mono text-xs font-medium uppercase tracking-wider text-[#656d76] dark:text-[#8b949e]">
          {t.results}
        </h2>
        <ul className="mt-4 space-y-2.5">
          {results.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-sm text-[#1f2328] dark:text-[#e6edf3]"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1a7f37] dark:text-[#3fb950]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-5 rounded-md border border-[#d0d7de] bg-white p-6 dark:border-[#30363d] dark:bg-[#161b22]">
        <h2 className="font-mono text-xs font-medium uppercase tracking-wider text-[#656d76] dark:text-[#8b949e]">
          {t.stack}
        </h2>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tech_stack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-[#d0d7de] bg-[#f6f8fa] px-2.5 py-0.5 font-mono text-xs text-[#1f2328] dark:border-[#30363d] dark:bg-[#0d1117] dark:text-[#e6edf3]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-8 flex justify-end">
        <Link
          href="/#contact"
          className="rounded-md border border-[#1f883d] bg-[#1f883d] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#1a7f37] dark:border-[#238636] dark:bg-[#238636] dark:hover:bg-[#2ea043]"
        >
          {t.discussProject}
        </Link>
      </div>
    </div>
  );
}
