import type { MetadataRoute } from "next";
import { seoDefaults } from "@/data/seo";
import { productCategories } from "@/data/products";


const routes = [
  "",
  "/private-label-manufacturing",
  ...productCategories.map((c) => `/products/${c.slug}`),
  "/privacy-policy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${seoDefaults.siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.4,
  }));
}
