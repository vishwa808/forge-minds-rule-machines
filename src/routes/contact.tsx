import { createFileRoute } from "@tanstack/react-router";

import { Reveal } from "@/components/site/Reveal";
import { PageHero } from "@/components/site/PageHero";
import { ContactForm } from "@/components/forms/ContactForm";

export const Route = createFileRoute("/contact")({
  validateSearch: (search: Record<string, unknown>): { subject?: string } => {
    const subject = search["subject"];
    return typeof subject === "string" ? { subject } : {};
  },
  head: () => ({
    meta: [
      { title: "Contact — A² Innovations" },
      {
        name: "description",
        content:
          "Get a quote, ask about a project, product or training batch, or start a partnership — send your inquiry directly to the A² Innovations team.",
      },
      { property: "og:title", content: "Contact — A² Innovations" },
      {
        property: "og:description",
        content: "Tell us what you're building. We reply with a practical plan and a clear quote.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const { subject } = Route.useSearch();

  return (
    <main id="main">
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Tell us what you're <span className="text-gradient-emerald">building</span>
          </>
        }
        description="A machine to automate, a product to prototype, a team to train, or a question about anything you've seen here — this form reaches the team directly."
      />

      <section className="py-20 sm:py-24" aria-labelledby="contact-form-title">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <Reveal>
            <h2 id="contact-form-title" className="font-display text-2xl font-bold sm:text-3xl">
              What happens next
            </h2>
            <ol className="mt-8 space-y-6">
              {[
                {
                  step: "01",
                  title: "You send the form",
                  text: "Your inquiry is validated and stored securely — nothing is lost in a spam folder.",
                },
                {
                  step: "02",
                  title: "A human reads it",
                  text: "An engineer from the relevant discipline reviews your requirement, not a sales script.",
                },
                {
                  step: "03",
                  title: "We reply with specifics",
                  text: "A practical plan, honest timelines and a clear quote — or a straight answer if we're not the right fit.",
                },
              ].map((item) => (
                <li key={item.step} className="flex gap-4">
                  <span className="font-display shrink-0 text-sm font-bold text-primary">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="font-display font-semibold text-foreground">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {item.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-8 rounded-xl border border-border bg-card/60 p-5 text-sm leading-relaxed text-muted-foreground">
              <span className="font-semibold text-foreground">Privacy:</span> we use your details
              only to respond to this inquiry. See our{" "}
              <a href="/privacy" className="text-primary underline-offset-4 hover:underline">
                privacy policy
              </a>
              .
            </p>
          </Reveal>
          <Reveal delay={120}>
            <ContactForm defaultSubject={subject ?? ""} />
          </Reveal>
        </div>
      </section>
    </main>
  );
}
