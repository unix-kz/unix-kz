"use client";

import React from "react";
import { BrandLogo } from "@/components/BrandLogo";
import { useApp } from "@/components/providers/AppProvider";
import { getDict } from "@/lib/i18n";

export function Footer() {
  const { lang } = useApp();
  const t = getDict(lang).footer;

  return (
    <footer className="border-t border-[#d0d7de] bg-[#f6f8fa] py-10 dark:border-[#30363d] dark:bg-[#010409]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6">
        <div>
          <div className="flex items-center gap-2 text-sm font-semibold text-[#1f2328] dark:text-[#e6edf3]">
            <BrandLogo className="h-6 w-6" />
            <span>Unix.kz</span>
          </div>
          <p className="mt-2 max-w-md text-xs text-[#656d76] dark:text-[#8b949e]">{t.tagline}</p>
        </div>
        <div className="text-xs text-[#656d76] dark:text-[#8b949e]">
          © {new Date().getFullYear()} Unix.kz. {t.rights}
        </div>
      </div>
    </footer>
  );
}
