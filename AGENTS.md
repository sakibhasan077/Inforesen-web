<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules  #F7F2F2-->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade  -->

# Inforisen frontend guidance

## Project context

- This repository is a single-page Inforisen marketing site: implement the Home page only unless the user expands scope.
- Stack: Next.js App Router, React, strict TypeScript, Tailwind CSS v4, shadcn/ui, Framer Motion, and ESLint.
- The main visual reference is `../docs/design/Home.png` (3329 × 32768 pixels). The supplied Figma design is at https://www.figma.com/design/NIChZk7n6C3YJSTqZdv4od/inforisen-frontend-tast---intern-?node-id=1-9521.
- The screenshot is a desktop raster export, not a responsive specification or proof of the original Figma frame dimensions. Figma Inspect access has been restricted. Do not claim exact layer properties, component names, or font metadata without obtaining them from the source.
- Implement only Home page sections explicitly requested by the user. Stop after the approved section and wait before proceeding.

## Design reference and tokens

- Preserve the screenshot's dark, near-black background, warm orange accents, charcoal surfaces, light text, rounded cards, and restrained orange glow. Do not add sections or visual elements that are absent from the reference.
- `src/app/globals.css` contains the current CSS-variable and Tailwind/shadcn theme. Reuse its tokens rather than duplicating values:
  - Brand: `--brand-orange` `#FE711F`; `--brand-orange-light` `#FF8A3D`.
  - Background/surfaces: `--page-background` `#000000`, `--surface` `#0D0D0D`, `--surface-raised` `#121212`, `--surface-warm` `#231F20`.
  - Text: `--text-primary` `#F7F2F2`, `--text-muted` `#B4B3B3`; warm border `--border-warm` `#331C0C`.
  - Layout: `--layout-content-width` `87.5rem`; `--layout-page-gutter` and `--layout-section-space` are fluid.
- The palette's primary orange and common dark/light colors were sampled from the screenshot. Gradients, glows, text antialiasing, shadows, radii, dimensions, and spacing values cannot be exactly reconstructed from the raster; treat those as implementation estimates and tune against the reference.
- Geist Sans and Geist Mono are loaded with `next/font` in `src/app/layout.tsx`. Their use is provisional: the exact design font is not verified. Do not describe Geist as the confirmed Figma font.
- Use the existing Tailwind breakpoints and theme tokens. Do not introduce a second design-token source or new breakpoints without a demonstrated need.

## Home page section order

Implement only the sections visible in the reference, in this order:

1. Header and navigation
2. Hero with call to action and artwork
3. “#1 Global Growth Platform” intro
4. Counter statistics
5. Platform/service showcase
6. “How it works” steps
7. Payment methods
8. Key features
9. Audience/benefit accordion
10. Testimonials
11. Country-focused content
12. FAQ
13. Blog cards
14. Payment marks and footer

Transcribe text and labels from the available source; do not make up copy, data, links, or extra sections. Confirm uncertain interaction details against the reference before implementing them.

### Implemented Home sections

- The route currently renders the Navbar, Hero, `GlobalGrowthSection` (`src/components/home/global-growth-section.tsx`), `CounterStatisticsSection` (`src/components/home/counter-statistics-section.tsx`), and `SmmPanelServices` (`src/components/home/smm-panel-services.tsx`). Continue only when the user requests the next section.
- The Global Growth section contains the “Global Leader in SMM” badge, “#1 Global Growth Platform” title, social media expertise callout, company description, and “Get In Touch” link. The reference does not show a ™ glyph in the heading.
- Use `public/images/streamline_star-2-solid.png` for its decorative sparkles; it is a 56 × 56 transparent orange PNG.
- The Counter Statistics section contains six cards in a centered 4+2 desktop grid and the “Starting Prices” CTA linking to `#services`. Preserve the reference labels/values and icon mapping in `counter-statistics-section.tsx`; `animated-counter-value.tsx` provides in-view count-up and respects reduced motion.
- `SmmPanelServices` follows Counter Statistics and composes `SmmPanelServicesIntro` (`src/components/home/smm-panel-services-intro.tsx`), the interactive `SmmPlatformSelector` (`src/components/home/smm-platform-selector.tsx`), and the Facebook showcase card (`src/components/home/smm-facebook-showcase.tsx`). The intro supplies the `#services` anchor; the selector uses icons from `public/images/platform-social-icon/` and links named platforms to their official websites. Traffic has no external URL configured and remains selectable.

## Current Navbar implementation

- The active route composes `src/components/layout/navbar.tsx`, `src/components/home/home-hero.tsx`, `src/components/home/global-growth-section.tsx`, and `src/components/home/counter-statistics-section.tsx`.
- Theme toggle artwork is in `public/images/theme-desert.webp` and `public/images/theme-sun.webp`.
- Theme switching uses `next-themes` through `src/components/providers/theme-provider.tsx`; dark/light palettes are in `src/app/globals.css`, and the custom toggle uses the original `public/images/theme-desert.webp` and `public/images/theme-sun.webp` assets.

