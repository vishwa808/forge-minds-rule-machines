# Forge Minds Rule Machines

MASTER PROMPT — A² INNOVATIONS COMPLETE WEBSITE BUILD



1. PROJECT OBJECTIVE



Build a complete, premium, production-ready website for A² Innovations (A Square Innovations) from scratch, using the supplied official emerald-green logo as the primary brand reference.



This must be a real, functional website, not a static mockup or a collection of placeholder pages.



The website should communicate innovation, industrial automation, product development, software and technology solutions, research and development, technical education, and student empowerment.



Brand tagline:

“FORGE THE MIND. RULE THE MACHINE.”



Brand identity: Premium, futuristic, trustworthy, technically advanced, professional, elegant, and innovative.



2. OFFICIAL LOGO AND BRAND IDENTITY



Use the uploaded emerald-green A² Innovations logo as the official brand asset.



Strict requirements:



- Preserve the original logo geometry, proportions, lettering, and recognizable identity.

- Do not redraw, distort, replace, or recreate the logo using generated shapes or text.

- Use the supplied logo asset wherever possible.

- Maintain consistent logo placement in the intro, header, footer, mobile menu, and other relevant areas.

- Use transparent-background logo variants where available.

- Maintain clear spacing and sufficient contrast around the logo.



Brand color palette



- Primary emerald green: "#00C853"

- Deep emerald: "#008F5A"

- Dark background: "#050A08"

- Secondary surface: "#0A1510"

- Gold accent: "#D4AF37"

- Primary text: "#FFFFFF"

- Secondary text: "#A7B3AC"

- Subtle borders: translucent emerald green



Use gold sparingly for premium accents. Emerald green and deep black must remain the dominant colors.



3. SIX-SECOND INTRO ANIMATION



Create a cinematic, full-screen brand intro that plays when a visitor first opens the website.



Total duration: approximately 6 seconds.



Animation timeline



0–1.2 seconds — Energy awakening



- Start with a dark, near-black background.

- Introduce subtle emerald particles and fine digital energy lines.

- Create a smooth, cinematic light pulse.

- Keep the effect elegant and lightweight.



1.2–3 seconds — Logo formation



- Reveal the supplied emerald logo using a smooth light-tracing or masked reveal.

- Add restrained glow, depth, and a subtle highlight sweep.

- Preserve the original logo asset without changing its geometry.



3–4.5 seconds — Brand reveal



- Reveal “A² INNOVATIONS”.

- Display the exact tagline: “FORGE THE MIND. RULE THE MACHINE.”

- Use clean typography, smooth motion, and a premium emerald glow.



4.5–6 seconds — Transition



- Hold the complete brand identity briefly.

- Transition smoothly into the existing homepage using a refined fade or scale transition.

- Avoid abrupt cuts, flashing, excessive particles, or long loading delays.



Intro functionality



- Include a clearly visible Skip Intro control.

- Skip must immediately reveal the homepage.

- Prevent the intro from replaying on every internal route navigation.

- Use session-level state when appropriate so it does not repeatedly interrupt the visitor.

- Ensure the intro does not block navigation, keyboard access, or page interaction.

- Support muted, inline playback if an optional intro video is used.

- If video autoplay fails, the logo animation must still work.

- Do not depend on external video URLs or temporary attachment URLs.

- If a video asset is required, store it in the project's public assets and verify its production URL.

- Honor "prefers-reduced-motion". Users requesting reduced motion should see a static logo or near-instant transition.

- Provide a safe fallback if animation assets fail to load.



Implement this with performant CSS animations, the existing animation library if suitable, or lightweight React components. Do not install unnecessary dependencies.



4. WEBSITE DESIGN AND LAYOUT



Create a visually cohesive responsive design with:



- Dark emerald backgrounds and refined layered surfaces.

- High-quality industrial automation, electronics, product development, robotics, and technical education imagery.

- Consistent spacing and a strong typographic hierarchy.

- Premium geometric accents inspired by the logo.

- Subtle emerald lighting and minimal gold highlights.

- Clear calls to action and professional business copy.

- Accessible contrast and readable text on all screen sizes.



Avoid generic template styling, excessive neon, cluttered layouts, and unnecessary animation.



