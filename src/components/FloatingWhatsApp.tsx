import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { X } from "lucide-react";
import { buildWhatsAppUrl } from "../config/site";
import { Lang, SiteCopy } from "../config/translations";

interface FloatingWhatsAppProps {
  lang: Lang;
  copy: SiteCopy["floatingWa"];
}

function WhatsAppSvgIcon() {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden="true"
      className="h-7 w-7 fill-white"
    >
      <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16c0 2.353.615 4.651 1.784 6.678L2.56 29.59l7.092-1.86A13.274 13.274 0 0 0 16.004 29.333C23.364 29.333 29.337 23.36 29.337 16S23.364 2.667 16.004 2.667Zm0 24.427a11.045 11.045 0 0 1-5.635-1.542l-.404-.24-4.208 1.103 1.123-4.101-.263-.42a11.053 11.053 0 0 1-1.694-5.894c0-6.112 4.972-11.084 11.081-11.084 6.111 0 11.083 4.972 11.083 11.084 0 6.112-4.972 11.094-11.083 11.094Zm6.08-8.303c-.333-.167-1.97-.973-2.275-1.084-.305-.111-.527-.167-.75.167-.222.333-.86 1.083-1.055 1.305-.194.222-.389.25-.722.083-.333-.166-1.406-.518-2.678-1.652-.99-.883-1.658-1.974-1.852-2.307-.194-.333-.02-.513.146-.68.15-.149.333-.388.5-.583.166-.194.221-.333.332-.555.111-.222.056-.417-.028-.583-.083-.167-.75-1.806-1.028-2.473-.27-.65-.545-.562-.75-.572l-.638-.011c-.222 0-.583.083-.888.416-.306.334-1.167 1.14-1.167 2.779s1.195 3.222 1.361 3.445c.167.222 2.35 3.588 5.694 5.032.796.344 1.417.549 1.901.703.799.254 1.526.218 2.1.132.641-.096 1.97-.806 2.248-1.584.277-.778.277-1.445.194-1.584-.083-.139-.305-.222-.638-.389Z" />
    </svg>
  );
}

export function FloatingWhatsApp({ lang, copy }: FloatingWhatsAppProps) {
  const [showBubble, setShowBubble] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setShowBubble(true);
    }, 3000);
    return () => window.clearTimeout(timer);
  }, []);

  const waHref = buildWhatsAppUrl(copy.defaultMessage);

  return (
    <div
      dir="ltr"
      className="fixed bottom-4 right-4 z-40 flex items-end gap-3 pb-[env(safe-area-inset-bottom)] md:bottom-6 md:right-6"
    >
      {/* Dismissible Greeting Bubble (appears after 3s) */}
      <AnimatePresence>
        {showBubble && !dismissed && (
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            className="relative hidden max-w-[260px] items-start gap-2 border border-[#E3C98F]/40 bg-[#0E0B0D]/95 p-3.5 text-[#F7EDE8] shadow-[0_14px_34px_rgba(0,0,0,0.48)] backdrop-blur-md sm:flex"
          >
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              dir={lang === "ur" ? "rtl" : "ltr"}
              className={`text-xs leading-relaxed text-[#F7EDE8] transition-colors hover:text-[#E3C98F] ${
                lang === "ur" ? "font-urdu text-sm" : ""
              }`}
            >
              {copy.bubbleText}
            </a>
            <button
              type="button"
              onClick={() => setDismissed(true)}
              aria-label={copy.dismissLabel}
              className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center text-[#F7EDE8]/70 transition-colors hover:text-[#E3C98F] cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Official Green Circular WhatsApp Button */}
      <div className="relative flex h-[58px] w-[58px] items-center justify-center">
        <span
          aria-hidden="true"
          className="wa-ring pointer-events-none absolute inset-0 rounded-full bg-[#25D366]"
        />
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={copy.ariaLabel}
          className="wa-bounce relative flex h-[58px] w-[58px] items-center justify-center rounded-full bg-[#25D366] shadow-[0_10px_28px_rgba(37,211,102,0.38)] transition-transform duration-200 hover:scale-105"
        >
          <WhatsAppSvgIcon />
          <span
            aria-hidden="true"
            className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#DC2626] text-[11px] font-bold text-white shadow-sm tabular-nums"
          >
            1
          </span>
        </a>
      </div>
    </div>
  );
}
