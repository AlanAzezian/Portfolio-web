"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Smartphone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import SpotlightCard from "@/components/SpotlightCard";
import {
  getFeaturedProject,
  getSecondaryProjects,
  localize,
  type Project,
} from "@/data/projects";

function SecondaryProjectPreview({ project }: { project: Project }) {
  if (project.coverImage) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-md border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface">
        <Image
          src={project.coverImage}
          alt={project.title.es}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </div>
    );
  }

  return (
    <div className="rounded-md bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline p-3 flex flex-col gap-2.5 overflow-hidden">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] font-medium tracking-[0.5px] text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
          {project.domainLabel}
        </span>
        <span className="w-1.5 h-1.5 rounded-full bg-electric-blue shrink-0" />
      </div>

      {project.slug === "app-peliculas" ? (
        <div className="grid grid-cols-3 gap-1.5 transition-transform duration-500 ease-out group-hover:scale-[1.03]">
          <div className="h-12 rounded-md bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-outline dark:border-dark-outline" />
          <div className="h-12 rounded-md bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-outline dark:border-dark-outline" />
          <div className="h-12 rounded-md bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-outline dark:border-dark-outline" />
        </div>
      ) : (
        <div className="rounded-md bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-outline dark:border-dark-outline p-3 flex flex-col gap-1.5 transition-transform duration-500 ease-out group-hover:scale-[1.03]">
          <span className="text-xs font-medium text-light-on-surface dark:text-dark-on-surface">
            {project.slug === "web-agustin"
              ? "Servicios & Portfolio"
              : "Presentación & Turnos"}
          </span>
          <div className="h-1.5 w-3/4 rounded-full bg-light-outline-variant dark:bg-dark-outline-variant" />
          <div className="h-1.5 w-1/2 rounded-full bg-light-outline dark:bg-dark-outline" />
        </div>
      )}
    </div>
  );
}

export default function Projects() {
  const { language, t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const featured = getFeaturedProject();
  const secondaryProjects = getSecondaryProjects();

  return (
    <section
      id="proyectos"
      className="py-20 border-b border-light-outline dark:border-dark-outline"
    >
      <div className="max-w-6xl mx-auto px-6 flex flex-col gap-10">
        {/* Section Heading */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.2, 0, 0, 1] }}
          className="flex flex-col gap-2"
        >
          <h2 className="text-[28px] leading-[34px] md:text-[36px] md:leading-[44px] font-semibold tracking-[-0.5px] md:tracking-[-0.7px] text-light-on-surface dark:text-dark-on-surface">
            {t.projects.title}
          </h2>
          <p className="text-[15px] leading-6 text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-2xl">
            {t.projects.subtitle}
          </p>
        </motion.div>

        {/* Featured Project — PerfumArt */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.2, 0, 0, 1] }}
        >
          <SpotlightCard
            spotlightSize={480}
            className="group rounded-2xl bg-light-surface-container dark:bg-dark-surface-container border border-light-outline dark:border-dark-outline hover:border-electric-blue/50 transition-colors duration-200"
          >
            <article className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left Column */}
              <div className="lg:col-span-5 flex flex-col gap-5">
                <div className="flex flex-col gap-2">
                  <span className="font-mono text-xs font-medium text-electric-blue uppercase tracking-wider">
                    {t.projects.featuredBadge}
                  </span>
                  <h3 className="text-2xl leading-8 font-semibold tracking-[-0.4px] text-light-on-surface dark:text-dark-on-surface">
                    {localize(featured.title, language)}
                  </h3>
                </div>

                <p className="text-[15px] leading-6 text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                  {localize(featured.shortDesc, language)}
                </p>

                {/* Tech Stack Pills */}
                <div className="flex flex-wrap items-center gap-2">
                  {featured.stack.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center px-2.5 py-1 rounded-lg bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-outline dark:border-dark-outline font-mono text-[11px] font-medium tracking-[0.5px] text-light-on-surface-variant dark:text-dark-on-surface-variant"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    href={`/projects/${featured.slug}`}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-[13px] font-medium hover:opacity-90 transition-opacity duration-150"
                  >
                    <span>{t.projects.viewCaseStudy}</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>

                  {featured.liveUrl ? (
                    <a
                      href={featured.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface text-[13px] font-medium hover:border-electric-blue/50 transition-colors duration-150"
                    >
                      <span>{t.projects.visitSite}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-light-surface-elevated/60 dark:bg-dark-surface-elevated/60 border border-dashed border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant text-[13px] font-medium cursor-not-allowed">
                      <span>{t.projects.livePending}</span>
                    </span>
                  )}
                </div>
              </div>

              {/* Right Column: Framed Browser Preview */}
              <div className="lg:col-span-7 relative">
                <div className="rounded-xl bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline p-3 md:p-4">
                  {featured.coverImage ? (
                    <Link
                      href={`/projects/${featured.slug}`}
                      className="block relative aspect-[16/10] w-full overflow-hidden rounded-md border border-light-outline dark:border-dark-outline"
                    >
                      <Image
                        src={featured.coverImage}
                        alt={localize(featured.title, language)}
                        fill
                        sizes="(max-width: 1024px) 100vw, 55vw"
                        className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    </Link>
                  ) : null}

                  {/* Bottom Mobile Strip */}
                  {featured.highlightMetric && (
                    <div className="hidden sm:flex mt-3 items-center justify-between gap-3 px-3 py-2 rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-light-outline dark:border-dark-outline">
                      <div className="flex items-center gap-2.5">
                        <Smartphone
                          className="w-4 h-4 text-electric-blue"
                          aria-hidden="true"
                        />
                        <span className="font-mono text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          {localize(featured.highlightMetric, language)}
                        </span>
                      </div>
                      <span className="font-mono text-[11px] text-availability-green">
                        Next.js · SSR
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </article>
          </SpotlightCard>
        </motion.div>

        {/* Secondary Projects Grid (3 equal columns with stagger) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {secondaryProjects.map((project, index) => (
            <motion.div
              key={project.slug}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.4,
                delay: prefersReducedMotion ? 0 : index * 0.09,
                ease: [0.2, 0, 0, 1],
              }}
              className="h-full"
            >
              <SpotlightCard className="group h-full rounded-xl bg-light-surface-container dark:bg-dark-surface-container border border-light-outline dark:border-dark-outline hover:border-electric-blue/50 transition-colors duration-200">
                <article className="h-full p-5 flex flex-col justify-between gap-5">
                  <div className="flex flex-col gap-4">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="block focus-visible:outline-2 focus-visible:outline-electric-blue rounded-md"
                    >
                      <SecondaryProjectPreview project={project} />
                    </Link>

                    <div className="flex flex-col gap-1.5">
                      <h3 className="text-xl leading-7 font-semibold tracking-[-0.3px] text-light-on-surface dark:text-dark-on-surface">
                        {localize(project.title, language)}
                      </h3>
                      <p className="text-sm leading-[21px] text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                        {localize(project.shortDesc, language)}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded-md bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-outline dark:border-dark-outline font-mono text-[11px] font-medium tracking-[0.5px] text-light-on-surface-variant dark:text-dark-on-surface-variant"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <footer className="pt-3 border-t border-light-outline dark:border-dark-outline">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-[13px] font-medium text-electric-blue hover:underline"
                    >
                      <span>{t.projects.viewCaseStudy}</span>
                      <ArrowRight
                        className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </footer>
                </article>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
