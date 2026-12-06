import { ArrowUpRight, Clock, MapPin, Phone } from "lucide-react";
import {
  BUSINESS_CONFIG,
  buildWhatsAppUrl,
  getGoogleMapEmbedUrl,
} from "../config/site";
import { Lang, SiteCopy } from "../config/translations";
import { JaliPattern, MagneticAnchor, MughalDivider } from "./Ornaments";

interface ContactFooterProps {
  lang: Lang;
  contactCopy: SiteCopy["contact"];
  footerCopy: SiteCopy["footer"];
  navCopy: SiteCopy["nav"];
  servicesCopy: SiteCopy["services"];
}

export function ContactFooterSection({
  lang,
  contactCopy,
  footerCopy,
  navCopy,
  servicesCopy,
}: ContactFooterProps) {
  const mapUrl = getGoogleMapEmbedUrl();

  return (
    <>
      {/* 12. Contact + Location */}
      <section
        id="contact"
        className="relative overflow-hidden bg-[#0E0B0D] py-20 text-[#F7EDE8] md:py-28"
      >
        <JaliPattern opacity={0.035} />

        <div className="relative z-10 mx-auto max-w-[1360px] px-5 md:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            {/* Address & Direct Contact Card */}
            <div className="flex flex-col justify-between border border-[#E3C98F]/25 bg-[#151013]/90 p-7 md:p-10 lg:col-span-5">
              <div>
                <p
                  className={`mb-3 text-xs font-semibold text-[#E3C98F] ${
                    lang === "ur" ? "font-urdu text-base" : "tracking-[0.2em]"
                  }`}
                >
                  {contactCopy.kicker}
                </p>
                <h2
                  className={`font-semibold leading-[1.15] text-[#F7EDE8] ${
                    lang === "ur" ? "font-urdu leading-[1.7]" : "font-display"
                  }`}
                  style={{ fontSize: "clamp(1.85rem, 3vw, 2.65rem)" }}
                >
                  {contactCopy.heading}
                </h2>

                <dl className="mt-8 space-y-6 border-t border-[#E3C98F]/20 pt-7">
                  <div className="flex items-start gap-4">
                    <MapPin
                      aria-hidden="true"
                      className="mt-1 h-5 w-5 shrink-0 text-[#E3C98F]"
                    />
                    <div>
                      <dt className="text-xs font-medium tracking-[0.12em] text-[#E3C98F]/85">
                        {contactCopy.addressLabel}
                      </dt>
                      <dd className="mt-1 text-base text-[#F7EDE8]">
                        {BUSINESS_CONFIG.address}
                      </dd>
                      <dd className="text-sm text-[#F7EDE8]/70">
                        {BUSINESS_CONFIG.city}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Phone
                      aria-hidden="true"
                      className="mt-1 h-5 w-5 shrink-0 text-[#E3C98F]"
                    />
                    <div>
                      <dt className="text-xs font-medium tracking-[0.12em] text-[#E3C98F]/85">
                        {contactCopy.phoneLabel}
                      </dt>
                      <dd className="mt-1">
                        <a
                          href={BUSINESS_CONFIG.telHref}
                          dir="ltr"
                          className="font-display text-xl text-[#F7EDE8] transition-colors hover:text-[#E3C98F] tabular-nums"
                        >
                          {BUSINESS_CONFIG.displayPhone}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Clock
                      aria-hidden="true"
                      className="mt-1 h-5 w-5 shrink-0 text-[#E3C98F]"
                    />
                    <div>
                      <dt className="text-xs font-medium tracking-[0.12em] text-[#E3C98F]/85">
                        {contactCopy.hoursLabel}
                      </dt>
                      <dd className="mt-1 text-sm text-[#F7EDE8]/80">
                        {BUSINESS_CONFIG.hours}
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href={BUSINESS_CONFIG.telHref}
                  className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 border border-[#E3C98F]/45 px-5 py-2.5 text-xs font-semibold tracking-[0.06em] text-[#F7EDE8] transition-colors hover:border-[#E3C98F] hover:text-[#E3C98F] whitespace-nowrap"
                >
                  <Phone className="h-4 w-4 shrink-0" />
                  <span>{contactCopy.callCta}</span>
                </a>
                <MagneticAnchor
                  href={buildWhatsAppUrl(
                    "Assalam-o-Alaikum SK Events, I would like to visit your Lahore studio or book an appointment."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="champagne-gradient inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold tracking-[0.06em] text-[#0E0B0D] whitespace-nowrap"
                >
                  <span>{contactCopy.whatsappCta}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" />
                </MagneticAnchor>
              </div>
            </div>

            {/* Embedded Lahore Google Map */}
            <div className="min-h-[360px] overflow-hidden border border-[#E3C98F]/25 bg-[#151013] lg:col-span-7 lg:min-h-[460px]">
              <iframe
                title={contactCopy.mapTitle}
                src={mapUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[360px] w-full border-0 grayscale-[20%] contrast-[1.04]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 13. Ornate Multi-Column Footer */}
      <footer className="border-t border-[#E3C98F]/20 bg-[#080607] pt-14 pb-10 text-[#F7EDE8]">
        <MughalDivider tone="dark" />

        <div className="mx-auto mt-14 max-w-[1360px] px-5 md:px-8">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
            {/* Brand Column */}
            <div className="lg:col-span-4">
              <a
                href="#top"
                className="font-display text-3xl font-semibold tracking-[0.06em] text-[#E3C98F]"
              >
                {BUSINESS_CONFIG.name}
              </a>
              <p
                className={`mt-4 max-w-sm text-sm leading-relaxed text-[#F7EDE8]/75 ${
                  lang === "ur" ? "font-urdu text-base" : ""
                }`}
              >
                {footerCopy.tagline}
              </p>
              <div className="mt-6 border-t border-[#E3C98F]/15 pt-5">
                <p dir="rtl" className="font-urdu text-xl text-[#E3C98F]">
                  {footerCopy.urduBlessing}
                </p>
                <p className="mt-1 text-xs text-[#F7EDE8]/60">
                  {footerCopy.urduBlessingEn}
                </p>
              </div>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2">
              <h3
                className={`mb-4 text-xs font-semibold text-[#E3C98F] ${
                  lang === "ur" ? "font-urdu text-base" : "tracking-[0.18em]"
                }`}
              >
                {footerCopy.quickLinksTitle}
              </h3>
              <ul className="space-y-3 text-sm text-[#F7EDE8]/80">
                <li>
                  <a href="#services" className="hover:text-[#E3C98F]">
                    {navCopy.services}
                  </a>
                </li>
                <li>
                  <a href="#themes" className="hover:text-[#E3C98F]">
                    {navCopy.themes}
                  </a>
                </li>
                <li>
                  <a href="#packages" className="hover:text-[#E3C98F]">
                    {navCopy.packages}
                  </a>
                </li>
                <li>
                  <a href="#portfolio" className="hover:text-[#E3C98F]">
                    {navCopy.portfolio}
                  </a>
                </li>
                <li>
                  <a href="#booking" className="hover:text-[#E3C98F]">
                    {navCopy.bookCta}
                  </a>
                </li>
              </ul>
            </div>

            {/* Services Summary */}
            <div className="lg:col-span-3">
              <h3
                className={`mb-4 text-xs font-semibold text-[#E3C98F] ${
                  lang === "ur" ? "font-urdu text-base" : "tracking-[0.18em]"
                }`}
              >
                {footerCopy.servicesTitle}
              </h3>
              <ul className="space-y-3 text-sm text-[#F7EDE8]/80">
                {servicesCopy.items.map((item) => (
                  <li key={item.id}>
                    <a href="#services" className="hover:text-[#E3C98F]">
                      {item.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Lahore Desk */}
            <div className="lg:col-span-3">
              <h3
                className={`mb-4 text-xs font-semibold text-[#E3C98F] ${
                  lang === "ur" ? "font-urdu text-base" : "tracking-[0.18em]"
                }`}
              >
                {footerCopy.visitTitle}
              </h3>
              <div className="space-y-3 text-sm text-[#F7EDE8]/80">
                <p>{BUSINESS_CONFIG.address}</p>
                <p>{BUSINESS_CONFIG.city}</p>
                <p>
                  <a
                    href={BUSINESS_CONFIG.telHref}
                    dir="ltr"
                    className="font-medium text-[#E3C98F] hover:underline tabular-nums"
                  >
                    {BUSINESS_CONFIG.displayPhone}
                  </a>
                </p>
                <p className="text-xs text-[#F7EDE8]/65">
                  {BUSINESS_CONFIG.hours}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[#E3C98F]/15 pt-7 text-xs text-[#F7EDE8]/60 sm:flex-row">
            <p>
              © {new Date().getFullYear()} {BUSINESS_CONFIG.name}.{" "}
              {footerCopy.copyright}
            </p>
            <p>{BUSINESS_CONFIG.city}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
