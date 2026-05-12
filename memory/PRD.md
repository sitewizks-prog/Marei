# Marei Esthetic — PRD

## Original Problem
Build a fully professional 3D website for **Marei Esthetic** (Prishtina, Kosovo) — a premium beauty & wellness salon (Solarium, Manicure & Pedicure, Eyelash Extensions, Waxing). Pages: index, services, about, contact, appointment. Booking page must include a Google Maps location. Stack must be pure HTML/CSS/JS only — nothing else.

## Architecture
- **Pure static site** served by `serve` on port 3000 via supervisor (`yarn start` → `serve public ...`).
- No backend, no React. All 5 pages are standalone HTML files in `/app/frontend/public/`.
- Three.js (CDN r128) for hero 3D scene; CSS 3D transforms + Intersection Observer reveals + mouse-tilt for cards.
- Google Maps via iframe embed (no API key required).
- Booking sends data via **WhatsApp** (`wa.me/38344200757`) or **mailto:** to `info@mareiesthetic.com`.

## User Personas
- **Local Prishtina clients** browsing on mobile/desktop, want to see services, prices, and book quickly.
- **Walk-in / first-time visitors** who want directions (map) and contact info.
- **Returning clients** booking specific specialist/service.

## Core Requirements (static)
- 5 pages: `index.html`, `services.html`, `about.html`, `contact.html`, `appointment.html`
- 3D hero (Three.js floating spheres + torus + particles), CSS 3D tilt service cards
- Warm luxe palette (deep brown #2a1d14, cream #f7f1e6, gold #c9a36b)
- Playfair Display headings + Cormorant Garamond italics + Inter body
- Google Maps embed for Rr. Adrian Krasniqi 43, Prishtina
- Booking form: WhatsApp + Email handoff
- Mobile responsive

## Implemented (2024-12)
- [x] Home with Three.js hero, services preview cards, process steps, CTA banner, footer
- [x] Services page with 4 detailed service blocks (solarium, nails, lashes, waxing), pricing CTA
- [x] About page with stats, story, values, team grid (incl. placeholders), certifications
- [x] Contact page with 4 info cards + message form (Email + WhatsApp)
- [x] Appointment page with full booking form + dark info card + Google Maps iframe
- [x] Static `serve` config replacing React; all internal links work; routes 200 OK
- [x] All interactive/critical elements have `data-testid`

## Backlog
- P1: Add real team photos when provided by client (replace placeholders)
- P1: Add Instagram feed embed in About/Contact
- P2: Add gallery/before-after page
- P2: Add multi-language (Albanian / English) toggle
- P2: Add testimonial carousel on Home
- P2: SEO meta tags, sitemap.xml, Open Graph image
