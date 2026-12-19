# Iron Paradise

An English-language gym demo built with React, TypeScript, Vite, Tailwind CSS 4, GSAP, and Motion.

## Run

```sh
npm install
npm run dev -- --port 5174
```

`npm run build` typechecks and builds the production site. `npm run preview` serves that build. `npm test` runs interaction geometry and navigation regression checks.

## Component and style paths

- `/components/ui/origin-button.tsx`: shared origin-fill button used for all buttons and calls to action. Accepts `href` for native links. Supports pointer-origin fill, center-origin keyboard focus, press feedback, disabled/loading states, and reduced motion. Colors match the gym.
- `/components/ui/word-drum.tsx`: program title cylinder and layered image transitions, adapted from the supplied React component. Native page scrolling moves through a finite sticky range (65 viewport-height units per transition), then continues directly into the next section. No wheel interception, scroll cancellation, or snapping. Buttons, arrow keys, and horizontal dragging synchronize with that same scroll range. Reduced motion skips the extended sticky range and retains direct program selection. A visible exit link can skip ahead.
- `/components/ui/testimonials-with-verticalmarquee.tsx`: supplied review-section pattern adapted to the gym.
- `/components/ui/testimonials-with-verticalmarquee-utils/kinetic-testimonials.tsx`: implements the utility missing from the supplied snippet. Five desktop columns, three tablet columns, two phone columns, alternating vertical motion, pause/play, hover pause, and a static reduced-motion layout.
- `/lib/utils.ts`: shadcn-style `cn` helper.
- `/src/index.css`: Tailwind imports, theme tokens, marquee keyframes.
- `/src/style.css`: existing site design and responsive layout.
- `/src/components.css`: shared button, drum, and marquee styles.
- `/src/data/site.ts`: programs, memberships, FAQs, Google review excerpts.

The project originally used Vue. It now uses React so the requested TSX components run directly without a second UI framework. `/components/ui` is the shared UI folder: the supplied `@/components/ui/...` imports resolve there. `components.json`, Vite, and TypeScript agree on the root `@/` alias.

## shadcn CLI

Tailwind, TypeScript, and the shared component structure are already configured. No setup is needed. To add a shadcn component:

```sh
npx shadcn@latest add card
```

For a new separate project, start with `npx shadcn@latest init -t vite`. See [the official Vite setup](https://ui.shadcn.com/docs/installation/vite). Do not reinitialize this demo to use the supplied components.

## Content

- All enquiry links use **+91 7780270348**. Messages are prefilled; nothing is sent automatically.
- Prices, benefits, programs, and marketing descriptions are demo content. Confirm details before publication.
- The rating (4.9), review count (32), location, and five attributed review excerpts were checked against [the user's exact Google Maps listing](https://www.google.com/maps/place/?q=place_id:ChIJ8wPZxv9nOToRR1n2-8tlOhE) on 19 December 2026. Static snapshots, not a live Google integration.
- Review wording, including original spelling, is retained. Initials represent actual reviewer names. No invented profile photos or reviews. Animated copies are hidden from assistive technology; the five unique reviews are exposed once.
- `/public/images/` contains five AI-generated illustrative photos, not photos of the actual gym or people. Generated with the built-in image generation tool. See `ASSETS.md`, `image-prompts.json`, and `additional-image-prompts.json`.
- Original vector dumbbell mark: `public/favicon.svg` and `src/App.tsx`.
- Google Fonts load remotely with local fallbacks. No backend, payment, or live booking service is connected.

## Verification

- TypeScript and production build.
- Regression checks for origin-fill corner coverage and circular navigation.
- Browser: program selection, active image/caption, contextual enquiry URLs, keyboard navigation, forward/reverse native scrolling, and automatic page exit on desktop and phone layouts.
- Browser: native Space-key membership activation, price changes, mobile menu Escape handling, and shared origin styling on every button.
- Browser: review pause/play, alternating track directions, mobile two-column layout, console and responsive checks.

Motion respects device reduced-motion preferences. GSAP is scoped and reverted on unmount; the drum cancels its frame loop, image animations, observers, and listeners on teardown.