## Component architecture

- Keep `src/app/page.tsx` as the route-level composition and default to React Server Components.
- Put shared site chrome in `src/components/layout/` (`site-header.tsx`, `site-footer.tsx`).
- Put substantial Home-only sections in `src/components/home/`, for example `home-hero.tsx`, `global-growth-section.tsx`, `counter-statistics-section.tsx`, `animated-counter-value.tsx`, `platform-showcase-section.tsx`, `how-it-works-section.tsx`, `payment-methods-section.tsx`, `features-section.tsx`, `audience-benefits-section.tsx`, `testimonials-section.tsx`, `country-content-section.tsx`, `faq-section.tsx`, and `blog-section.tsx`.
- Prefer section-level components over components for every small HTML element. Co-locate one-off markup with its section. Extract shared cards or logo groups only when there is real reuse.
- Use data-driven, typed item arrays for repeated content when that improves clarity (for example `Metric[]`, `Step[]`, `Feature[]`, `FaqItem[]`, and `BlogPost[]`). Add `src/types/home.ts` or `src/lib/home-content.ts` only if shared types/content make them useful.
- Reuse the existing `src/components/ui/button.tsx` for buttons. Add shadcn components only when a specific design interaction needs them; do not install or generate the entire component library.
- Keep any client-side behavior narrowly scoped: mobile menu state, an interactive accordion, or an animation wrapper should not force the entire page into a client component.

## Responsive behavior

Only a desktop reference is available. Responsive behavior below is an implementation strategy, not a claim about unseen Figma layouts:

- Keep the page's section order and visual identity at every viewport.
- Header: preserve the full desktop navigation when space permits; on narrow screens use an accessible menu if required and retain a clear primary CTA.
- Hero: preserve the reference's text/artwork relationship on wide screens; reduce gaps and artwork scale on tablet; stack copy, CTA, and artwork on mobile.
- Metrics, platform items, and feature cards: reduce grid columns at tablet widths; stack or use a legible compact grid on mobile.
- Steps: retain order and alignment on desktop; wrap at tablet widths; stack vertically on mobile.
- Payment marks: keep groups aligned on desktop and allow wrapping on smaller screens without horizontal overflow.
- Accordion and FAQ: allow full-width panels and comfortable touch targets on small screens; preserve accessible keyboard and focus behavior.
- Testimonials and blog cards: reduce columns as width narrows and stack on mobile. Do not add a carousel unless the reference confirms one.
- Country content and footer: preserve content order, wrap groups, and stack sub-content at narrow widths.
- Test at representative wide desktop, tablet, and mobile viewports. Prevent horizontal scrolling and preserve readable type and touch target sizes.

## Animation and interaction

- Use the installed Framer Motion only where motion supports the design or usability: a restrained hero entrance or a small number of section reveals are candidates, not requirements.
- Prefer CSS transitions for ordinary hover/focus feedback. Do not animate every repeated card or block.
- Use client components only for motion/interaction that requires them; keep content and page composition server-rendered where possible.
- Respect `prefers-reduced-motion`; content and actions must remain visible and usable with motion disabled.
- Keep navigation, accordions, and FAQ controls semantic, keyboard-operable, and labeled. Do not assume carousel or accordion behavior beyond what the reference shows.

## Asset inventory and handling

- Available design reference: `../docs/design/Home.png`. The original Figma source is available through the URL above, but inspect/export access is currently limited.
- Supplied Inforisen assets currently in `public/images/` include the theme toggle images, Hero backgrounds/artwork, `streamline_star-2-solid.png`, six `counter-*.png` icons, and `counter-shadow.png`. Reuse these exact files where the reference calls for them.
- No dedicated brand logo, hero artwork, platform/service graphics, payment marks, country visuals, or blog images were found in the app's public assets. Source approved original assets from Figma/client materials before substituting anything; never use arbitrary graphics as replacements.
- Use `next/image` for raster content where appropriate, preserve intrinsic aspect ratios, provide meaningful alt text (or empty alt for decorative images), and use SVGs/logos from approved source assets.
- Do not infer standalone original assets or exact font files from the flattened screenshot. Track missing assets rather than inventing them.

## Implementation sequence and quality

1. Obtain/confirm source assets and transcribe the reference content.
2. Compose the page and shared header/footer in the correct section order.
3. Implement section layouts and repeated content with strict TypeScript.
4. Add only the interactions shown in the reference, with accessible behavior.
5. Implement responsive layouts from desktop down and compare rendered output to the screenshot.
6. Add restrained motion only where justified and verify reduced-motion behavior.
7. Run the relevant project checks: `npm run lint`, `npm run typecheck`, and `npm run build`.

Follow existing project conventions, preserve unrelated work, avoid unnecessary dependencies/abstractions, and do not deploy without explicit instruction.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
