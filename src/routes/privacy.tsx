import { createFileRoute, Link } from "@tanstack/react-router";

import { Reveal } from "@/components/site/Reveal";
import { absoluteUrl, BRAND } from "@/components/site/site-links";

const PAGE_URL = absoluteUrl("/privacy");
const OG_IMAGE = absoluteUrl("/og-image.png");

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — A Square Innovations" },
      {
        name: "description",
        content:
          "How A Square Innovations collects, uses and protects information you submit through this website's contact and application forms.",
      },
      { property: "og:title", content: "Privacy Policy — A Square Innovations" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: PAGE_URL },
      { property: "og:image", content: OG_IMAGE },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: PAGE_URL }],
  }),
  component: PrivacyPage,
});

const SECTIONS = [
  {
    title: "What we collect",
    body: [
      "When you use our contact or application forms, we collect only what you type into them: your name, email address, optional phone number and organisation, and the content of your message (or application details such as the role you're interested in and an optional portfolio link).",
      "We do not collect or store your IP address, browsing history or any analytics profile through these forms.",
    ],
  },
  {
    title: "How we use it",
    body: [
      "Form submissions are used for one purpose: reading and responding to your inquiry or application. Relevant team members can view submissions in our secured internal database.",
      "We do not sell, rent or share your details with third parties for marketing. We never use form data for advertising.",
    ],
  },
  {
    title: "How it is protected",
    body: [
      "Submissions are stored in an access-controlled cloud database. Public visitors to this website cannot read, update or delete submissions — the database only accepts new entries, and internal access is restricted to our team.",
      "All traffic to this website is encrypted in transit.",
    ],
  },
  {
    title: "Retention and deletion",
    body: [
      "We keep inquiries and applications only as long as needed to handle them and any follow-up work. You may ask us at any time to correct or delete your details — send a note through the contact form and mention which submission to remove.",
    ],
  },
  {
    title: "Cookies & Browser Storage",
    body: [
      "This website uses strictly necessary browser storage to function reliably: a session flag (asi-intro-seen) so the brand intro does not replay on every page, your Light/Dark theme selection (a2-theme), and your privacy choice (a2-cookie-consent).",
      "We also use cookieless Vercel Speed Insights to measure aggregated performance metrics (Core Web Vitals) without advertising trackers or personal identifiers.",
      "Optional preferences and analytics stay disabled unless you explicitly enable them through the Cookie Preferences panel. We do not use advertising trackers.",
    ],
  },
];

function PrivacyPage() {
  return (
    <main id="main" className="container-site max-w-3xl py-16 sm:py-20">
      <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">Privacy Policy</h1>
      <p className="mt-3 text-sm text-muted-foreground">
        {BRAND.legalName} ({BRAND.name}) · applies to this website's forms and pages
      </p>

      <div className="mt-10 space-y-8">
        {SECTIONS.map((s, i) => (
          <Reveal key={s.title} delay={i * 50}>
            <section aria-labelledby={`privacy-${s.title.replace(/\s+/g, "-").toLowerCase()}`}>
              <h2
                id={`privacy-${s.title.replace(/\s+/g, "-").toLowerCase()}`}
                className="font-display text-xl font-semibold text-foreground"
              >
                {s.title}
              </h2>
              {s.body.map((p) => (
                <p key={p.slice(0, 40)} className="mt-3 leading-relaxed text-muted-foreground">
                  {p}
                </p>
              ))}
            </section>
          </Reveal>
        ))}
        <section aria-label="Contact about privacy">
          <h2 className="font-display text-xl font-semibold text-foreground">Questions</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            For any privacy question or deletion request, use the{" "}
            <Link
              to="/contact"
              search={{}}
              className="text-primary underline-offset-4 hover:underline"
            >
              contact form
            </Link>{" "}
            and mention "Privacy" in the subject. See also our{" "}
            <Link to="/terms" className="text-primary underline-offset-4 hover:underline">
              terms of use
            </Link>
            .
          </p>
        </section>
      </div>
    </main>
  );
}
