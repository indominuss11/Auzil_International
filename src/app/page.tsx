import type { Metadata } from "next";
import { ScrollStory } from "@/components/motion/ScrollStory";
import { WhatWeDo } from "@/components/sections/WhatWeDo";
import { Experience } from "@/components/sections/Experience";
import { Products } from "@/components/sections/Products";
import { Clients } from "@/components/sections/Clients";
import { Contact } from "@/components/sections/Contact";
import { OrganizationJsonLd, WebSiteJsonLd, WebPageJsonLd, LocalBusinessJsonLd } from "@/components/seo/JsonLd";
import { seoDefaults } from "@/data/seo";

const title = seoDefaults.defaultTitle;
const description = seoDefaults.defaultDescription;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/" },
};

export default function HomePage() {
  return (
    <>
      <OrganizationJsonLd />
      <WebSiteJsonLd />
      <LocalBusinessJsonLd />
      <WebPageJsonLd title={title} description={description} path="/" />
      <ScrollStory />
      <WhatWeDo />
      <Experience />
      <Products />
      <Clients />
      <Contact />
    </>
  );
}
