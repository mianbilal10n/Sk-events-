import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowDown } from "lucide-react";
import { buildWhatsAppUrl, getImageById } from "../config/site";
import { Lang, SiteCopy } from "../config/translations";
import { JaliPattern, MagneticAnchor, SmartImage } from "./Ornaments";

interface HeroSectionProps {
  lang: Lang;
  copy: SiteCopy["hero"];
}

const BOKEH_PARTICLES = [
  { left: "10%", top: "24%", size: 5, delay: 0, duration: 7.5 },
  { left: "22%", top: "68%", size: 4, delay: 1.2, duration: 9 },
  { left: "34%", top: "18%", size: 6, delay: 0.6, duration: 8.2 },
  { left: "58%", top: "22%", size: 4, delay: 2.1, duration: 7.8 },
  { left: "74%", top: "62%", size: 6, delay: 0.8, duration: 8.8 },
  { left: "86%", top: "30%", size: 5, delay: 1.7, duration: 7.2 },
  { left: "44%", top: "74%", size: 3, delay: 2.6, duration: 9.4 },
  { left: "91%", top: "70%", size: 4, delay: 0.4, duration: 8.5 },
];

export function HeroSection({ lang, copy }: HeroSectionProps) {
  const containerRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const heroImage = getImageById("royal-mughal-stage");

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? ["0%", "0%"] : ["0%", "18%"]
  );
  const contentOpacity = useTransform(
    scrollYProgress,
    [0, 0.85],
    shouldReduceMotion ? [1, 1] : [1, 0.2]
  );

  return (
    <section
      id="top"
      ref={containerRef}
      className="relative flex min-h-[94vh] w-full items-center justify-center overflow-hidden bg-[#0E0B0D] pb-16 pt-28 md:min-h-screen md:pt-32"
    >
      {/* Parallax Cinematic Backdrop */}
      <motion.div
        style={{ y: bgY }}
        className="pointer-events-none absolute inset-0 -top-10 -bottom-10"
      >
        <SmartImage
          src={heroImage.src}
          alt={lang === "ur" ? heroImage.altUr : heroImage.alt}
          lazy={false}
          className="h-full w-full object-cover object-center scale-[1.04]"
        />
      </motion.div>

      {/* Measured Noir-Burgundy Scrim for WCAG AA Contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(14,11,13,0.78) 0%, rgba(90,20,40,0.46) 48%, rgba(14,11,13,0.94) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(14,11,13,0.28)_0%,rgba(14,11,13,0.78)_85%)]"
      />

      {/* Subtle Lahori Fort Jali Overlay */}
      <JaliPattern opacity={0.04} />

      {/* Drifting Golden Fairy-Light Bokeh Particles */}
      {!shouldReduceMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          {BOKEH_PARTICLES.map((p, idx) => (
            <motion.span
              key={idx}
              className="absolute rounded-full bg-[#E3C98F]"
              style={{
                left: p.left,
                top: p.top,
                width: p.size,
                height: p.size,
                boxShadow: "0 0 14px 2px rgba(227, 201, 143, 0.55)",
              }}
              animate={{
                y: [0, -24, 0],
                opacity: [0.18, 0.65, 0.18],
                scale: [1, 1.25, 1],
              }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>
      )}

      {/* Subtle Architectural Arch Hairline Frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 bottom-6 top-24 mx-auto max-w-[1340px] border border-[#E3C98F]/18 md:inset-x-8 md:top-28"
      />

      {/* Hero Editorial Content */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 mx-auto flex max-w-[960px] flex-col items-center px-6 text-center"
      >
        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className={`mb-5 text-xs font-medium text-[#E3C98F] md:text-sm ${
            lang === "ur"
              ? "font-urdu text-base"
              : "tracking-[0.22em]"
          }`}
        >
          {copy.locationLine}
        </motion.p>

        <motion.h1
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className={`max-w-4xl text-balance font-semibold leading-[1.08] text-[#F7EDE8] ${
            lang === "ur"
              ? "font-urdu leading-[1.65]"
              : "font-display tracking-[-0.015em]"
          }`}
          style={{
            fontSize:
              lang === "ur"
                ? "clamp(2.15rem, 4.4vw, 3.85rem)"
                : "clamp(2.55rem, 5.2vw, 4.75rem)",
          }}
        >
          {copy.headline}
        </motion.h1>

        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          dir="rtl"
          className="font-urdu mt-4 text-xl text-[#E3C98F] md:text-2xl"
        >
          {copy.urduSubline}
        </motion.p>

        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
          className={`mt-5 max-w-2xl text-base leading-relaxed text-[#F7EDE8]/88 md:text-lg ${
            lang === "ur" ? "font-urdu text-lg" : ""
          }`}
        >
          {copy.description}
        </motion.p>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          <MagneticAnchor
            href={buildWhatsAppUrl(
              "Assalam-o-Alaikum SK Events, I would like to book a consultation for my upcoming event in Lahore."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="champagne-gradient inline-flex min-h-[48px] items-center justify-center px-8 py-3.5 text-sm font-semibold tracking-[0.06em] text-[#0E0B0D] shadow-[0_10px_30px_rgba(227,201,143,0.22)] transition-transform duration-200 hover:scale-[1.02] whitespace-nowrap shrink-0"
          >
            {copy.primaryCta}
          </MagneticAnchor>

          <MagneticAnchor
            href="#portfolio"
            className="inline-flex min-h-[48px] items-center justify-center border border-[#E3C98F]/55 bg-[#0E0B0D]/45 px-8 py-3.5 text-sm font-medium tracking-[0.06em] text-[#F7EDE8] backdrop-blur-sm transition-colors duration-200 hover:border-[#E3C98F] hover:bg-[#5A1428]/55 whitespace-nowrap shrink-0"
          >
            {copy.secondaryCta}
          </MagneticAnchor>
        </motion.div>

        <motion.a
          href="#trust"
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="mt-12 inline-flex flex-col items-center gap-2 text-xs tracking-[0.18em] text-[#E3C98F]/80 transition-colors hover:text-[#E3C98F]"
        >
          <span className={lang === "ur" ? "font-urdu text-sm tracking-normal" : ""}>
            {copy.scrollCue}
          </span>
          <ArrowDown
            className={`h-4 w-4 ${shouldReduceMotion ? "" : "animate-bounce"}`}
          />
        </motion.a>
      </motion.div>
    </section>
  );
}
