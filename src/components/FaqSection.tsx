import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Minus, Plus } from "lucide-react";
import { Lang, SiteCopy } from "../config/translations";

interface FaqSectionProps {
  lang: Lang;
  copy: SiteCopy["faq"];
}

export function FaqSection({ lang, copy }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string>(copy.items[0].id);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="faq"
      className="bg-[#0E0B0D] py-20 text-[#F7EDE8] md:py-28"
    >
      <div className="mx-auto max-w-[1160px] px-5 md:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p
              className={`mb-3 text-xs font-semibold text-[#E3C98F] ${
                lang === "ur" ? "font-urdu text-base" : "tracking-[0.2em]"
              }`}
            >
              {copy.kicker}
            </p>
            <h2
              className={`font-semibold leading-[1.15] text-[#F7EDE8] ${
                lang === "ur" ? "font-urdu leading-[1.7]" : "font-display"
              }`}
              style={{ fontSize: "clamp(1.85rem, 3.2vw, 2.85rem)" }}
            >
              {copy.heading}
            </h2>
            <p
              className={`mt-4 text-base leading-relaxed text-[#F7EDE8]/78 ${
                lang === "ur" ? "font-urdu text-lg" : ""
              }`}
            >
              {copy.intro}
            </p>
          </div>

          <div className="divide-y divide-[#E3C98F]/20 border-y border-[#E3C98F]/20 lg:col-span-7">
            {copy.items.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? "" : item.id)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-start transition-colors hover:text-[#E3C98F] cursor-pointer"
                  >
                    <span
                      className={`font-medium text-[#F7EDE8] ${
                        lang === "ur"
                          ? "font-urdu text-lg"
                          : "font-display text-lg md:text-xl"
                      }`}
                    >
                      {item.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[#E3C98F]/35 text-[#E3C98F]"
                    >
                      {isOpen ? (
                        <Minus className="h-4 w-4" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={
                          shouldReduceMotion ? false : { opacity: 0, height: 0 }
                        }
                        animate={{ opacity: 1, height: "auto" }}
                        exit={
                          shouldReduceMotion
                            ? undefined
                            : { opacity: 0, height: 0 }
                        }
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p
                          className={`pb-6 text-sm leading-relaxed text-[#F7EDE8]/80 md:text-base ${
                            lang === "ur" ? "font-urdu text-base" : ""
                          }`}
                        >
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
