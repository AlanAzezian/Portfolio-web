"use client";

import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-light-outline dark:border-dark-outline py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-mono text-[11px] font-medium tracking-[0.5px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
          © {new Date().getFullYear()} {t.contact.rights}
        </p>
        <p className="font-mono text-[11px] font-medium tracking-[0.5px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
          {t.contact.location}
        </p>
      </div>
    </footer>
  );
}
