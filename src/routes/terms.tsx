import { createFileRoute, Link } from "@tanstack/react-router";

import { Reveal } from "@/components/site/Reveal";
import { absoluteUrl, BRAND } from "@/components/site/site-links";

const PAGE_URL = absoluteUrl("/terms");
const OG_IMAGE = absoluteUrl("/og-image.jpg");

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Use — A Square Innovations" },
      {
        name: "description",
        content:
          "Terms governing the use of the A Square Innovations website and the information published on it.",
      },
      { property: "og:title", content: "Terms of Use — A Square Innovations" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: PAGE_URL },
      { property: "og:image", content: OG_IMAGE },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: PAGE_URL }],
  }),
  component: TermsPage,
});

const SECTIONS = [
  {
    title: "Use of this website",
    body: "The pages on this website describe the capabilities and services of A Square Innovations. You may browse, quote and link to them freely. You may not copy our written content, imagery or branding for commercial use without written permission.",
  },
  {
    title: "Information, not a contract",
    body: "Service descriptions, product outlines and training tracks on this site are informational. Specifications, schedules, fees and deliverables for any engagement are agreed directly in a written quotation or contract — the website alone does not form one.",
  },
  {
    title: "Submissions through forms",
    body: "Do not send confidential technical details, credentials or personal data of others through the public forms. Send us an overview and we'll arrange a proper channel for sensitive material. We may respond to submissions by the contact details you provide.",
  },
  {
    title: "Intellectual property",
    body: "The A Square Innovations (A² Innovations) name, logo and site content belong to A Square Innovations. Third-party marks mentioned on this site belong to their respective owners and are referenced only to describe compatible technologies.",
  },
  {
    title: "Liability",
    body: "Content on this website is provided in good faith and without warranty of fitness for a particular purpose. A Square Innovations is not liable for decisions made based on website content alone; engineering advice is given through formal engagements.",
  },
];

function TermsPage() {
  return (
    <main id="main" className="container-site max-w-3xl py-16 sm:py-20">
      <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">Terms of Use</h1>
      <p className="mt-3 text-sm text-muted-foreground">
        {BRAND.legalName} ({BRAND.name}) · use of this website
      </p>

      <div className="mt-10 space-y-8">
        {SECTIONS.map((s, i) => (
          <Reveal key={s.title} delay={i * 50}>
            <section>
              <h2 className="font-display text-xl font-semibold text-foreground">{s.title}</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">{s.body}</p>
            </section>
          </Reveal>
        ))}
        <section>
          <h2 className="font-display text-xl font-semibold text-foreground">Questions</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Reach us through the{" "}
            <Link
              to="/contact"
              search={{}}
              className="text-primary underline-offset-4 hover:underline"
            >
              contact form
            </Link>
            . See also our{" "}
            <Link to="/privacy" className="text-primary underline-offset-4 hover:underline">
              privacy policy
            </Link>
            .
          </p>
        </section>
      </div>
    </main>
  );
}
