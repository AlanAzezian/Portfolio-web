"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import LanguageSelector from "@/components/LanguageSelector";
import ThemeToggle from "@/components/ThemeToggle";

export default function Navbar() {
  const { t } = useLanguage();
  const pathname = usePathname();
  const isProjectsRoute = pathname.startsWith("/projects");

  const navItems = [
    { href: "/#proyectos", label: t.nav.projects, active: isProjectsRoute },
    { href: "/#experiencia", label: t.nav.experience, active: false },
    { href: "/#stack", label: t.nav.stack, active: false },
    { href: "/#sobre-mi", label: t.nav.about, active: false },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-light-outline dark:border-dark-outline bg-light-surface/80 dark:bg-dark-surface/80 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
        {/* Minimalist Logo */}
        <Link
          href="/#inicio"
          className="inline-flex items-center gap-2.5 text-light-on-surface dark:text-dark-on-surface hover:opacity-85 transition-opacity duration-150"
        >
          <span className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-light-outline dark:border-dark-outline font-mono text-xs font-medium text-electric-blue">
            AA
          </span>
          <span className="text-[17px] font-medium tracking-tight">
            Alan Azezian
          </span>
        </Link>

        {/* Center Navigation Links */}
        <nav aria-label={t.nav.mainNav} className="hidden md:flex items-center gap-7">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-[13px] font-medium transition-colors duration-150 ${
                item.active
                  ? "text-light-on-surface dark:text-dark-on-surface"
                  : "text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2.5">
          <LanguageSelector />
          <ThemeToggle />
          <Link
            href="/#contacto"
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-[13px] font-medium hover:opacity-90 focus-visible:outline-2 focus-visible:outline-electric-blue transition-opacity duration-150"
          >
            {t.nav.contact}
          </Link>
        </div>
      </div>
    </header>
  );
}
