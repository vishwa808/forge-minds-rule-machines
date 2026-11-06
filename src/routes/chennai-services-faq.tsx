import { createFileRoute, Link } from "@tanstack/react-router";

import { CtaPrimary } from "@/components/site/Cta";
import { PageHero } from "@/components/site/PageHero";

const FAQS = [
  {
    question: "What services does A² Innovations offer in Chennai?",
    answer:
      "The Udyam-listed activity categories include software engineering and IT consultancy, scientific research and engineering R&D, technical education and workshops, internship and placement support, software publishing and hosting, and e-commerce or online retail.",
  },
  {
    question: "Is A² Innovations based in Chennai?",
    answer:
      "A² Innovations operates from Chennai. The Udyam registration certificate lists the registered address in Tirunelveli, Tamil Nadu.",
  },
  {
    question: "Do you accept enquiries from elsewhere in Tamil Nadu?",
    answer:
      "Yes. Chennai is the primary operating focus, and enquiries from across Tamil Nadu are welcome. The team can confirm whether a specific request fits the service scope.",
  },
  {
    question: "Does Udyam registration replace other licenses or approvals?",
    answer:
      "No. Udyam registration records the enterprise and its declared activities; it is not a substitute for any separate license, approval or legal requirement that may apply to a particular service or product.",
  },
  {
    question: "Can I get a price or schedule from this page?",
    answer:
      "Prices and schedules depend on the specific requirement and are not listed here. Share the scope through the contact form to ask about availability and next steps.",
  },
];

export const Route = createFileRoute("/chennai-services-faq")({
  head: () => ({
    meta: [
      { title: "Chennai Services FAQ — A² Innovations" },
      {
        name: "description",
        content:
          "Answers about A² Innovations services in Chennai and Tamil Nadu, including software and IT consultancy, engineering R&D, technical education, placement support and Udyam registration scope.",
      },
      { property: "og:title", content: "Chennai Services FAQ — A² Innovations" },
      {
        property: "og:description",
        content:
          "Learn about A² Innovations’ Chennai services, Tamil Nadu coverage and Udyam-listed activity categories.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/chennai-services-faq" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "/chennai-services-faq" }],
  }),
  component: ChennaiServicesFaqPage,
});

function ChennaiServicesFaqPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="Chennai · Tamil Nadu"
        title={
          <>
            Chennai services, clearly explained
          </>
        }
        description="Answers about A² Innovations’ services, Tamil Nadu coverage and the business activities listed on its Udyam certificate."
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
                <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">{faq.answer}</p>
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