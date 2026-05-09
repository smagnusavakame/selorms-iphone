# Selorm's iPhone

A personal website built like an iPhone home screen. Tap the lock screen, see the apps, tap an app to open a "page" of my life.

Inspired by [laoluoguneye.com](https://www.laoluoguneye.com/) — but rebuilt from scratch with my own design choices and content.

## Stack

- **Next.js 15** (App Router, React 19)
- **TypeScript**
- **Tailwind CSS v3**
- All icon glyphs are hand-drawn SVG (no Apple IP)

## Getting started

```bash
# Install
npm install

# Dev server
npm run dev
# → http://localhost:3000

# Production build
npm run build
npm start
```

## Project structure

```
src/
├── app/
│   ├── page.tsx              # Lock screen (entry)
│   ├── home/page.tsx         # App grid
│   ├── contacts/page.tsx
│   ├── notes/page.tsx
│   ├── notes/[slug]/page.tsx
│   ├── photos/page.tsx
│   ├── projects/page.tsx
│   ├── experience/page.tsx
│   ├── awards/page.tsx
│   ├── globals.css
│   └── layout.tsx
├── components/
│   ├── PhoneFrame.tsx        # iPhone chassis + status bar + dynamic island
│   ├── LockScreen.tsx        # Tap-to-unlock
│   ├── HomeScreen.tsx        # App grid + dock
│   ├── AppPage.tsx           # Wrapper for "app" pages
│   └── AppGlyphs.tsx         # SVG icons
└── lib/
    └── data.ts               # ⭐ All site content lives here
```

## Editing content

**99% of edits happen in `src/lib/data.ts`.** Profile info, projects, experience, awards, and notes all live there as typed arrays. Add a new project? Push to the `projects` array. Done.

## Adding a new "app"

1. Add an entry to `apps` in `src/lib/data.ts` with a unique `id`, a route `href`, an icon `bg`, and a `glyph` name.
2. Draw the glyph in `src/components/AppGlyphs.tsx` and register it in `glyphFor()`.
3. Create the page at `src/app/<id>/page.tsx`, wrapped in `<PhoneFrame>` and `<AppPage>`.

## Deploy

Push to GitHub and import the repo at [vercel.com/new](https://vercel.com/new). Zero config.

## Photos

The Photos page currently uses gradient placeholders. To add real photos, drop them in `public/photos/` and replace the `tiles` array in `src/app/photos/page.tsx` with `<Image>` tags.
