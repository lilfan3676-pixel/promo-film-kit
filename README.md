# promo-film-kit

**Make a 17-second launch video for your app — in the browser, or from Claude Code.**

Drop in a logo, three screenshots and a few lines of copy. You get a 1920×1080, 60 fps mp4 with a
synced soundtrack: logo pop, four big words, your screenshots in a 3D phone, a dashboard, a tagline
and an end card with your URL. Everything renders on your own machine — no server, no upload, no watermark.

**Try it:** https://promo-film-kit.vercel.app (desktop Chrome)

[![Scenes from a sample film](media/scenes.jpg)](media/pawtrail-720p.mp4)

▶ [Watch the sample film](media/pawtrail-720p.mp4) · [中文說明](#中文)

## Two ways to use it

### 1. The website

Open the site, follow two steps (assets → app type and style), then click any text in the preview to
edit it. Each of the six segments has 2–5 templates. Hit **Export mp4**.

### 2. The Claude Code skill

Let Claude read your project, write the copy, check every scene and render the film.

```bash
git clone https://github.com/lilfan3676-pixel/promo-film-kit
cp -R promo-film-kit/skill/promo-film ~/.claude/skills/
```

Then ask Claude Code: *"Make a promo video for this app."*
Needs Node 18+ and Google Chrome. See [`skill/promo-film/SKILL.md`](skill/promo-film/SKILL.md).

You can also run the renderer yourself:

```bash
node skill/promo-film/scripts/render.mjs skill/promo-film/example/promo.json --stills stills/    # 8 PNGs, seconds
node skill/promo-film/scripts/render.mjs skill/promo-film/example/promo.json --out pawtrail.mp4  # ~20 s on an M-series Mac
```

The spec format is in [`skill/promo-film/reference/fields.md`](skill/promo-film/reference/fields.md).

## How it works

- `src/engine/film.js` — the film. Canvas 2D plus a small WebGL pass for the 3D phone. Every frame
  is a pure function of (time, config), so export can step it frame by frame.
- `src/engine/audio.js` — the 128 BPM soundtrack, synthesised in plain JS (no samples).
- `src/engine/export.js` — 6 motion-blur samples per frame → WebCodecs H.264 + AAC → mp4 via
  [mediabunny](https://github.com/Vanilagy/mediabunny).
- `src/app/render/` — a bare page the command-line renderer drives in headless Chrome.
- `src/components/` — the editor (onboarding, timeline, inspector).

## Develop

```bash
npm install
npm run dev
npm run test:e2e   # full flow in headless Chrome: upload, edit, preview, export
```

## Browser support

Export needs WebCodecs H.264 and AAC encoders: desktop Chrome and Edge. Other browsers can preview
but not export.

## License

MIT for the code. Fonts in `public/fonts` (Unbounded, IBM Plex Sans) are under the SIL Open Font
License. The sample brand "Pawtrail" in the tests and example is made up.

---

<a name="中文"></a>

## 中文

給獨立開發者的 App 宣傳影片產生器。放上標誌、3 張截圖、主色和文案，在瀏覽器裡做出 17 秒、
1920×1080、每秒 60 格、含配樂的 mp4。全部在你自己的電腦上算，不上傳、沒有浮水印。

- **網站版**：https://promo-film-kit.vercel.app（請用電腦版 Chrome）。兩步引導，之後點預覽上的字就能改；每一段有 2～5 種模板可換。
- **Claude Code skill**：把 `skill/promo-film` 複製到 `~/.claude/skills/`，對 Claude Code 說「幫這個 App 做一支宣傳影片」，它會讀你的專案、寫文案、先出 8 張定格圖自己檢查，再算出 mp4。需要 Node 18 以上和 Google Chrome。

這個工具是從我替自己的重訓 App 做上線影片時寫的程式長出來的，覺得別人應該也用得到，就整理成網站和 skill 開源出來。
