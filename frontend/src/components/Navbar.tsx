"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, Globe, Menu, Moon, Sun, X } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { useApp } from "@/components/providers/AppProvider";
import { getDict } from "@/lib/i18n";

export function Navbar() {
  const { lang, toggleLang, theme, toggleTheme } = useApp();
  const t = getDict(lang);
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const navItems = [
    { href: "/#projects", label: t.nav.projects },
    { href: "/estimator", label: t.nav.estimator },
    { href: "/#contact", label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#d0d7de] bg-[#f6f8fa]/95 backdrop-blur-md dark:border-[#30363d] dark:bg-[#010409]/95">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5 text-base font-semibold tracking-tight text-[#1f2328] dark:text-[#e6edf3]">
          <BrandLogo className="h-8 w-8" />
          <span>Unix.kz</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setServicesOpen((v) => !v)}
              className="inline-flex items-center gap-1 py-1 text-sm font-medium text-[#656d76] transition hover:text-[#1f2328] dark:text-[#8b949e] dark:hover:text-[#e6edf3]"
              aria-expanded={servicesOpen}
            >
              {t.nav.services}
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${servicesOpen ? "rotate-180" : ""}`}
              />
            </button>

            {servicesOpen && (
              <div className="absolute left-0 top-full pt-2">
                <div className="w-52 rounded-md border border-[#d0d7de] bg-white p-1.5 shadow-lg dark:border-[#30363d] dark:bg-[#161b22]">
                  {t.nav.serviceLinks.map((sub) => (
                    <Link
                      key={sub.href}
                      href={sub.href}
                      onClick={() => setServicesOpen(false)}
                      className="block rounded-md px-3 py-2 text-sm text-[#1f2328] transition hover:bg-[#f6f8fa] hover:text-[#0969da] dark:text-[#e6edf3] dark:hover:bg-[#21262d] dark:hover:text-[#58a6ff]"
                    >
                      {sub.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#656d76] transition hover:text-[#1f2328] dark:text-[#8b949e] dark:hover:text-[#e6edf3]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <button
            type="button"
            onClick={toggleLang}
            className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[#d0d7de] bg-white px-2.5 font-mono text-xs font-medium text-[#1f2328] transition hover:bg-[#f3f4f6] dark:border-[#30363d] dark:bg-[#21262d] dark:text-[#e6edf3] dark:hover:border-[#8b949e]"
            aria-label="Toggle language"
          >
            <Globe className="h-3.5 w-3.5 text-[#656d76] dark:text-[#8b949e]" />
            {lang.toUpperCase()}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#d0d7de] bg-white text-[#656d76] transition hover:bg-[#f3f4f6] hover:text-[#1f2328] dark:border-[#30363d] dark:bg-[#21262d] dark:text-[#8b949e] dark:hover:border-[#8b949e] dark:hover:text-[#e6edf3]"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <Link
            href="/#contact"
            className="inline-flex h-8 items-center rounded-md border border-[#1f883d] bg-[#1f883d] px-3.5 text-sm font-medium text-white transition hover:bg-[#1a7f37] dark:border-[#238636] dark:bg-[#238636] dark:hover:bg-[#2ea043]"
          >
            {t.nav.cta}
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#d0d7de] text-[#1f2328] dark:border-[#30363d] dark:text-[#e6edf3] md:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-[#d0d7de] bg-white px-4 py-4 dark:border-[#30363d] dark:bg-[#0d1117] md:hidden">
          <div className="flex flex-col gap-3">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[#656d76] dark:text-[#8b949e]">
                {t.nav.services}
              </div>
              <div className="mt-1.5 flex flex-col gap-2 border-l border-[#d0d7de] pl-3 dark:border-[#30363d]">
                {t.nav.serviceLinks.map((sub) => (
                  <Link
                    key={sub.href}
                    href={sub.href}
                    onClick={() => setOpen(false)}
                    className="text-sm font-medium text-[#1f2328] dark:text-[#e6edf3]"
                  >
                    {sub.label}
                  </Link>
                ))}
              </div>
            </div>

            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-[#1f2328] dark:text-[#e6edf3]"
              >
                {item.label}
              </Link>
            ))}
            <div className="flex items-center gap-2 pt-2">
              <button
                type="button"
                onClick={toggleLang}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#d0d7de] bg-[#f6f8fa] px-3 py-1.5 font-mono text-xs font-medium dark:border-[#30363d] dark:bg-[#21262d]"
              >
                <Globe className="h-3.5 w-3.5" />
                {lang.toUpperCase()}
              </button>
              <button
                type="button"
                onClick={toggleTheme}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#d0d7de] bg-[#f6f8fa] px-3 py-1.5 text-xs font-medium dark:border-[#30363d] dark:bg-[#21262d]"
              >
                {theme === "dark" ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
                {theme === "dark" ? "Light" : "Dark"}
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
