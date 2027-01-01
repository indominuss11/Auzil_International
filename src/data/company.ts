/**
 * Central company data file.
 *
 * IMPORTANT: This is the single source of truth for factual claims about
 * Auzil International. Do not hardcode company facts (address, phone,
 * capacity, MOQ, export markets, certifications) anywhere else in the
 * codebase, import them from here instead.
 *
 * Fields marked "[PLACEHOLDER - CONFIRM]" are not yet verified and must be
 * confirmed by the business before launch. They intentionally are NOT
 * rendered as facts anywhere in the public UI; components that consume
 * them should hide the section entirely when the value is a placeholder.
 */

export const company = {
  legalName: "Auzil International",
  shortName: "Auzil",
  tagline: "FMCG manufacturing, brands and supply, led by over 30 years of industry experience",
  city: "Delhi",
  country: "India",
  countryCode: "IN",

  // Director details, confirmed by the business.
  director: {
    name: "Aman Arora",
    role: "Director",
    experienceStatement: "Over 30 years of industry experience",
    message:
      "Over the past three decades, I have seen products, markets and customer expectations evolve considerably. However, the foundations of a dependable manufacturing partnership remain unchanged: consistent quality, honest communication and a willingness to understand the customer's business. At Auzil International, we bring these values into every product we develop and manufacture.",
    portrait: {
      src: "/images/director-portrait.png",
      alt: "Aman Arora, Director of Auzil International",
    },
  },

  // Contact details. Address, phone and email confirmed by the business; WhatsApp and GSTIN still placeholders.
  contact: {
    address: {
      line1: "C-87, DSIIDC Industrial Area, Sector 5, Bawana",
      line2: "",
      city: "Delhi",
      state: "Delhi",
      postalCode: "110039",
      country: "India",
    },
    phone: "+91 9868177219",
    whatsapp: "[WHATSAPP NUMBER - CONFIRM]",
    email: "auzilcos@gmail.com",
    gstin: "[GSTIN - CONFIRM]",
  },

  social: {
    linkedin: "[LINKEDIN URL - CONFIRM]",
    instagram: "[INSTAGRAM URL - CONFIRM]",
  },

  // Manufacturing facts that must not be presented publicly until verified.
  manufacturing: {
    establishedYearConfirmed: false,
    establishedYear: null as string | null, // do not display unless confirmed
    productionCapacityStatement: "[PRODUCTION CAPACITY - CONFIRM]",
    defaultMoqStatement: "[MINIMUM ORDER QUANTITY - CONFIRM]",
    exportMarketsConfirmed: false,
    exportMarkets: [] as string[],
    certifications: [] as string[], // leave empty until certificates are verified
  },

  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.auzil.co.in",
} as const;
