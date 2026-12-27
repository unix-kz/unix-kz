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
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#0969da] dark:text-[#58a6ff]">
            {t.eyebrow}
          </span>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#1f2328] dark:text-[#e6edf3] sm:text-4xl">
            {t.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#656d76] dark:text-[#8b949e]">
            {t.subtitle}
          </p>

          <div className="mt-8 space-y-2.5 rounded-md border border-[#d0d7de] bg-[#f6f8fa] p-5 font-mono text-xs text-[#656d76] dark:border-[#30363d] dark:bg-[#161b22] dark:text-[#8b949e]">
            <div>
              <span className="text-[#1f2328] dark:text-[#e6edf3]">whatsapp:</span>{" "}
              <a
                href="https://wa.me/77759009757"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0969da] hover:underline dark:text-[#58a6ff]"
              >
                +7 775 900 97 57
              </a>
            </div>
            <div>
              <span className="text-[#1f2328] dark:text-[#e6edf3]">instagram:</span>{" "}
              <a
                href="https://www.instagram.com/unix.kz/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0969da] hover:underline dark:text-[#58a6ff]"
              >
                instagram.com/unix.kz
              </a>
            </div>
            <div>
              <span className="text-[#1f2328] dark:text-[#e6edf3]">email:</span>{" "}
              <a
                href="mailto:unixsoft.kz@gmail.com"
                className="text-[#0969da] hover:underline dark:text-[#58a6ff]"
              >
                unixsoft.kz@gmail.com
              </a>
            </div>
            <div>
              <span className="text-[#1f2328] dark:text-[#e6edf3]">github:</span>{" "}
              <a
                href="https://github.com/unix-kz"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0969da] hover:underline dark:text-[#58a6ff]"
              >
                github.com/unix-kz
              </a>
            </div>
            <div>
              <span className="text-[#1f2328] dark:text-[#e6edf3]">address:</span>{" "}
              <span>{t.addressValue}</span>
            </div>
          </div>
        </div>

        <div className="rounded-md border border-[#d0d7de] bg-white p-6 dark:border-[#30363d] dark:bg-[#161b22] sm:p-8 lg:col-span-7">
          {submitted ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <CheckCircle2 className="h-10 w-10 text-[#1a7f37] dark:text-[#3fb950]" />
              <h3 className="mt-4 text-xl font-semibold text-[#1f2328] dark:text-[#e6edf3]">
                {t.successTitle}
              </h3>
              <p className="mt-2 max-w-md text-sm text-[#656d76] dark:text-[#8b949e]">
                {t.successText}
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-[#1f2328] dark:text-[#e6edf3]">
                    {t.nameLabel}
                  </label>
                  <input
                    type="text"
                    required
                    minLength={2}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.namePlaceholder}
                    className="mt-1.5 w-full rounded-md border border-[#d0d7de] bg-[#f6f8fa] px-3 py-2 text-sm text-[#1f2328] outline-none focus:border-[#0969da] focus:ring-1 focus:ring-[#0969da] dark:border-[#30363d] dark:bg-[#0d1117] dark:text-[#e6edf3] dark:focus:border-[#58a6ff] dark:focus:ring-[#58a6ff]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1f2328] dark:text-[#e6edf3]">
                    {t.emailLabel}
                  </label>
                  <input
                    type="text"
                    required
                    minLength={5}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.emailPlaceholder}
                    className="mt-1.5 w-full rounded-md border border-[#d0d7de] bg-[#f6f8fa] px-3 py-2 text-sm text-[#1f2328] outline-none focus:border-[#0969da] focus:ring-1 focus:ring-[#0969da] dark:border-[#30363d] dark:bg-[#0d1117] dark:text-[#e6edf3] dark:focus:border-[#58a6ff] dark:focus:ring-[#58a6ff]"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-[#1f2328] dark:text-[#e6edf3]">
                    {t.companyLabel}
                  </label>
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder={t.companyPlaceholder}
                    className="mt-1.5 w-full rounded-md border border-[#d0d7de] bg-[#f6f8fa] px-3 py-2 text-sm text-[#1f2328] outline-none focus:border-[#0969da] focus:ring-1 focus:ring-[#0969da] dark:border-[#30363d] dark:bg-[#0d1117] dark:text-[#e6edf3] dark:focus:border-[#58a6ff] dark:focus:ring-[#58a6ff]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1f2328] dark:text-[#e6edf3]">
                    {t.serviceLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={serviceType}
                    onChange={(e) => setServiceType(e.target.value)}
                    className="mt-1.5 w-full rounded-md border border-[#d0d7de] bg-[#f6f8fa] px-3 py-2 text-sm text-[#1f2328] outline-none focus:border-[#0969da] focus:ring-1 focus:ring-[#0969da] dark:border-[#30363d] dark:bg-[#0d1117] dark:text-[#e6edf3] dark:focus:border-[#58a6ff] dark:focus:ring-[#58a6ff]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1f2328] dark:text-[#e6edf3]">
                  {t.budgetLabel}
                </label>
                <input
                  type="text"
                  value={budgetEstimate}
                  onChange={(e) => setBudgetEstimate(e.target.value)}
                  placeholder={t.budgetPlaceholder}
                  className="mt-1.5 w-full rounded-md border border-[#d0d7de] bg-[#f6f8fa] px-3 py-2 text-sm text-[#1f2328] outline-none focus:border-[#0969da] focus:ring-1 focus:ring-[#0969da] dark:border-[#30363d] dark:bg-[#0d1117] dark:text-[#e6edf3] dark:focus:border-[#58a6ff] dark:focus:ring-[#58a6ff]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1f2328] dark:text-[#e6edf3]">
                  {t.messageLabel}
                </label>
                <textarea
                  required
                  minLength={5}
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.messagePlaceholder}
                  className="mt-1.5 w-full rounded-md border border-[#d0d7de] bg-[#f6f8fa] px-3 py-2 text-sm text-[#1f2328] outline-none focus:border-[#0969da] focus:ring-1 focus:ring-[#0969da] dark:border-[#30363d] dark:bg-[#0d1117] dark:text-[#e6edf3] dark:focus:border-[#58a6ff] dark:focus:ring-[#58a6ff]"
                />
              </div>

              {error && <p className="text-xs font-medium text-[#cf222e] dark:text-[#f85149]">{error}</p>}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-[#1f883d] bg-[#1f883d] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#1a7f37] disabled:opacity-60 dark:border-[#238636] dark:bg-[#238636] dark:hover:bg-[#2ea043]"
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
