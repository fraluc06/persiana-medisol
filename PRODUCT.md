# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two primary audiences with equal weight:
- **End customers (homeowners, builders, renovators)** looking for durable, high-quality aluminium shutters and needing to find an authorized Medisol producer near them.
- **Installers and dealers (serramentisti, construction firms)** who want to become official Medisol producers and join the authorized network.

Secondary audience: design and construction professionals (architects, interior designers, builders) seeking technical solutions and finishes for architectural integrations.

## Product Purpose

Medisol designs and sells aluminium profiles for shutters (persiane). The website's purpose is to present the product's quality and technology, build trust through certifications and experience, and convert visitors into either a contact with an authorized producer (end customers) or an application to join the Medisol network (installers/dealers). Success means qualified contacts via the form or direct email, and producer-network growth.

## Positioning

Aluminium shutter profiles backed by 45+ years of experience, certified to CE and QUALICOAT standards, with Class 6 wind resistance and recyclable aluminium — delivered through a selected network of qualified producers. A competitor could not truthfully claim this combination of longevity, certification stack, and authorized-producer network.

## Operating Context

- Single-page marketing site (Astro 7, JavaScript, static build) plus a GDPR privacy policy page.
- Contact happens by email: the contact form prepares a draft in the visitor's mail client; there is no backend or database.
- Visual assets include original photography, a YouTube campaign video, and a Google My Maps embed of authorized producers.
- Domain: https://persiana.medisol.it. Dark/light theme preference stored locally.

## Capabilities and Constraints

- Responsive layout (smartphone, tablet, desktop), dark and light themes, reduced-motion support.
- Accessibility target: WCAG 2.1 AA.
- No client-side framework; native JavaScript modules.
- Contact form has no backend; email delivery depends on the visitor's mail client.
- Third-party services: Google My Maps (iframe) and YouTube (external links only).
- All stated figures (45+ years, Class 6 wind resistance, CE conformity, QUALICOAT finishes, recyclable aluminium) are verified data and must be preserved as facts.

## Brand Commitments

- Company: Medisol S.r.l. — Via dell'Industria, snc, 03039 Sora (FR), Italy; P.IVA 00604400606; info@medisol.it; +39 0776 811556.
- Brand colors derived from the logo: blue (#075da8) and yellow (#f3f51b).
- Tone: Italian, professional, concrete, quality-focused; no invented testimonials or claims.
- Font: Manrope Variable (served locally).

## Evidence on Hand

- Verified figures: 45+ years in the aluminium sector, CE conformity, QUALICOAT finish standard, Class 6 wind resistance, recyclable aluminium.
- Original photography in `src/assets/` (hero, detail, company, finishes, structural solidity, durability, campaign).
- YouTube campaign video: https://www.youtube.com/watch?v=WNbTqFJDZMg
- Google My Maps of authorized producers (embedded, no API key).
- Privacy policy (GDPR) at `/privacy-policy`, last updated 2 November 2026.
- No backend, no user accounts, no analytics.

## Product Principles

1. Quality and durability are demonstrated through verifiable standards and certifications, not slogans.
2. Every claim on the site must be a documented fact; never fabricate testimonials, customers, benchmarks, or pricing.
3. The two primary audiences (end customers and installers) are served with equal priority.
4. Accessibility (WCAG 2.1 AA) is a baseline, not an enhancement.
5. Contact must remain frictionless and privacy-respecting, consistent with the GDPR policy.

## Accessibility & Inclusion

- Target: WCAG 2.1 AA.
- Keyboard-navigable interactive components; prefers-reduced-motion respected.
- Theme preference stored locally only; no profiling or marketing use of contact data.