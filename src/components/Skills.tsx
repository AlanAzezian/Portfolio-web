"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Database, Globe, Terminal } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import SpotlightCard from "@/components/SpotlightCard";

export default function Skills() {
  const { t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  const categories = [
    {
      title: t.stack.categories.frontend,
      icon: Globe,
      items: [
        "Next.js",
        "React",
        "TypeScript",
        "JavaScript",
        "Tailwind CSS",
        "HTML5 / CSS3",
        "Framer Motion",
        "GSAP",
      ],
    },
    {
      title: t.stack.categories.backend,
      icon: Database,
      items: [
        "Supabase",
        "PostgreSQL",
        "SQL Server",
        "SQLite",
        "C# / .NET",
        "Rust (Axum)",
        "APIs REST",
      ],
    },
    {
      title: t.stack.categories.tools,
      icon: Terminal,
      items: [
        "Git & GitHub",
        "Vercel",
        "Netlify",
        "Tauri",
        "Zod",
        "Visual Studio / VS Code",
      ],
    },
  ];

  return (
    <section
      id="stack"
      className="py-20 border-b border-light-outline dark:border-dark-outline"
    >
      <div className="max-w-6xl mx-auto px-6 flex flex-col gap-10">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.2, 0, 0, 1] }}
          className="flex flex-col gap-2"
        >
          <h2 className="text-[28px] leading-[34px] md:text-[36px] md:leading-[44px] font-semibold tracking-[-0.5px] md:tracking-[-0.7px] text-light-on-surface dark:text-dark-on-surface">
            {t.stack.title}
          </h2>
          <p className="text-[15px] leading-6 text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-2xl">
            {t.stack.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {categories.map((category, index) => (
            <motion.div
              key={category.title}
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
              <SpotlightCard className="h-full rounded-xl bg-light-surface-container dark:bg-dark-surface-container border border-light-outline dark:border-dark-outline hover:border-electric-blue/40 transition-colors duration-200">
                <article className="h-full p-6 flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl leading-7 font-semibold tracking-[-0.3px] text-light-on-surface dark:text-dark-on-surface">
                      {category.title}
                    </h3>
                    <category.icon
                      className="w-5 h-5 text-light-on-surface-variant dark:text-dark-on-surface-variant"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {category.items.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-lg bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-outline dark:border-dark-outline font-mono text-[11px] font-medium tracking-[0.5px] text-light-on-surface dark:text-dark-on-surface"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
