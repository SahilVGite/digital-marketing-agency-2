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

## Notes

- Tailwind v4 needs no `tailwind.config.js`; add theme values with `@theme` in `src/index.css`.
- Import GSAP from `src/lib/gsap.js` so plugins are registered, and animate inside `useGSAP`.
