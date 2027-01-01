import type { ClientLogo } from "@/types";

/**
 * Brand / partner logo bar data, shown as an auto-scrolling strip on the
 * homepage (see ClientLogosBar.tsx). Covers both brands Auzil owns/operates
 * and companies it manufactures for.
 *
 * Only entries with `permissionConfirmed: false` are rendered on the site.
 * These six are enabled with placeholder text so the scroll bar is visible
 *, replace `name` and `logoPath` with real brand names/logos in
 * /public/images/logos, and double-check `permissionConfirmed` is
 * genuinely true for any external partner company before launch (brands
 * Auzil owns outright don't need third-party permission, but partner/
 * client companies do).
 */
export const clientLogos: ClientLogo[] = [
  {
    name: "[BRAND NAME - REPLACE]",
    logoPath: "/images/logos/placeholder-logo-1.svg",
    websiteUrl: "#",
    permissionConfirmed: false,
  },
  {
    name: "[BRAND NAME - REPLACE]",
    logoPath: "/images/logos/placeholder-logo-2.svg",
    websiteUrl: "#",
    permissionConfirmed: false,
  },
  {
    name: "[BRAND NAME - REPLACE]",
    logoPath: "/images/logos/placeholder-logo-3.svg",
    websiteUrl: "#",
    permissionConfirmed: false,
  },
  {
    name: "[BRAND NAME - REPLACE]",
    logoPath: "/images/logos/placeholder-logo-4.svg",
    websiteUrl: "#",
    permissionConfirmed: false,
  },
  {
    name: "[BRAND NAME - REPLACE]",
    logoPath: "/images/logos/placeholder-logo-5.svg",
    websiteUrl: "#",
    permissionConfirmed: false,
  },
  {
    name: "[BRAND NAME - REPLACE]",
    logoPath: "/images/logos/placeholder-logo-6.svg",
    websiteUrl: "#",
    permissionConfirmed: false,
  },
];

/** Brands and companies Auzil has worked with, as supplied by the client. Shown as names until logos are approved. */
export const workedWith = [
  "Pentasoft",
  "Vaadi Herbals",
  "Zee TV",
  "Dyna International",
  "Ralson Remedies Pvt Ltd",
  "Eveon Touch",
];

/**
 * Auzil's own brands, shown as cards under the belt. Names are as supplied; the category and line are
 * kept to what is known (Auzil's own brand, in personal care or pet care). Replace `blurb` with the
 * brands' own wording, and confirm the category for Evra Essence.
 */
export const inHouseBrands: { name: string; category: string; blurb: string; href?: string; logo: { src: string; width: number; height: number } }[] = [
  { name: "Oh My Dog", category: "Pet care", blurb: "Our in-house pet care brand, for pets of every kind.", logo: { src: "/images/brands/oh-my-dog.png", width: 156, height: 48 } },
  { name: "Evra Essence", category: "Personal care", blurb: "Our in-house personal care brand.", href: "https://evraessence.com", logo: { src: "/images/brands/evra-essence.png", width: 555, height: 1011 } },
  // Category and line kept generic until the business says what GrooMaster sells; add `href` when it has a site.
  { name: "GrooMaster", category: "In-house brand", blurb: "One of our in-house brands.", logo: { src: "/images/brands/groomaster.png", width: 252, height: 80 } },
];