5. WEBSITE PAGES



Build the following pages with real navigation and meaningful content.



Home



- Premium hero section.

- Main headline: “FORGE THE MIND. RULE THE MACHINE.”

- Concise introduction to A² Innovations.

- Primary CTA: “Explore Our Services”.

- Secondary CTA: “Get a Quote”.

- Relevant industrial and technology imagery.

- Animated statistics section immediately before the existing footer, if retained from the current site.

- Featured services, products, projects, training, and contact CTA.



About Us



- Company overview.

- Mission, vision, and values.

- Focus on practical innovation, education, and technology.

- Professional team or company information where verified.



Services



Showcase relevant business services, including:



- Industrial automation and control systems.

- Software and product development.

- Embedded systems, IoT, and electronics.

- Research and development.

- Technical training and skill development.

- Student projects and practical technology solutions.



Only advertise capabilities that the business actually offers or confirms. Do not invent clients, certifications, awards, or business achievements.



Products



- Product catalogue or portfolio.

- Product descriptions, features, images, and inquiry links.

- Add e-commerce functionality only if the project requires it.

- If payments or shipping are required, use secure server-side integrations and never expose secret API credentials in frontend code.



Training



- Training programs and course information.

- Learning outcomes and intended audience.

- Program inquiry and enrollment CTA.

- Display schedules and prices only when confirmed.



Projects



- Project portfolio and case studies.

- Technology used, objectives, and outcomes.

- Use verified project details and authorized images.

- Do not fabricate results or customer testimonials.



Clients and Partners



- Display approved client or partner logos only.

- Do not invent client relationships.

- Provide a clean, professional layout.



Careers / Join Us



- Career, internship, and collaboration information.

- Functional application form where appropriate.

- Server-side validation, secure submission, and clear success/error feedback.



Contact



- Business contact information.

- Functional contact form.

- Email and phone links only when verified.

- Address or map only if a valid business address is provided.

- Clear response and submission feedback.



Footer



- Official logo and tagline.

- Navigation links.

- Verified contact information.

- Privacy policy, terms, and other applicable legal links.

- Copyright information.

- Social media links only for verified accounts.



6. RESPONSIVE DESIGN — ALL DEVICES



The website must work reliably on:



- Small mobile screens: 320–360px.

- Standard smartphones.

- Large smartphones.

- Tablets in portrait and landscape.

- Laptops.

- Desktop monitors.

- Wide desktop displays.



Requirements:



- Mobile-first responsive layout.

- No horizontal overflow.

- Responsive images and typography.

- Desktop navigation transforms into an accessible mobile menu.

- Buttons and forms remain usable on touchscreens.

- No clipped headings, overlapping sections, or hidden content.

- Support portrait and landscape orientations.

- Use appropriate responsive breakpoints.

- Respect device performance and connection constraints.



Test the actual layout at multiple viewport sizes, not just by inspecting the code.



7. BUTTONS AND INTERACTIONS



Every interactive element must perform its intended action.



Implement polished, device-compatible animations for:



- Primary and secondary CTA buttons.

- Navigation links and mobile menu.

- Service and product cards.

- Project cards.

- Form submit buttons.

- Dropdowns and accordions.

- Modals and dialogs.

- Skip Intro.

- Back-to-top controls where appropriate.



Animation behavior:



- Smooth transitions for hover, focus, active, and tap states.

- Subtle emerald glow, border transitions, or small movement.

- Clear keyboard focus indicators.

- Appropriate touch feedback on mobile.

- No hover-only functionality.

- Avoid excessive movement, layout shifts, or animation loops.

- Respect reduced-motion preferences.

- Use performant CSS transforms and opacity where appropriate.

- Do not let animations block button clicks or navigation.



All forms must have validation, loading states, success messages, and useful error messages.



8. MOTION AND SCROLL ANIMATIONS



Add a consistent animation system throughout the website:



- Gentle section reveals on scroll.

- Staggered card entrances.

- Subtle image reveal effects.

- Smooth anchor navigation.

- Premium number-counter animation for the statistics section, if present.

- Subtle logo and background effects.



Animations should run only when appropriate, avoid repeated triggering, and remain smooth on lower-powered devices.



