"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Flag,
  Github,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import SpotlightCard from "@/components/SpotlightCard";
import { localize, type Project } from "@/data/projects";

interface ProjectCaseStudyProps {
  project: Project;
  nextProject: Project;
}

export default function ProjectCaseStudy({
  project,
  nextProject,
}: ProjectCaseStudyProps) {
  const { language, t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  return (
    <main>
      {/* Breadcrumb & Project Header */}
      <section className="pt-10 pb-12 border-b border-light-outline dark:border-dark-outline">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.2, 0, 0, 1] }}
          className="max-w-6xl mx-auto px-6 flex flex-col gap-8"
        >
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb">
            <Link
              href="/#proyectos"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-medium tracking-[0.2px] text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-150"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.caseStudy.backToProjects}</span>
            </Link>
          </nav>

          {/* Header Content */}
          <div className="flex flex-col gap-5 max-w-3xl">
            <h1 className="text-[32px] leading-[38px] md:text-[56px] md:leading-[62px] font-bold tracking-[-0.8px] md:tracking-[-1.4px] text-light-on-surface dark:text-dark-on-surface text-balance">
              {localize(project.title, language)}
            </h1>

            <p className="text-base leading-[26px] text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
              {localize(project.heroSubtitle, language)}
            </p>

            {/* Monospace Metadata Row */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
              <span>
                {t.caseStudy.roleLabel}:{" "}
                <strong className="font-medium text-light-on-surface dark:text-dark-on-surface">
                  {localize(project.role, language)}
                </strong>
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                {t.caseStudy.yearLabel}:{" "}
                <strong className="font-medium text-light-on-surface dark:text-dark-on-surface">
                  {project.year}
                </strong>
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {t.caseStudy.typeLabel}:{" "}
                <strong className="font-medium text-electric-blue">
                  {localize(project.type, language)}
                </strong>
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-[13px] font-medium hover:opacity-90 focus-visible:outline-2 focus-visible:outline-electric-blue transition-opacity duration-150"
                >
                  <span>{t.caseStudy.viewLive}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              ) : (
                <span
                  title="TODO: Agregar liveUrl en src/data/projects.ts"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-light-primary/20 dark:bg-dark-primary/20 border border-dashed border-electric-blue/50 text-light-primary dark:text-electric-blue text-[13px] font-medium cursor-not-allowed"
                >
                  <span>{t.caseStudy.livePending}</span>
                </span>
              )}

              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-light-surface-container dark:bg-dark-surface-container border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface text-[13px] font-medium hover:border-light-outline-variant dark:hover:border-dark-outline-variant hover:bg-light-surface-elevated dark:hover:bg-dark-surface-elevated focus-visible:outline-2 focus-visible:outline-electric-blue transition-colors duration-150"
                >
                  <Github className="w-4 h-4" aria-hidden="true" />
                  <span>{t.caseStudy.viewCode}</span>
                </a>
              ) : (
                <span
                  title="TODO: Agregar githubUrl en src/data/projects.ts"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-light-surface-container dark:bg-dark-surface-container border border-dashed border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant text-[13px] font-medium cursor-not-allowed"
                >
                  <Github className="w-4 h-4" aria-hidden="true" />
                  <span>{t.caseStudy.codePending}</span>
                </span>
              )}
            </div>
          </div>
        </motion.div>
      </section>

      {/* Hero Showcase: Framed Browser Mockup or Real Cover Screenshot */}
      <section className="py-16 border-b border-light-outline dark:border-dark-outline">
        <div className="max-w-6xl mx-auto px-6">
          <div className="rounded-2xl bg-light-surface-container dark:bg-dark-surface-container border border-light-outline dark:border-dark-outline p-4 md:p-6">
            <div className="rounded-xl border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface overflow-hidden">
              {/* Browser Chrome */}
              <div className="px-4 py-3 border-b border-light-outline dark:border-dark-outline bg-light-surface-elevated dark:bg-dark-surface-elevated flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-light-outline-variant dark:bg-dark-outline-variant" />
                  <span className="w-2.5 h-2.5 rounded-full bg-light-outline-variant dark:bg-dark-outline-variant" />
                  <span className="w-2.5 h-2.5 rounded-full bg-light-outline-variant dark:bg-dark-outline-variant" />
                </div>
                <div className="px-4 py-1 rounded bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline font-mono text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                  https://{project.domainLabel}
                </div>
                <span className="font-mono text-[11px] text-availability-green hidden sm:inline shrink-0">
                  {t.caseStudy.productionBadge}
                </span>
              </div>

              {project.coverImage ? (
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src={project.coverImage}
                    alt={localize(project.title, language)}
                    fill
                    className="object-cover"
                  />
                </div>
              ) : (
                <div className="p-6 md:p-8 flex flex-col gap-6">
                  {/* Mockup Header */}
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-light-outline dark:border-dark-outline pb-4">
                    <span className="text-lg font-medium tracking-wider uppercase text-light-on-surface dark:text-dark-on-surface">
                      {localize(project.title, language)}
                    </span>
                    <div className="flex flex-wrap items-center gap-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-outline dark:border-dark-outline font-mono text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Mockup Main Grid */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                    <div className="lg:col-span-5 rounded-xl bg-light-surface-container dark:bg-dark-surface-container border border-light-outline dark:border-dark-outline p-6 flex flex-col justify-between gap-6">
                      <div className="flex flex-col gap-2">
                        <span className="font-mono text-[11px] text-electric-blue uppercase tracking-wider">
                          {project.year} · {localize(project.type, language)}
                        </span>
                        <h2 className="text-2xl font-semibold tracking-tight text-light-on-surface dark:text-dark-on-surface">
                          {localize(project.title, language)}
                        </h2>
                        <p className="text-sm leading-relaxed text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          {localize(project.shortDesc, language)}
                        </p>
                      </div>
                      <div className="flex items-center justify-between pt-4 border-t border-light-outline dark:border-dark-outline">
                        <span className="font-mono text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          {localize(project.role, language)}
                        </span>
                        <span className="px-3 py-1 rounded bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-mono text-[11px]">
                          {project.domainLabel}
                        </span>
                      </div>
                    </div>

                    <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4 items-stretch">
                      {project.techDecisions.slice(0, 3).map((item) => (
                        <div
                          key={item.name}
                          className="rounded-xl bg-light-surface-container dark:bg-dark-surface-container border border-light-outline dark:border-dark-outline p-4 flex flex-col justify-between gap-4"
                        >
                          <div className="h-24 rounded-md bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-outline dark:border-dark-outline flex items-center justify-center">
                            <span className="font-mono text-xs text-electric-blue">
                              {item.name}
                            </span>
                          </div>
                          <p className="text-xs leading-relaxed text-light-on-surface-variant dark:text-dark-on-surface-variant">
                            {localize(item.reason, language)}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* The Challenge & The Solution */}
      <section className="py-16 border-b border-light-outline dark:border-dark-outline">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {/* Challenge */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.2, 0, 0, 1] }}
            className="h-full"
          >
            <SpotlightCard className="h-full rounded-xl bg-light-surface-container dark:bg-dark-surface-container border border-light-outline dark:border-dark-outline hover:border-electric-blue/40 transition-colors duration-200">
              <article className="h-full p-6 md:p-8 flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl leading-8 font-semibold tracking-[-0.4px] text-light-on-surface dark:text-dark-on-surface">
                    {t.caseStudy.challengeTitle}
                  </h2>
                  <Flag
                    className="w-5 h-5 text-light-on-surface-variant dark:text-dark-on-surface-variant"
                    aria-hidden="true"
                  />
                </div>
                <p className="text-[15px] leading-6 text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                  {localize(project.challenge.summary, language)}
                </p>
                <ul className="flex flex-col gap-3 pt-2 text-sm leading-[21px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {project.challenge.points[language].map((point, index) => (
                    <li key={index} className="flex items-start gap-2.5">
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-electric-blue mt-2 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </SpotlightCard>
          </motion.div>

          {/* Solution */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.4,
              delay: prefersReducedMotion ? 0 : 0.08,
              ease: [0.2, 0, 0, 1],
            }}
            className="h-full"
          >
            <SpotlightCard className="h-full rounded-xl bg-light-surface-container dark:bg-dark-surface-container border border-light-outline dark:border-dark-outline hover:border-electric-blue/40 transition-colors duration-200">
              <article className="h-full p-6 md:p-8 flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl leading-8 font-semibold tracking-[-0.4px] text-light-on-surface dark:text-dark-on-surface">
                    {t.caseStudy.solutionTitle}
                  </h2>
                  <CheckCircle2
                    className="w-5 h-5 text-electric-blue"
                    aria-hidden="true"
                  />
                </div>
                <p className="text-[15px] leading-6 text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                  {localize(project.solution.summary, language)}
                </p>
                <ul className="flex flex-col gap-3 pt-2 text-sm leading-[21px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {project.solution.points[language].map((point, index) => (
                    <li key={index} className="flex items-start gap-2.5">
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-availability-green mt-2 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </SpotlightCard>
          </motion.div>
        </div>
      </section>

      {/* Architecture & Tech Stack */}
      <section className="py-16 border-b border-light-outline dark:border-dark-outline">
        <div className="max-w-6xl mx-auto px-6 flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <h2 className="text-[28px] leading-[34px] md:text-[36px] md:leading-[44px] font-semibold tracking-[-0.5px] md:tracking-[-0.7px] text-light-on-surface dark:text-dark-on-surface">
              {t.caseStudy.architectureTitle}
            </h2>
            <p className="text-[15px] leading-6 text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-2xl">
              {t.caseStudy.architectureSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {project.techDecisions.map((item) => (
              <div
                key={item.name}
                className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-light-surface-container dark:bg-dark-surface-container border border-light-outline dark:border-dark-outline"
              >
                <span className="font-mono text-xs font-medium text-electric-blue">
                  {item.name}
                </span>
                <span className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {localize(item.reason, language)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Gallery (Desktop & Mobile) */}
      <section className="py-16 border-b border-light-outline dark:border-dark-outline">
        <div className="max-w-6xl mx-auto px-6 flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <h2 className="text-[28px] leading-[34px] md:text-[36px] md:leading-[44px] font-semibold tracking-[-0.5px] md:tracking-[-0.7px] text-light-on-surface dark:text-dark-on-surface">
              {t.caseStudy.galleryTitle}
            </h2>
            <p className="text-[15px] leading-6 text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-2xl">
              {t.caseStudy.gallerySubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {[project.gallery.desktop, project.gallery.mobile].map((item, idx) => (
              <article
                key={idx}
                className="h-full rounded-xl bg-light-surface-container dark:bg-dark-surface-container border border-light-outline dark:border-dark-outline p-5 flex flex-col justify-between gap-4"
              >
                <div className="rounded-md bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline p-4 flex flex-col gap-3">
                  <div className="flex items-center justify-between border-b border-light-outline dark:border-dark-outline pb-2">
                    <span className="font-mono text-[11px] text-electric-blue uppercase tracking-wider">
                      {localize(item.badge, language)}
                    </span>
                    <span className="font-mono text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                      {item.viewport}
                    </span>
                  </div>

                  {item.image ? (
                    <div className="relative aspect-video w-full overflow-hidden rounded-md border border-light-outline dark:border-dark-outline">
                      <Image
                        src={item.image}
                        alt={localize(item.title, language)}
                        fill
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <div className="h-36 rounded-md bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-outline dark:border-dark-outline flex flex-col items-center justify-center gap-1.5 text-center px-4">
                      <span className="font-mono text-xs font-medium text-light-on-surface dark:text-dark-on-surface">
                        {localize(item.title, language)}
                      </span>
                      <span className="font-mono text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {project.stack.slice(0, 3).join(" · ")}
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex flex-col gap-1">
                  <h3 className="text-lg font-medium tracking-[-0.2px] text-light-on-surface dark:text-dark-on-surface">
                    {localize(item.title, language)}
                  </h3>
                  <p className="text-sm leading-[21px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {localize(item.description, language)}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Next Project Card */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <Link
            href={`/projects/${nextProject.slug}`}
            className="w-full rounded-2xl bg-light-surface-container dark:bg-dark-surface-container border border-light-outline dark:border-dark-outline p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:border-electric-blue transition-colors duration-150 group"
          >
            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-[11px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant uppercase tracking-wider">
                {t.caseStudy.continueExploring}
              </span>
              <span className="text-2xl leading-8 font-semibold tracking-[-0.4px] text-light-on-surface dark:text-dark-on-surface group-hover:text-electric-blue transition-colors duration-150">
                {t.caseStudy.nextProjectPrefix}:{" "}
                {localize(nextProject.title, language)} →
              </span>
            </div>
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface group-hover:border-electric-blue group-hover:text-electric-blue transition-colors duration-150 shrink-0">
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </span>
          </Link>
        </div>
      </section>
    </main>
  );
}
