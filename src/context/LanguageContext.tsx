"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { translations, type Language } from "@/lib/translations";

type TranslationDictionary = (typeof translations)[Language];

type LanguageContextType = {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: TranslationDictionary;
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("es");

  useEffect(() => {
    try {
      const savedLanguage = localStorage.getItem("language") as Language | null;
      if (savedLanguage === "es" || savedLanguage === "en") {
        setLanguageState(savedLanguage);
        document.documentElement.lang = savedLanguage;
      } else {
        const browserLang: Language = navigator.language.toLowerCase().startsWith("en")
          ? "en"
          : "es";
        setLanguageState(browserLang);
        document.documentElement.lang = browserLang;
      }
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    document.documentElement.lang = lang;
    try {
      localStorage.setItem("language", lang);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t: translations[language] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
