"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";
import { api } from "@/lib/api";
import { getDict } from "@/lib/i18n";

export function ContactSection() {
  const { lang, prefilledLead } = useApp();
  const t = getDict(lang).contact;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [serviceType, setServiceType] = useState("AI и Автоматизация");
  const [budgetEstimate, setBudgetEstimate] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (prefilledLead) {
      if (prefilledLead.serviceType) setServiceType(prefilledLead.serviceType);
      if (prefilledLead.budgetEstimate) setBudgetEstimate(prefilledLead.budgetEstimate);
    }
  }, [prefilledLead]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      await api.createLead({
        name,
        email,
        company: company || undefined,
        service_type: serviceType,
        budget_estimate: budgetEstimate || undefined,
        message,
        estimate_payload: prefilledLead?.estimatePayload || null,
      });
      setSubmitted(true);
      setName("");
      setEmail("");
      setCompany("");
      setMessage("");
    } catch {
      setError(t.errorText);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-slate-200/70 bg-slate-50/70 py-20 dark:border-slate-800/70 dark:bg-slate-900/30 sm:py-24"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
            {t.eyebrow}
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            {t.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {t.subtitle}
          </p>

          <div className="mt-8 space-y-3 rounded-2xl border border-slate-200 bg-white p-5 font-mono text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
            <div>
              <span className="text-cyan-500">whatsapp:</span>{" "}
              <a
                href="https://wa.me/77759009757"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-slate-300 underline-offset-4 transition hover:text-cyan-500 dark:decoration-slate-700"
              >
                +7 775 900 97 57
              </a>
            </div>
            <div>
              <span className="text-cyan-500">instagram:</span>{" "}
              <a
                href="https://www.instagram.com/unix.kz/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-slate-300 underline-offset-4 transition hover:text-cyan-500 dark:decoration-slate-700"
              >
                instagram.com/unix.kz
              </a>
            </div>
            <div>
              <span className="text-cyan-500">email:</span>{" "}
              <a
                href="mailto:unixsoft.kz@gmail.com"
                className="underline decoration-slate-300 underline-offset-4 transition hover:text-cyan-500 dark:decoration-slate-700"
              >
                unixsoft.kz@gmail.com
              </a>
            </div>
            <div>
              <span className="text-cyan-500">github:</span>{" "}
              <a
                href="https://github.com/unix-kz"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-slate-300 underline-offset-4 transition hover:text-cyan-500 dark:decoration-slate-700"
              >
                github.com/unix-kz
              </a>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950 sm:p-8 lg:col-span-7">
          {submitted ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <CheckCircle2 className="h-12 w-12 text-emerald-500" />
              <h3 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">
                {t.successTitle}
              </h3>
              <p className="mt-2 max-w-md text-sm text-slate-600 dark:text-slate-300">
                {t.successText}
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                    {t.nameLabel}
                  </label>
                  <input
                    type="text"
                    required
                    minLength={2}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.namePlaceholder}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-cyan-500 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                    {t.emailLabel}
                  </label>
                  <input
                    type="text"
                    required
                    minLength={5}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.emailPlaceholder}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-cyan-500 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                    {t.companyLabel}
                  </label>
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder={t.companyPlaceholder}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-cyan-500 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                    {t.serviceLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={serviceType}
                    onChange={(e) => setServiceType(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-cyan-500 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                  {t.budgetLabel}
                </label>
                <input
                  type="text"
                  value={budgetEstimate}
                  onChange={(e) => setBudgetEstimate(e.target.value)}
                  placeholder={t.budgetPlaceholder}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-cyan-500 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                  {t.messageLabel}
                </label>
                <textarea
                  required
                  minLength={5}
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.messagePlaceholder}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-cyan-500 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
                />
              </div>

              {error && <p className="text-xs font-medium text-rose-500">{error}</p>}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-cyan-500/20 transition hover:opacity-95 disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                {submitting ? t.submitting : t.submitBtn}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
