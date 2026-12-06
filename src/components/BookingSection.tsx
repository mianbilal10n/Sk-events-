import React, { useEffect, useState } from "react";
import { ArrowUpRight, PhoneCall } from "lucide-react";
import { BUSINESS_CONFIG, buildWhatsAppUrl } from "../config/site";
import { Lang, SiteCopy } from "../config/translations";

interface BookingSectionProps {
  lang: Lang;
  copy: SiteCopy["booking"];
}

export function BookingSection({ lang, copy }: BookingSectionProps) {
  const [name, setName] = useState("");
  const [eventType, setEventType] = useState(copy.fields.eventTypes[0]);
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState("");
  const [area, setArea] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [generatedUrl, setGeneratedUrl] = useState("");

  useEffect(() => {
    setEventType(copy.fields.eventTypes[0]);
  }, [copy.fields.eventTypes]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !eventType.trim()) {
      setError(copy.validationError);
      return;
    }
    setError("");

    const lines = [
      `Assalam-o-Alaikum ${BUSINESS_CONFIG.name}!`,
      `I would like to request a custom event quote:`,
      ``,
      `• Name: ${name.trim()}`,
      `• Event Type: ${eventType}`,
      `• Preferred Date: ${date || "Flexible / To be discussed"}`,
      `• Estimated Guests: ${guests.trim() || "To be confirmed"}`,
      `• Venue / Area in Lahore: ${area.trim() || "Lahore (To be confirmed)"}`,
      notes.trim() ? `• Decor & Notes: ${notes.trim()}` : null,
    ].filter((line): line is string => line !== null);

    const waUrl = buildWhatsAppUrl(lines.join("\n"));
    setGeneratedUrl(waUrl);

    const anchor = document.createElement("a");
    anchor.href = waUrl;
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  return (
    <section
      id="booking"
      className="bg-[#F7EDE8] py-20 text-[#241B1E] md:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 md:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Editorial Consultation Column */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p
                className={`mb-3 text-xs font-semibold text-[#5A1428] ${
                  lang === "ur" ? "font-urdu text-base" : "tracking-[0.2em]"
                }`}
              >
                {copy.kicker}
              </p>
              <h2
                className={`text-balance font-semibold leading-[1.14] text-[#241B1E] ${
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

            <div className="mt-10 border border-[#5A1428]/20 bg-white/70 p-7">
              <h3
                className={`font-semibold text-[#241B1E] ${
                  lang === "ur"
                    ? "font-urdu text-2xl"
                    : "font-display text-2xl"
                }`}
              >
                {copy.directTitle}
              </h3>
              <p
                className={`mt-2 text-sm leading-relaxed text-[#4A3A3F] ${
                  lang === "ur" ? "font-urdu text-base" : ""
                }`}
              >
                {copy.directBody}
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col">
                <a
                  href={BUSINESS_CONFIG.telHref}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#5A1428]/35 px-5 py-2.5 text-sm font-medium text-[#5A1428] transition-colors hover:bg-[#5A1428] hover:text-[#F7EDE8] whitespace-nowrap"
                >
                  <PhoneCall className="h-4 w-4 shrink-0" />
                  <span>
                    {copy.callLabel} {BUSINESS_CONFIG.displayPhone}
                  </span>
                </a>
                <a
                  href={buildWhatsAppUrl(
                    "Assalam-o-Alaikum SK Events, I would like to discuss my event dates and decor requirements."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 bg-[#5A1428] px-5 py-2.5 text-sm font-medium text-[#F7EDE8] transition-colors hover:bg-[#3B0C1A] whitespace-nowrap"
                >
                  <span>{copy.whatsappDirectLabel}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Inline Two-Column Booking Form */}
          <div className="border border-[#5A1428]/20 bg-white/80 p-6 md:p-10 lg:col-span-7">
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                  <label
                    htmlFor="booking-name"
                    className={`mb-2 block text-xs font-semibold text-[#5A1428] ${
                      lang === "ur" ? "font-urdu text-sm" : "tracking-[0.08em]"
                    }`}
                  >
                    {copy.fields.name} *
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={copy.fields.namePlaceholder}
                    className="min-h-[46px] w-full border border-[#5A1428]/25 bg-[#F7EDE8]/45 px-4 py-2.5 text-sm text-[#241B1E] placeholder:text-[#4A3A3F]/55 focus:border-[#5A1428] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-event-type"
                    className={`mb-2 block text-xs font-semibold text-[#5A1428] ${
                      lang === "ur" ? "font-urdu text-sm" : "tracking-[0.08em]"
                    }`}
                  >
                    {copy.fields.eventType} *
                  </label>
                  <select
                    id="booking-event-type"
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value)}
                    className="min-h-[46px] w-full border border-[#5A1428]/25 bg-[#F7EDE8]/45 px-4 py-2.5 text-sm text-[#241B1E] focus:border-[#5A1428] focus:bg-white focus:outline-none"
                  >
                    {copy.fields.eventTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="booking-date"
                    className={`mb-2 block text-xs font-semibold text-[#5A1428] ${
                      lang === "ur" ? "font-urdu text-sm" : "tracking-[0.08em]"
                    }`}
                  >
                    {copy.fields.date}
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="min-h-[46px] w-full border border-[#5A1428]/25 bg-[#F7EDE8]/45 px-4 py-2.5 text-sm text-[#241B1E] focus:border-[#5A1428] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-guests"
                    className={`mb-2 block text-xs font-semibold text-[#5A1428] ${
                      lang === "ur" ? "font-urdu text-sm" : "tracking-[0.08em]"
                    }`}
                  >
                    {copy.fields.guests}
                  </label>
                  <input
                    id="booking-guests"
                    type="text"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    placeholder={copy.fields.guestsPlaceholder}
                    className="min-h-[46px] w-full border border-[#5A1428]/25 bg-[#F7EDE8]/45 px-4 py-2.5 text-sm text-[#241B1E] placeholder:text-[#4A3A3F]/55 focus:border-[#5A1428] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="md:col-span-2">
                  <label
                    htmlFor="booking-area"
                    className={`mb-2 block text-xs font-semibold text-[#5A1428] ${
                      lang === "ur" ? "font-urdu text-sm" : "tracking-[0.08em]"
                    }`}
                  >
                    {copy.fields.area}
                  </label>
                  <input
                    id="booking-area"
                    type="text"
                    list="lahore-areas-list"
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    placeholder={copy.fields.areaPlaceholder}
                    className="min-h-[46px] w-full border border-[#5A1428]/25 bg-[#F7EDE8]/45 px-4 py-2.5 text-sm text-[#241B1E] placeholder:text-[#4A3A3F]/55 focus:border-[#5A1428] focus:bg-white focus:outline-none"
                  />
                  <datalist id="lahore-areas-list">
                    {BUSINESS_CONFIG.lahoreAreas.map((loc) => (
                      <option key={loc} value={loc} />
                    ))}
                  </datalist>
                </div>

                <div className="md:col-span-2">
                  <label
                    htmlFor="booking-notes"
                    className={`mb-2 block text-xs font-semibold text-[#5A1428] ${
                      lang === "ur" ? "font-urdu text-sm" : "tracking-[0.08em]"
                    }`}
                  >
                    {copy.fields.notes}
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={copy.fields.notesPlaceholder}
                    className="w-full border border-[#5A1428]/25 bg-[#F7EDE8]/45 px-4 py-3 text-sm text-[#241B1E] placeholder:text-[#4A3A3F]/55 focus:border-[#5A1428] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              {error && (
                <p
                  role="alert"
                  className="border border-[#5A1428] bg-[#5A1428]/10 px-4 py-3 text-sm font-medium text-[#5A1428]"
                >
                  {error}
                </p>
              )}

              {generatedUrl && (
                <div
                  role="status"
                  className="flex flex-col gap-3 border border-[#5A1428]/30 bg-[#F7EDE8] p-4 text-sm text-[#241B1E] sm:flex-row sm:items-center sm:justify-between"
                >
                  <span>{copy.submittedNotice}</span>
                  <a
                    href={generatedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center justify-center gap-1.5 bg-[#25D366] px-4 py-2 text-xs font-semibold text-[#0E0B0D] whitespace-nowrap shrink-0"
                  >
                    <span>WhatsApp</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              )}

              <button
                type="submit"
                className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 bg-[#5A1428] px-8 py-3.5 text-sm font-semibold tracking-[0.06em] text-[#F7EDE8] transition-colors hover:bg-[#3B0C1A] cursor-pointer"
              >
                <span>{copy.submitCta}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
