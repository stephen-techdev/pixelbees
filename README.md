# Pixel Bees Photography

A cinematic, editorial photography studio website for **Pixel Bees Photography** — fine art, fashion, wedding documentary and portrait commissions in Salem, Tamil Nadu.

Designed and built as a single-page experience with React, TypeScript, Vite, Framer Motion and Lenis smooth scrolling.

## Highlights

- Full-screen cinematic hero with parallax and masked type reveals
- Editorial split-screen studio story
- Filterable asymmetric portfolio with full-screen lightbox (keyboard + buttons)
- Three premium experience tiers with configurable, on-request pricing
- Four-step enquiry experience that opens a pre-filled WhatsApp message
- Horizontal-feeling client story slider with thumbnails
- Cinematic contact section and oversized footer
- Reduced-motion support, lazy-loaded imagery, accessible focus states and SEO metadata

## Stack

- React 19 + TypeScript
- Vite 7
- Framer Motion
- Lenis

No backend, no booking engine, no payment integration. WhatsApp is the only direct enquiry channel.

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Editing content

Most content lives in [`src/data.ts`](src/data.ts):

- Studio details and WhatsApp number
- Navigation
- Portfolio pieces and categories
- Packages, inclusions and focus
- Enquiry formats and session lengths
- Testimonials and the studio process

### Change the WhatsApp number

Update `site.whatsapp` in `src/data.ts` using the international format **without** a leading `+` (for example `919876543210`). Every enquiry and floating WhatsApp link updates automatically.

### Pricing

Pricing is intentionally not hard-coded. Cards display “On request” and the proposal is shared privately after an enquiry, as requested.

## Images

All photography is stored in `public/images` and can be replaced in place:

```
public/images/
  hero.webp
  about-main.webp
  about-detail.webp
  experience.webp
  contact.webp
  work/        # portfolio frames
  people/      # testimonial detail imagery
```

Keep the same filenames to replace images without touching code. Images are lazy-loaded below the fold; the hero is preloaded.

## Deployment

Configured for Vercel with `vercel.json`. Push the repository and import it in Vercel, or run:

```bash
vercel --prod
```

## Structure

```
src/
  components/   UI sections and primitives
  lib/          smooth scroll, hooks
  styles/       design system and section styles
  data.ts       content model
  App.tsx       page composition
```

Built with intention.
