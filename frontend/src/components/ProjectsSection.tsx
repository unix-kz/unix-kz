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
      className="border-y border-[#d0d7de] bg-[#f6f8fa] py-20 dark:border-[#30363d] dark:bg-[#010409] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#0969da] dark:text-[#58a6ff]">
              {t.eyebrow}
            </span>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#1f2328] dark:text-[#e6edf3] sm:text-4xl">
              {t.title}
            </h2>
            <p className="mt-3 text-base text-[#656d76] dark:text-[#8b949e]">{t.subtitle}</p>
          </div>

          <div className="inline-flex rounded-md border border-[#d0d7de] bg-white p-1 dark:border-[#30363d] dark:bg-[#0d1117]">
            {(["all", "ai", "web"] as const).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                className={`rounded px-3 py-1.5 text-xs font-medium transition sm:text-sm ${
                  filter === key
                    ? "bg-[#0969da] text-white dark:bg-[#1f6feb]"
                    : "text-[#656d76] hover:text-[#1f2328] dark:text-[#8b949e] dark:hover:text-[#e6edf3]"
                }`}
              >
                {t.filters[key]}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {filtered.map((project) => {
            const title = lang === "ru" ? project.title_ru : project.title_en;
            const summary = lang === "ru" ? project.summary_ru : project.summary_en;
            const results = lang === "ru" ? project.results_ru : project.results_en;
            const isAi = project.category === "ai";

            return (
              <article
                key={project.id}
                className="flex flex-col justify-between rounded-md border border-[#d0d7de] bg-white p-5 transition hover:border-[#0969da] dark:border-[#30363d] dark:bg-[#0d1117] dark:hover:border-[#58a6ff]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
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
                    {project.external_url && (
                      <a
                        href={project.external_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#656d76] transition hover:text-[#0969da] dark:text-[#8b949e] dark:hover:text-[#58a6ff]"
                        title={t.liveBtn}
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                  </div>

                  <h3 className="mt-4 text-lg font-semibold text-[#1f2328] dark:text-[#e6edf3]">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#656d76] dark:text-[#8b949e]">
                    {summary}
                  </p>

                  {results[0] && (
                    <div className="mt-4 rounded-md border border-[#1a7f37]/30 bg-[#1a7f37]/5 px-3 py-2 text-xs text-[#1a7f37] dark:border-[#3fb950]/30 dark:bg-[#238636]/10 dark:text-[#3fb950]">
                      ✓ {results[0]}
                    </div>
                  )}

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tech_stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[#d0d7de] bg-[#f6f8fa] px-2.5 py-0.5 font-mono text-[11px] text-[#656d76] dark:border-[#30363d] dark:bg-[#161b22] dark:text-[#8b949e]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#d0d7de] pt-4 dark:border-[#30363d]">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1 text-sm font-medium text-[#0969da] hover:underline dark:text-[#58a6ff]"
                  >
                    {t.detailsBtn}
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  {project.external_url && (
                    <a
                      href={project.external_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-medium text-[#656d76] hover:text-[#1f2328] dark:text-[#8b949e] dark:hover:text-[#e6edf3]"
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
