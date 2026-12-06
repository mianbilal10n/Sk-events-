import { motion, useReducedMotion } from "motion/react";
import { Lang, SiteCopy } from "../config/translations";

interface TrustStripProps {
  lang: Lang;
  copy: SiteCopy["trustStrip"];
}

export function TrustStrip({ lang, copy }: TrustStripProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="trust"
      aria-label="Key service commitments"
      className="border-b border-[#5A1428]/15 bg-[#F7EDE8] text-[#241B1E]"
    >
      <div className="mx-auto max-w-[1360px] px-5 py-12 md:px-8 md:py-16">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-[#5A1428]/15 rtl:lg:divide-x-reverse">
          {copy.pillars.map((pillar, idx) => (
            <motion.div
              key={pillar.title}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="lg:px-7 first:lg:ps-0 last:lg:pe-0"
            >
              <p className="mb-1.5 text-xs font-semibold tracking-[0.16em] text-[#5A1428] tabular-nums">
                0{idx + 1}
              </p>
              <h2
                className={`font-semibold text-[#241B1E] ${
                  lang === "ur" ? "font-urdu text-xl" : "font-display text-xl"
                }`}
              >
                {pillar.title}
              </h2>
              <p
                className={`mt-2 text-sm leading-relaxed text-[#4A3A3F] ${
                  lang === "ur" ? "font-urdu text-base" : ""
                }`}
              >
                {pillar.detail}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Editable Placeholder Metrics Row (No invented counts) */}
        <div className="mt-10 border-t border-[#5A1428]/15 pt-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <p
              className={`text-xs font-medium tracking-[0.14em] text-[#5A1428]/80 ${
                lang === "ur" ? "font-urdu text-sm tracking-normal" : ""
              }`}
            >
              {copy.editableMetricsHeading}
            </p>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-10">
              {copy.editableMetrics.map((metric, idx) => (
                <motion.div
                  key={metric.label}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.45, delay: 0.1 + idx * 0.08 }}
                  className="flex flex-col"
                >
                  <span className="font-display text-xl font-semibold text-[#5A1428] tabular-nums md:text-2xl">
                    {metric.valuePlaceholder}
                  </span>
                  <span
                    className={`mt-1 text-xs text-[#4A3A3F] ${
                      lang === "ur" ? "font-urdu text-sm" : ""
                    }`}
                  >
                    {metric.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
