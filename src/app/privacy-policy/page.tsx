import type { Metadata } from "next";
import { company } from "@/data/company";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Container } from "@/components/ui";
import { WebPageJsonLd } from "@/components/seo/JsonLd";

const title = "Privacy Policy";
const description = "How Auzil International collects, uses and protects the information you submit through this website, how we use analytics and cookies, and how to contact us about your data.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/privacy-policy" },
  robots: { index: true, follow: true },
};

const a = company.contact.address;
const mail = company.contact.email;

const sections: { heading: string; body: string[] }[] = [
  {
    heading: "Who we are",
    body: [
      `This website is run by ${company.legalName}, ${a.line1}, ${a.city} ${a.postalCode}, ${a.country}. We are the controller of the information described in this policy. You can reach us at ${mail} or ${company.contact.phone}.`,
    ],
  },
  {
    heading: "Information we collect",
    body: [
      "When you send us a message through the contact form we collect your name, email address, company name (optional) and the message you write. Please do not put sensitive personal information in the message.",
      "When you visit the site, our hosting and analytics tools also receive technical information such as your IP address, browser and device type, the pages you view and the page you came from.",
    ],
  },
  {
    heading: "How we use it",
    body: [
      "We use the details you send through the form only to reply to your enquiry and to discuss your requirement. We use technical and analytics data to keep the site secure, fix problems and understand which pages are useful. We do not sell or rent your information.",
    ],
  },
  {
    heading: "Analytics and cookies",
    body: [
      "On the live site we use Google Tag Manager to manage measurement tags. Tags loaded through it, such as analytics, may set cookies or similar identifiers and collect usage data like pages visited, approximate location and device details. Google may process this data on our behalf under its own terms.",
      "You can block or delete cookies in your browser settings, or use a browser extension that blocks analytics. The site will still work. Cloudflare Turnstile, which protects the contact form, may also set its own cookies.",
    ],
  },
  {
    heading: "Form security and service providers",
    body: [
      "Our forms use Cloudflare Turnstile to help prevent automated and abusive submissions, and we limit how often one connection can submit the form. Your form details are validated on our server and sent to us by email through Resend. Our site is hosted on Vercel. These providers process data only to provide their service to us, and may do so outside India.",
    ],
  },
  {
    heading: "Keeping and deleting your information",
    body: [
      "We keep enquiry emails for as long as we need them to deal with your enquiry and to keep a record of our business dealings with you, and then delete them. If you ask us to delete your details, we will do so unless we need to keep them for a legal or accounting reason.",
    ],
  },
  {
    heading: "Your choices",
    body: [
      `You can ask us to tell you what we hold about you, to correct it, or to delete it, by emailing ${mail}. We will reply within a reasonable time. You can also ask us to stop contacting you at any time.`,
    ],
  },
  {
    heading: "Other websites",
    body: [
      "This site links to other websites, such as our brand sites. We are not responsible for their privacy practices, so please read their policies.",
    ],
  },
  {
    heading: "Changes to this policy",
    body: ["If we change this policy we will update the date at the top of this page."],
  },
  {
    heading: "Contact us",
    body: [`Questions about this policy or your data: ${mail}, or write to ${company.legalName}, ${a.line1}, ${a.city} ${a.postalCode}.`],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <WebPageJsonLd title={title} description={description} path="/privacy-policy" />
      <Breadcrumbs items={[{ name: "Privacy Policy", path: "/privacy-policy" }]} />

      <section className="py-16 sm:py-20">
        <Container className="max-w-3xl">
          <h1 className="font-display text-4xl font-semibold text-ink-900">Privacy Policy</h1>
          <p className="mt-4 text-sm text-stone-500">Last updated: 2 January 2027</p>

          <div className="prose-content mt-8 space-y-6 text-sm leading-relaxed text-stone-700">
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
