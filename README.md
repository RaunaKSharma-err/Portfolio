# Raunak Sharma — Developer Portfolio

A modern, multi-page developer portfolio built with Vite, React 18, TypeScript, Tailwind CSS, React Router, Framer Motion and react-helmet-async.

## Pages

- `/` — Home (hero with animated typing, code window, stats, about, education, featured projects, recognition)
- `/experience` — Timeline of roles with expandable cards, leadership block and CTA
- `/skills` — Filterable skill categories, "currently working with" row, "how I work" cards
- `/projects` — Filterable project grid with detail modal, awards section
- `/contact` — Contact cards with copy-to-clipboard and a validated contact form
- 404 page for any unknown route

## Setup

```bash
npm install
npm run dev      # start dev server
npm run build    # production build to /dist
npm run preview  # preview the production build
```

## Editing content

All content lives in typed data files — no text is hardcoded in components:

- `src/data/profile.ts` — name, roles, pitch, stats, education, social links
- `src/data/experience.ts` — jobs, bullets and leadership block
- `src/data/skills.ts` — skill categories, chips, "currently working with", work principles
- `src/data/projects.ts` — projects, metrics, awards

Design tokens (colors, fonts, radii) live in `src/index.css` (CSS variables) and `tailwind.config.js`.

## Contact form

The form posts to the endpoint in `VITE_FORM_ENDPOINT` (see `.env.example`). Create a free form at [formspree.io](https://formspree.io), copy its endpoint URL into `.env`:

```
VITE_FORM_ENDPOINT=https://formspree.io/f/yourFormId
```

If the variable is missing, the form falls back to opening the visitor's email client with the message pre-filled.

## CV

Replace `public/Raunak_Sharma_CV.pdf` with the real CV file (same name). Every "Download CV" button links to it.

## Deployment (Vercel / Netlify)

1. Push the repo to GitHub.
2. Import it on Vercel or Netlify — the Vite settings are auto-detected (build: `npm run build`, output: `dist`).
3. Add `VITE_FORM_ENDPOINT` as an environment variable in the hosting dashboard.

After deploying, update the domain in `src/components/layout/SEO.tsx`, `public/sitemap.xml` and `public/robots.txt` to the production URL.
