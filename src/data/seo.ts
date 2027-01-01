import { company } from "./company";

/**
 * Central SEO defaults. Individual pages should still set unique
 * title/description values via generateMetadata, but should build on
 * these defaults rather than duplicating boilerplate.
 */
export const seoDefaults = {
  siteName: company.legalName,
  titleTemplate: "%s | Auzil International",
  defaultTitle:
    "Auzil International | Personal, Home & Pet Care Manufacturer",
  defaultDescription:
    "Delhi manufacturer of personal care, hygiene, home care and pet products, with in-house brands Oh My Dog and Evra Essence. Private label and contract manufacturing.",
  siteUrl: company.siteUrl,
  defaultOgImage: "/opengraph-image",
  locale: "en_IN",
  twitterHandle: undefined as string | undefined,
};

export function absoluteUrl(path: string): string {
  const base = seoDefaults.siteUrl.replace(/\/$/, "");
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}
