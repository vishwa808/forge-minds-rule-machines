import { createFileRoute, Link } from "@tanstack/react-router";

import { CtaPrimary } from "@/components/site/Cta";
import { PageHero } from "@/components/site/PageHero";

const FAQS = [
  {
    question: "What technology services can I enquire about across Tamil Nadu?",
    answer:
      "A² Innovations welcomes enquiries about software development and IT consultancy, scientific research and engineering R&D, technical education and workshops, internship and placement support, software publishing and hosting, and e-commerce or online retail.",
  },
  {
    question: "Where is A² Innovations based?",
    answer:
      "A² Innovations operates from Chennai. The registered address shown on the Udyam certificate is in Tirunelveli, Tamil Nadu.",
  },
  {
    question: "Can I enquire from Tirunelveli or another Tamil Nadu district?",
    answer:
      "Yes. Enquiries from across Tamil Nadu are welcome, including Tirunelveli. The team can confirm whether a specific request fits the service scope and discuss suitable next steps.",
  },
  {
    question: "Does Udyam registration act as a separate service license?",
    answer:
      "No. Udyam registration records the enterprise and its declared activities. It does not replace any separate license, approval or legal requirement that may apply to a particular service or product.",
  },
  {
    question: "Are service prices or schedules listed here?",
    answer:
      "Prices and schedules depend on the requirement and are not listed here. Share the scope through the contact form to ask about availability and next steps.",
  },
];

export const Route = createFileRoute("/tamil-nadu-services-faq")({
  head: () => ({
    meta: [
      { title: "Tamil Nadu Technology Services FAQ — A² Innovations" },
      {
        name: "description",
        content:
          "Questions about software development, IT consultancy, engineering R&D and technical training across Tamil Nadu from Chennai-based A² Innovations.",
      },
      {
        property: "og:title",
        content: "Tamil Nadu Technology Services FAQ — A² Innovations",
      },
      {
        property: "og:description",
        content:
          "Learn about A² Innovations services across Tamil Nadu, Chennai operations and Udyam-listed activities.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/tamil-nadu-services-faq" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "/tamil-nadu-services-faq" }],
  }),
  component: TamilNaduServicesFaqPage,
});

function TamilNaduServicesFaqPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="Tamil Nadu · Chennai-based"
        title={<>Tamil Nadu services, clearly explained</>}
        description="Answers about A² Innovations’ technology services, statewide enquiries and the business activities listed on its Udyam certificate."
      />
      <section className="py-16 sm:py-20">
        <div className="container-site max-w-4xl">
          <div className="divide-y divide-border border-y border-border">
            {FAQS.map((faq) => (
              <details key={faq.question} className="group py-6">
                <summary className="font-display flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold text-foreground marker:hidden">
                  <span>{faq.question}</span>
                  <span
                    aria-hidden
                    className="shrink-0 text-primary transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            <CtaPrimary to="/contact">Ask about a requirement</CtaPrimary>
            <Link
              to="/services"
              className="text-sm font-semibold text-primary underline-offset-4 hover:underline"
            >
              View registered-scope services
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}