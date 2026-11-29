# Suraj Goswami — Portfolio

Personal portfolio presenting AI products, backend engineering, and production experience.

Live: [surajgoswami.vercel.app](https://surajgoswami.vercel.app)

## Approach

- Astro renders the portfolio content as static HTML; project details use native disclosure controls.
- A React header handles mobile navigation and a persistent light/dark theme. The system explorer connects five technical layers to project and career evidence.
- Responsive layouts, keyboard focus styles, a skip link, and reduced-motion support.
- Project and career source records live in `src/lib/data.ts`; concise, evidence-based summaries live in `src/lib/showcase.ts`.
- Reusable Astro sections handle selected work, the career timeline, and a personal About grid. Architecture sketches illustrate project concepts; they are not product screenshots or live telemetry.
- Plain Inter typography, neutral surfaces, and a restrained blue accent keep the hierarchy readable. Full project and career details remain available in native disclosures.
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
[ShipStream TMS](https://github.com/SurajG20/shipstream-tms).
Additional projects, including [Pyrock AI](https://github.com/SurajG20/pyrock.ai), remain in the expandable workbench.
