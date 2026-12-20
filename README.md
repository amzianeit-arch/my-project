# BTP Spaces — Exact UI/UX Recreation (DC Spaces Reference)

Complete multi-page static website recreation modeled 1:1 on **https://dcspaces.co.uk/** and adapted for a **BTP (Construction & Civil Engineering)** company.

## Design & Technical Fidelity
- **Typography**: Self-hosted `Satoshi` (`400`, `500`, `700`, `900`) in `assets/fonts/`.
- **Palette & Tokens**: Warm cream (`#F4F1E9`), pale sage (`#DCE3D8`), warm sand (`#D8CBB7`), charcoal ink (`#343631`), and deep forest green (`#344C3A`) accents & rounded footer (`32px` / `24px` / `16px` / pill `999px` radii).
- **Animations & Micro-Interactions**:
  - Image-decode-gated staggered hero entrance (`.hero.is-ready .hero__step` + solid pale-sage `.hero__card`).
  - Sticky header hairline transition (`.hdr.is-stuck`), desktop hover/click/Escape Services dropdown, and animated circular mobile drawer trigger.
  - Image-settled `IntersectionObserver` scroll reveals (`.rv.is-in`) with scroll safety sweep (`cubic-bezier(.22,.61,.36,1)`).
  - Hover card elevation, image scale transitions, and sliding circular CTA arrow badges.
  - Responsive `<760px` full-bleed mandatory-snap horizontal carousels (`[data-carousel]`) with live-geometry prev/next circular buttons (`.cbtn`).
  - Interactive project discipline filters (`#filters` + `#proj-grid`), native `<details>` FAQ accordions, stage-by-stage construction photo accordions (`.stage`), cookie preference bar (`#ck-bar`), and validated enquiry forms (`data-dcc-form`).

## Pages Included (21 Static Routes)
- `index.html` — Homepage (Hero, Concept-to-Handover card, Opening summary, 8-card Asymmetric BTP Services Bento, Integrated BTP Feature & Commitments panel, Before/After Projects showcase, Why Choose Us bento, Client Testimonials, Operating Areas, FAQ, About Teaser, Ready CTA strip, Footer)
- `our-services/index.html` — Services Hub + 6 dedicated BTP service pages:
  - `our-services/building-construction/index.html`
  - `our-services/civil-engineering/index.html`
  - `our-services/structural-works/index.html`
  - `our-services/infrastructure-earthworks/index.html`
  - `our-services/renovation-rehabilitation/index.html`
  - `our-services/project-management/index.html`
- `our-projects/index.html` — Filterable Projects & Realisations Hub + 6 stage-by-stage project detail pages:
  - `our-projects/multi-storey-commercial-structural-build/index.html`
  - `our-projects/contemporary-residential-concrete-timber-build/index.html`
  - `our-projects/wide-span-structural-steel-workspace/index.html`
  - `our-projects/civic-facility-earthworks-civil-structure/index.html`
  - `our-projects/full-building-structural-rehabilitation/index.html`
  - `our-projects/multi-unit-residential-redevelopment/index.html`
- `about-us/index.html` — Company Expertise, Turnkey Approach & Step-by-Step Process
- `why-choose-us/index.html` — 10 Core Commitments & Turnkey Engineering Standards
- `reviews/index.html` — Client Testimonials
- `areas-we-cover/index.html` — Regional & Industrial Sector Coverage
- `contact/index.html` — Direct Contact & Quotation Request Form
- `privacy/index.html` — Privacy & Cookie Notice

## Updating Your Company Branding & Details
Edit `scripts/company-data.mjs` (company name, telephone, WhatsApp, email, address, areas, services, real projects, and client reviews) and regenerate all 21 static HTML pages with:

```bash
node scripts/build-site.mjs
```
