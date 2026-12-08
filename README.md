# THE CURB
Student-led pop-up bistro website. React + TypeScript + Vite + Tailwind CSS + Framer Motion + React Router.

## Start
Install Node.js 20.19+ or 22.12+, then run `npm install` and `npm run dev`. Open http://localhost:5173. Run `npm run build` for a production build and `npm run preview` to preview it. Deploy `dist/` with SPA fallback to index.html for /about.

## Edit content
- `src/data/content.ts`: introduction, gallery captions, cuisine descriptions, notice board, Instagram.
- `src/data/stops.ts`: spinner destinations, colours and sticker positions.
- `src/Food.tsx`: original inline food illustrations.
- `src/main.tsx`: routes, page sections, interactive spinner.
- `src/style.css`: responsive design and brand tokens.
- `public/logo.jpeg`: original supplied logo, unchanged (the archive contained JPEG, not PNG).
- `public/images/`: add india.jpg, thailand.jpg, europe.jpg, bakery.jpg. Restart the dev server after adding files; the predev/prebuild script regenerates the image manifest. Missing images use illustrated placeholders without failed requests.

## Verification
TypeScript transpilation syntax checks passed for main components. Full dependency installation, type checking, browser testing and Lighthouse could not be completed in the authoring environment because DNS access to registry.npmjs.org was unavailable. Run the commands above locally to verify.
