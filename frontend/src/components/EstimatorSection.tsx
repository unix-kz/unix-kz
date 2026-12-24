"use client";

import React, { useEffect, useState } from "react";
import { Calculator, Check, Cpu, Send } from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";
import { api } from "@/lib/api";
import { getDict } from "@/lib/i18n";
import { EstimateRequestPayload, EstimateResponsePayload } from "@/lib/types";

export function EstimatorSection() {
  const { lang, setPrefilledLead } = useApp();
  const t = getDict(lang).estimator;

  const [projectType, setProjectType] = useState<EstimateRequestPayload["project_type"]>("fullstack_ai");
  const [complexity, setComplexity] = useState<EstimateRequestPayload["complexity"]>("standard");
  const [aiModules, setAiModules] = useState<string[]>(["doc_ocr"]);
  const [integrationsCount, setIntegrationsCount] = useState<number>(2);
  const [urgency, setUrgency] = useState<EstimateRequestPayload["urgency"]>("normal");
  const [estimate, setEstimate] = useState<EstimateResponsePayload | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let active = true;
    const run = async () => {
      setLoading(true);
      try {
        const res = await api.estimateProject({
          project_type: projectType,
          complexity,
          ai_modules: aiModules,
          integrations_count: integrationsCount,
          urgency,
          lang,
        });
        if (active) setEstimate(res);
      } catch {
        // Local fallback if API is unreachable during static preview
        if (active) {
          setEstimate({
            min_budget_usd: 4500,
            max_budget_usd: 6500,
            min_weeks: 4,
            max_weeks: 6,
            recommended_stack: ["Next.js", "TypeScript", "Python 3", "FastAPI", "Docker"],
            summary: "",
          });
        }
      } finally {
        if (active) setLoading(false);
      }
    };
    run();
    return () => {
      active = false;
    };
  }, [projectType, complexity, aiModules, integrationsCount, urgency, lang]);

  const toggleModule = (mod: string) => {
    setAiModules((prev) =>
      prev.includes(mod) ? prev.filter((item) => item !== mod) : [...prev, mod]
    );
  };

  const handleApplyToLead = () => {
    const budgetStr = estimate
      ? `$${estimate.min_budget_usd.toLocaleString()} – $${estimate.max_budget_usd.toLocaleString()} (${estimate.min_weeks}–${estimate.max_weeks} ${t.weeksUnit})`
      : "";
    setPrefilledLead({
      serviceType: t.projectTypes[projectType],
      budgetEstimate: budgetStr,
      estimatePayload: {
        project_type: projectType,
        complexity,
        ai_modules: aiModules,
        integrations_count: integrationsCount,
        urgency,
      },
    });
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="estimator" className="py-20 sm:py-24">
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

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 rounded-2xl border border-slate-200 bg-white/80 p-6 dark:border-slate-800 dark:bg-slate-900/60 lg:col-span-7">
            <div>
              <label className="text-sm font-semibold text-slate-900 dark:text-white">
                {t.projectTypeLabel}
              </label>
              <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
                {(Object.keys(t.projectTypes) as Array<keyof typeof t.projectTypes>).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setProjectType(key)}
                    className={`rounded-xl border px-3.5 py-2.5 text-left text-sm font-medium transition ${
                      projectType === key
                        ? "border-cyan-500 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300"
                        : "border-slate-200 text-slate-700 hover:border-slate-300 dark:border-slate-800 dark:text-slate-300"
                    }`}
                  >
                    {t.projectTypes[key]}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-sm font-semibold text-slate-900 dark:text-white">
                {t.complexityLabel}
              </label>
              <div className="mt-2.5 grid gap-2.5 sm:grid-cols-3">
                {(Object.keys(t.complexities) as Array<keyof typeof t.complexities>).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setComplexity(key)}
                    className={`rounded-xl border px-3 py-2 text-xs font-medium transition sm:text-sm ${
                      complexity === key
                        ? "border-cyan-500 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300"
                        : "border-slate-200 text-slate-700 hover:border-slate-300 dark:border-slate-800 dark:text-slate-300"
                    }`}
                  >
                    {t.complexities[key]}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-sm font-semibold text-slate-900 dark:text-white">
                {t.aiModulesLabel}
              </label>
              <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
                {(Object.keys(t.aiModules) as Array<keyof typeof t.aiModules>).map((key) => {
                  const active = aiModules.includes(key);
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => toggleModule(key)}
                      className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-sm transition ${
                        active
                          ? "border-emerald-500 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                          : "border-slate-200 text-slate-700 hover:border-slate-300 dark:border-slate-800 dark:text-slate-300"
                      }`}
                    >
                      <span>{t.aiModules[key]}</span>
                      {active && <Check className="h-4 w-4 text-emerald-500" />}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <div className="flex items-center justify-between text-sm font-semibold text-slate-900 dark:text-white">
                  <span>{t.integrationsLabel}</span>
                  <span className="font-mono text-cyan-500">{integrationsCount}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={10}
                  value={integrationsCount}
                  onChange={(e) => setIntegrationsCount(Number(e.target.value))}
                  className="mt-3 w-full accent-cyan-500"
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-900 dark:text-white">
                  {t.urgencyLabel}
                </label>
                <div className="mt-2.5 grid grid-cols-2 gap-2">
                  {(Object.keys(t.urgencies) as Array<keyof typeof t.urgencies>).map((key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setUrgency(key)}
                      className={`rounded-xl border px-3 py-2 text-xs font-medium transition sm:text-sm ${
                        urgency === key
                          ? "border-cyan-500 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300"
                          : "border-slate-200 text-slate-700 dark:border-slate-800 dark:text-slate-300"
                      }`}
                    >
                      {t.urgencies[key]}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 p-6 text-white shadow-xl lg:col-span-5">
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-cyan-400">
                  <Calculator className="h-4 w-4" />
                  {t.resultTitle}
                </span>
                {loading && <span className="text-xs text-slate-400">{t.calculating}</span>}
              </div>

              <div className="mt-6 rounded-xl border border-slate-800 bg-slate-950/70 p-4">
                <div className="text-xs text-slate-400">{t.budgetLabel}</div>
                <div className="mt-1 font-mono text-3xl font-bold text-emerald-400">
                  {estimate
                    ? `$${estimate.min_budget_usd.toLocaleString()} – $${estimate.max_budget_usd.toLocaleString()}`
                    : "—"}
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-slate-800 bg-slate-950/70 p-4">
                <div className="text-xs text-slate-400">{t.timelineLabel}</div>
                <div className="mt-1 font-mono text-2xl font-bold text-white">
                  {estimate
                    ? `${estimate.min_weeks} – ${estimate.max_weeks} ${t.weeksUnit}`
                    : "—"}
                </div>
              </div>

              <div className="mt-6">
                <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  <Cpu className="h-3.5 w-3.5 text-cyan-400" />
                  {t.stackLabel}
                </div>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {(estimate?.recommended_stack || []).map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-slate-800 bg-slate-900 px-2.5 py-1 font-mono text-xs text-cyan-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleApplyToLead}
              className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition hover:opacity-95"
            >
              <Send className="h-4 w-4" />
              {t.applyToLead}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
