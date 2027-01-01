import { company } from "@/data/company";
import { absoluteUrl, seoDefaults } from "@/data/seo";
import { inHouseBrands } from "@/data/clientLogos";

/**
 * Structured data components render a single <script type="application/ld+json">
 * tag each. Content is generated server-side from verified data only -
 * do not add ratings, reviews, offers or certifications that are not
 * confirmed in src/data/company.ts.
 */

function JsonLdScript({ data }: { data: Record<string, unknown> }) {
  // Safe: `data` is always an object we construct ourselves from typed
  // fields, never raw user input, so JSON.stringify output cannot break
  // out of the script tag via injected markup.
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger -- static, non-user-controlled JSON-LD
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function OrganizationJsonLd() {
  const hasAddress = !company.contact.address.line1.startsWith("[");

  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${seoDefaults.siteUrl}/#organization`,
    name: company.legalName,
    alternateName: company.shortName,
    url: seoDefaults.siteUrl,
    logo: absoluteUrl("/images/brand/auzil-butterfly-favicon.png"),
    description: seoDefaults.defaultDescription,
    email: company.contact.email,
    telephone: company.contact.phone,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: company.contact.email,
      telephone: company.contact.phone,
      availableLanguage: ["English", "Hindi"],
    },
    knowsAbout: [
      "FMCG manufacturing",
      "Personal care manufacturing",
      "Hygiene and home care manufacturing",
      "Hand sanitiser",
      "Laundry detergent",
      "Floor cleaner",
      "Pet care manufacturing",
      "Pet collars, leashes and harnesses",
      "Private label manufacturing",
      "Contract manufacturing",
    ],
    brand: inHouseBrands.map((b) => ({
      "@type": "Brand",
      name: b.name,
      ...(b.href ? { url: b.href } : {}),
    })),
    address: hasAddress
      ? {
          "@type": "PostalAddress",
          streetAddress: company.contact.address.line1,
          addressLocality: company.contact.address.city,
          addressRegion: company.contact.address.state,
          postalCode: company.contact.address.postalCode,
          addressCountry: company.countryCode,
        }
      : { "@type": "PostalAddress", addressLocality: company.city, addressCountry: company.countryCode },
  };

  return <JsonLdScript data={data} />;
}

export function LocalBusinessJsonLd() {
  const hasAddress = !company.contact.address.line1.startsWith("[");
  if (!hasAddress) return null; // don't emit incomplete/placeholder address data

  const data = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: company.legalName,
    url: seoDefaults.siteUrl,
    address: {
      "@type": "PostalAddress",
      streetAddress: company.contact.address.line1,
      addressLocality: company.contact.address.city,
      addressRegion: company.contact.address.state,
      postalCode: company.contact.address.postalCode,
      addressCountry: company.countryCode,
    },
    telephone: company.contact.phone.startsWith("[") ? undefined : company.contact.phone,
  };

  return <JsonLdScript data={data} />;
}

export function PersonJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: company.director.name,
    jobTitle: company.director.role,
    worksFor: {
      "@type": "Organization",
      name: company.legalName,
    },
  };

  return <JsonLdScript data={data} />;
}

export function WebSiteJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: company.legalName,
    url: seoDefaults.siteUrl,
  };

  return <JsonLdScript data={data} />;
}

export function WebPageJsonLd({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: title,
    description,
    url: absoluteUrl(path),
  };

  return <JsonLdScript data={data} />;
}

export function BreadcrumbListJsonLd({
  items,
}: {
  items: { name: string; path: string }[];
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };

  return <JsonLdScript data={data} />;
}

export function ServiceJsonLd({ name, description, path }: { name: string; description: string; path: string }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: absoluteUrl(path),
    provider: { "@id": `${seoDefaults.siteUrl}/#organization` },
  };

  return <JsonLdScript data={data} />;
}

export function FaqJsonLd({ faqs }: { faqs: { question: string; answer: string }[] }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return <JsonLdScript data={data} />;
}
