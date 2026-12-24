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
        <h1 className="text-2xl font-bold">Project not found</h1>
        <Link href="/#projects" className="mt-4 inline-block text-cyan-500 hover:underline">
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

  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20">
      <Link
        href="/#projects"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-cyan-500 dark:text-slate-400"
      >
        <ArrowLeft className="h-4 w-4" />
        {t.backBtn}
      </Link>

      <div className="mt-8">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-500/10 px-3 py-1 font-mono text-xs font-semibold uppercase text-cyan-600 dark:text-cyan-400">
          <Layers className="h-3.5 w-3.5" />
          {project.category === "ai" ? "AI & Automation" : "Web Platform"}
        </span>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            {title}
          </h1>
          {project.external_url && (
            <a
              href={project.external_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-cyan-500/40 bg-cyan-500/10 px-4 py-2 text-sm font-semibold text-cyan-700 transition hover:bg-cyan-500/20 dark:text-cyan-300"
            >
              {t.liveBtn}
              <ExternalLink className="h-4 w-4" />
            </a>
          )}
        </div>

        <p className="mt-4 text-lg leading-relaxed text-slate-600 dark:text-slate-300">{summary}</p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/60">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
            {t.challenge}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {challenge}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/60">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            {t.solution}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {solution}
          </p>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/60">
        <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          {t.results}
        </h2>
        <ul className="mt-4 space-y-3">
          {results.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-sm font-medium text-slate-800 dark:text-slate-200"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/60">
        <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          {t.stack}
        </h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.tech_stack.map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-xs font-medium text-slate-800 dark:border-slate-800 dark:bg-slate-950 dark:text-cyan-300"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-10 flex justify-end">
        <Link
          href="/#contact"
          className="rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-cyan-500/20 transition hover:opacity-95"
        >
          {t.discussProject}
        </Link>
      </div>
    </div>
  );
}
