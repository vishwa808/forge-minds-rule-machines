import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Use — A² Innovations" },
      {
        name: "description",
        content:
          "Terms governing the use of the A² Innovations website and the information published on it.",
      },
      { property: "og:title", content: "Terms of Use — A² Innovations" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/terms" },
    ],
    links: [{ rel: "canonical", href: "/terms" }],
  }),
  component: TermsPage,
});

const SECTIONS = [
  {
    title: "Use of this website",
    body: "The pages on this website describe the capabilities and services of A² Innovations. You may browse, quote and link to them freely. You may not copy our written content, imagery or branding for commercial use without written permission.",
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
    body: "The A² Innovations name, logo and site content belong to A² Innovations. Third-party marks mentioned on this site belong to their respective owners and are referenced only to describe compatible technologies.",
  },
  {
    title: "Liability",
    body: "Content on this website is provided in good faith and without warranty of fitness for a particular purpose. A² Innovations is not liable for decisions made based on website content alone; engineering advice is given through formal engagements.",
  },
];

function TermsPage() {
  return (
    <main id="main" className="container-site max-w-3xl py-16 sm:py-20">
      <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">Terms of Use</h1>
      <p className="mt-3 text-sm text-muted-foreground">A² Innovations · use of this website</p>

      <div className="mt-10 space-y-8">
        {SECTIONS.map((s) => (
          <section key={s.title}>
            <h2 className="font-display text-xl font-semibold text-foreground">{s.title}</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">{s.body}</p>
          </section>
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
