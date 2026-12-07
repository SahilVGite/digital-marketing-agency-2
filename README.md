# digital-marketing-agency-2

React (Vite) + Tailwind CSS v4 + GSAP.

## Getting started

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` - start the dev server
- `npm run build` - production build into `dist/`
- `npm run preview` - serve the production build
- `npm run lint` - lint with Oxlint

## Pages

`/` Home, `/services`, `/work`, `/contact`

## Editing content

- All copy, projects, plans and contact details are in `src/data/content.js`.
- Images are in `public/images/` (free stock photos from Unsplash).
- Colours and fonts are set in `@theme` in `src/index.css`.

## Before publishing

- The brand, clients, figures, quotes, prices, email and phone are **invented placeholders**.
  Some are written directly in the section components (calculator rates, before/after click rates).
- The contact form has no backend. It opens the visitor's email app; replace `send` in
  `src/sections/contact/ContactForm.jsx` to post to a real service.
- Social names in the footer are not links yet.
- Configure your host to serve `index.html` for every path, or direct visits to `/work` will 404.

## Notes

- Tailwind v4 needs no `tailwind.config.js`; add theme values with `@theme` in `src/index.css`.
- Import GSAP from `src/lib/gsap.js` so plugins are registered, and animate inside `useGSAP`.
