# A Square Innovations (A² Innovations)

**Forge the Mind. Rule the Machine.**

Official website for **A Square Innovations** ([asquareinnovations.in](https://www.asquareinnovations.in)), based in Oddanchatram, Tamil Nadu, India. We build AI, industrial automation, IoT, smart industrial systems, engineering R&D, software platforms, and technical education programs.

## Tech Stack

- **Framework:** [TanStack Start](https://tanstack.com/start) + [TanStack Router](https://tanstack.com/router) + React 19 + TypeScript
- **Build & Runtime:** Vite 8 + Nitro + Bun
- **Styling:** Tailwind CSS v4 + Radix UI primitives
- **Backend & Persistence:** Supabase + Drizzle ORM + Zod

## Routes

- `/` — Home (6-second brand intro, hero, capabilities, stats, CTAs)
- `/about` — Company overview, mission, vision, values, and leadership
- `/services` — Industrial automation, software, embedded/IoT, R&D, product categories, and technical training
- `/advisor` — AI Solution Advisor
- `/projects` — Project portfolio & gallery
- `/careers` — Careers, internships, and application form
- `/contact` — Contact details and inquiry form
- `/privacy` & `/terms` — Legal pages

## Development

```bash
bun install --frozen-lockfile
bun run dev
```

## Scripts

- `bun run dev` — Start the Vite development server
- `bun run build` — Build for production with Vite & Nitro
- `bun run preview` — Preview the production build locally
- `bun run test` — Run tests with Vitest
- `bun run lint` — Run ESLint
- `bun x tsc --noEmit` — Run TypeScript type checking
