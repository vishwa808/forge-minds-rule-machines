import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2 } from "lucide-react";

import deviceImage from "@/assets/products-device.jpg";
import { Reveal } from "@/components/site/Reveal";
import { CtaPrimary, CtaSecondary } from "@/components/site/Cta";
import { PageHero } from "@/components/site/PageHero";
import { PRODUCTS } from "@/lib/content";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "Products — A² Innovations" },
      {
        name: "description",
        content:
          "Control panels, IoT monitoring nodes, HMI and SCADA solutions, training kits, embedded prototypes and automation safety add-ons — engineered and built by A² Innovations.",
      },
      { property: "og:title", content: "Products — A² Innovations" },
      {
        property: "og:description",
        content:
          "Hardware and software products engineered in our lab, configured for your machines and teams.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/products" },
    ],
    links: [{ rel: "canonical", href: "/products" }],
  }),
  component: ProductsPage,
});

function ProductsPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="Products"
        title={
          <>
            Built in our lab, <span className="text-gradient-emerald">configured for yours</span>
          </>
        }
        description="Our product lines are engineering platforms, not off-the-shelf boxes — every unit is configured, tested and documented for the customer it ships to. Enquire for specifications and pricing."
      >
        <CtaPrimary to="/contact">Request specifications</CtaPrimary>
      </PageHero>

      {/* Featured visual */}
      <section className="py-16 sm:py-20" aria-hidden={false}>
        <div className="container-site">
          <Reveal>
            <img
              src={deviceImage}
              alt="Compact industrial controller with touchscreen and cable glands, lit in emerald green"
              width={1280}
              height={960}
              loading="lazy"
              className="glow-emerald aspect-[16/8] w-full rounded-2xl object-cover"
            />
          </Reveal>
        </div>
      </section>

      <section className="pb-20 sm:pb-24" aria-label="Product catalogue">
        <div className="container-site">
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCTS.map((product, i) => (
              <Reveal as="li" key={product.name} delay={i * 70}>
                <article className="surface-card group flex h-full flex-col p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_16px_48px_-16px_oklch(0.72_0.19_152/40%)]">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-inset ring-primary/25 transition-colors group-hover:bg-primary/20">
                    <product.icon className="h-5 w-5" aria-hidden />
                  </span>
                  <h2 className="font-display mt-5 text-lg font-semibold text-foreground">
                    {product.name}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {product.tagline}
                  </p>
                  <ul className="mt-4 flex-1 space-y-2">
                    {product.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm text-foreground/85">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                          aria-hidden
                        />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/contact"
                    search={{ subject: `Product enquiry — ${product.name}` }}
                    className="mt-5 inline-flex items-center justify-center gap-2 rounded-lg border border-primary/35 bg-primary/5 px-4 py-2.5 text-sm font-semibold text-primary transition-all hover:border-primary/60 hover:bg-primary/12"
                  >
                    Enquire
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden
                    />
                  </Link>
                </article>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-border bg-surface py-16">
        <div className="container-site flex flex-col items-center gap-5 text-center">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">Need something custom?</h2>
          <p className="max-w-xl text-muted-foreground">
            Most of our product work starts as a custom requirement. Bring us the specification — or
            just the problem.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <CtaPrimary to="/contact">Start a custom build</CtaPrimary>
            <CtaSecondary to="/services">Our capabilities</CtaSecondary>
          </div>
        </div>
      </section>
    </main>
  );
}
