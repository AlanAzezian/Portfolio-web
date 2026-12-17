"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Download, Mail } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const CONTACT_EMAIL = "agazezian@gmail.com";

export default function Contact() {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback if clipboard API is unavailable
      setCopied(false);
    }
  };

  return (
    <section id="contacto" className="py-20">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.4, ease: [0.2, 0, 0, 1] }}
          className="rounded-2xl bg-light-surface-container dark:bg-dark-surface-container border border-light-outline dark:border-dark-outline p-8 md:p-12 flex flex-col items-start gap-6"
        >
          <div className="flex flex-col gap-2 max-w-2xl">
            <h2 className="text-[28px] leading-[34px] md:text-[36px] md:leading-[44px] font-semibold tracking-[-0.5px] md:tracking-[-0.7px] text-light-on-surface dark:text-dark-on-surface text-balance">
              {t.contact.title}
            </h2>
            <p className="text-[15px] leading-6 text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {t.contact.subtitle}
            </p>
          </div>

          {/* Email + Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 w-full">
            <div className="inline-flex items-center px-4 py-2.5 rounded-lg bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline font-mono text-sm text-light-on-surface dark:text-dark-on-surface select-all">
              {CONTACT_EMAIL}
            </div>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface text-[13px] font-medium hover:border-light-outline-variant dark:hover:border-dark-outline-variant focus-visible:outline-2 focus-visible:outline-electric-blue transition-colors duration-150 cursor-pointer"
            >
              {copied ? (
                <Check className="w-4 h-4 text-availability-green" aria-hidden="true" />
              ) : (
                <Copy className="w-4 h-4" aria-hidden="true" />
              )}
              <span>{copied ? t.contact.emailCopied : t.contact.copyEmail}</span>
            </button>

            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-[13px] font-medium hover:opacity-90 focus-visible:outline-2 focus-visible:outline-electric-blue transition-opacity duration-150"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>{t.contact.sendEmail}</span>
            </a>
          </div>

          {/* Secondary Links Row */}
          <div className="flex flex-wrap items-center gap-6 pt-4 border-t border-light-outline dark:border-dark-outline w-full">
            <a
              href="https://www.linkedin.com/in/alan-azezian"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[13px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-150"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            <a
              href="https://github.com/AlanAzezian"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[13px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-150"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            {/* TODO: Subir tu archivo PDF real a public/cv-alan-azezian.pdf */}
            <a
              href="/cv-alan-azezian.pdf"
              download="CV-Alan-Azezian.pdf"
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-150"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.contact.downloadCv}</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
