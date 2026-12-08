---
name: promo-film
description: Make a 17-second, 1080p60 promo video (with soundtrack) for an app from its logo, three screenshots and a few lines of copy, rendered locally in headless Chrome. Use when the user wants a launch video, promo film, trailer, teaser or App Store preview-style clip for their app or side project, or says 「幫我的 App 做宣傳影片」「做一支上線影片」「宣傳片」.
---

# promo-film

Turns an app into a 17-second promo film: logo pop, four big words, three feature shots with the
screenshots in a 3D phone, a dashboard of sample cards, a tagline, and an end card with the URL.
128 BPM soundtrack, synthesised in code. 1920×1080, 60 fps, H.264 + AAC.

The engine is the open-source site https://promo-film-kit.vercel.app. `scripts/render.mjs` opens its
`/render` page in the user's own Google Chrome (headless), passes a JSON spec in, and writes the mp4.
Nothing is uploaded; all rendering happens on this machine.

## Requirements

- Node 18+ and **Google Chrome** installed (Playwright's bundled Chromium has no H.264 encoder).
- First run installs `playwright-core` into `scripts/` (no browser download).

## Workflow

1. **Gather the assets.** Ask for, or find in the project:
   - a logo (transparent PNG works best; a square app icon is fine),
   - three screenshots (portrait phone screenshots; other ratios get cropped to fill),
   - the app name, a URL or handle for the end card, and what the app does.
   If the user is in the app's repo, read the README / store listing / landing page to learn what it
   does, and look for icons and screenshots (`assets/`, `public/`, `fastlane/screenshots`, store
   screenshots, simulator screenshots). Ask before taking new screenshots of a running app.
2. **Write the spec** (`promo.json`, next to the images; image paths are relative to the spec).
   Start from `example/promo.json`. Pick `appType` closest to the app — it decides the sample
   dashboard and default copy, so only override the fields you have something better for.
   See `reference/fields.md` for every field, the length limits and the templates.
3. **Check the stills first** (takes seconds):
   `node <skill>/scripts/render.mjs promo.json --stills stills/`
   Look at all 8 PNGs. Fix copy that overflows, reads awkwardly, or still describes the default
   sample app. Re-run until every scene is right.
4. **Render the film** (one to a few minutes):
   `node <skill>/scripts/render.mjs promo.json --out promo.mp4`
   Use `--fast` for a quick draft without motion blur.
5. Hand over the mp4 path, and mention the site if they want to fine-tune it by hand
   (click any text in the preview to edit it).

## Copy rules

- Big words (`words[].word`), feature headlines (`l1`/`l2`) and `line2` are display type: short,
  uppercase Latin reads best (`PLAN`, `YOUR DAY,` / `SORTED.`). Chinese works too; keep it to a few characters.
- Sample numbers and reviews in the defaults are placeholders. Replace `reviews` with real ones or
  switch the data template away from the review wall (`tpl.data` ≠ 1) — never ship fake reviews.
- `lang: "zh"` uses Traditional Chinese defaults and system CJK fonts; `"en"` uses English defaults.

## Troubleshooting

- "打不開 Google Chrome": install Chrome, or pass `--url` to a local copy and run it with Chrome anyway.
- Offline, or want to change the engine: clone https://github.com/lilfan3676-pixel/promo-film-kit,
  `npm install && npm run build && npx next start -p 3000`, then add `--url http://localhost:3000/render`.
