"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

export default function Timeline() {
  const { t } = useLanguage();

  return (
    <section
      id="experiencia"
      className="py-20 border-b border-light-outline dark:border-dark-outline"
    >
      <div className="max-w-6xl mx-auto px-6 flex flex-col gap-10">
        <div className="flex flex-col gap-2">
          <h2 className="text-[28px] leading-[34px] md:text-[36px] md:leading-[44px] font-semibold tracking-[-0.5px] md:tracking-[-0.7px] text-light-on-surface dark:text-dark-on-surface">
            {t.experience.title}
          </h2>
          <p className="text-[15px] leading-6 text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-2xl">
            {t.experience.subtitle}
          </p>
        </div>

        <div className="flex flex-col gap-6">
          {t.experience.items.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.35, delay: index * 0.08, ease: [0.2, 0, 0, 1] }}
              className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
            >
              <div className="md:col-span-3 pt-1">
                <span
                  className={`font-mono text-xs font-medium tabular-nums ${
                    item.active
                      ? "text-electric-blue"
                      : "text-light-on-surface-variant dark:text-dark-on-surface-variant"
                  }`}
                >
                  {item.period}
                </span>
              </div>

              <div className="md:col-span-9 relative pl-6 border-l border-light-outline dark:border-dark-outline">
                <span
                  aria-hidden="true"
                  className={`absolute -left-[5.5px] top-2 w-2.5 h-2.5 rounded-full ring-4 ring-light-surface dark:ring-dark-surface ${
                    item.active
                      ? "bg-electric-blue"
                      : "bg-light-outline-variant dark:bg-dark-outline-variant"
                  }`}
                />
                <article className="rounded-xl bg-light-surface-container dark:bg-dark-surface-container border border-light-outline dark:border-dark-outline p-6 flex flex-col gap-2">
                  <h3 className="text-xl leading-7 font-semibold tracking-[-0.3px] text-light-on-surface dark:text-dark-on-surface">
                    {item.title}
                  </h3>
                  <p className="text-[15px] leading-6 text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                    {item.description}
                  </p>
                </article>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
