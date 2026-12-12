# Andrew Kyanjo — andrewkyanjo.xyz

Personal portfolio for **Andrew Kyanjo**, Data Engineer & Machine Learning Engineer based in Kampala, Uganda.

Built with **Next.js 16** (App Router), **TypeScript**, and **Tailwind CSS 4**. The centerpiece is the 21st.dev [`elias-author-hero`](https://21st.dev) component (`src/components/elias-author-hero.tsx`), adapted for this profile: the book carousel carries the four featured projects, the self-writing letter doubles as an open-to-work note, and the hero's own navbar serves as the site's top nav (name, About / Projects / Stack / Contact, GitHub).

## Sections

- **Hero** — Elias author hero (giant name, project carousel, letter), followed by a CTA band: *View Projects* / *Get in Touch*.
- **About** — short bio, 23, Kampala, Uganda, plus quick facts.
- **Featured Projects** — Impact Graph, ml-gearbox, Forex Lakehouse Pipeline, ML Loan Classification & Anomaly Detection. Each card follows problem → solution → stack → links.
- **Stack** — grouped grid (Data Engineering / ML & Graphs / Full-Stack & Infra).
- **Contact** — form wired to `src/app/api/contact/route.ts` (server-side validation, JSON responses).
- **Footer** — copyright + GitHub / impact.andrewkyanjo.xyz links.

## Development

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build
```

## Content

All copy lives in [`src/lib/site.ts`](src/lib/site.ts): site facts, projects, stack groups, about paragraphs, and the complete hero props. Edit that one file to change what the page shows.

## Adding a portrait

The hero supports a transparent, waist-cropped portrait. Drop a PNG in `public/` and pass it in `heroProps` (`src/lib/site.ts`):

```ts
portrait: { src: "/portrait.png", alt: "Andrew Kyanjo", width: 1336, height: 1482 },
```

## Contact delivery

The contact route validates input and returns JSON. To send real emails, set two environment variables:

```bash
RESEND_API_KEY=re_...       # https://resend.com
CONTACT_EMAIL=you@domain.tld
```

Then update the `from` address in `src/app/api/contact/route.ts` to a domain verified in your Resend account. Without the variables, messages are logged server-side and the form still confirms receipt (useful for development).

## Deployment

Standard Next.js — deployable to Vercel, or self-hosted with Docker (fits the "self-host everything" theme):

```bash
npm run build && npm run start
```
