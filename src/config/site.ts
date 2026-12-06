/**
 * SK EVENTS — CENTRALIZED BUSINESS & MEDIA CONFIGURATION
 * Edit this single file to update business details, address, hours, services,
 * packages, testimonials, FAQs, and image URLs across the entire website.
 */

export const WHATSAPP_NUMBER = "923036017959";

export const BUSINESS_CONFIG = {
  name: "SK Events",
  tagline: "Lahore Royal Noir Wedding & Event Architecture",
  city: "Lahore, Punjab, Pakistan",
  address: "[ADD EXACT ADDRESS]",
  displayPhone: "0303 6017959",
  whatsappNumber: WHATSAPP_NUMBER,
  telHref: "tel:03036017959",
  hours: "[Add studio hours — e.g. Monday to Sunday, 11:00 AM – 9:00 PM]",
  emailPlaceholder: "[Add studio email if desired]",
  lahoreAreas: [
    "DHA Lahore",
    "Gulberg",
    "Model Town",
    "Bahria Town",
    "Cantt",
    "Johar Town",
    "Canal Road Farmhouses",
    "Walled City Heritage Venues",
  ],
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function getGoogleMapEmbedUrl(): string {
  const isPlaceholder =
    !BUSINESS_CONFIG.address ||
    BUSINESS_CONFIG.address.includes("[ADD EXACT ADDRESS]");
  const query = isPlaceholder
    ? "Lahore, Punjab, Pakistan"
    : `${BUSINESS_CONFIG.address}, ${BUSINESS_CONFIG.city}`;
  return `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;
}

export interface SiteImageAsset {
  id: string;
  src: string;
  alt: string;
  altUr: string;
  category: "Mehndi" | "Barat" | "Walima" | "Birthdays" | "Corporate";
  title: string;
  titleUr: string;
  venue: string;
  venueUr: string;
}

/**
 * SINGLE IMAGE CONFIG ARRAY
 * Swap any `src` URL here to replace site photography across Hero, Services,
 * Signature Themes, and Portfolio without editing component files.
 */
export const SITE_IMAGES: SiteImageAsset[] = [
  {
    id: "royal-mughal-stage",
    src: "/src/assets/images/hero_royal_stage_1796574105387.jpg",
    alt: "Grand Mughal arch wedding stage in deep burgundy velvet and champagne gold jali with cascading ivory roses in Lahore",
    altUr: "لاہور میں گہرے برگنڈی مخمل اور شیمپین گولڈ جالی کے ساتھ شاہی مغل محراب والا شادی اسٹیج",
    category: "Barat",
    title: "Shahi Jali & Velvet Barat Stage",
    titleUr: "شاہی جالی اور مخملی بارات اسٹیج",
    venue: "Lahore Heritage Courtyard",
    venueUr: "لاہور ہیریٹیج صحن",
  },
  {
    id: "mehndi-courtyard",
    src: "/src/assets/images/mehndi_marigold_decor_1796574104391.jpg",
    alt: "Vibrant Pakistani Mehndi and Dholki courtyard decorated with marigold garlands, brass lanterns, and embroidered cushions",
    altUr: "گیندے کے پھولوں، پیتل کی لالٹینوں اور کڑھائی والے کشن سے سجا پاکستانی مہندی اور ڈھولکی کا صحن",
    category: "Mehndi",
    title: "Genda Phool & Brass Lantern Mehndi",
    titleUr: "گیندا پھول اور پیتل کی لالٹین مہندی",
    venue: "Evening Haveli Setup, Lahore",
    venueUr: "شام حویلی سیٹ اپ، لاہور",
  },
  {
    id: "barat-crystal-dome",
    src: "/src/assets/images/barat_walima_mandap_1796574105175.jpg",
    alt: "Luxury Barat reception hall featuring an overhead orchid floral chandelier, crystal lighting, and mirrored walkway",
    altUr: "آرکڈ پھولوں کے جھومر، کرسٹل لائٹنگ اور آئینے والی راہداری کے ساتھ پرتعیش بارات ہال",
    category: "Barat",
    title: "Suspended Floral Dome & Mirror Aisle",
    titleUr: "معلق پھولوں کا گنبد اور شیشے کی راہداری",
    venue: "Grand Ballroom, Lahore",
    venueUr: "گرینڈ بال روم، لاہور",
  },
  {
    id: "banquet-tablescape",
    src: "/src/assets/images/floral_table_setting_1796574105398.jpg",
    alt: "Formal VIP dining table arrangement with brushed gold chargers, crystal goblets, taper candles, and blush roses",
    altUr: "سنہری پلیٹوں، کرسٹل گلاسز، موم بتیوں اور ہلکے گلابی گلابوں کے ساتھ وی آئی پی ڈائننگ سیٹ اپ",
    category: "Corporate",
    title: "Candlelit VIP Banquet & Gala Tablescape",
    titleUr: "موم بتیوں اور پھولوں سے سجا وی آئی پی ضیافت میز",
    venue: "Private Gala Dinner, Lahore",
    venueUr: "پرائیویٹ گالا ڈنر، لاہور",
  },
  {
    id: "fairy-light-tunnel",
    src: "/src/assets/images/mughal_entrance_lights_1796574106625.jpg",
    alt: "Pointed Mughal arch entrance tunnel illuminated with warm golden fairy lights, jasmine strands, and pillar candles",
    altUr: "سنہری فیری لائٹس، موتیا کی لڑیوں اور موم بتیوں سے روشن مغل محراب دار داخلی راستہ",
    category: "Birthdays",
    title: "Mogra & Fairy-Light Mughal Tunnel",
    titleUr: "موتیا اور فیری لائٹس مغل داخلی راہداری",
    venue: "Milestone Reception Entrance",
    venueUr: "خصوصی استقبالیہ داخلی راستہ",
  },
  {
    id: "garden-walima",
    src: "/src/assets/images/modern_floral_garden_1796574106461.jpg",
    alt: "Sunlit outdoor Walima reception stage framed in champagne gold with white hydrangeas and blush peonies in a Lahore garden",
    altUr: "لاہور کے باغ میں سفید ہائیڈرینجیا اور گلابی پیونیز کے ساتھ سنہری فریم والا ولیمہ اسٹیج",
    category: "Walima",
    title: "Golden Hour Lawn Walima Pavilion",
    titleUr: "سنہری شام کا باغیچہ ولیمہ پویلین",
    venue: "Canal Estate Lawn, Lahore",
    venueUr: "کینال اسٹیٹ لان، لاہور",
  },
];

export const getImageById = (id: string): SiteImageAsset =>
  SITE_IMAGES.find((img) => img.id === id) ?? SITE_IMAGES[0];
