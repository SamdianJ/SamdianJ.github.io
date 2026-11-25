# Yuting Jiang · Physics simulation for robotics

A bilingual research portfolio covering cable dynamics, simulation calibration, tactile sensing and a monolithic Newton solver. English starts at `/` and Chinese at `/zh/`. Each project links to the same case in the other language.

## Development

Use Node.js 24. Run `npm ci`, then `npm run dev` to start the local site. Run `npm run build` to type-check and generate the static site in `out/`. The existing GitHub Pages workflow builds pull requests and deploys pushes to `main`.

## Editing the portfolio

The project descriptions, experiment figures, captions and public source links are in `components/research.ts`. Both languages use the same measurements and figures. The homepage and case layout are in `components/Portfolio.tsx`.

The recordings and WebP images are in `public/media/`. Asset notices are in `public/credits/`, with font notices in `public/fonts/`.
