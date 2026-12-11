# Vibrant Care Home Health — website

Rebuild of [vibrantcare.health](https://vibrantcare.health/) as a React + Vite + Tailwind site, ready to deploy on Vercel.

## Run locally

```bash
npm install
npm run dev
```

## Deploy on Vercel

Import this repo in Vercel. It detects Vite automatically (build: `npm run build`, output: `dist`). `vercel.json` sends every route to the single-page app so `/services`, `/contact` and the rest work on refresh.

## Where to edit things

| What | Where |
| --- | --- |
| Page text (all pages, copied from the live site) | `src/content/pages.json` |
| Phone, email, address, hours, insurers, image paths | `src/content/site.ts` |
| Brand colors | `src/index.css` (`:root` variables) |
| Fonts | `index.html` (Google Fonts link) and `tailwind.config.js` |
| Pages | `src/pages/` |

## To finish before going live

- **Photos:** `public/images/*.jpg` are the Getty stock photos from the GoDaddy site. Confirm with GoDaddy that the license covers hosting them elsewhere, or replace them.
- **Social links:** fill in `site.social` in `src/content/site.ts`. Icons appear only once a URL is set.
- **Contact and job forms:** both post to `api/contact.js`, a Vercel function that emails the office through [Resend](https://resend.com). In Vercel, set `RESEND_API_KEY` (required), and optionally `FORM_TO_EMAIL` (defaults to admin@vibrantcare.health) and `FORM_FROM_EMAIL` (once vibrantcare.health is verified in Resend).
- **Testimonial avatars:** `public/images/testimonials/*.svg` are generic illustrations (Personas by Draftbit via DiceBear, CC BY 4.0; credited on the Terms page), so no real client is pictured.
- **Privacy Policy / Terms:** `src/pages/Legal.tsx` holds placeholder text.
- **Insurance logos:** `public/images/insurers/` (trimmed and scaled to the same height).
- **Check facts:** the About page says "14+ Years Serving Houston" while the home page says "3+ Years in Houston" (both copied from the live site). Also, the live copy says both "Serving Houston Since 2010" and "3+ Years in Houston". Confirm the team members on the About page are real.
