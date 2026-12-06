import { motion, useReducedMotion } from "motion/react";
import { Lang, SiteCopy } from "../config/translations";
import { JaliPattern } from "./Ornaments";

interface ProcessSectionProps {
  lang: Lang;
  copy: SiteCopy["process"];
}

export function ProcessSection({ lang, copy }: ProcessSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="process"
      className="relative overflow-hidden bg-gradient-to-b from-[#3E0D1C] via-[#5A1428] to-[#2B0913] py-20 text-[#F7EDE8] md:py-28"
    >
      <JaliPattern opacity={0.055} />

      <div className="relative z-10 mx-auto max-w-[1360px] px-5 md:px-8">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p
              className={`mb-3 text-xs font-semibold text-[#E3C98F] ${
                lang === "ur" ? "font-urdu text-base" : "tracking-[0.2em]"
              }`}
            >
              {copy.kicker}
            </p>
            <h2
              className={`max-w-2xl text-balance font-semibold leading-[1.15] text-[#F7EDE8] ${
                lang === "ur" ? "font-urdu leading-[1.7]" : "font-display"
              }`}
              style={{ fontSize: "clamp(1.9rem, 3.4vw, 3rem)" }}
            >
              {copy.heading}
            </h2>
          </div>
          <p
            className={`lg:col-span-5 text-base leading-relaxed text-[#F7EDE8]/85 ${
              lang === "ur" ? "font-urdu text-lg" : ""
            }`}
          >
            {copy.intro}
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {copy.steps.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="flex flex-col border border-[#E3C98F]/25 bg-[#0E0B0D]/35 p-7 backdrop-blur-sm"
            >
              <span className="font-display text-3xl font-semibold text-[#E3C98F] tabular-nums">
                {step.number}
              </span>
              <div
                aria-hidden="true"
                className="my-4 h-px w-12 bg-[#E3C98F]/45"
              />
              <h3
                className={`font-semibold text-[#F7EDE8] ${
                  lang === "ur"
                    ? "font-urdu text-2xl"
                    : "font-display text-2xl"
                }`}
              >
                {step.title}
              </h3>
              <p
                className={`mt-3 text-sm leading-relaxed text-[#F7EDE8]/82 ${
                  lang === "ur" ? "font-urdu text-base" : ""
                }`}
              >
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
