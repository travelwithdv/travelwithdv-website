# Travel with DV website

Built with [Astro](https://astro.build). Static site, deployed on Vercel.

## Edit content
- Journeys: `src/data/tours/*.json` (one file per itinerary)
- Home page text, FAQ, gallery captions: `src/data/site.ts` and `src/pages/index.astro`
- Photos: put JPGs in `public/photos/` using the file names referenced in the data files (portrait: `public/photos/dv.jpg`)

## Run locally
npm install
npm run dev

## Deploy
Vercel imports this repository with the Astro preset (build `npm run build`, output `dist`).
Set the environment variable `SITE_URL` to the live domain, e.g. `https://www.example.com`.
