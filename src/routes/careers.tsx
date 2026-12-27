import { createFileRoute } from "@tanstack/react-router";
import { GraduationCap, Handshake, Mail, Wrench } from "lucide-react";

import { Reveal } from "@/components/site/Reveal";
import { PageHero } from "@/components/site/PageHero";
import { CareersForm } from "@/components/forms/CareersForm";
import { absoluteUrl, BRAND, CONTACT } from "@/components/site/site-links";

const PAGE_URL = absoluteUrl("/careers");
const OG_IMAGE = absoluteUrl("/og-image.jpg");

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "Careers & Internships — A Square Innovations | Oddanchatram, Tamil Nadu" },
      {
        name: "description",
        content:
          "Careers, internships and collaborations at A Square Innovations in Oddanchatram, Tamil Nadu. Work on AI, automation, IoT electronics and software builds.",
      },
      {
        property: "og:title",
        content: "Careers & Internships — A Square Innovations",
      },
      {
        property: "og:description",
        content:
          "Build real machines and software with us. Careers, internships and collaborations.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: PAGE_URL },
      { property: "og:image", content: OG_IMAGE },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: PAGE_URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Careers — A Square Innovations",
          url: PAGE_URL,
          breadcrumb: {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
              { "@type": "ListItem", position: 2, name: "Careers", item: PAGE_URL },
            ],
          },
        }),
      },
    ],
  }),
  component: CareersPage,
});

const PATHS = [
  {
    icon: Wrench,
    title: "Engineers & technicians",
    text: "AI, automation, embedded, PCB and software roles. We hire for bench skill and curiosity first — degrees open doors, builds prove them.",
  },
  {
    icon: GraduationCap,
    title: "Interns & freshers",
    text: "Structured internships inside live client projects and lab builds. You'll ship something real and leave with a defensible portfolio.",
  },
  {
    icon: Handshake,
    title: "Trainers & collaborators",
    text: "Domain experts who want to teach, and firms or freelancers who want to co-deliver — we grow the bench together.",
  },
];

function CareersPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="Careers"
        title={
          <>
            Join the bench. <span className="text-gradient-emerald">Forge the mind.</span>
          </>
        }
        description={`${BRAND.baseRegion.display}, we're always open to people who can build. Tell us what you make, and we'll tell you honestly whether there's a place for you here.`}
      />

      <section className="py-20 sm:py-24" aria-labelledby="careers-paths">
        <div className="container-site">
          <Reveal>
            <h2
              id="careers-paths"
              className="font-display text-center text-3xl font-bold tracking-tight sm:text-4xl"
            >
              Three ways in
            </h2>
          </Reveal>
          <ul className="mt-12 grid gap-5 lg:grid-cols-3">
            {PATHS.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 70}>
                <article className="surface-card card-interactive h-full p-6 text-center">
                  <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-inset ring-primary/25">
                    <p.icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="font-display mt-4 font-semibold text-foreground">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
                </article>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section
        className="border-t border-border bg-surface py-20 sm:py-24"
        aria-labelledby="careers-apply"
      >
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <Reveal>
            <h2
              id="careers-apply"
              className="font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl"
            >
              Apply — it goes straight to the team
            </h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              Use the form to introduce yourself. Every application is stored securely and read by a
              human — no portals, no black holes. If your profile fits an opening, an internship
              batch or a collaboration, we'll contact you on the details you provide.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Tip: a link to something you've built — a GitHub repo, a video of your machine, a
              portfolio — says more than any résumé line.
            </p>
            <div className="surface-card mt-8 p-5">
              <p className="font-display text-xs font-semibold tracking-[0.2em] text-primary uppercase">
                Recruitment &amp; Internships Desk
              </p>
              <a
                href={`mailto:${CONTACT.emailHr}`}
                className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-primary"
              >
                <Mail className="h-4 w-4 text-primary" aria-hidden="true" />
                {CONTACT.emailHr}
              </a>
              <p className="mt-1.5 text-xs text-muted-foreground">
                You can also write directly to our HR inbox with your portfolio or CV.
              </p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <CareersForm />
          </Reveal>
        </div>
      </section>
    </main>
  );
}
