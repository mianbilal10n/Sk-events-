import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Check } from "lucide-react";
import { buildWhatsAppUrl } from "../config/site";
import { Lang, SiteCopy } from "../config/translations";
import { MagneticAnchor, MughalDivider } from "./Ornaments";

interface PackagesSectionProps {
  lang: Lang;
  copy: SiteCopy["packages"];
}

export function PackagesSection({ lang, copy }: PackagesSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="packages"
      className="bg-[#F7EDE8] py-20 text-[#241B1E] md:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p
            className={`mb-3 text-xs font-semibold text-[#5A1428] ${
              lang === "ur" ? "font-urdu text-base" : "tracking-[0.2em]"
            }`}
          >
            {copy.kicker}
          </p>
          <h2
            className={`text-balance font-semibold leading-[1.15] text-[#241B1E] ${
              lang === "ur" ? "font-urdu leading-[1.7]" : "font-display"
            }`}
            style={{ fontSize: "clamp(1.9rem, 3.4vw, 3rem)" }}
          >
            {copy.heading}
          </h2>
          <p
            className={`mt-4 text-base leading-relaxed text-[#4A3A3F] ${
              lang === "ur" ? "font-urdu text-lg" : ""
            }`}
          >
            {copy.intro}
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 items-stretch gap-7 lg:grid-cols-3">
          {copy.items.map((tier, idx) => {
            const isHighlighted = Boolean(tier.highlighted);
            return (
              <motion.article
                key={tier.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`relative flex flex-col justify-between p-7 md:p-9 ${
                  isHighlighted
                    ? "border border-[#E3C98F]/60 bg-[#5A1428] text-[#F7EDE8] shadow-[0_24px_60px_rgba(90,20,40,0.28)] lg:-my-3 lg:py-12"
                    : "border border-[#5A1428]/20 bg-white/65 text-[#241B1E]"
                }`}
              >
                <div>
                  <div className="flex min-h-[24px] items-center justify-between gap-2">
                    <span
                      className={`text-xs font-semibold tracking-[0.18em] tabular-nums ${
                        isHighlighted ? "text-[#E3C98F]" : "text-[#5A1428]/80"
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    {isHighlighted && (
                      <span
                        className={`text-xs font-semibold text-[#E3C98F] ${
                          lang === "ur" ? "font-urdu text-sm" : "tracking-[0.12em]"
                        }`}
                      >
                        {copy.recommendedTag}
                      </span>
                    )}
                  </div>

                  <h3
                    className={`mt-4 font-semibold ${
                      lang === "ur"
                        ? "font-urdu text-3xl"
                        : "font-display text-3xl"
                    }`}
                  >
                    {tier.name}
                  </h3>

                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      isHighlighted ? "text-[#F7EDE8]/85" : "text-[#4A3A3F]"
                    } ${lang === "ur" ? "font-urdu text-base" : ""}`}
                  >
                    {tier.subtitle}
                  </p>

                  <div
                    className={`my-6 border-y py-4 ${
                      isHighlighted
                        ? "border-[#E3C98F]/25"
                        : "border-[#5A1428]/15"
                    }`}
                  >
                    <p
                      className={`font-display text-lg font-medium ${
                        isHighlighted ? "text-[#E3C98F]" : "text-[#5A1428]"
                      }`}
                    >
                      {tier.priceLabel}
                    </p>
                  </div>

                  <ul className="space-y-3.5">
                    {tier.features.map((feat) => (
                      <li
                        key={feat}
                        className={`flex items-start gap-3 text-sm leading-relaxed ${
                          isHighlighted ? "text-[#F7EDE8]/90" : "text-[#241B1E]/90"
                        } ${lang === "ur" ? "font-urdu text-base" : ""}`}
                      >
                        <Check
                          aria-hidden="true"
                          className={`mt-1 h-4 w-4 shrink-0 ${
                            isHighlighted ? "text-[#E3C98F]" : "text-[#5A1428]"
                          }`}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-9">
                  <MagneticAnchor
                    href={buildWhatsAppUrl(tier.whatsappContext)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex min-h-[46px] w-full items-center justify-center gap-2 px-6 py-3 text-xs font-semibold tracking-[0.08em] transition-all whitespace-nowrap ${
                      isHighlighted
                        ? "champagne-gradient text-[#0E0B0D] hover:opacity-95"
                        : "border border-[#5A1428] bg-[#5A1428] text-[#F7EDE8] hover:bg-[#3B0C1A]"
                    }`}
                  >
                    <span>{copy.ctaLabel}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" />
                  </MagneticAnchor>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <div className="mt-20">
        <MughalDivider tone="light" />
      </div>
    </section>
  );
}
