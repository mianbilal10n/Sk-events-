import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { buildWhatsAppUrl, SITE_IMAGES, SiteImageAsset } from "../config/site";
import { Lang, SiteCopy } from "../config/translations";
import { SmartImage } from "./Ornaments";

interface PortfolioSectionProps {
  lang: Lang;
  copy: SiteCopy["portfolio"];
}

type CategoryFilter = "All" | SiteImageAsset["category"];

export function PortfolioSection({ lang, copy }: PortfolioSectionProps) {
  const [selectedFilter, setSelectedFilter] = useState<CategoryFilter>("All");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const filteredItems =
    selectedFilter === "All"
      ? SITE_IMAGES
      : SITE_IMAGES.filter((item) => item.category === selectedFilter);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIdx((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIdx, filteredItems.length]);

  const activeItem =
    lightboxIdx !== null ? filteredItems[lightboxIdx] ?? null : null;

  return (
    <section
      id="portfolio"
      className="bg-[#0E0B0D] py-20 text-[#F7EDE8] md:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 md:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p
              className={`mb-3 text-xs font-semibold text-[#E3C98F] ${
                lang === "ur" ? "font-urdu text-base" : "tracking-[0.2em]"
              }`}
            >
              {copy.kicker}
            </p>
            <h2
              className={`text-balance font-semibold leading-[1.15] text-[#F7EDE8] ${
                lang === "ur" ? "font-urdu leading-[1.7]" : "font-display"
              }`}
              style={{ fontSize: "clamp(1.9rem, 3.4vw, 3rem)" }}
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

          {/* Interactive Filter Tabs */}
          <div
            role="group"
            aria-label="Filter portfolio by event category"
            className="flex flex-wrap items-center gap-2 border border-[#E3C98F]/20 bg-[#171215] p-1.5"
          >
            <button
              type="button"
              onClick={() => {
                setSelectedFilter("All");
                setLightboxIdx(null);
              }}
              className={`min-h-[40px] px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                selectedFilter === "All"
                  ? "bg-[#E3C98F] text-[#0E0B0D]"
                  : "text-[#F7EDE8]/80 hover:text-[#E3C98F]"
              }`}
            >
              {copy.allFilter}
            </button>
            {copy.categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedFilter(cat);
                  setLightboxIdx(null);
                }}
                className={`min-h-[40px] px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  selectedFilter === cat
                    ? "bg-[#E3C98F] text-[#0E0B0D]"
                    : "text-[#F7EDE8]/80 hover:text-[#E3C98F]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry Gallery Grid */}
        <div className="mt-12 columns-1 gap-6 space-y-6 md:columns-2 lg:columns-3">
          {filteredItems.map((item, idx) => {
            const tall = idx % 3 === 1 || item.id === "fairy-light-tunnel";
            return (
              <motion.figure
                key={item.id}
                layout={!shouldReduceMotion}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45 }}
                className="group relative break-inside-avoid overflow-hidden border border-[#E3C98F]/20 bg-[#171215]"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  aria-label={`Inspect ${item.title}`}
                  className="block w-full text-start cursor-pointer"
                >
                  <div
                    className={`relative w-full overflow-hidden ${
                      tall ? "aspect-[3/4]" : "aspect-[4/3]"
                    }`}
                  >
                    <SmartImage
                      src={item.src}
                      alt={lang === "ur" ? item.altUr : item.alt}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E0B0D]/88 via-[#0E0B0D]/20 to-transparent opacity-85 transition-opacity group-hover:opacity-100"
                    />
                  </div>

                  <figcaption className="absolute inset-x-0 bottom-0 p-5">
                    <div className="flex items-center gap-2 text-xs font-medium text-[#E3C98F]">
                      <span>{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className={lang === "ur" ? "font-urdu text-xs" : ""}>
                        {lang === "ur" ? item.venueUr : item.venue}
                      </span>
                    </div>
                    <p
                      className={`mt-1.5 font-semibold text-[#F7EDE8] ${
                        lang === "ur"
                          ? "font-urdu text-lg"
                          : "font-display text-xl"
                      }`}
                    >
                      {lang === "ur" ? item.titleUr : item.title}
                    </p>
                  </figcaption>
                </button>
              </motion.figure>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeItem && lightboxIdx !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={lang === "ur" ? activeItem.titleUr : activeItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0E0B0D]/92 p-4 backdrop-blur-md md:p-8"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden border border-[#E3C98F]/35 bg-[#151013]"
            >
              <div className="flex items-center justify-between border-b border-[#E3C98F]/20 px-5 py-3.5">
                <div className="flex items-center gap-2 text-xs text-[#E3C98F]">
                  <span>{activeItem.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {lang === "ur" ? activeItem.venueUr : activeItem.venue}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxIdx(null)}
                  aria-label={copy.closeLightbox}
                  className="inline-flex h-10 w-10 items-center justify-center border border-[#E3C98F]/30 text-[#F7EDE8] transition-colors hover:border-[#E3C98F] hover:text-[#E3C98F] cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="relative flex-1 overflow-hidden bg-[#0E0B0D]">
                <SmartImage
                  src={activeItem.src}
                  alt={lang === "ur" ? activeItem.altUr : activeItem.alt}
                  lazy={false}
                  className="max-h-[65vh] w-full object-contain"
                />

                {filteredItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIdx(
                          (lightboxIdx - 1 + filteredItems.length) %
                            filteredItems.length
                        )
                      }
                      aria-label={copy.prevImage}
                      className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-[#E3C98F]/40 bg-[#0E0B0D]/80 text-[#F7EDE8] transition-colors hover:border-[#E3C98F] hover:text-[#E3C98F] cursor-pointer"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIdx((lightboxIdx + 1) % filteredItems.length)
                      }
                      aria-label={copy.nextImage}
                      className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-[#E3C98F]/40 bg-[#0E0B0D]/80 text-[#F7EDE8] transition-colors hover:border-[#E3C98F] hover:text-[#E3C98F] cursor-pointer"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="flex flex-col justify-between gap-4 border-t border-[#E3C98F]/20 px-6 py-4 sm:flex-row sm:items-center">
                <h3
                  className={`font-semibold text-[#F7EDE8] ${
                    lang === "ur" ? "font-urdu text-xl" : "font-display text-xl"
                  }`}
                >
                  {lang === "ur" ? activeItem.titleUr : activeItem.title}
                </h3>

                <a
                  href={buildWhatsAppUrl(
                    `Assalam-o-Alaikum SK Events, I would like to inquire about a ${activeItem.category} setup similar to "${activeItem.title}".`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="champagne-gradient inline-flex min-h-[42px] items-center justify-center gap-2 px-5 py-2 text-xs font-semibold tracking-[0.06em] text-[#0E0B0D] whitespace-nowrap shrink-0"
                >
                  <span>{copy.inquireThisLook}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
