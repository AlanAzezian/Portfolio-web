"use client";

import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Smartphone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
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
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div className="rounded-md bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline p-3 flex flex-col gap-2.5">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] font-medium tracking-[0.5px] text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
          {project.domainLabel}
        </span>
        <span className="w-1.5 h-1.5 rounded-full bg-electric-blue shrink-0" />
      </div>

      {project.slug === "app-peliculas" ? (
        <div className="grid grid-cols-3 gap-1.5">
          <div className="h-12 rounded-md bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-outline dark:border-dark-outline" />
          <div className="h-12 rounded-md bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-outline dark:border-dark-outline" />
          <div className="h-12 rounded-md bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-outline dark:border-dark-outline" />
        </div>
      ) : (
        <div className="rounded-md bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-outline dark:border-dark-outline p-3 flex flex-col gap-1.5">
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
  const featured = getFeaturedProject();
  const secondaryProjects = getSecondaryProjects();

  return (
    <section
      id="proyectos"
      className="py-20 border-b border-light-outline dark:border-dark-outline"
    >
      <div className="max-w-6xl mx-auto px-6 flex flex-col gap-10">
        {/* Section Heading */}
        <div className="flex flex-col gap-2">
          <h2 className="text-[28px] leading-[34px] md:text-[36px] md:leading-[44px] font-semibold tracking-[-0.5px] md:tracking-[-0.7px] text-light-on-surface dark:text-dark-on-surface">
            {t.projects.title}
          </h2>
          <p className="text-[15px] leading-6 text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-2xl">
            {t.projects.subtitle}
          </p>
        </div>

        {/* Featured Project — Perfumar */}
        <motion.article
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.4, ease: [0.2, 0, 0, 1] }}
          className="rounded-2xl bg-light-surface-container dark:bg-dark-surface-container border border-light-outline dark:border-dark-outline p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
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
              </Link>

              {featured.liveUrl ? (
                <a
                  href={featured.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface text-[13px] font-medium hover:border-light-outline-variant dark:hover:border-dark-outline-variant transition-colors duration-150"
                >
                  <span>{t.projects.visitSite}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              ) : (
                <span
                  title="TODO: Agregar liveUrl en src/data/projects.ts"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-light-surface-elevated/60 dark:bg-dark-surface-elevated/60 border border-dashed border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant text-[13px] font-medium cursor-not-allowed"
                >
                  <span>{t.projects.livePending}</span>
                </span>
              )}
            </div>
          </div>

          {/* Right Column: Framed Browser Preview (or Real Screenshot if provided) */}
          <div className="lg:col-span-7 relative">
            <div className="rounded-xl bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline p-3 md:p-4">
              {featured.coverImage ? (
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-md border border-light-outline dark:border-dark-outline">
                  <Image
                    src={featured.coverImage}
                    alt={localize(featured.title, language)}
                    fill
                    className="object-cover"
                  />
                </div>
              ) : (
                <div className="rounded-md border border-light-outline dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container overflow-hidden">
                  {/* Browser Top Bar */}
                  <div className="px-3 py-2 border-b border-light-outline dark:border-dark-outline flex items-center justify-between bg-light-surface-elevated dark:bg-dark-surface-elevated">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-light-outline-variant dark:bg-dark-outline-variant" />
                      <span className="w-2 h-2 rounded-full bg-light-outline-variant dark:bg-dark-outline-variant" />
                      <span className="w-2 h-2 rounded-full bg-light-outline-variant dark:bg-dark-outline-variant" />
                    </div>
                    <div className="px-3 py-0.5 rounded bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline font-mono text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {featured.domainLabel}
                    </div>
                    <span className="w-8" />
                  </div>

                  {/* Storefront Wireframe Preview */}
                  <div className="p-4 md:p-5 flex flex-col gap-4">
                    <div className="flex items-center justify-between border-b border-light-outline dark:border-dark-outline pb-3">
                      <span className="text-[13px] font-semibold tracking-wider text-light-on-surface dark:text-dark-on-surface">
                        PERFUMAR
                      </span>
                      <div className="flex items-center gap-3 font-mono text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        <span>{language === "es" ? "Catálogo" : "Catalog"}</span>
                        <span>{language === "es" ? "Notas" : "Notes"}</span>
                        <span className="px-2 py-0.5 rounded bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container">
                          {language === "es" ? "Bolsa (2)" : "Bag (2)"}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-12 gap-3 items-stretch">
                      <div className="col-span-7 rounded-md bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-outline dark:border-dark-outline p-3 flex flex-col justify-between gap-3">
                        <div className="flex flex-col gap-1">
                          <span className="font-mono text-[11px] text-electric-blue">
                            {language === "es" ? "COLECCIÓN 2026" : "2026 COLLECTION"}
                          </span>
                          <span className="text-[15px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                            {language === "es" ? "Esencias de Autor" : "Artisanal Scents"}
                          </span>
                          <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                            {language === "es"
                              ? "Bergamota, cedro y ámbar gris."
                              : "Bergamot, cedarwood & ambergris."}
                          </span>
                        </div>
                        <span className="inline-flex w-fit px-2.5 py-1 rounded bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-mono text-[11px]">
                          {language === "es" ? "Explorar catálogo" : "Browse catalog"}
                        </span>
                      </div>

                      <div className="col-span-5 flex flex-col gap-2">
                        <div className="flex-1 rounded-md bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-outline dark:border-dark-outline p-2.5 flex items-center justify-between gap-2">
                          <div className="flex flex-col">
                            <span className="text-xs font-medium text-light-on-surface dark:text-dark-on-surface">
                              Noir Oud
                            </span>
                            <span className="font-mono text-[10px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                              50 ml · EDP
                            </span>
                          </div>
                          <span className="font-mono text-[11px] text-electric-blue tabular-nums">
                            $68.900
                          </span>
                        </div>
                        <div className="flex-1 rounded-md bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-outline dark:border-dark-outline p-2.5 flex items-center justify-between gap-2">
                          <div className="flex flex-col">
                            <span className="text-xs font-medium text-light-on-surface dark:text-dark-on-surface">
                              Vetiver Sol
                            </span>
                            <span className="font-mono text-[10px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                              100 ml · EDT
                            </span>
                          </div>
                          <span className="font-mono text-[11px] text-electric-blue tabular-nums">
                            $54.500
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Bottom Mobile Strip */}
              {featured.highlightMetric && (
                <div className="hidden sm:flex mt-3 items-center justify-between gap-3 px-3 py-2 rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-light-outline dark:border-dark-outline">
                  <div className="flex items-center gap-2.5">
                    <Smartphone className="w-4 h-4 text-electric-blue" aria-hidden="true" />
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
        </motion.article>

        {/* Secondary Projects Grid (3 equal columns) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {secondaryProjects.map((project, index) => (
            <motion.article
              key={project.slug}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.35, delay: index * 0.06, ease: [0.2, 0, 0, 1] }}
              className="h-full rounded-xl bg-light-surface-container dark:bg-dark-surface-container border border-light-outline dark:border-dark-outline p-5 flex flex-col justify-between gap-5 hover:border-light-outline-variant dark:hover:border-dark-outline-variant transition-colors duration-150"
            >
              <div className="flex flex-col gap-4">
                <SecondaryProjectPreview project={project} />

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
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </footer>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
