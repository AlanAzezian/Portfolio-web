"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, Download, Github, Linkedin } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

export default function Hero() {
  const { t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="inicio"
      className="relative overflow-hidden pt-20 pb-20 md:pt-28 md:pb-24 border-b border-light-outline dark:border-dark-outline"
    >
      {/* Subtle Radial-Masked Background Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-hero-grid"
      />

      {/* Subtle Electric Blue Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-6 -translate-x-1/2 w-full max-w-3xl h-80 opacity-90 dark:opacity-100"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(59, 130, 246, 0.14) 0%, rgba(59, 130, 246, 0.04) 45%, rgba(59, 130, 246, 0) 72%)",
        }}
      />

      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.2, 0, 0, 1] }}
        className="relative max-w-6xl mx-auto px-6 flex flex-col items-start gap-6"
      >
        {/* Availability Pill Badge */}
        <span
          role="status"
          className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-light-surface-container/90 dark:bg-dark-surface-container/90 backdrop-blur-sm border border-light-outline dark:border-dark-outline"
        >
          <span
            className="w-2 h-2 rounded-full bg-availability-green animate-pulse shrink-0"
            aria-hidden="true"
          />
          <span className="font-mono text-xs font-medium tracking-[0.2px] text-light-on-surface dark:text-dark-on-surface">
            {t.hero.statusBadge}
          </span>
        </span>

        {/* H1 & Role Subtitle */}
        <div className="flex flex-col gap-2 max-w-3xl">
          <h1 className="text-[32px] leading-[38px] md:text-[56px] md:leading-[62px] font-bold tracking-[-0.8px] md:tracking-[-1.4px] text-light-on-surface dark:text-dark-on-surface text-balance">
            Alan Azezian
          </h1>
          <p className="text-2xl leading-8 font-semibold tracking-[-0.4px] text-electric-blue">
            {t.hero.role}
          </p>
        </div>

        {/* Concise Value Proposition */}
        <p className="text-base leading-[26px] text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-xl text-pretty">
          {t.hero.description}
        </p>

        {/* Action Row */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Link
            href="#proyectos"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-[13px] font-medium hover:opacity-90 focus-visible:outline-2 focus-visible:outline-electric-blue transition-opacity duration-150"
          >
            <span>{t.hero.viewProjects}</span>
            <ArrowDown className="w-4 h-4" aria-hidden="true" />
          </Link>

          <a
            href="/cv-alan-azezian.pdf"
            download="CV-Alan-Azezian.pdf"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-light-surface-container dark:bg-dark-surface-container border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface text-[13px] font-medium hover:border-light-outline-variant dark:hover:border-dark-outline-variant hover:bg-light-surface-elevated dark:hover:bg-dark-surface-elevated focus-visible:outline-2 focus-visible:outline-electric-blue transition-colors duration-150"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>{t.hero.downloadCv}</span>
          </a>

          <div className="flex items-center gap-2 pl-1">
            <a
              href="https://github.com/AlanAzezian"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.hero.githubAria}
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-light-surface-container dark:bg-dark-surface-container border border-light-outline dark:border-dark-outline text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface hover:border-electric-blue/50 transition-colors duration-150"
            >
              <Github className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href="https://www.linkedin.com/in/alan-azezian"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.hero.linkedinAria}
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-light-surface-container dark:bg-dark-surface-container border border-light-outline dark:border-dark-outline text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface hover:border-electric-blue/50 transition-colors duration-150"
            >
              <Linkedin className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
