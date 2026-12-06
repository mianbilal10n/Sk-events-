export type Lang = "en" | "ur";

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  imageId: string;
  spanClass: string;
  whatsappContext: string;
}

export interface ThemeItem {
  id: string;
  name: string;
  urduName: string;
  mood: string;
  description: string;
  palette: { label: string; hex: string }[];
  signatureElements: string[];
  imageId: string;
  whatsappContext: string;
}

export interface PackageTier {
  id: string;
  name: string;
  subtitle: string;
  priceLabel: string;
  highlighted?: boolean;
  features: string[];
  whatsappContext: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface TestimonialSlot {
  id: string;
  quote: string;
  clientName: string;
  eventContext: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface SiteCopy {
  nav: {
    services: string;
    themes: string;
    packages: string;
    portfolio: string;
    contact: string;
    bookCta: string;
    langToggle: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    locationLine: string;
    headline: string;
    urduSubline: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    scrollCue: string;
  };
  trustStrip: {
    pillars: { title: string; detail: string }[];
    editableMetricsHeading: string;
    editableMetrics: { valuePlaceholder: string; label: string }[];
  };
  services: {
    kicker: string;
    heading: string;
    intro: string;
    bookLabel: string;
    items: ServiceItem[];
  };
  themes: {
    kicker: string;
    heading: string;
    intro: string;
    paletteLabel: string;
    elementsLabel: string;
    inquireCta: string;
    items: ThemeItem[];
  };
  packages: {
    kicker: string;
    heading: string;
    intro: string;
    recommendedTag: string;
    ctaLabel: string;
    items: PackageTier[];
  };
  portfolio: {
    kicker: string;
    heading: string;
    intro: string;
    allFilter: string;
    categories: ("Mehndi" | "Barat" | "Walima" | "Birthdays" | "Corporate")[];
    inquireThisLook: string;
    closeLightbox: string;
    prevImage: string;
    nextImage: string;
  };
  process: {
    kicker: string;
    heading: string;
    intro: string;
    steps: ProcessStep[];
  };
  testimonials: {
    kicker: string;
    heading: string;
    intro: string;
    prevLabel: string;
    nextLabel: string;
    slots: TestimonialSlot[];
  };
  faq: {
    kicker: string;
    heading: string;
    intro: string;
    items: FaqItem[];
  };
  booking: {
    kicker: string;
    heading: string;
    intro: string;
    directTitle: string;
    directBody: string;
    callLabel: string;
    whatsappDirectLabel: string;
    fields: {
      name: string;
      namePlaceholder: string;
      eventType: string;
      eventTypes: string[];
      date: string;
      guests: string;
      guestsPlaceholder: string;
      area: string;
      areaPlaceholder: string;
      notes: string;
      notesPlaceholder: string;
    };
    submitCta: string;
    validationError: string;
    submittedNotice: string;
  };
  contact: {
    kicker: string;
    heading: string;
    addressLabel: string;
    cityLabel: string;
    phoneLabel: string;
    hoursLabel: string;
    callCta: string;
    whatsappCta: string;
    mapTitle: string;
  };
  footer: {
    tagline: string;
    quickLinksTitle: string;
    servicesTitle: string;
    visitTitle: string;
    urduBlessing: string;
    urduBlessingEn: string;
    copyright: string;
  };
  floatingWa: {
    bubbleText: string;
    dismissLabel: string;
    ariaLabel: string;
    defaultMessage: string;
  };
}

export const TRANSLATIONS: Record<Lang, SiteCopy> = {
  en: {
    nav: {
      services: "Services",
      themes: "Themes",
      packages: "Packages",
      portfolio: "Portfolio",
      contact: "Contact",
      bookCta: "Book on WhatsApp",
      langToggle: "اردو",
      openMenu: "Open navigation menu",
      closeMenu: "Close navigation menu",
    },
    hero: {
      locationLine: "Lahore, Punjab · Wedding Architecture & Bespoke Decor",
      headline: "Your Celebration, Beautifully Orchestrated",
      urduSubline: "آپ کی خوشیاں، شاہانہ انداز میں سجی ہوئی",
      description:
        "From intimate Dholki courtyards to grand Barat and Walima receptions across Lahore, SK Events designs architectural floral stages, lighting, and seamless hospitality.",
      primaryCta: "Book on WhatsApp",
      secondaryCta: "View Our Work",
      scrollCue: "Scroll to explore",
    },
    trustStrip: {
      pillars: [
        {
          title: "End-to-End Planning",
          detail: "Single-point coordination from moodboard to rukhsati",
        },
        {
          title: "Custom Themes",
          detail: "Bespoke Mughal, floral, and modern stage architecture",
        },
        {
          title: "On-Time Setup",
          detail: "Disciplined production crews ready ahead of guest arrival",
        },
        {
          title: "Serving Lahore & Beyond",
          detail: "Marquees, heritage lawns, farmhouses, and private residences",
        },
      ],
      editableMetricsHeading: "Editable Studio Highlights",
      editableMetrics: [
        { valuePlaceholder: "[Add Years]", label: "Years of Craft in Lahore" },
        { valuePlaceholder: "[Add Events]", label: "Celebrations Orchestrated" },
        { valuePlaceholder: "[Add Venues]", label: "Lahore Venues Styled" },
      ],
    },
    services: {
      kicker: "Curated Capabilities",
      heading: "Designed for Every Chapter of Your Celebration",
      intro:
        "Each event is styled around your venue architecture, family traditions, and floral preferences—never pulled from a rigid template.",
      bookLabel: "Book on WhatsApp",
      items: [
        {
          id: "wedding-planning",
          number: "01",
          title: "Full Wedding Planning",
          subtitle: "Complete Multi-Day Direction",
          description:
            "End-to-end timelines, vendor management, floor plans, hospitality flow, and calm on-site execution across every ceremony.",
          imageId: "royal-mughal-stage",
          spanClass: "lg:col-span-7",
          whatsappContext: "Assalam-o-Alaikum, I want to book Full Wedding Planning with SK Events.",
        },
        {
          id: "mehndi-dholki",
          number: "02",
          title: "Mehndi & Dholki",
          subtitle: "Courtyard & Color Storytelling",
          description:
            "Marigold canopies, custom gadda seating, brass lanterns, floral swings, and vibrant traditional lounges built for music and warmth.",
          imageId: "mehndi-courtyard",
          spanClass: "lg:col-span-5",
          whatsappContext: "Assalam-o-Alaikum, I want to book Mehndi & Dholki decor with SK Events.",
        },
        {
          id: "barat-walima",
          number: "03",
          title: "Barat & Walima",
          subtitle: "Grand Reception Architecture",
          description:
            "Monumental stages, mirrored walkways, suspended floral domes, and VIP family dining arrangements scaled for marquee or estate venues.",
          imageId: "barat-crystal-dome",
          spanClass: "lg:col-span-5",
          whatsappContext: "Assalam-o-Alaikum, I want to book Barat & Walima planning and decor with SK Events.",
        },
        {
          id: "stage-floral",
          number: "04",
          title: "Stage & Floral Decor",
          subtitle: "Sculptural Fresh Botanicals",
          description:
            "Architectural backdrops in velvet, carved jali, and brushed brass dressed with fresh roses, orchids, mogra, and hydrangeas.",
          imageId: "garden-walima",
          spanClass: "lg:col-span-7",
          whatsappContext: "Assalam-o-Alaikum, I want to book Stage & Floral Decor with SK Events.",
        },
        {
          id: "lighting-entrances",
          number: "05",
          title: "Lighting & Entrances",
          subtitle: "Atmospheric First Impressions",
          description:
            "Fairy-light Mughal tunnels, candlelit walkways, warm pin-spotting on floral centerpieces, and synchronized welcome ambience.",
          imageId: "fairy-light-tunnel",
          spanClass: "lg:col-span-5",
          whatsappContext: "Assalam-o-Alaikum, I want to book Lighting & Entrance Design with SK Events.",
        },
        {
          id: "birthdays-corporate",
          number: "06",
          title: "Birthdays, Engagements & Corporate",
          subtitle: "Private Milestones & Executive Galas",
          description:
            "Refined tablescapes, branded stage backdrops, and intimate family or corporate hospitality crafted with the same precision as our weddings.",
          imageId: "banquet-tablescape",
          spanClass: "lg:col-span-7",
          whatsappContext: "Assalam-o-Alaikum, I want to book a Birthday, Engagement, or Corporate Event with SK Events.",
        },
      ],
    },
    themes: {
      kicker: "Signature Aesthetics",
      heading: "Four Distinct Moods, Tailored to Your Venue",
      intro:
        "Explore our signature visual directions. Every palette, arch silhouette, and floral mix is refined around your chosen Lahore venue.",
      paletteLabel: "Color Palette",
      elementsLabel: "Signature Details",
      inquireCta: "Request This Theme on WhatsApp",
      items: [
        {
          id: "royal-mughal",
          name: "Royal Mughal",
          urduName: "شاہی مغل انداز",
          mood: "Heritage Architecture & Candlelit Velvet",
          description:
            "Inspired by Lahore Fort craftsmanship—pointed cusp arches, intricate champagne jali latticework, deep burgundy velvet, and fragrant mogra curtains.",
          palette: [
            { label: "Rich Noir", hex: "#0E0B0D" },
            { label: "Deep Burgundy", hex: "#5A1428" },
            { label: "Champagne Gold", hex: "#E3C98F" },
            { label: "Ivory Mogra", hex: "#F7EDE8" },
          ],
          signatureElements: [
            "Laser-cut gold jali backdrops & scalloped Mughal arches",
            "Fresh jasmine garlands and antique brass pillar candle clusters",
            "Plush burgundy velvet lounge seating with gold trim",
          ],
          imageId: "royal-mughal-stage",
          whatsappContext: "Assalam-o-Alaikum, I am interested in the Royal Mughal decor theme.",
        },
        {
          id: "modern-minimal",
          name: "Modern Minimal",
          urduName: "نفیس جدید انداز",
          mood: "Sculptural Geometry & Soft Monochromes",
          description:
            "Clean brushed-metal frames, architectural curves, mirror-finish aisles, and dense single-tone floral clouds for contemporary ballrooms.",
          palette: [
            { label: "Obsidian", hex: "#141113" },
            { label: "Champagne Brass", hex: "#E3C98F" },
            { label: "Warm Linen", hex: "#F4ECE6" },
            { label: "Rose Taupe", hex: "#C98B7B" },
          ],
          signatureElements: [
            "Brushed champagne geometric arches with asymmetrical florals",
            "Reflective runway aisles and crystal taper candelabras",
            "Tailored dark linen dining with minimalist menu stationery",
          ],
          imageId: "barat-crystal-dome",
          whatsappContext: "Assalam-o-Alaikum, I am interested in the Modern Minimal decor theme.",
        },
        {
          id: "floral-garden",
          name: "Floral Garden",
          urduName: "باغِ گلاب",
          mood: "Sunlit Botanicals & Estate Lawns",
          description:
            "Designed for daytime Nikkah ceremonies and golden-hour Walima receptions on lush Lahore lawns—airy ivory drapery and overflowing garden blooms.",
          palette: [
            { label: "Blush Ivory", hex: "#F7EDE8" },
            { label: "Dusty Rose", hex: "#C98B7B" },
            { label: "Soft Gold", hex: "#E3C98F" },
            { label: "Deep Olive", hex: "#3A4435" },
          ],
          signatureElements: [
            "Open pavilion frames dressed in hydrangeas, peonies, and foliage",
            "Soft ivory sheer draping that catches natural breeze and sunlight",
            "Botanical aisle runners with warm brass hurricane lanterns",
          ],
          imageId: "garden-walima",
          whatsappContext: "Assalam-o-Alaikum, I am interested in the Floral Garden decor theme.",
        },
        {
          id: "fairy-light-night",
          name: "Fairy-Light Night",
          urduName: "ستاروں بھری رات",
          mood: "Canopies of Warm Amber Light",
          description:
            "Thousands of warm-white fairy lights woven overhead with suspended lanterns and glowing entrance tunnels for magical evening festivities.",
          palette: [
            { label: "Midnight Noir", hex: "#0E0B0D" },
            { label: "Warm Amber", hex: "#E3C98F" },
            { label: "Marigold", hex: "#D98A2B" },
            { label: "Crimson Accent", hex: "#5A1428" },
          ],
          signatureElements: [
            "Multi-arch fairy-light entrance tunnels lined with glass candles",
            "Overhead starlight canopies across open lawns and courtyards",
            "Warm pin-spot illumination highlighting stage and table florals",
          ],
          imageId: "fairy-light-tunnel",
          whatsappContext: "Assalam-o-Alaikum, I am interested in the Fairy-Light Night decor theme.",
        },
      ],
    },
    packages: {
      kicker: "Tailored Investment",
      heading: "Event Packages Built Around Your Scope",
      intro:
        "Every venue, guest count, and floral choice is unique. Select a tier to start a custom quote conversation directly on WhatsApp.",
      recommendedTag: "Most Popular Choice",
      ctaLabel: "Get Quote on WhatsApp",
      items: [
        {
          id: "essential",
          name: "Essential",
          subtitle: "Intimate Gatherings, Dholkis & Engagements",
          priceLabel: "Custom quote on WhatsApp",
          features: [
            "Custom focal stage or lounge backdrop styling",
            "Coordinated entrance welcome decor & signage",
            "Curated fresh floral accents & warm ambient lighting",
            "Dedicated on-site setup and post-event dismantling",
            "[Editable — customize inclusions for your studio]",
          ],
          whatsappContext: "Assalam-o-Alaikum, please share a custom quote for the Essential Package.",
        },
        {
          id: "signature",
          name: "Signature",
          subtitle: "Full Single-Day Mehndi, Barat, or Walima",
          priceLabel: "Custom quote on WhatsApp",
          highlighted: true,
          features: [
            "Bespoke architectural stage design & 3D concept moodboard",
            "Grand illuminated entrance walkway & photo corner",
            "VIP family dining tablescapes, runners & candle styling",
            "Full fresh floral orchestration & architectural pin-lighting",
            "Lead event coordinator on-site throughout the event",
          ],
          whatsappContext: "Assalam-o-Alaikum, please share a custom quote for the Signature Package.",
        },
        {
          id: "royal",
          name: "Royal",
          subtitle: "Multi-Day Full Wedding Architecture",
          priceLabel: "Custom quote on WhatsApp",
          features: [
            "Complete Mehndi, Barat & Walima creative direction",
            "Custom-fabricated Mughal or contemporary structures",
            "Ceiling installations, chandeliers & full-venue lighting rig",
            "End-to-end vendor & timeline management across all days",
            "Senior production & hospitality team dedicated to your family",
          ],
          whatsappContext: "Assalam-o-Alaikum, please share a custom quote for the Royal Package.",
        },
      ],
    },
    portfolio: {
      kicker: "Selected Moments",
      heading: "Curated Celebrations Across Lahore",
      intro:
        "Filter by occasion or select any frame to inspect lighting, floral density, and stage proportions up close.",
      allFilter: "All",
      categories: ["Mehndi", "Barat", "Walima", "Birthdays", "Corporate"],
      inquireThisLook: "Book This Style on WhatsApp",
      closeLightbox: "Close gallery preview",
      prevImage: "Previous image",
      nextImage: "Next image",
    },
    process: {
      kicker: "Our Method",
      heading: "How We Bring Your Event to Life",
      intro:
        "A calm, transparent four-step workflow designed so families can enjoy every moment without operational stress.",
      steps: [
        {
          number: "01",
          title: "Message Us",
          description:
            "Share your event date, preferred Lahore venue, and celebration style on WhatsApp for a prompt initial consultation.",
        },
        {
          number: "02",
          title: "Concept & Moodboard",
          description:
            "We align on color palettes, floral direction, stage proportions, and lighting layouts tailored to your space and budget.",
        },
        {
          number: "03",
          title: "Setup & Decor",
          description:
            "Our production, floral, and lighting teams arrive ahead of schedule to construct, style, and test every detail before guests arrive.",
        },
        {
          number: "04",
          title: "Enjoy Your Event",
          description:
            "Step into a finished, luminous venue while our on-ground coordinators manage cues, timelines, and smooth hospitality.",
        },
      ],
    },
    testimonials: {
      kicker: "Client Reflections",
      heading: "Words from Families & Hosts",
      intro:
        "Editable placeholder slots reserved for genuine verified client reviews—never fabricated quotes.",
      prevLabel: "Previous review",
      nextLabel: "Next review",
      slots: [
        {
          id: "review-1",
          quote:
            "[Add real review — e.g. Share how SK Events transformed your family's Mehndi or Barat stage, floral quality, and punctuality.]",
          clientName: "[Add Client Name]",
          eventContext: "[Event Type & Venue, Lahore — Editable]",
        },
        {
          id: "review-2",
          quote:
            "[Add real review — e.g. Highlight communication on WhatsApp, custom theme execution, and guest hospitality experience.]",
          clientName: "[Add Client Name]",
          eventContext: "[Walima Reception, Lahore — Editable]",
        },
        {
          id: "review-3",
          quote:
            "[Add real review — e.g. Note on corporate gala or milestone birthday staging, lighting design, and setup reliability.]",
          clientName: "[Add Client Name]",
          eventContext: "[Corporate / Milestone Event — Editable]",
        },
      ],
    },
    faq: {
      kicker: "Planning Essentials",
      heading: "Frequently Asked Questions",
      intro:
        "Answers to common planning questions for weddings and private events in Lahore. All details are customizable.",
      items: [
        {
          id: "advance-booking",
          question: "How far in advance should we book SK Events?",
          answer:
            "For peak winter wedding months in Lahore (November to February), we recommend reaching out 2 to 4 months in advance so your preferred dates and custom production slots are reserved. Last-minute availability can also be checked directly on WhatsApp.",
        },
        {
          id: "outside-venues",
          question: "Do you work with outside venues, marquees, and private farmhouses?",
          answer:
            "Yes. We style events across major Lahore marquees, hotel ballrooms, heritage courtyards, Canal Road farmhouses, DHA lawns, and private residences, coordinating directly with venue management on power and load-in schedules.",
        },
        {
          id: "custom-themes",
          question: "Can we request a custom color palette or bespoke stage design?",
          answer:
            "Absolutely. Every stage, entrance, and floral arrangement can be customized to match bridal outfits, family preferences, and venue architecture—whether you prefer Royal Mughal, contemporary minimal, or lush garden styles.",
        },
        {
          id: "travel-outside",
          question: "Does SK Events travel outside Lahore?",
          answer:
            "While our studio and production base is in Lahore, we regularly take on destination weddings and full-scale setups across Punjab and major cities in Pakistan depending on schedule and project scope.",
        },
        {
          id: "payment-plans",
          question: "How do quotes and payment schedules work?",
          answer:
            "Because every event varies in floral volume, custom fabrication, and venue size, we prepare a tailored quote after understanding your requirements on WhatsApp. Booking is confirmed with a retainer, followed by structured milestone installments prior to the event.",
        },
      ],
    },
    booking: {
      kicker: "Reserve Your Date",
      heading: "Begin Your Custom Quote on WhatsApp",
      intro:
        "Share your celebration details below. Submitting sends a neatly structured summary straight to our planning desk on WhatsApp.",
      directTitle: "Prefer a Direct Conversation?",
      directBody:
        "Speak with our Lahore planning team immediately by phone or WhatsApp for venue walkthroughs and date availability.",
      callLabel: "Call",
      whatsappDirectLabel: "Chat Directly on WhatsApp",
      fields: {
        name: "Your Full Name",
        namePlaceholder: "Enter your name",
        eventType: "Event Type",
        eventTypes: [
          "Full Wedding Planning",
          "Mehndi / Dholki",
          "Barat",
          "Walima",
          "Engagement / Nikkah",
          "Birthday Celebration",
          "Corporate Event",
        ],
        date: "Preferred Event Date",
        guests: "Estimated Guest Count",
        guestsPlaceholder: "e.g. 300 guests",
        area: "Venue or Area in Lahore",
        areaPlaceholder: "e.g. DHA Phase 6, Gulberg, Canal Farmhouse",
        notes: "Theme, Floral & Decor Notes",
        notesPlaceholder:
          "Share your preferred colors, venue name, or any inspiration...",
      },
      submitCta: "Send Booking Inquiry on WhatsApp",
      validationError: "Please enter your name and select an event type to continue.",
      submittedNotice:
        "Opening WhatsApp with your structured inquiry. If a new tab did not open, click the direct WhatsApp button on the left.",
    },
    contact: {
      kicker: "Lahore Studio",
      heading: "Visit or Reach SK Events",
      addressLabel: "Studio Address",
      cityLabel: "City & Region",
      phoneLabel: "Phone & WhatsApp",
      hoursLabel: "Consultation Hours",
      callCta: "Call 0303 6017959",
      whatsappCta: "Message on WhatsApp",
      mapTitle: "SK Events Lahore Location Map",
    },
    footer: {
      tagline:
        "Architectural wedding planning, floral styling, and luminous celebration design crafted in Lahore, Pakistan.",
      quickLinksTitle: "Explore",
      servicesTitle: "Specialties",
      visitTitle: "Lahore Desk",
      urduBlessing: "خوشیاں سدا سلامت رہیں",
      urduBlessingEn: "May your celebrations always remain blessed",
      copyright: "All rights reserved.",
    },
    floatingWa: {
      bubbleText: "Assalam-o-Alaikum! Planning an event? Chat with us 👋",
      dismissLabel: "Dismiss WhatsApp greeting",
      ariaLabel: "Chat with SK Events on WhatsApp",
      defaultMessage:
        "Assalam-o-Alaikum SK Events! I am planning an upcoming celebration and would love to discuss decor and availability.",
    },
  },
  ur: {
    nav: {
      services: "خدمات",
      themes: "تھیمز",
      packages: "پیکجز",
      portfolio: "پورٹ فولیو",
      contact: "رابطہ",
      bookCta: "واٹس ایپ پر بکنگ",
      langToggle: "EN",
      openMenu: "مینو کھولیں",
      closeMenu: "مینو بند کریں",
    },
    hero: {
      locationLine: "لاہور، پنجاب · شادیوں اور تقریبات کی شاہانہ آرائش",
      headline: "آپ کی تقریب، خوبصورتی اور وقار کے ساتھ",
      urduSubline: "آپ کی خوشیاں، شاہانہ انداز میں سجی ہوئی",
      description:
        "لاہور میں ڈھولکی اور مہندی کے روایتی صحن سے لے کر بارات اور ولیمے کے پُروقار استقبالیہ تک، ایس کے ایونٹس دلکش اسٹیج، تازہ پھولوں اور روشنیوں کی مکمل منصوبہ بندی فراہم کرتا ہے۔",
      primaryCta: "واٹس ایپ پر بکنگ کریں",
      secondaryCta: "ہمارا کام دیکھیں",
      scrollCue: "مزید دیکھنے کے لیے نیچے اسکرول کریں",
    },
    trustStrip: {
      pillars: [
        {
          title: "مکمل منصوبہ بندی",
          detail: "ابتدائی تصور سے رخصتی تک مکمل نگرانی",
        },
        {
          title: "منفرد کسٹم تھیمز",
          detail: "مغل، فلورل اور جدید اسٹیج ڈیزائن",
        },
        {
          title: "بروقت تیاری",
          detail: "مہمانوں کی آمد سے پہلے مکمل سیٹ اپ",
        },
        {
          title: "لاہور اور دیگر شہر",
          detail: "مارکیز، فارم ہاؤسز، لانز اور نجی تقریبات",
        },
      ],
      editableMetricsHeading: "اسٹوڈیو کی نمایاں معلومات (قابلِ ترمیم)",
      editableMetrics: [
        { valuePlaceholder: "[سال شامل کریں]", label: "لاہور میں تجربے کے سال" },
        { valuePlaceholder: "[تعداد شامل کریں]", label: "کامیاب تقریبات" },
        { valuePlaceholder: "[مقامات شامل کریں]", label: "لاہور کے وینیوز" },
      ],
    },
    services: {
      kicker: "ہماری خصوصیات",
      heading: "آپ کی خوشی کے ہر باب کے لیے خصوصی انتظامات",
      intro:
        "ہر تقریب کو آپ کے وینیو، خاندانی روایات اور پھولوں کے ذوق کے مطابق الگ انداز سے ڈیزائن کیا جاتا ہے۔",
      bookLabel: "واٹس ایپ پر بک کریں",
      items: [
        {
          id: "wedding-planning",
          number: "01",
          title: "مکمل ویڈنگ پلاننگ",
          subtitle: "کئی دن کی مکمل رہنمائی",
          description:
            "ٹائم لائن، وینڈر کوآرڈینیشن، فلور پلاننگ اور ہر رسم کی پُرسکون اور منظم انجام دہی۔",
          imageId: "royal-mughal-stage",
          spanClass: "lg:col-span-7",
          whatsappContext: "Assalam-o-Alaikum, I want to book Full Wedding Planning with SK Events.",
        },
        {
          id: "mehndi-dholki",
          number: "02",
          title: "مہندی اور ڈھولکی",
          subtitle: "رنگا رنگ روایتی ماحول",
          description:
            "گیندے کے پھولوں کی محرابیں، گدہ سیٹنگ، پیتل کی لالٹینیں، جھولے اور روایتی بیٹھک کا دلکش انتظام۔",
          imageId: "mehndi-courtyard",
          spanClass: "lg:col-span-5",
          whatsappContext: "Assalam-o-Alaikum, I want to book Mehndi & Dholki decor with SK Events.",
        },
        {
          id: "barat-walima",
          number: "03",
          title: "بارات اور ولیمہ",
          subtitle: "شاہانہ استقبالیہ ڈیزائن",
          description:
            "عظیم الشان اسٹیج، شیشے کی راہداری، معلق پھولوں کے جھومر اور وی آئی پی فیملی ڈائننگ سیٹ اپ۔",
          imageId: "barat-crystal-dome",
          spanClass: "lg:col-span-5",
          whatsappContext: "Assalam-o-Alaikum, I want to book Barat & Walima planning and decor with SK Events.",
        },
        {
          id: "stage-floral",
          number: "04",
          title: "اسٹیج اور فلورل ڈیکور",
          subtitle: "تازہ پھولوں کی تراش خراش",
          description:
            "مخمل، نقش و نگار والی جالی اور سنہری فریم پر تازہ گلاب، آرکڈ، موتیا اور ہائیڈرینجیا کی آرائش۔",
          imageId: "garden-walima",
          spanClass: "lg:col-span-7",
          whatsappContext: "Assalam-o-Alaikum, I want to book Stage & Floral Decor with SK Events.",
        },
        {
          id: "lighting-entrances",
          number: "05",
          title: "لائٹنگ اور داخلی راستے",
          subtitle: "یادگار پہلا تاثر",
          description:
            "فیری لائٹس سے سجی مغل محرابیں، موم بتیوں سے روشن راہداری اور پُراثر اسپاٹ لائٹنگ۔",
          imageId: "fairy-light-tunnel",
          spanClass: "lg:col-span-5",
          whatsappContext: "Assalam-o-Alaikum, I want to book Lighting & Entrance Design with SK Events.",
        },
        {
          id: "birthdays-corporate",
          number: "06",
          title: "سالگرہ، منگنی اور کارپوریٹ ایونٹس",
          subtitle: "نجی اور پیشہ ورانہ تقریبات",
          description:
            "شائستہ ٹیبل سیٹنگ، برانڈڈ اسٹیج بیک ڈراپس اور مہمان نوازی کا معیاری انتظام۔",
          imageId: "banquet-tablescape",
          spanClass: "lg:col-span-7",
          whatsappContext: "Assalam-o-Alaikum, I want to book a Birthday, Engagement, or Corporate Event with SK Events.",
        },
      ],
    },
    themes: {
      kicker: "نمایاں ڈیزائن",
      heading: "آپ کے وینیو کے مطابق چار منفرد انداز",
      intro:
        "ہمارے منتخب کردہ ڈیکور اسٹائل دیکھیں۔ ہر رنگ، محراب اور پھولوں کا انتخاب لاہور میں آپ کے وینیو کے مطابق ترتیب دیا جاتا ہے۔",
      paletteLabel: "رنگوں کا امتزاج",
      elementsLabel: "نمایاں عناصر",
      inquireCta: "اس تھیم کے لیے واٹس ایپ کریں",
      items: [
        {
          id: "royal-mughal",
          name: "شاہی مغل",
          urduName: "شاہی مغل انداز",
          mood: "تاریخی فنِ تعمیر اور مخملی وقار",
          description:
            "لاہور قلعے کی روایات سے متاثر محرابیں، شیمپین گولڈ جالی، گہرا برگنڈی مخمل اور تازہ موتیا کی لڑیاں۔",
          palette: [
            { label: "گہرا سیاہ", hex: "#0E0B0D" },
            { label: "برگنڈی", hex: "#5A1428" },
            { label: "شیمپین گولڈ", hex: "#E3C98F" },
            { label: "موتیا سفید", hex: "#F7EDE8" },
          ],
          signatureElements: [
            "سنہری جالی بیک ڈراپ اور مغل محرابیں",
            "تازہ موتیا کے ہار اور پیتل کے شمعدان",
            "گہرے مخملی صوفے اور سنہری آرائش",
          ],
          imageId: "royal-mughal-stage",
          whatsappContext: "Assalam-o-Alaikum, I am interested in the Royal Mughal decor theme.",
        },
        {
          id: "modern-minimal",
          name: "ماڈرن منیمل",
          urduName: "نفیس جدید انداز",
          mood: "نفیس خطوط اور شیشے کی چمک",
          description:
            "برشڈ گولڈ فریمز، آئینے والی راہداری اور ہم آہنگ پھولوں کے گلدستے جو جدید ہالز کے لیے موزوں ہیں۔",
          palette: [
            { label: "سیاہ", hex: "#141113" },
            { label: "شیمپین پیتل", hex: "#E3C98F" },
            { label: "لائٹ آئیوری", hex: "#F4ECE6" },
            { label: "روز گولڈ", hex: "#C98B7B" },
          ],
          signatureElements: [
            "شیمپین گولڈ جیومیٹرک اسٹیج فریم",
            "آئینہ دار واک وے اور کرسٹل کینڈل اسٹینڈ",
            "نفیس ٹیبل سیٹنگ اور مینو کارڈز",
          ],
          imageId: "barat-crystal-dome",
          whatsappContext: "Assalam-o-Alaikum, I am interested in the Modern Minimal decor theme.",
        },
        {
          id: "floral-garden",
          name: "فلورل گارڈن",
          urduName: "باغِ گلاب",
          mood: "قدرتی روشنی اور کھلا باغیچہ",
          description:
            "دن کے نکاح اور شام کے ولیمے کے لیے لاہور کے کھلے لانز میں ہلکے گلابی و سفید پھولوں کی دلکش آرائش۔",
          palette: [
            { label: "بلش آئیوری", hex: "#F7EDE8" },
            { label: "ڈسٹی روز", hex: "#C98B7B" },
            { label: "نرم سنہری", hex: "#E3C98F" },
            { label: "زیتونی سبز", hex: "#3A4435" },
          ],
          signatureElements: [
            "ہائیڈرینجیا اور پیونیز سے سجا کھلا پویلین",
            "ہوا میں لہراتے سفید پردے",
            "پھولوں والی راہداری اور لالٹینیں",
          ],
          imageId: "garden-walima",
          whatsappContext: "Assalam-o-Alaikum, I am interested in the Floral Garden decor theme.",
        },
        {
          id: "fairy-light-night",
          name: "فیری لائٹ نائٹ",
          urduName: "ستاروں بھری رات",
          mood: "سنہری روشنیوں کی چادر",
          description:
            "ہزاروں گرم سنہری فیری لائٹس، معلق لالٹینیں اور روشن داخلی سرنگ جو رات کی تقریبات کو جادوئی بناتی ہے۔",
          palette: [
            { label: "شبِ سیاہ", hex: "#0E0B0D" },
            { label: "عنبری سنہری", hex: "#E3C98F" },
            { label: "گیندا نارنجی", hex: "#D98A2B" },
            { label: "قرمزی", hex: "#5A1428" },
          ],
          signatureElements: [
            "موم بتیوں اور فیری لائٹس والی داخلی محراب",
            "کھلے آسمان تلے روشنیوں کا جال",
            "اسٹیج اور میزوں پر اسپاٹ لائٹنگ",
          ],
          imageId: "fairy-light-tunnel",
          whatsappContext: "Assalam-o-Alaikum, I am interested in the Fairy-Light Night decor theme.",
        },
      ],
    },
    packages: {
      kicker: "منفرد پیکجز",
      heading: "آپ کی تقریب کے مطابق موزوں پیکیج",
      intro:
        "ہر وینیو اور مہمانوں کی تعداد کے مطابق قیمت طے کی جاتی ہے۔ اپنا کسٹم کوٹ حاصل کرنے کے لیے واٹس ایپ پر رابطہ کریں۔",
      recommendedTag: "سب سے مقبول انتخاب",
      ctaLabel: "واٹس ایپ پر قیمت معلوم کریں",
      items: [
        {
          id: "essential",
          name: "ایسنشل",
          subtitle: "مختصر تقریبات، ڈھولکی اور منگنی",
          priceLabel: "Custom quote on WhatsApp",
          features: [
            "فوکل اسٹیج یا بیک ڈراپ کی مکمل سجاوٹ",
            "خوش آمدید داخلی راستے کی آرائش",
            "تازہ پھولوں اور مدھم روشنیوں کا امتزاج",
            "بروقت تنصیب اور تقریب کے بعد سمیٹنا",
            "[قابلِ ترمیم — اپنی مرضی کی تفصیلات شامل کریں]",
          ],
          whatsappContext: "Assalam-o-Alaikum, please share a custom quote for the Essential Package.",
        },
        {
          id: "signature",
          name: "سگنیچر",
          subtitle: "مہندی، بارات یا ولیمہ کی مکمل تقریب",
          priceLabel: "Custom quote on WhatsApp",
          highlighted: true,
          features: [
            "کسٹم اسٹیج ڈیزائن اور تھیم موڈ بورڈ",
            "روشن داخلی راہداری اور فوٹو کارنر",
            "وی آئی پی فیملی ڈائننگ اور کینڈل اسٹائلنگ",
            "بھرپور تازہ پھول اور آرکیٹیکچرل لائٹنگ",
            "تقریب کے دوران موقع پر موجود کوآرڈینیٹر",
          ],
          whatsappContext: "Assalam-o-Alaikum, please share a custom quote for the Signature Package.",
        },
        {
          id: "royal",
          name: "رائل",
          subtitle: "کئی دنوں پر مشتمل مکمل شادی",
          priceLabel: "Custom quote on WhatsApp",
          features: [
            "مہندی، بارات اور ولیمہ کی مکمل تخلیقی نگرانی",
            "مغل یا جدید طرز کے خصوصی اسٹرکچرز",
            "چھت کی آرائش، جھومر اور مکمل وینیو لائٹنگ",
            "تمام وینڈرز اور ٹائم لائن کی مکمل ذمہ داری",
            "خاندان کے لیے مخصوص سینئر پروڈکشن ٹیم",
          ],
          whatsappContext: "Assalam-o-Alaikum, please share a custom quote for the Royal Package.",
        },
      ],
    },
    portfolio: {
      kicker: "منتخب کام",
      heading: "لاہور میں سجائی گئی چند جھلکیاں",
      intro:
        "تقریب کی قسم کے مطابق فلٹر کریں یا تفصیل دیکھنے کے لیے کسی بھی تصویر پر کلک کریں۔",
      allFilter: "تمام",
      categories: ["Mehndi", "Barat", "Walima", "Birthdays", "Corporate"],
      inquireThisLook: "اس طرز کے لیے واٹس ایپ کریں",
      closeLightbox: "تصویر بند کریں",
      prevImage: "پچھلی تصویر",
      nextImage: "اگلی تصویر",
    },
    process: {
      kicker: "طریقہ کار",
      heading: "آپ کی تقریب کو حقیقت بنانے کے چار مراحل",
      intro:
        "ایک سادہ اور شفاف طریقہ کار تاکہ آپ بغیر کسی پریشانی کے اپنی خوشیاں منا سکیں۔",
      steps: [
        {
          number: "01",
          title: "ہمیں پیغام بھیجیں",
          description:
            "واٹس ایپ پر تاریخ، وینیو اور تقریب کی نوعیت شیئر کریں تاکہ فوری مشاورت شروع ہو سکے۔",
        },
        {
          number: "02",
          title: "تصور اور موڈ بورڈ",
          description:
            "آپ کے وینیو اور بجٹ کے مطابق رنگوں، پھولوں، اسٹیج اور لائٹنگ کا مکمل خاکہ طے کیا جاتا ہے۔",
        },
        {
          number: "03",
          title: "تیاری اور آرائش",
          description:
            "ہماری ٹیم مقررہ وقت سے پہلے پہنچ کر ہر اسٹرکچر، پھول اور روشنی کو مکمل کرتی ہے۔",
        },
        {
          number: "04",
          title: "تقریب کا لطف اٹھائیں",
          description:
            "آپ مہمانوں کے ساتھ خوشیاں منائیں جبکہ ہماری ٹیم تمام انتظامات سنبھالتی ہے۔",
        },
      ],
    },
    testimonials: {
      kicker: "تاثرات",
      heading: "خاندانوں اور میزبانوں کے الفاظ",
      intro:
        "حقیقی کلائنٹ ریویوز کے لیے مختص جگہ — یہاں آپ اپنے اصل کلائنٹس کے تاثرات شامل کر سکتے ہیں۔",
      prevLabel: "پچھلا تاثر",
      nextLabel: "اگلا تاثر",
      slots: [
        {
          id: "review-1",
          quote:
            "[حقیقی ریویو شامل کریں — مثلاً مہندی یا بارات کے اسٹیج، پھولوں کے معیار اور وقت کی پابندی کے بارے میں تاثر۔]",
          clientName: "[کلائنٹ کا نام شامل کریں]",
          eventContext: "[تقریب اور وینیو، لاہور — قابلِ ترمیم]",
        },
        {
          id: "review-2",
          quote:
            "[حقیقی ریویو شامل کریں — واٹس ایپ پر رابطے، کسٹم تھیم اور مہمانوں کے تجربے کے بارے میں۔]",
          clientName: "[کلائنٹ کا نام شامل کریں]",
          eventContext: "[ولیمہ استقبالیہ، لاہور — قابلِ ترمیم]",
        },
        {
          id: "review-3",
          quote:
            "[حقیقی ریویو شامل کریں — کارپوریٹ یا سالگرہ کی تقریب اور لائٹنگ کے معیار کے بارے میں۔]",
          clientName: "[کلائنٹ کا نام شامل کریں]",
          eventContext: "[کارپوریٹ / خصوصی تقریب — قابلِ ترمیم]",
        },
      ],
    },
    faq: {
      kicker: "اہم سوالات",
      heading: "اکثر پوچھے جانے والے سوالات",
      intro:
        "لاہور میں شادیوں اور تقریبات کی بکنگ سے متعلق عام سوالات کے جوابات۔",
      items: [
        {
          id: "advance-booking",
          question: "تقریب سے کتنی دیر پہلے بکنگ کروانی چاہیے؟",
          answer:
            "لاہور میں شادیوں کے مصروف موسم (نومبر تا فروری) کے لیے دو سے چار ماہ قبل رابطہ کرنا بہتر ہے، تاہم قریبی تاریخوں کے لیے بھی واٹس ایپ پر دستیابی معلوم کی جا سکتی ہے۔",
        },
        {
          id: "outside-venues",
          question: "کیا آپ مارکیز، ہوٹلز اور نجی فارم ہاؤسز میں کام کرتے ہیں؟",
          answer:
            "جی ہاں، ہم لاہور کی تمام نمایاں مارکیز، ہوٹل بال رومز، کینال فارم ہاؤسز، ڈی ایچ اے اور نجی گھروں میں مکمل سیٹ اپ کرتے ہیں۔",
        },
        {
          id: "custom-themes",
          question: "کیا ہم اپنی پسند کے رنگ اور کسٹم اسٹیج ڈیزائن بنوا سکتے ہیں؟",
          answer:
            "یقیناً۔ ہر اسٹیج، داخلی راستہ اور پھولوں کی ترتیب آپ کے ملبوسات، ذوق اور وینیو کے مطابق خصوصی طور پر ڈیزائن کی جا سکتی ہے۔",
        },
        {
          id: "travel-outside",
          question: "کیا ایس کے ایونٹس لاہور سے باہر بھی سروس فراہم کرتا ہے؟",
          answer:
            "ہمارا مرکزی اسٹوڈیو لاہور میں ہے، تاہم شیڈول اور تقریب کی نوعیت کے مطابق ہم پنجاب اور پاکستان کے دیگر شہروں میں بھی سروس فراہم کرتے ہیں۔",
        },
        {
          id: "payment-plans",
          question: "کوٹیشن اور ادائیگی کا طریقہ کار کیا ہے؟",
          answer:
            "ہر تقریب کا خرچ وینیو، پھولوں اور اسٹرکچر کے لحاظ سے مختلف ہوتا ہے۔ واٹس ایپ پر تفصیلات جاننے کے بعد کسٹم کوٹ دیا جاتا ہے اور ایڈوانس بکنگ کے بعد مراحل میں ادائیگی طے کی جاتی ہے۔",
        },
      ],
    },
    booking: {
      kicker: "تاریخ محفوظ کریں",
      heading: "واٹس ایپ پر کسٹم کوٹ حاصل کریں",
      intro:
        "ذیل میں اپنی تقریب کی تفصیلات درج کریں۔ فارم جمع کرانے پر ایک منظم پیغام براہِ راست ہمارے واٹس ایپ پر کھل جائے گا۔",
      directTitle: "براہِ راست بات کرنا چاہتے ہیں؟",
      directBody:
        "تاریخ کی دستیابی یا وینیو وزٹ کے لیے لاہور میں ہماری ٹیم سے فون یا واٹس ایپ پر فوری رابطہ کریں۔",
      callLabel: "کال کریں",
      whatsappDirectLabel: "براہِ راست واٹس ایپ چیٹ",
      fields: {
        name: "آپ کا پورا نام",
        namePlaceholder: "اپنا نام لکھیں",
        eventType: "تقریب کی قسم",
        eventTypes: [
          "مکمل ویڈنگ پلاننگ",
          "مہندی / ڈھولکی",
          "بارات",
          "ولیمہ",
          "منگنی / نکاح",
          "سالگرہ کی تقریب",
          "کارپوریٹ ایونٹ",
        ],
        date: "متوقع تاریخ",
        guests: "مہمانوں کی متوقع تعداد",
        guestsPlaceholder: "مثلاً 300 مہمان",
        area: "لاہور میں علاقہ یا وینیو",
        areaPlaceholder: "مثلاً ڈی ایچ اے فیز 6، گلبرگ",
        notes: "تھیم، پھولوں یا سجاوٹ کے نوٹس",
        notesPlaceholder: "اپنے پسندیدہ رنگ، وینیو یا کسی خاص خواہش کے بارے میں لکھیں...",
      },
      submitCta: "واٹس ایپ پر تفصیلات بھیجیں",
      validationError: "براہِ کرم آگے بڑھنے کے لیے اپنا نام اور تقریب کی قسم درج کریں۔",
      submittedNotice:
        "آپ کے پیغام کے ساتھ واٹس ایپ کھل رہا ہے۔ اگر نیا ٹیب نہ کھلے تو بائیں جانب واٹس ایپ بٹن استعمال کریں۔",
    },
    contact: {
      kicker: "لاہور اسٹوڈیو",
      heading: "ایس کے ایونٹس سے رابطہ کریں",
      addressLabel: "پتہ",
      cityLabel: "شہر",
      phoneLabel: "فون اور واٹس ایپ",
      hoursLabel: "اوقاتِ کار",
      callCta: "0303 6017959 پر کال کریں",
      whatsappCta: "واٹس ایپ پر پیغام بھیجیں",
      mapTitle: "ایس کے ایونٹس لاہور نقشہ",
    },
    footer: {
      tagline:
        "لاہور، پاکستان میں شادیوں کی مکمل منصوبہ بندی، پھولوں کی آرائش اور روشنیوں سے سجی یادگار تقریبات۔",
      quickLinksTitle: "اہم لنکس",
      servicesTitle: "خصوصی خدمات",
      visitTitle: "لاہور رابطہ",
      urduBlessing: "خوشیاں سدا سلامت رہیں",
      urduBlessingEn: "آپ کی خوشیاں ہمیشہ آباد رہیں",
      copyright: "جملہ حقوق محفوظ ہیں۔",
    },
    floatingWa: {
      bubbleText: "السلام علیکم! کیا آپ کسی تقریب کی تیاری کر رہے ہیں؟ ہم سے بات کریں 👋",
      dismissLabel: "پیغام بند کریں",
      ariaLabel: "ایس کے ایونٹس سے واٹس ایپ پر بات کریں",
      defaultMessage:
        "Assalam-o-Alaikum SK Events! I am planning an upcoming celebration and would love to discuss decor and availability.",
    },
  },
};
