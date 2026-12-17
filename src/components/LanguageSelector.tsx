"use client";

import { useLanguage } from "@/context/LanguageContext";
import type { Language } from "@/lib/translations";

const languages: { code: Language; label: string }[] = [
  { code: "es", label: "ES" },
  { code: "en", label: "EN" },
];

export default function LanguageSelector() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div
      className="inline-flex items-center rounded-lg bg-light-surface-container dark:bg-dark-surface-container border border-light-outline dark:border-dark-outline p-0.5"
      role="group"
      aria-label={t.nav.languageSelector}
    >
      {languages.map((item) => {
        const isActive = language === item.code;
        return (
          <button
            key={item.code}
            type="button"
            onClick={() => setLanguage(item.code)}
            aria-pressed={isActive}
            className={`px-2 py-1 rounded-md font-mono text-[11px] font-medium tracking-[0.5px] transition-colors duration-150 cursor-pointer ${
              isActive
                ? "bg-light-surface-elevated dark:bg-dark-surface-elevated text-light-on-surface dark:text-dark-on-surface"
                : "text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface"
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
