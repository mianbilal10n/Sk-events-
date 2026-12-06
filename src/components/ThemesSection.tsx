import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { buildWhatsAppUrl, getImageById } from "../config/site";
import { Lang, SiteCopy, ThemeItem } from "../config/translations";
import { JaliPattern, MagneticAnchor, SmartImage } from "./Ornaments";

interface ThemesSectionProps {
  lang: Lang;
  copy: SiteCopy["themes"];
}

function ThemeDetailCard({
  theme,
  lang,
  copy,
}: {
  theme: ThemeItem;
  lang: Lang;
  copy: SiteCopy["themes"];
}) {
  const img = getImageById(theme.imageId);

  return (
    <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
      {/* Arch-Masked Theme Visual */}
      <div className="lg:col-span-6">
        <div className="mughal-arch-mask relative h-[360px] w-full overflow-hidden border border-[#E3C98F]/35 bg-[#191216] sm:h-[440px] lg:h-[520px]">
          <SmartImage
            src={img.src}
            alt={lang === "ur" ? img.altUr : img.alt}
            className="h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E0B0D]/75 via-transparent to-transparent"
          />
          <div className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-4">
            <div>
              <p dir="rtl" className="font-urdu text-lg text-[#E3C98F]">
                {theme.urduName}
              </p>
              <p
                className={`text-sm text-[#F7EDE8]/90 ${
                  lang === "ur" ? "font-urdu text-base" : ""
                }`}
              >
                {theme.mood}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Editorial Theme Narrative */}
      <div className="flex flex-col justify-center lg:col-span-6">
        <p
          className={`text-xs font-medium text-[#E3C98F] ${
            lang === "ur" ? "font-urdu text-base" : "tracking-[0.18em]"
          }`}
        >
          {theme.mood}
        </p>

        <h3
          className={`mt-2 font-semibold text-[#F7EDE8] ${
            lang === "ur"
              ? "font-urdu text-3xl leading-[1.6]"
              : "font-display text-3xl md:text-4xl"
          }`}
        >
          {theme.name}
        </h3>

        <p
          className={`mt-4 text-base leading-relaxed text-[#F7EDE8]/82 md:text-lg ${
            lang === "ur" ? "font-urdu text-lg" : ""
          }`}
        >
          {theme.description}
        </p>

        {/* Palette Swatches */}
        <div className="mt-7 border-t border-[#E3C98F]/20 pt-6">
          <p
            className={`mb-3 text-xs font-medium text-[#E3C98F]/90 ${
              lang === "ur" ? "font-urdu text-sm" : "tracking-[0.14em]"
            }`}
          >
            {copy.paletteLabel}
          </p>
          <div className="flex flex-wrap gap-5">
            {theme.palette.map((swatch) => (
              <div key={swatch.label} className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="h-5 w-5 border border-[#E3C98F]/40"
                  style={{ backgroundColor: swatch.hex }}
                />
                <span
                  className={`text-xs text-[#F7EDE8]/85 ${
                    lang === "ur" ? "font-urdu text-sm" : ""
                  }`}
                >
                  {swatch.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Signature Elements */}
        <div className="mt-7 border-t border-[#E3C98F]/20 pt-6">
          <p
            className={`mb-3 text-xs font-medium text-[#E3C98F]/90 ${
              lang === "ur" ? "font-urdu text-sm" : "tracking-[0.14em]"
            }`}
          >
            {copy.elementsLabel}
          </p>
          <ul className="space-y-2.5">
            {theme.signatureElements.map((item) => (
              <li
                key={item}
                className={`flex items-start gap-3 text-sm text-[#F7EDE8]/85 ${
                  lang === "ur" ? "font-urdu text-base" : ""
                }`}
              >
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#E3C98F]"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8">
          <MagneticAnchor
            href={buildWhatsAppUrl(theme.whatsappContext)}
            target="_blank"
            rel="noopener noreferrer"
            className="champagne-gradient inline-flex min-h-[46px] items-center gap-2 px-7 py-3 text-sm font-semibold tracking-[0.05em] text-[#0E0B0D] transition-opacity hover:opacity-95 whitespace-nowrap"
          >
            <span>{copy.inquireCta}</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" />
          </MagneticAnchor>
        </div>
      </div>
    </div>
  );
}

export function ThemesSection({ lang, copy }: ThemesSectionProps) {
  const [activeId, setActiveId] = useState(copy.items[0].id);
  const shouldReduceMotion = useReducedMotion();

  const activeTheme =
    copy.items.find((item) => item.id === activeId) ?? copy.items[0];

  return (
    <section
      id="themes"
      className="relative overflow-hidden bg-[#0E0B0D] py-20 text-[#F7EDE8] md:py-28"
    >
      <JaliPattern opacity={0.04} />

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
            className={`lg:col-span-5 text-base leading-relaxed text-[#F7EDE8]/80 ${
              lang === "ur" ? "font-urdu text-lg" : ""
            }`}
          >
            {copy.intro}
          </p>
        </div>

        {/* Desktop Tabbed Gallery (md and up) */}
        <div className="mt-12 hidden md:block">
          <div
            role="tablist"
            aria-label="Signature decor themes"
            className="mb-10 grid grid-cols-4 border-b border-[#E3C98F]/20"
          >
            {copy.items.map((theme) => {
              const isSelected = theme.id === activeTheme.id;
              return (
                <button
                  key={theme.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(theme.id)}
                  className={`relative flex flex-col items-start gap-1 px-4 py-4 text-start transition-colors cursor-pointer ${
                    isSelected
                      ? "text-[#E3C98F]"
                      : "text-[#F7EDE8]/65 hover:text-[#F7EDE8]"
                  }`}
                >
                  <span
                    className={`font-semibold ${
                      lang === "ur"
                        ? "font-urdu text-lg"
                        : "font-display text-xl"
                    }`}
                  >
                    {theme.name}
                  </span>
                  <span dir="rtl" className="font-urdu text-xs opacity-80">
                    {theme.urduName}
                  </span>
                  {isSelected && (
                    <motion.span
                      layoutId="activeThemeUnderline"
                      className="absolute inset-x-0 bottom-0 h-0.5 bg-[#E3C98F]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTheme.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
            >
              <ThemeDetailCard theme={activeTheme} lang={lang} copy={copy} />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Mobile Stacked List (< md) */}
        <div className="mt-10 space-y-14 md:hidden">
          {copy.items.map((theme) => (
            <div
              key={theme.id}
              className="border-t border-[#E3C98F]/20 pt-10 first:border-t-0 first:pt-0"
            >
              <ThemeDetailCard theme={theme} lang={lang} copy={copy} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
