"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ExternalLink, Layers } from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";
import { getDict } from "@/lib/i18n";
import { ProjectItem } from "@/lib/types";

export function ProjectsSection({ projects }: { projects: ProjectItem[] }) {
  const { lang } = useApp();
  const t = getDict(lang).projects;
  const [filter, setFilter] = useState<"all" | "ai" | "web">("all");

  const filtered =
    filter === "all" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section
      id="projects"
      className="border-y border-slate-200/70 bg-slate-50/70 py-20 dark:border-slate-800/70 dark:bg-slate-900/30 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
              {t.eyebrow}
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              {t.title}
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">{t.subtitle}</p>
          </div>

          <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-950">
            {(["all", "ai", "web"] as const).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition sm:text-sm ${
                  filter === key
                    ? "bg-gradient-to-r from-cyan-500 to-emerald-500 text-white shadow-sm"
                    : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                }`}
              >
                {t.filters[key]}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {filtered.map((project) => {
            const title = lang === "ru" ? project.title_ru : project.title_en;
            const summary = lang === "ru" ? project.summary_ru : project.summary_en;
            const results = lang === "ru" ? project.results_ru : project.results_en;

            return (
              <article
                key={project.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition hover:border-cyan-500/60 hover:shadow-lg dark:border-slate-800 dark:bg-slate-950/80"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-500/10 px-2.5 py-1 font-mono text-xs font-semibold uppercase text-cyan-700 dark:text-cyan-300">
                      <Layers className="h-3 w-3" />
                      {project.category === "ai" ? "AI & Automation" : "Web Platform"}
                    </span>
                    {project.external_url && (
                      <a
                        href={project.external_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-cyan-500 dark:text-slate-400"
                        title={t.liveBtn}
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                  </div>

                  <h3 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">{title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {summary}
                  </p>

                  {results[0] && (
                    <div className="mt-4 rounded-xl border border-emerald-500/20 bg-emerald-500/5 px-3 py-2 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                      ✓ {results[0]}
                    </div>
                  )}

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tech_stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-200/70 pt-4 dark:border-slate-800/70">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-600 hover:text-cyan-500 dark:text-cyan-400"
                  >
                    {t.detailsBtn}
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  {project.external_url && (
                    <a
                      href={project.external_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-medium text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white"
                    >
                      {t.liveBtn}
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
