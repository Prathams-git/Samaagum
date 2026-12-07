# Samaagum design system (read this before building or changing ANY UI)

Style reference: a dark, premium SaaS look: near-black canvas, one hot orange accent, soft glowing light, glass-dark cards with hairline borders, big confident headlines. We take the STYLE only. Use Samaagum's own name, wordmark, copy and content. Never copy the reference template's brand name, text, logos or numbers. Never show invented statistics, customer logos or testimonials; use real data from the API or a clear empty state.

Scope: dark theme only for now (remove the light/dark toggle). Every page and component must follow this file, including pages added in later phases.

## 1. Color tokens (define as CSS variables in client/src/index.css, wire into tailwind.config.js)

| Token | Value | Use |
| --- | --- | --- |
| --background | #07080d | page canvas |
| --surface | #0f0e11 | cards, panels |
| --surface-raised | #15141a | inputs, hover state of cards |
| --border | rgba(255,255,255,0.07) | all hairline borders |
| --border-strong | rgba(255,255,255,0.14) | focused / hovered borders |
| --foreground | #f5f5f7 | headings, primary text |
| --muted | #8b8d98 | secondary text |
| --accent | #f06107 | primary buttons, active states, icons, charts |
| --accent-soft | #f1905b | highlights, gradient end, hover |
| --accent-glow | rgba(240,97,7,0.35) | glows and shadows |
| --success | #34d399 | positive states |
| --danger | #f87171 | errors, suspended |

Accessibility: white text on #f06107 only reaches about 3.6:1 contrast, which fails for small text. Text ON orange buttons must be near-black (#07080d, about 5.5:1) and semibold. Muted text must stay at least #8b8d98 on #07080d. Every interactive element needs a visible 2px orange focus ring.

## 2. Typography

- Font: Inter (via @fontsource/inter or Google Fonts), fallback system-ui.
- Display headline: clamp(2.5rem, 6vw, 4.5rem), weight 500, letter-spacing -0.03em, line-height 1.05, centered on hero sections.
- Section headline: clamp(1.75rem, 3.5vw, 2.75rem), weight 500, tracking -0.02em.
- Body: 16px, line-height 1.6, color --muted. Small/labels: 13px, uppercase labels tracking +0.06em.
- Numbers in stats: tabular-nums.

## 3. Shape, depth and effects

- Radius: cards 20px, inner tiles 14px, buttons and chips fully rounded (pill), inputs 12px.
- Cards: background --surface, 1px --border, subtle inner top highlight (inset 0 1px 0 rgba(255,255,255,0.04)), soft dark shadow. On hover: border becomes --border-strong and a faint orange radial glow appears behind the content.
- Glow: use large blurred radial gradients (orange to transparent) behind hero and key cards. Build them with CSS only (radial-gradient, conic-gradient, filter: blur). No image files.
- Hero light arc: a huge circle outline (2px border) with a conic-gradient from transparent to --accent-soft to white-ish to transparent, blurred glow underneath, partly cropped by the dashboard frame below it.
- Glass navbar: sticky, rounded-full pill container, background rgba(15,14,17,0.6), backdrop-blur-xl, 1px --border.
- Motion: elements fade and rise 16px on scroll into view (IntersectionObserver or CSS only), 500ms ease-out, staggered 60ms. Hover transitions 200ms. Respect prefers-reduced-motion: no animation at all.

## 4. Components (build once in client/src/components/ui and reuse everywhere)

- Wordmark: "Samaagum" in weight 600 followed by a small orange dot.
- Button primary: orange pill, near-black semibold text, trailing arrow icon, soft orange glow shadow, brightens on hover. Secondary: transparent pill with --border-strong. Ghost: text only.
- Chip/Badge: small pill, --surface-raised background, 1px --border; role badges use accent tint (ADMIN orange, HOST orange-soft, MEMBER neutral).
- Card, StatCard (label, big number, delta, tiny sparkline), BentoCard (title, text, mini visual), PricingCard (highlighted variant has an orange border and orange button), FeatureList (orange checkbox-style check icons), Input/Select/Textarea (dark, 12px radius, orange focus ring), Alert, EmptyState, Skeleton loaders.
- Icons: lucide-react, 18-20px, stroke 1.75.

## 5. Layout rules

- Max content width 1200px, side padding 24px (16px on phones). Section spacing 96-128px desktop, 64px mobile.
- App shell: floating pill Navbar on top, Footer at bottom (4 link columns, wordmark, small print). Auth pages use a centered card on the glow background, no footer clutter.
- Fully responsive. Navbar collapses to a menu button under 768px. Every page must look right at 360px width.

## 6. Page patterns

- Home: hero (headline, subline, two buttons, light arc, framed product mockup built from real components), "Everything in one place" bento grid (clubs, tickets, QR passes, live chat, AI assistant, reminders) with small mini-UI visuals, a split feature section with an orange-check list, a ticket-types section (Free / Early-bird / VIP as pricing-style cards, middle one highlighted), an events gallery (3 image cards, use gradient placeholders if no images), final call to action, footer.
- Login / Register: centered 420px card on glow background, wordmark on top, clear errors, orange primary button.
- Dashboard (signed in): framed panel with a top tab bar (Events, Clubs, Tickets, Chat, Settings, with icons), a row of 4 StatCards, then two panels side by side: a list panel and a bar chart panel (orange bars on --surface). Show real numbers or EmptyState, never fake data.
- Public pages show no business metrics. Metrics appear only in role-based dashboards and only from real API data or an empty state.
- Every future page (clubs, events, ticketing, scanner, chat, profiles, admin) reuses these components and tokens. Do not introduce new colors, fonts or radii without asking.
