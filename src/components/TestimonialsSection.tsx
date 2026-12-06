import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Lang, SiteCopy } from "../config/translations";

interface TestimonialsSectionProps {
  lang: Lang;
  copy: SiteCopy["testimonials"];
}

export function TestimonialsSection({ lang, copy }: TestimonialsSectionProps) {
  const [index, setIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const current = copy.slots[index] ?? copy.slots[0];

  const prev = () =>
    setIndex((i) => (i - 1 + copy.slots.length) % copy.slots.length);
  const next = () => setIndex((i) => (i + 1) % copy.slots.length);

  return (
    <section
      id="testimonials"
      className="bg-[#F7EDE8] py-20 text-[#241B1E] md:py-28"
    >
      <div className="mx-auto max-w-[1160px] px-5 md:px-8">
        <div className="flex flex-col items-start justify-between gap-6 border-b border-[#5A1428]/15 pb-8 md:flex-row md:items-end">
          <div>
            <p
              className={`mb-3 text-xs font-semibold text-[#5A1428] ${
                lang === "ur" ? "font-urdu text-base" : "tracking-[0.2em]"
              }`}
            >
              {copy.kicker}
            </p>
            <h2
              className={`font-semibold leading-[1.15] text-[#241B1E] ${
                lang === "ur" ? "font-urdu leading-[1.7]" : "font-display"
              }`}
              style={{ fontSize: "clamp(1.85rem, 3.2vw, 2.8rem)" }}
            >
              {copy.heading}
            </h2>
            <p
              className={`mt-2 text-sm text-[#4A3A3F] ${
                lang === "ur" ? "font-urdu text-base" : ""
              }`}
            >
              {copy.intro}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={prev}
              aria-label={copy.prevLabel}
              className="inline-flex h-11 w-11 items-center justify-center border border-[#5A1428]/30 text-[#5A1428] transition-colors hover:bg-[#5A1428] hover:text-[#F7EDE8] cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <span className="min-w-[48px] text-center text-xs font-medium text-[#5A1428] tabular-nums">
              {index + 1} / {copy.slots.length}
            </span>
            <button
              type="button"
              onClick={next}
              aria-label={copy.nextLabel}
              className="inline-flex h-11 w-11 items-center justify-center border border-[#5A1428]/30 text-[#5A1428] transition-colors hover:bg-[#5A1428] hover:text-[#F7EDE8] cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="mt-10 min-h-[210px]">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={current.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="border border-[#5A1428]/15 bg-white/70 p-8 md:p-12"
            >
              <Quote
                aria-hidden="true"
                className="mb-5 h-7 w-7 text-[#C98B7B]"
              />
              <p
                className={`text-xl leading-relaxed text-[#241B1E] md:text-2xl ${
                  lang === "ur" ? "font-urdu leading-[2]" : "font-display italic"
                }`}
              >
                {current.quote}
              </p>
              <footer className="mt-7 flex flex-wrap items-center gap-2 text-sm text-[#4A3A3F]">
                <span className="font-semibold text-[#5A1428]">
                  {current.clientName}
                </span>
                <span aria-hidden="true">·</span>
                <span>{current.eventContext}</span>
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
