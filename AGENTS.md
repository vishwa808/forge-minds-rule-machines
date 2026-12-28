## Project rules

- Full brand site for A² Innovations on TanStack Start; routes live in `src/routes/*.tsx`, shared page copy/data in `src/lib/content.ts`. Never create `src/pages/`.
- Keep Chennai and regional SEO copy in homepage content and metadata; standalone FAQ pages are omitted unless explicitly requested.
- Keep the service and confirmed product-category catalogue together on `/services` so visitors find one capabilities page.
- Design system only in `src/styles.css` (dark emerald oklch tokens); components must use semantic tokens, no raw color utilities.
- **Brand Logo Lock:** The official A² Innovations logos are `public/logo-white.png` (Light theme) and `public/logo-dark.png` (Dark theme), rendered exclusively through `src/components/site/BrandLogo.tsx`. NEVER redraw, recolor, vectorize, swap, or recreate `public/favicon.svg`.
- The intro (`src/components/site/Intro.tsx`) plays once per browser session (sessionStorage `a2-intro-played`), honors `prefers-reduced-motion`, and must always expose a working Skip control.
- Forms submit through `src/lib/forms.functions.ts` (server-side zod validation + honeypot); server-only privileged writes preserve the public forms while RLS denies direct table inserts and anonymous reads.
- Do not invent business facts (clients, certifications, awards, phone/email/address, team bios) — only user-verified content goes on the site.
