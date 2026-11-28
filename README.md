# Suraj Goswami — Portfolio

Personal portfolio presenting AI products, backend engineering, and production experience.

Live: [surajgoswami.vercel.app](https://surajgoswami.vercel.app)

## Approach

- Astro renders the portfolio content as static HTML; project details use native disclosure controls.
- A React header handles mobile navigation and a persistent light/dark theme.
- Responsive layouts, keyboard focus styles, a skip link, and reduced-motion support.
- Project and career content lives in `src/lib/data.ts`; the homepage curates the retained projects.
- Vercel analytics and speed insights remain enabled.

## Development

Requires Node.js 22.12 or newer.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

## Validation

```sh
npm run typecheck
npm run lint
npm run build
```

## Featured projects

[GraphMind](https://github.com/SurajG20/ai-repo-workspace),
[Cross-Tool Sync](https://github.com/SurajG20/cross-tool-sync),
[ShipStream TMS](https://github.com/SurajG20/shipstream-tms), and
[Pyrock AI](https://github.com/SurajG20/pyrock.ai).
