import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { buildWhatsAppUrl, getImageById } from "../config/site";
import { Lang, SiteCopy } from "../config/translations";
import { MughalDivider, SmartImage } from "./Ornaments";

interface ServicesSectionProps {
  lang: Lang;
  copy: SiteCopy["services"];
}

export function ServicesSection({ lang, copy }: ServicesSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="services"
      className="bg-[#F7EDE8] pb-20 pt-10 text-[#241B1E] md:pb-28 md:pt-14"
    >
      <MughalDivider tone="light" />

      <div className="mx-auto mt-14 max-w-[1360px] px-5 md:mt-20 md:px-8">
        {/* Editorial Section Header */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p
              className={`mb-3 text-xs font-semibold text-[#5A1428] ${
                lang === "ur" ? "font-urdu text-base" : "tracking-[0.2em]"
              }`}
            >
              {copy.kicker}
            </p>
            <h2
              className={`max-w-2xl text-balance font-semibold leading-[1.14] text-[#241B1E] ${
                lang === "ur"
                  ? "font-urdu leading-[1.7]"
                  : "font-display"
              }`}
              style={{ fontSize: "clamp(1.9rem, 3.4vw, 3rem)" }}
            >
              {copy.heading}
            </h2>
          </div>
          <p
            className={`lg:col-span-5 text-base leading-relaxed text-[#4A3A3F] ${
              lang === "ur" ? "font-urdu text-lg" : ""
            }`}
          >
            {copy.intro}
          </p>
        </div>

        {/* Asymmetrical Bento Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12">
          {copy.items.map((service, idx) => {
            const img = getImageById(service.imageId);
            return (
              <motion.article
                key={service.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: (idx % 3) * 0.08 }}
                className={`group relative flex min-h-[380px] flex-col justify-end overflow-hidden border border-[#5A1428]/20 bg-[#0E0B0D] md:min-h-[430px] ${service.spanClass}`}
              >
                <div className="absolute inset-0 overflow-hidden">
                  <SmartImage
                    src={img.src}
                    alt={lang === "ur" ? img.altUr : img.alt}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>

                {/* Measured Dark Scrim for High Contrast */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(14,11,13,0.12) 0%, rgba(14,11,13,0.58) 48%, rgba(14,11,13,0.94) 100%)",
                  }}
                />

                {/* Content Overlay */}
                <div className="relative z-10 flex flex-col p-6 md:p-8">
                  <div className="flex items-center gap-3 text-xs font-medium text-[#E3C98F]">
                    <span className="tabular-nums tracking-[0.18em]">
                      {service.number}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className={lang === "ur" ? "font-urdu text-sm" : "tracking-[0.06em]"}>
                      {service.subtitle}
                    </span>
                  </div>

                  <h3
                    className={`mt-2 font-semibold text-[#F7EDE8] ${
                      lang === "ur"
                        ? "font-urdu text-2xl"
                        : "font-display text-2xl md:text-3xl"
                    }`}
                  >
                    {service.title}
                  </h3>

                  <p
                    className={`mt-2.5 max-w-xl text-sm leading-relaxed text-[#F7EDE8]/85 transition-opacity duration-300 md:text-base ${
                      lang === "ur" ? "font-urdu text-base" : ""
                    }`}
                  >
                    {service.description}
                  </p>

                  <div className="mt-5">
                    <a
                      href={buildWhatsAppUrl(service.whatsappContext)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-2 border border-[#E3C98F]/60 bg-[#0E0B0D]/60 px-5 py-2 text-xs font-semibold tracking-[0.08em] text-[#E3C98F] backdrop-blur-sm transition-all duration-200 hover:border-[#E3C98F] hover:bg-[#E3C98F] hover:text-[#0E0B0D] whitespace-nowrap"
                    >
                      <span>{copy.bookLabel}</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0" />
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
