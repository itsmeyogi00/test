## Carolina Stump Solutions — Premium One-Page Site

A single high-converting landing page built on the existing TanStack Start + Tailwind v4 stack, with Framer Motion polish throughout. Logo will be wired in after you upload it (placeholder mark in the meantime).

### Design system (`src/styles.css`)
Brand tokens added as semantic OKLCH variables:
- `--forest`: #0E5A2A · `--pine`: #123D1F · `--leaf`: #4CAF50
- `--wood`: #9B6B3E · `--gold`: #F4A623
- `--background`: #F8FAF8 · `--foreground`: near-black
- Gradients: `--gradient-hero` (pine → forest), `--gradient-cta` (gold → leaf)
- Shadows: `--shadow-elevated`, `--shadow-glow` (leaf tint)
- Fonts via `<link>` in `__root.tsx`: **Fraunces** (display headings, organic premium feel) + **Inter** (body)

### Sections (single route: `src/routes/index.tsx`)
1. **Animated loader** — leaf logo mark fades into the page (1s)
2. **Sticky navbar** — translucent on scroll, active section highlight via IntersectionObserver, mobile sheet menu
3. **Hero** — AI-generated stump-grinding action image (parallax + Ken Burns), floating leaf particles, mouse-follow glow, animated headline, dual CTAs (Get Free Estimate / Call), trust chips (5.0 ★ · Free Estimates · Fast Service · Insured)
4. **About** — copy + 4 value cards (Reliability, Integrity, Communication, Quality) with hover lift; animated counters (Years, Stumps Removed, Happy Clients, 5★)
5. **Services** — 4 cards (Residential, Commercial, Yard Restoration, Free Estimates) with Lucide icons, reveal-on-scroll, shadow expansion
6. **Why Choose Us** — 6 feature tiles + stats strip
7. **Reviews** — auto-advancing glass testimonial carousel, 5 reviews, star graphics
8. **Before & After Gallery** — masonry grid with AI-generated stump before/after images, lightbox dialog, hover zoom
9. **Process** — animated 4-step vertical/horizontal timeline with progress line
10. **FAQ** — Radix accordion, 4 questions
11. **Contact** — split layout: phone CTA card + zod-validated form (Name, Phone, Email, Address, Service, Message) → success toast
12. **Footer** — logo, quick links, phone, social icons, "We Make Stumps Disappear" tagline

### Animation layer
Framer Motion: scroll-triggered fade/slide, parallax hero, counter tween, carousel, accordion. Floating leaves SVG layer + faint tree silhouettes in section backgrounds. Mouse-follow radial glow on hero.

### Assets generated
- `src/assets/hero-grinding.jpg` (1920×1080) — stump grinder action shot
- `src/assets/gallery-1..6.jpg` — 3 before/after pairs (residential + commercial)
- Placeholder SVG logo mark until you upload the real logo

### SEO (`head()` in index route + `__root.tsx`)
- Title: "Stump Removal North Carolina | Carolina Stump Solutions"
- Meta description with NC keywords, og:title/description/type=website, twitter card
- JSON-LD: `LocalBusiness` schema with phone (919) 770-5057, areaServed NC, aggregateRating
- Single H1 ("We Make Stumps Disappear"), semantic landmarks, alt text on all images, relative canonical

### Tech notes
- Add deps: `framer-motion`, `embla-carousel-react` (already common — verify), `react-intersection-observer`
- All colors via semantic tokens (no hard-coded `text-white` etc.)
- Mobile-first responsive grids using `grid-cols-[minmax(0,1fr)_auto]` pattern for headers
- Form is frontend-only with zod validation + sonner toast (no backend)
- After plan approval, I'll prompt you again for the logo file before final styling of the navbar/footer marks

### Out of scope (this pass)
- Backend storage / email for contact form (can add Lovable Cloud later)
- Real customer photos (AI placeholders used)
- Background video (using parallax still per your choice)
