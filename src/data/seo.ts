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
    "Auzil International | FMCG Manufacturer in Delhi",
  defaultDescription:
    "Delhi FMCG manufacturer with its own plants and brands, Oh My Dog and Evra Essence. Personal, hygiene, home and pet care, under our brands or yours.",
  siteUrl: company.siteUrl,
  defaultOgImage: "/opengraph-image",
  locale: "en_IN",
  twitterHandle: undefined as string | undefined,
};

export function absoluteUrl(path: string): string {
  const base = seoDefaults.siteUrl.replace(/\/$/, "");
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}
