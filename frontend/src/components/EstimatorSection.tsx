"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Calculator, Check, Cpu, Send } from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";
import { api } from "@/lib/api";
import { getDict } from "@/lib/i18n";
import { EstimateRequestPayload, EstimateResponsePayload } from "@/lib/types";

export function EstimatorSection() {
  const router = useRouter();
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
      ? `${t.budgetNegotiable} (${estimate.min_weeks}–${estimate.max_weeks} ${t.weeksUnit})`
      : t.budgetNegotiable;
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
    router.push("/#contact");
  };

  return (
    <section id="estimator" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#0969da] dark:text-[#58a6ff]">
            {t.eyebrow}
          </span>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#1f2328] dark:text-[#e6edf3] sm:text-4xl">
            {t.title}
          </h2>
          <p className="mt-3 text-base text-[#656d76] dark:text-[#8b949e]">{t.subtitle}</p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="space-y-6 rounded-md border border-[#d0d7de] bg-white p-6 dark:border-[#30363d] dark:bg-[#161b22] lg:col-span-7">
            <div>
              <label className="text-sm font-semibold text-[#1f2328] dark:text-[#e6edf3]">
                {t.projectTypeLabel}
              </label>
              <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                {(Object.keys(t.projectTypes) as Array<keyof typeof t.projectTypes>).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setProjectType(key)}
                    className={`rounded-md border px-3.5 py-2.5 text-left text-sm font-medium transition ${
                      projectType === key
                        ? "border-[#0969da] bg-[#0969da]/10 text-[#0969da] dark:border-[#58a6ff] dark:bg-[#1f6feb]/15 dark:text-[#58a6ff]"
                        : "border-[#d0d7de] bg-[#f6f8fa] text-[#1f2328] hover:border-[#8b949e] dark:border-[#30363d] dark:bg-[#0d1117] dark:text-[#e6edf3]"
                    }`}
                  >
                    {t.projectTypes[key]}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-sm font-semibold text-[#1f2328] dark:text-[#e6edf3]">
                {t.complexityLabel}
              </label>
              <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                {(Object.keys(t.complexities) as Array<keyof typeof t.complexities>).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setComplexity(key)}
                    className={`rounded-md border px-3 py-2 text-xs font-medium transition sm:text-sm ${
                      complexity === key
                        ? "border-[#0969da] bg-[#0969da]/10 text-[#0969da] dark:border-[#58a6ff] dark:bg-[#1f6feb]/15 dark:text-[#58a6ff]"
                        : "border-[#d0d7de] bg-[#f6f8fa] text-[#1f2328] hover:border-[#8b949e] dark:border-[#30363d] dark:bg-[#0d1117] dark:text-[#e6edf3]"
                    }`}
                  >
                    {t.complexities[key]}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-sm font-semibold text-[#1f2328] dark:text-[#e6edf3]">
                {t.aiModulesLabel}
              </label>
              <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                {(Object.keys(t.aiModules) as Array<keyof typeof t.aiModules>).map((key) => {
                  const active = aiModules.includes(key);
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => toggleModule(key)}
                      className={`flex items-center justify-between rounded-md border px-3.5 py-2.5 text-left text-sm transition ${
                        active
                          ? "border-[#8250df] bg-[#8250df]/10 text-[#8250df] dark:border-[#8957e5] dark:bg-[#8957e5]/15 dark:text-[#a371f7]"
                          : "border-[#d0d7de] bg-[#f6f8fa] text-[#1f2328] hover:border-[#8b949e] dark:border-[#30363d] dark:bg-[#0d1117] dark:text-[#e6edf3]"
                      }`}
                    >
                      <span>{t.aiModules[key]}</span>
                      {active && <Check className="h-4 w-4" />}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <div className="flex items-center justify-between text-sm font-semibold text-[#1f2328] dark:text-[#e6edf3]">
                  <span>{t.integrationsLabel}</span>
                  <span className="font-mono text-[#0969da] dark:text-[#58a6ff]">
                    {integrationsCount}
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={10}
                  value={integrationsCount}
                  onChange={(e) => setIntegrationsCount(Number(e.target.value))}
                  className="mt-3 w-full accent-[#0969da] dark:accent-[#58a6ff]"
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-[#1f2328] dark:text-[#e6edf3]">
                  {t.urgencyLabel}
                </label>
                <div className="mt-2.5 grid grid-cols-2 gap-2">
                  {(Object.keys(t.urgencies) as Array<keyof typeof t.urgencies>).map((key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setUrgency(key)}
                      className={`rounded-md border px-3 py-2 text-xs font-medium transition sm:text-sm ${
                        urgency === key
                          ? "border-[#0969da] bg-[#0969da]/10 text-[#0969da] dark:border-[#58a6ff] dark:bg-[#1f6feb]/15 dark:text-[#58a6ff]"
                          : "border-[#d0d7de] bg-[#f6f8fa] text-[#1f2328] dark:border-[#30363d] dark:bg-[#0d1117] dark:text-[#e6edf3]"
                      }`}
                    >
                      {t.urgencies[key]}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-md border border-[#d0d7de] bg-[#f6f8fa] p-6 dark:border-[#30363d] dark:bg-[#161b22] lg:col-span-5">
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-wider text-[#0969da] dark:text-[#58a6ff]">
                  <Calculator className="h-4 w-4" />
                  {t.resultTitle}
                </span>
                {loading && (
                  <span className="text-xs text-[#656d76] dark:text-[#8b949e]">
                    {t.calculating}
                  </span>
                )}
              </div>

              <div className="mt-6 rounded-md border border-[#d0d7de] bg-white p-4 dark:border-[#30363d] dark:bg-[#0d1117]">
                <div className="text-xs text-[#656d76] dark:text-[#8b949e]">{t.budgetLabel}</div>
                <div className="mt-1 text-base font-semibold text-[#1a7f37] dark:text-[#3fb950]">
                  {t.budgetNegotiable}
                </div>
              </div>

              <div className="mt-3 rounded-md border border-[#d0d7de] bg-white p-4 dark:border-[#30363d] dark:bg-[#0d1117]">
                <div className="text-xs text-[#656d76] dark:text-[#8b949e]">{t.timelineLabel}</div>
                <div className="mt-1 font-mono text-2xl font-semibold text-[#1f2328] dark:text-[#e6edf3]">
                  {estimate
                    ? `${estimate.min_weeks} – ${estimate.max_weeks} ${t.weeksUnit}`
                    : "—"}
                </div>
              </div>

              <div className="mt-6">
                <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#656d76] dark:text-[#8b949e]">
                  <Cpu className="h-3.5 w-3.5 text-[#8250df] dark:text-[#a371f7]" />
                  {t.stackLabel}
                </div>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {(estimate?.recommended_stack || []).map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[#d0d7de] bg-white px-2.5 py-0.5 font-mono text-xs text-[#1f2328] dark:border-[#30363d] dark:bg-[#0d1117] dark:text-[#e6edf3]"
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
              className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-md border border-[#1f883d] bg-[#1f883d] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#1a7f37] dark:border-[#238636] dark:bg-[#238636] dark:hover:bg-[#2ea043]"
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
