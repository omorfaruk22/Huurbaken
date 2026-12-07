# Huurbaken — property acquisition website

A responsive, bilingual (Dutch/English) Next.js website for the fictional Huurbaken residential property acquisition company. The project is designed as a polished lead-generation landing page, with an accessible inquiry form, interactive FAQ, responsive navigation and custom brand assets.

> **Demo disclosure:** Huurbaken and all example property imagery/content are fictional. The enquiry form is a client-side demo: it validates input and displays a confirmation, but does not transmit or store personal data. The footer explicitly labels contact details as demo-only. Before launch, connect a secure backend and replace demo legal copy with reviewed, accurate company/privacy information.

## Requirements

- Node.js 18.17+ (Node 20 LTS recommended)
- npm

## Local setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The root path redirects to the Dutch default at `/nl`; switch to English using the NL / EN selector. Locale routes are `/nl` and `/en`.

## Production build

```bash
npm run build
npm start
```

The site uses Next.js App Router static generation for both locale routes. `npm run dev` and `npm start` bind to `0.0.0.0` for container/preview hosting.

## Vercel deployment

1. Push this repository to GitHub and import it into [Vercel](https://vercel.com/new).
2. Keep the detected Next.js framework and default build command (`npm run build`).
3. No environment variables are required for the demo.
4. Deploy with HTTPS enabled (provided by Vercel). Set the production domain in Vercel after deployment.
5. Before accepting real leads, implement a secure server-side submission endpoint/CRM integration, configure spam protection and data retention, and replace the privacy notice and fictional demo information with reviewed business details.

## Brand system

| Token | Hex | Use |
|---|---|---|
| Deep Forest Green | `#173D32` | Primary brand, key actions |
| Dark Charcoal | `#202A27` | Main text |
| Warm Ivory | `#F7F6F0` | Main canvas |
| Muted Sage | `#A8B9A7` | Accent and supporting detail |
| Soft Beige | `#E9E5DA` | Secondary surfaces |
| White | `#FFFFFF` | Cards and contrast |

- **Headings:** DM Serif Display
- **Body / interface:** DM Sans
- Fonts are bundled locally with Fontsource packages; system fallbacks are also defined.

## Features

- Dutch default and English translation across navigation, sections, form, validation, FAQ, and footer; locale is preserved in `/nl` and `/en` URLs.
- Sticky header, responsive mobile menu, anchor navigation, and reduced-motion-aware reveal effects.
- React Hook Form + Zod validation for required property/owner fields, email, phone, and privacy consent.
- Demo-only mock submit with loading, success, and error feedback; the form does not send data to a server.
- Keyboard-accessible FAQ accordion, validation announcements, skip link, dialog-based legal copy, semantic landmarks and image alt text.
- Original Huurbaken wordmark and symbol (`public/logo.svg`) and matching favicon (`public/favicon.svg`).
- Generated illustrative property imagery in `public/images/`; showcase cards are clearly marked as examples, not confirmed purchases.

## Project structure

```text
app/
  [locale]/page.tsx       # Dutch and English route entry
  globals.css             # Responsive design system and interactions
  layout.tsx              # Global metadata, font loading and favicon
  page.tsx                # Default redirect to /nl
components/
  HuurbakenSite.tsx       # Bilingual landing page and validated lead form
public/
  favicon.svg
  logo.svg
  images/                 # Hero and illustrative property photography
```

## Before going live

- Replace the client-side mock in `components/HuurbakenSite.tsx` with a server-side API route and secure CRM/email integration.
- Add real company contact details, legal notice / Impressum and a jurisdiction-appropriate privacy policy; have legal text reviewed.
- Confirm the final acquisition terms, privacy consent wording, data retention, and security controls.
- Add a real social sharing image and production domain metadata if needed.
