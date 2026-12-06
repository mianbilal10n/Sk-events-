import { useEffect, useState } from "react";
import { MotionConfig } from "motion/react";
import { Lang, TRANSLATIONS } from "./config/translations";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { TrustStrip } from "./components/TrustStrip";
import { ServicesSection } from "./components/ServicesSection";
import { ThemesSection } from "./components/ThemesSection";
import { PackagesSection } from "./components/PackagesSection";
import { PortfolioSection } from "./components/PortfolioSection";
import { ProcessSection } from "./components/ProcessSection";
import { TestimonialsSection } from "./components/TestimonialsSection";
import { FaqSection } from "./components/FaqSection";
import { BookingSection } from "./components/BookingSection";
import { ContactFooterSection } from "./components/ContactFooterSection";
import { FloatingWhatsApp } from "./components/FloatingWhatsApp";

export default function App() {
  const [lang, setLang] = useState<Lang>("en");
  const copy = TRANSLATIONS[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ur" ? "rtl" : "ltr";
  }, [lang]);

  const toggleLang = () => setLang((prev) => (prev === "en" ? "ur" : "en"));

  return (
    <MotionConfig reducedMotion="user">
      <div
        dir={lang === "ur" ? "rtl" : "ltr"}
        className="min-h-screen w-full overflow-x-clip bg-[#0E0B0D] text-[#F7EDE8]"
      >
        {/* 1. Sticky Frosted-Glass Navbar */}
        <Navbar
          lang={lang}
          onToggleLang={toggleLang}
          copy={copy.nav}
          waMessage={copy.floatingWa.defaultMessage}
        />

        <main>
          {/* 2. Full-Screen Cinematic Hero */}
          <HeroSection lang={lang} copy={copy.hero} />

          {/* 3. Trust Strip */}
          <TrustStrip lang={lang} copy={copy.trustStrip} />

          {/* 4. Services Asymmetrical Bento Grid */}
          <ServicesSection lang={lang} copy={copy.services} />

          {/* 5. Signature Themes Showcase */}
          <ThemesSection lang={lang} copy={copy.themes} />

          {/* 6. Event Packages */}
          <PackagesSection lang={lang} copy={copy.packages} />

          {/* 7. Portfolio Masonry + Lightbox */}
          <PortfolioSection lang={lang} copy={copy.portfolio} />

          {/* 8. How It Works (4 Animated Steps) */}
          <ProcessSection lang={lang} copy={copy.process} />

          {/* 9. Testimonials Carousel (Editable Placeholders) */}
          <TestimonialsSection lang={lang} copy={copy.testimonials} />

          {/* 10. FAQ Accordion */}
          <FaqSection lang={lang} copy={copy.faq} />

          {/* 11. Inline Two-Column Booking Form */}
          <BookingSection lang={lang} copy={copy.booking} />

          {/* 12 & 13. Contact + Location + Multi-Column Footer */}
          <ContactFooterSection
            lang={lang}
            contactCopy={copy.contact}
            footerCopy={copy.footer}
            navCopy={copy.nav}
            servicesCopy={copy.services}
          />
        </main>

        {/* Persistent Floating WhatsApp System */}
        <FloatingWhatsApp lang={lang} copy={copy.floatingWa} />
      </div>
    </MotionConfig>
  );
}
