# Pooja Car A/C — Premium Landing Page PRD

## Original Problem Statement
Build a modern premium landing page for "Pooja Car A/C" (automotive workshop, Ahilyanagar, Maharashtra). Dark luxury theme with black/charcoal/silver/electric-blue accents, glassmorphism, Framer Motion animations. Sections: Hero, 9 Services, Why Choose Us with counters, Before/After gallery, Reviews carousel, Insurance 5-step timeline, Workshop showcase with parallax, Contact w/ Google Map, Sticky mobile CTA, Footer. Animated SVG "exploded view" of red Ferrari included.

## User Choices
- Static React landing page (no backend, no DB)
- Book Service → WhatsApp redirect (no backend storage)
- Placeholder customer reviews (realistic)
- Animated SVG/Lottie-style Ferrari exploded view (subtle, fast)

## Business Data
- Phone: +91 98224 34730 (tel:+919822434730)
- WhatsApp: +91 94229 61417 (wa.me/919422961417)
- Address: Cottage Corner, Savedi, Ahilyanagar, Maharashtra 414003
- Maps: https://maps.app.goo.gl/y2FqX2ZCaT9p6Qmv5
- Instagram: @pooja_car_ac
- Google Rating: 4.2★
- Hours: Mon–Sat 9:30 AM – 7:30 PM, Sun Closed

## Architecture
- React (CRA + craco) + TailwindCSS + Framer Motion + lucide-react
- Single page at `/` → `pages/Landing.jsx` composes all sections
- Constants centralized in `src/lib/constants.js`
- All 19 workshop photos placed in `/app/frontend/public/assets/workshop-{1..19}.jpeg`
- Fonts: Cabinet Grotesk (display) + Outfit (body) via Fontshare CDN

## What's Implemented (Dec 2026)
- ✅ Navbar (sticky, glass, mobile hamburger, WhatsApp/Call CTAs)
- ✅ Hero (luxury car bg, 3 floating cards, trust pills, animated underline, dual CTAs, hero stats grid)
- ✅ Services (9 glass cards, hover shine, WhatsApp deep-link per service)
- ✅ Why Choose Us (8 trust items + 4 animated counters)
- ✅ Gallery (3 before/after sliders + 10-tile masonry + lightbox w/ keyboard prev/next/close)
- ✅ ExplodedCar (scroll-driven SVG red Ferrari, 10+ parts separate, labels reveal)
- ✅ Insurance 5-step animated timeline w/ gradient line fill + WhatsApp CTA
- ✅ Workshop showcase w/ parallax-staggered image collage
- ✅ Reviews (auto-rotating carousel + overall 4.2 rating card)
- ✅ Contact (Google Maps embed, directions/call/whatsapp/email cards, hours)
- ✅ Footer (brand + services links + contact + social icons)
- ✅ Sticky mobile CTA bar (Call / WhatsApp / Directions)
- ✅ Tested via testing_agent_v3 — 100% pass at desktop + mobile

## Prioritized Backlog (Next Tasks)
- P1: Real Google Business reviews integration (Places API key required)
- P1: SEO — add structured data (LocalBusiness schema JSON-LD), Open Graph tags
- P2: Replace Facebook/YouTube placeholder URLs with verified business pages
- P2: Pause review auto-rotate when user manually interacts
- P2: Add lazy-loaded actual videos of workshop in showcase
- P3: Add a thank-you/confirmation page for post-WhatsApp click
