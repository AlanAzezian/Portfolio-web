"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

export default function About() {
  const { t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="sobre-mi"
      className="py-20 border-b border-light-outline dark:border-dark-outline"
    >
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
        {/* Left: Framed Profile Photo */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.2, 0, 0, 1] }}
          className="md:col-span-4"
        >
          <div className="rounded-2xl bg-light-surface-container dark:bg-dark-surface-container border border-light-outline dark:border-dark-outline p-3">
            <div className="relative w-full aspect-square overflow-hidden rounded-xl bg-light-surface-elevated dark:bg-dark-surface-elevated">
              <Image
                src="/profile.jpg"
                alt={t.about.photoAlt}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover"
              />
            </div>
          </div>
        </motion.div>

        {/* Right: Concise Grounded Bio */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 0.4,
            delay: prefersReducedMotion ? 0 : 0.08,
            ease: [0.2, 0, 0, 1],
          }}
          className="md:col-span-8 flex flex-col gap-5"
        >
          <h2 className="text-[28px] leading-[34px] md:text-[36px] md:leading-[44px] font-semibold tracking-[-0.5px] md:tracking-[-0.7px] text-light-on-surface dark:text-dark-on-surface">
            {t.about.title}
          </h2>
          <p className="text-base leading-[26px] text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose text-pretty">
            {t.about.p1}
          </p>
          <p className="text-[15px] leading-6 text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose text-pretty">
            {t.about.p2}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
