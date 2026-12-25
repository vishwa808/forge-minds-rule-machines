import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import automationImage from "@/assets/services-automation.jpg";
import embeddedImage from "@/assets/embedded-iot.jpg";
import labImage from "@/assets/projects-lab.jpg";
import productsImage from "@/assets/products-device.jpg";
import trainingImage from "@/assets/training-lab.jpg";
import heroImage from "@/assets/hero-industrial.jpg";
import { Reveal } from "@/components/site/Reveal";
import { CtaPrimary, CtaSecondary } from "@/components/site/Cta";
import { PageHero } from "@/components/site/PageHero";
import { absoluteUrl, BRAND } from "@/components/site/site-links";
import { PRODUCT_CATEGORIES, SERVICES } from "@/lib/content";

const SERVICE_IMAGES = [
  automationImage,
  labImage,
  trainingImage,
  heroImage,
  embeddedImage,
  productsImage,
] as const;

const PAGE_URL = absoluteUrl("/services");
const OG_IMAGE = absoluteUrl("/og-image.jpg");

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      {
        title: "AI, Automation, IoT & R&D Services in Tamil Nadu | A Square Innovations",
      },
      {
        name: "description",
        content:
          "Explore A Square Innovations services from Oddanchatram, Tamil Nadu: AI & software engineering, IoT & smart industrial R&D, technical education, placement support, cloud platforms, and training kits.",
      },
      {
        property: "og:title",
        content: "AI, Automation, IoT & R&D Services in Tamil Nadu | A Square Innovations",
      },
      {
        property: "og:description",
        content:
          "AI, industrial automation, IoT prototyping, software platforms, and technical training mapped to our Udyam-registered activities.",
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
          name: "Services — A Square Innovations",
          url: PAGE_URL,
          breadcrumb: {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
              { "@type": "ListItem", position: 2, name: "Services", item: PAGE_URL },
            ],
          },
        }),
      },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="Services"
        title={
          <>
            Engineering capabilities mapped to our{" "}
            <span className="text-gradient-emerald">registered activities</span>
          </>
        }
        description={`${BRAND.baseRegion.display} (${BRAND.baseRegion.operatingModel}), our Udyam certificate (${BRAND.udyam}) records activities across software & IT, engineering R&D, technical education, placement support, software publishing, and e-commerce.`}
      >
        <CtaPrimary to="/contact">Request a quote</CtaPrimary>
        <CtaSecondary to="/advisor">Try AI Advisor</CtaSecondary>
      </PageHero>

      <section
        className="border-b border-border bg-surface py-6"
        aria-label="Registration scope note"
      >
        <div className="container-site flex flex-col gap-2 text-sm leading-relaxed text-muted-foreground sm:flex-row sm:items-start sm:gap-4">
          <span className="shrink-0 font-semibold text-primary">Scope note</span>
          <p>
            Udyam registration records business activities; it is not, by itself, a sector-specific
            license or a guarantee of approval for regulated work.
          </p>
        </div>
      </section>

      <section className="py-20 sm:py-24" aria-label="Service details">
        <div className="container-site space-y-12">
          {SERVICES.map((service, i) => (
            <Reveal key={service.slug}>
              <article
                id={service.slug}
                className="surface-card card-interactive group overflow-hidden"
                aria-labelledby={`service-${service.slug}`}
              >
                <div className="grid lg:grid-cols-[1fr_1.25fr]">
                  <div
                    className={`relative min-h-56 overflow-hidden lg:min-h-full ${i % 2 === 1 ? "lg:order-last" : ""}`}
                  >
                    <img
                      src={SERVICE_IMAGES[i % SERVICE_IMAGES.length]}
                      alt=""
                      aria-hidden="true"
                      width={1280}
                      height={960}
                      loading="lazy"
                      decoding="async"
                      className="media-zoom absolute inset-0 h-full w-full object-cover opacity-75"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-background/85 via-background/20 to-background/40 lg:bg-gradient-to-r lg:from-transparent lg:via-background/25 lg:to-background/70"
                    />
                    <span className="absolute top-5 left-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-background/75 text-primary ring-1 ring-inset ring-primary/30 backdrop-blur">
                      <service.icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <span
                      aria-hidden="true"
                      className="font-display absolute bottom-4 left-5 text-5xl font-bold text-foreground/15"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="p-7 sm:p-10">
                    <h2
                      id={`service-${service.slug}`}
                      className="font-display text-2xl font-bold text-foreground"
                    >
                      {service.title}
                    </h2>
                    <p className="mt-3 leading-relaxed text-muted-foreground">{service.summary}</p>
                    <p className="mt-3 text-xs font-medium text-primary">
                      Udyam activity codes: {service.registrationCodes.join(", ")}
                    </p>
                    <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                      {service.details.map((d) => (
                        <li key={d} className="flex items-start gap-2.5 text-sm text-foreground/90">
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                          />
                          {d}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-8">
                      <Link
                        to="/contact"
                        search={{ subject: service.title }}
                        className="group inline-flex min-h-11 items-center gap-2 rounded-lg border border-primary/35 bg-primary/5 px-5 py-2.5 text-sm font-semibold text-primary transition-all hover:border-primary/60 hover:bg-primary/12"
                      >
                        Discuss this service
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section
        className="border-y border-border bg-surface py-16 sm:py-20"
        aria-labelledby="service-products-title"
      >
        <div className="container-site">
          <Reveal>
            <h2
              id="service-products-title"
              className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
            >
              Product categories
            </h2>
            <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">
              Hardware and system categories we build and supply. Specifications and scope are
              confirmed for each enquiry.
            </p>
          </Reveal>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PRODUCT_CATEGORIES.map((product, i) => (
              <Reveal as="li" key={product.name} delay={i * 60}>
                <article className="surface-card card-interactive flex h-full flex-col p-6">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-inset ring-primary/25">
                    <product.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-display mt-5 text-lg font-semibold text-foreground">
                    {product.name}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {product.description}
                  </p>
                  <Link
                    to="/contact"
                    search={{ subject: `Product enquiry — ${product.name}` }}
                    className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary underline-offset-4 hover:underline"
                  >
                    Discuss this category
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </article>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-16" aria-label="Next step">
        <div className="container-site flex flex-col items-center gap-5 text-center">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">
            Not sure which service fits?
          </h2>
          <p className="max-w-xl text-muted-foreground">
            Describe your machine, product or problem in plain words — we'll map it to the right
            approach in our first reply.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <CtaPrimary to="/contact">Get in touch</CtaPrimary>
            <CtaSecondary to="/advisor">Try AI Solution Advisor</CtaSecondary>
          </div>
        </div>
      </section>
    </main>
  );
}
