# Quill Deck (Manila Pen)

A self-contained Next.js slide deck for the Manila Pen / Quill storefront pitch. Fixed-size HTML slides, keyboard-driven, with an optional Playwright → PDF export. Built from the Bscale deck pattern (`bscale-deck-builder` skill); content is mock/planning data, not a live data feed.

## Stack
- **Next.js 15** (App Router) + **React 19** + TypeScript
- **Playwright** + **pdf-lib** for PDF export (dev-time only)
- No CSS framework — all styling is hand-written in `app/globals.css`
- No backend, no env vars required

## Run it

```bash
npm install
npm run dev      # http://localhost:3000/deck
```

The root path redirects/serves nothing meaningful — **the deck lives at `/deck`**.

## Navigating the UI

The deck is a single client component (`components/DeckPlayer.tsx`) that swaps one slide at a time inside a scaled 1280×720 stage.

| Action | Keys |
|---|---|
| Next slide | `→` `↓` `Space` |
| Previous slide | `←` `↑` |
| First / last slide | `Home` / `End` |

- **Deep links:** `/deck?slide=3` opens on slide 3. The URL rewrites itself (`?slide=N`, 1-based) as you navigate, so any slide is shareable.
- **Counter + hint:** bottom of the screen shows `current / total` and an arrow-key hint.
- **Auto-scale:** the 1280×720 stage scales to fit the viewport (`scale = min(vw/1280, vh/720)`), so it stays crisp full-screen or in a small window.

## How it's built

```
app/
  deck/page.tsx        # server component: parses ?slide= → <DeckPlayer initialSlide=…>
  globals.css          # ALL styling (slide layout, topbar, palette, counter/hint)
components/
  DeckPlayer.tsx       # client: slide array, keyboard nav, scaling, URL sync
  SlideShell.tsx       # shared chrome: topbar, header+number, action title, body, footer
  slides/              # one React component per slide
lib/mock-data.ts       # all deck content (brands, products, numbers) — single source
public/images/         # logos/, products/  (slide imagery)
export.mjs             # build → next start :3099 → Playwright screenshots → single PDF
```

**Key conventions:**
- **One component per slide.** Each slide wraps its content in `<SlideShell title num … >`. SlideShell renders the consistent topbar / header / numbered badge / footer (`… | Manila Pen | Bscale Labs`).
- **The deck order is the `slides` array in `DeckPlayer.tsx`** — not the filenames. Slide files are numbered from an earlier storyboard (`Slide02`…`Slide18`); only the subset imported into that array is live. The active deck is **13 slides**: `Cover, Slide02, 03, 04, 07, 08, 09, 11, 13, 14, 15, 17, Closing`. Unimported `Slide*.tsx` files are storyboard leftovers — safe to delete, currently kept for reference.
- **`totalSlides` is hard-coded in two places** — `app/deck/page.tsx` and `export.mjs` (both `13`). Keep them in sync with the `slides` array when adding/removing slides.
- **Content lives in `lib/mock-data.ts`**, not inline in slides, so copy/numbers can be edited in one place.

## Export to PDF

```bash
npm run export      # = next build && node export.mjs
```

`export.mjs` boots `next start` on port 3099, drives Playwright (chromium) over each `/deck?slide=N` at 1920×1080, screenshots them, and stitches the frames into `export/manila-pen-storefront-deck.pdf`. `export/` is gitignored (regenerable artifact).

## Editing checklist (add/remove/reorder a slide)
1. Add/edit the component in `components/slides/` (wrap in `<SlideShell>`).
2. Import it and place it in the `slides` array in `DeckPlayer.tsx` (array order = deck order).
3. Update `totalSlides` in `app/deck/page.tsx` **and** `TOTAL_SLIDES` in `export.mjs`.
4. Put any new copy/data in `lib/mock-data.ts`; drop imagery in `public/images/`.

## Notes
- This is the **deck** track of the Manila Pen client project — separate from the storefront tracks (`shopify/` Dawn theme, `admin-api/` catalog). It does not share code with them.
- All figures are **mock/planning data** (footer says so). No real catalog or API connection.
