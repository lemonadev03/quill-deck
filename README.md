# Manila Pen Deck

Small Next.js deck scaffold copied from the local Bscale deck pattern:

- fixed 1280 x 720 slides
- one React component per slide
- keyboard navigation
- `/deck?slide=3` deep links
- mock content isolated in `lib/mock-data.ts`
- optional Playwright/PDF export via `npm run export`

Run locally:

```bash
npm install
npm run dev
```

Then open `http://localhost:3000/deck`.
