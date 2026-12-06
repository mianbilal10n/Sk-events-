import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { BUSINESS_CONFIG, buildWhatsAppUrl } from "../config/site";
import { Lang, SiteCopy } from "../config/translations";
import { MagneticAnchor } from "./Ornaments";

interface NavbarProps {
  lang: Lang;
  onToggleLang: () => void;
  copy: SiteCopy["nav"];
  waMessage: string;
}

export function Navbar({ lang, onToggleLang, copy, waMessage }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const navLinks = [
    { href: "#services", label: copy.services },
    { href: "#themes", label: copy.themes },
    { href: "#packages", label: copy.packages },
    { href: "#portfolio", label: copy.portfolio },
    { href: "#contact", label: copy.contact },
  ];

  const handleNavClick = () => setMobileOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled || mobileOpen
          ? "border-b border-[#E3C98F]/20 bg-[#0E0B0D]/88 backdrop-blur-md shadow-[0_12px_36px_rgba(0,0,0,0.45)]"
          : "border-b border-transparent bg-gradient-to-b from-[#0E0B0D]/75 to-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1380px] items-center justify-between gap-8 px-5 py-4 md:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="font-display text-2xl font-semibold tracking-[0.06em] text-[#F7EDE8] transition-colors hover:text-[#E3C98F] whitespace-nowrap shrink-0"
        >
          {BUSINESS_CONFIG.name}
        </a>

        {/* Zone 2: Horizontal Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`group relative py-1 text-sm font-medium text-[#F7EDE8]/88 transition-colors hover:text-[#E3C98F] whitespace-nowrap shrink-0 ${
                lang === "ur" ? "font-urdu text-base" : "tracking-[0.04em]"
              }`}
            >
              {item.label}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[#E3C98F] transition-transform duration-200 group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Switch & Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={
              lang === "en" ? "Switch website to Urdu" : "Switch website to English"
            }
            className="min-h-[40px] border border-[#E3C98F]/35 px-3 py-1.5 text-xs font-medium tracking-wider text-[#E3C98F] transition-colors hover:border-[#E3C98F] hover:bg-[#E3C98F]/10 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copy.langToggle}
          </button>

          <MagneticAnchor
            href={buildWhatsAppUrl(waMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="champagne-gradient hidden min-h-[42px] items-center justify-center px-5 py-2 text-xs font-semibold tracking-[0.08em] text-[#0E0B0D] transition-opacity hover:opacity-95 sm:inline-flex whitespace-nowrap shrink-0"
          >
            {copy.bookCta}
          </MagneticAnchor>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? copy.closeMenu : copy.openMenu}
            className="inline-flex h-11 w-11 items-center justify-center border border-[#E3C98F]/30 text-[#F7EDE8] transition-colors hover:border-[#E3C98F] lg:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E3C98F]/20 bg-[#0E0B0D]/95 px-6 pb-7 pt-4 lg:hidden">
          <nav className="flex flex-col divide-y divide-[#E3C98F]/15">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className={`py-3.5 text-base text-[#F7EDE8] transition-colors hover:text-[#E3C98F] ${
                  lang === "ur" ? "font-urdu text-lg" : ""
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href={buildWhatsAppUrl(waMessage)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleNavClick}
            className="champagne-gradient mt-5 flex min-h-[46px] w-full items-center justify-center px-5 py-3 text-sm font-semibold tracking-wide text-[#0E0B0D]"
          >
            {copy.bookCta}
          </a>
        </div>
      )}
    </header>
  );
}
