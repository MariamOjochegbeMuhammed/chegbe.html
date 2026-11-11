# XYZ.Ltd Website

Premium architectural design and construction website for **XYZ.Ltd** (DESIGN. PLAN. BUILD.).
Built with Next.js (App Router), React, TypeScript, Tailwind CSS v4, Framer Motion, React Hook Form and Zod.

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run start      # serve the production build
npm run lint       # TypeScript type-check
```

## Where to edit things

| What | File |
| --- | --- |
| Company name, slogan, mission, vision, values, phone, WhatsApp, email, address, social links, navigation | `src/config/site.ts` (or `NEXT_PUBLIC_*` env vars) |
| Services | `src/data/services.ts` |
| Projects (add a new object to add a project + detail page) | `src/data/projects.ts` |
| Process stages, "why choose us", testimonials | `src/data/process.ts` |
| Blog articles (CMS-ready: swap this module for a CMS fetch) | `src/data/blog.ts` |
| Colours and fonts | `src/styles/globals.css` (`@theme`) |
| Logo | `src/components/ui/Logo.tsx`, `public/logos/*.svg`, `src/app/icon.svg` |

## Placeholders to replace before launch

- **Contact details**: phone, WhatsApp, email and address are editable placeholders. Set the `NEXT_PUBLIC_CONTACT_*` variables (see `.env.example`) or edit `src/config/site.ts`. The floating WhatsApp button and all `tel:`/`mailto:` links update automatically.
- **Projects, blog posts and testimonials** are clearly labelled illustrative/sample content. Replace them with verified material.
- **Social links** default to the platforms' home pages. Set `NEXT_PUBLIC_SOCIAL_*`.
- **Privacy Policy / Terms** are template text; have them reviewed.
- Project, service and blog imagery includes reference photos, not verified XYZ.Ltd work. Replace them with your own licensed project photos in `public/images/` and update `src/data/reference-photos.ts` and the relevant `media` entries.

## Reference photo sources

The following locally stored images are from Unsplash and are used as reference imagery, not as claims of completed XYZ.Ltd projects:

- `reference-residence.jpg`: https://images.unsplash.com/photo-1600585154340-be6161a56a0c
- `reference-living.jpg`: https://images.unsplash.com/photo-1600607687939-ce8a6c25118c
- `reference-room.jpg`: https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea
- `reference-construction.jpg`: https://images.unsplash.com/photo-1541888946425-d81bb19240f5
- `reference-garden.jpg`: https://images.unsplash.com/photo-1585320806297-9794b3e4eeae
- `reference-commercial.jpg`: https://images.unsplash.com/photo-1486406146926-c627a92ad1ab
- `reference-building.jpg`: https://images.unsplash.com/photo-1511818966892-d7d671e672a2
- `reference-architecture.jpg`: https://images.unsplash.com/photo-1503387762-592deb58ef4e

## Hero image

The supplied reference image is preserved at `public/images/original-reference.png`.
`scripts/build-images.mjs` derives the website assets from it (building photography only; the original showcase branding and device mockups are not used):

```bash
node scripts/build-images.mjs
```

Outputs: `xyz-architectural-hero.jpg` (desktop hero), `xyz-hero-mobile.jpg` (portrait hero), `xyz-building-facade.jpg`, `xyz-building-roofline.jpg`, `og-image.jpg`.
The hero uses art direction (`<picture>`) so the building stays visible on phones and desktops. For best quality, replace these with a higher-resolution original photograph if you have one (the supplied image is 1152 x 768).

## Enquiry form and email delivery

The form (`src/components/forms/ContactForm.tsx`) posts to `src/app/api/contact/route.ts`, which validates server-side, sanitises input, checks attachments (type, size, file signature), applies a honeypot, a minimum-fill-time check and an in-memory rate limit, and sends email through [Resend](https://resend.com).

Set these server-side variables (never `NEXT_PUBLIC_`):

```
RESEND_API_KEY=
CONTACT_TO_EMAIL=
CONTACT_FROM_EMAIL=      # a sender on a domain verified in Resend
```

**Until they are set, the form tells visitors their message was not sent** and points them to phone/WhatsApp/email. It never claims delivery falsely.

Optional Cloudflare Turnstile spam protection: set `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY`.
The in-memory rate limiter suits a single instance; use a shared store (e.g. Upstash Redis) for multi-instance scaling.

## SEO

Unique titles/descriptions, Open Graph, canonical URLs, `sitemap.xml`, `robots.txt`, Organization/Service/BlogPosting JSON-LD. Set `NEXT_PUBLIC_SITE_URL` to your real domain so canonicals and the sitemap are correct.

## Deploying to Vercel

1. Push the project to a Git repository and import it in Vercel (framework: Next.js, no extra config).
2. Add the environment variables from `.env.example` in Project Settings.
3. Deploy. Set `NEXT_PUBLIC_SITE_URL` to the production URL.
