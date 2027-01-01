import type { Metadata } from "next";
import { company } from "@/data/company";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Container } from "@/components/ui";
import { WebPageJsonLd } from "@/components/seo/JsonLd";

const title = "Terms of Use";
const description = "The terms that apply when you use the Auzil International website, including enquiries, product information, brands and intellectual property.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/terms" },
  robots: { index: true, follow: true },
};

const name = company.legalName;

const sections: { heading: string; body: string[] }[] = [
  {
    heading: "Using this website",
    body: [
      `This website is provided by ${name}, ${company.contact.address.line1}, ${company.contact.address.city} ${company.contact.address.postalCode}. It shares information about our FMCG manufacturing, brands and supply, and lets prospective buyers and partners send us enquiries. By using it you agree to these terms. If you do not agree, please do not use the site.`,
      "Please use the site lawfully. Do not try to disrupt it, gain unauthorised access, send automated or spam submissions, or submit anything false or misleading.",
    ],
  },
  {
    heading: "No binding offer",
    body: [
      "Information on this website, including product categories and service descriptions, is general and is not a binding offer. Prices, minimum order quantities, production capacity, formulations and timelines are agreed with buyers directly, in writing, for each enquiry. Sending an enquiry does not create a contract.",
    ],
  },
  {
    heading: "Products and brands",
    body: [
      "Oh My Dog, Evra Essence and our other brand names belong to their owners. Other company names shown on this site, including clients we have worked with, belong to those companies and are shown only to say we have worked with them. Their appearance does not mean they endorse us.",
    ],
  },
  {
    heading: "Intellectual property",
    body: [
      `The text, images, drawings and design of this website belong to ${name} unless stated otherwise. You may view and share links to the pages, but you may not copy, republish or reuse the content without our written permission.`,
    ],
  },
  {
    heading: "Your enquiries",
    body: [
      `What you send us through the contact form is handled as described in our Privacy Policy. Please do not send confidential formulations or documents through the form until we have agreed how to protect them.`,
    ],
  },
  {
    heading: "Links to other websites",
    body: [
      "We link to other sites, such as our brand websites. We do not control them and are not responsible for their content or practices.",
    ],
  },
  {
    heading: "Limitation of liability",
    body: [
      "We try to keep this website accurate and available, but it is provided as it is, without any promise that it will be error-free or always available. To the extent the law allows, we are not liable for any loss arising from your use of, or reliance on, the website. Nothing in these terms limits liability that cannot legally be limited.",
    ],
  },
  {
    heading: "Changes",
    body: ["We may update these terms from time to time. The date at the top shows when they last changed. Using the site after a change means you accept the new terms."],
  },
  {
    heading: "Governing law",
    body: [
      "These terms are governed by the laws of India. Any dispute about them is subject to the courts at Delhi.",
    ],
  },
  {
    heading: "Contact",
    body: [`Questions about these terms: ${company.contact.email} or ${company.contact.phone}.`],
  },
];

export default function TermsPage() {
  return (
    <>
      <WebPageJsonLd title={title} description={description} path="/terms" />
      <Breadcrumbs items={[{ name: "Terms", path: "/terms" }]} />

      <section className="py-16 sm:py-20">
        <Container className="max-w-3xl">
          <h1 className="font-display text-4xl font-semibold text-ink-900">Terms of Use</h1>
          <p className="mt-4 text-sm text-stone-500">Last updated: 2 January 2027</p>

          <div className="mt-8 space-y-6 text-sm leading-relaxed text-stone-700">
            {sections.map((s, i) => (
              <section key={s.heading}>
                <h2 className="font-display text-xl font-semibold text-ink-900">
                  {i + 1}. {s.heading}
                </h2>
                {s.body.map((p) => (
                  <p key={p} className="mt-2">{p}</p>
                ))}
              </section>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