Do not animate every element simultaneously. The experience should feel refined, not distracting.



9. PERFORMANCE AND ACCESSIBILITY



- Optimize image dimensions and formats.

- Lazy-load below-the-fold images.

- Avoid unnecessary JavaScript and dependencies.

- Minimize cumulative layout shift.

- Use semantic HTML and accessible form labels.

- Provide descriptive alternative text for meaningful images.

- Ensure keyboard navigation and visible focus states.

- Use appropriate contrast.

- Respect reduced-motion preferences.

- Avoid unnecessary autoplay audio.

- Prevent animation or intro overlays from trapping visitors.



10. SECURITY AND PRIVACY



- Never place private API keys or service-role credentials in frontend code.

- Keep secret credentials in server-side environment variables.

- Validate and sanitize submitted form data on the server.

- Apply appropriate rate limits and origin protections.

- Preserve or improve existing Content Security Policy and security headers.

- Do not weaken authentication, authorization, CAPTCHA, or database access policies.

- Keep Supabase Row Level Security policies intact and verify their intended access.

- Avoid logging personal information or secret values.

- Provide appropriate privacy and data-handling information.

- Use secure, maintained dependencies.



11. SEO AND SEARCH VISIBILITY



- Unique page titles and meta descriptions.

- Semantic heading structure.

- Canonical URLs where appropriate.

- Open Graph metadata.

- Favicon using the official logo.

- Sitemap and robots configuration.

- Structured data only when supported by verified business details.

- Descriptive image alt text.

- Accessible navigation and meaningful page URLs.

- Preserve existing SEO and routing behavior when migrating an existing website.



12. TECHNICAL IMPLEMENTATION



First inspect the current project and its existing configuration.



If starting from an empty project, select a suitable maintained React and TypeScript setup with a production-ready build process.



If an existing project is present:



- Understand its framework, routing, dependencies, API routes, forms, authentication, database, and deployment configuration.

- Reuse existing packages and components when suitable.

- Do not replace working systems merely for visual convenience.

- Preserve all valid existing business content and functionality.

- Do not overwrite or delete existing assets without checking their use.

- Keep components modular and maintainable.

- Use shared design tokens for colors, typography, spacing, borders, and animation timing.

- Ensure all assets use valid local paths or verified production URLs.



13. TESTING AND ACCEPTANCE CRITERIA



Before declaring the project complete:



1. Run the production build.

2. Run available TypeScript checks and linting.

3. Run the existing automated tests.

4. Test all navigation routes.

5. Test every primary CTA and interactive button.

6. Test forms and their validation behavior.

7. Test the complete intro, Skip Intro, and homepage transition.

8. Verify the intro does not replay unnecessarily during internal navigation.

9. Test reduced-motion behavior.

10. Test mobile, tablet, laptop, and desktop layouts.

11. Check for horizontal overflow and overlapping content.

12. Check browser console errors and missing assets.

13. Verify images, fonts, and logo assets load correctly in production builds.

14. Check security-sensitive code paths without exposing credentials.

15. Verify that existing business features remain functional.



Fix regressions introduced by the implementation and rerun the relevant checks.



14. STRICT EXECUTION RULES



- Build the actual website, not just a mockup or design image.

- Do not stop after creating the homepage.

- Do not replace functional forms or backend features with fake demonstrations.

- Do not invent business information.

- Do not use placeholder links that appear functional but do nothing.

- Do not change production credentials or expose secrets.

- Do not weaken existing security controls.

- Do not deploy or publish without explicit authorization.

- Do not claim a test passed unless it was actually executed and passed.

- If a requirement cannot be completed, explain why and state what remains.

- Before major destructive changes, inspect and preserve the current project state.



FINAL GOAL



Deliver a complete, polished, responsive A² Innovations website with an emerald-green 3D brand identity, a cinematic six-second intro, elegant animations across all devices, functional pages and interactions, accessible design, strong performance, SEO, and production-grade security.



The final experience must feel like a premium technology and industrial innovation company—not a generic website template.



A² INNOVATIONS

FORGE THE MIND. RULE THE MACHINE.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/ed230782-b332-4258-b637-1d9f04d74fb0).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
