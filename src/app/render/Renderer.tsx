"use client";

// Headless render page for the command line (skill/promo-film/scripts/render.mjs).
// Exposes window.promoFilm = { ready, still(spec, t), render(spec) } and nothing else on screen.
// A spec is plain JSON: images come in as data URLs, copy is merged over the app type's defaults.
import { useEffect, useRef } from "react";
import { createFilm, loadFonts, FPS, FRAMES, DUR } from "@/engine/film.js";
import { defaultConfig, copyFor, DEFAULT_TPL } from "@/engine/defaults.js";
import { checkExportSupport, exportMp4 } from "@/engine/export.js";
import { synthSoundtrack } from "@/engine/audio.js";
import { dominantColor } from "@/engine/color.js";

type Spec = {
  lang?: "zh" | "en"; theme?: "dark" | "light"; accent?: string | "auto"; accent2?: string | null;
  appName?: string; appType?: string; tpl?: Record<string, number>; hud?: boolean;
  logo?: string | null; logoMono?: boolean; shots?: (string | null)[];
  copy?: Record<string, unknown>;
};

const isObj = (v: unknown): v is Record<string, unknown> => !!v && typeof v === "object" && !Array.isArray(v);
function merge(base: unknown, over: unknown): unknown {
  if (over === undefined || over === null) return base;
  if (Array.isArray(base) && Array.isArray(over)) return base.map((b, i) => (i < over.length ? merge(b, over[i]) : b)).concat(over.slice(base.length));
  if (isObj(base) && isObj(over)) { const o: Record<string, unknown> = { ...base }; for (const k of Object.keys(over)) o[k] = merge(base[k], over[k]); return o; }
  return over;
}
async function bitmap(src?: string | null) {
  if (!src) return null;
  const blob = await (await fetch(src)).blob();
  return createImageBitmap(blob);
}
async function toConfig(spec: Spec) {
  const lang = spec.lang === "en" ? "en" : "zh";
  const base = defaultConfig(lang);
  const appType = spec.appType || "habit";
  const logo = await bitmap(spec.logo);
  const shots = await Promise.all([0, 1, 2].map((i) => bitmap(spec.shots?.[i])));
  let accent = spec.accent && spec.accent !== "auto" ? spec.accent : base.accent;
  if ((!spec.accent || spec.accent === "auto") && logo) accent = dominantColor(logo) || accent;
  return {
    ...base, lang, appType, accent,
    theme: spec.theme === "light" ? "light" : "dark",
    accent2: spec.accent2 ?? null,
    appName: spec.appName ?? base.appName,
    tpl: { ...DEFAULT_TPL, ...(spec.tpl || {}) },
    hud: spec.hud ?? true,
    logo, logoMono: !!spec.logoMono, shots,
    copy: merge(copyFor(appType, lang), spec.copy) as typeof base.copy,
  };
}
function toBase64(buf: ArrayBuffer) {
  const bytes = new Uint8Array(buf); let s = "";
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(s);
}

export default function Renderer() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    let film: ReturnType<typeof createFilm> | null = null;
    const api = {
      ready: false,
      error: null as string | null,
      info: { fps: FPS, frames: FRAMES, duration: DUR },
      // one frame as a PNG data URL (t in seconds), for checking copy before the long render
      async still(spec: Spec, t: number, samples = 1) {
        film!.setConfig(await toConfig(spec));
        film!.renderFrame(Math.max(0, Math.min(FRAMES - 1, Math.round(t * FPS))), samples);
        return film!.canvas.toDataURL("image/png");
      },
      // the whole film as a base64 mp4; progress goes to window.promoFilmProgress
      async render(spec: Spec, samples = 6) {
        const support = await checkExportSupport();
        if (!support.ok) throw new Error(support.reason);
        film!.setConfig(await toConfig(spec));
        const blob = await exportMp4(film!, synthSoundtrack(), {
          audioCodec: support.audioCodec, samples,
          onProgress: (done: number, total: number) => { (window as unknown as { promoFilmProgress: number[] }).promoFilmProgress = [done, total]; },
        });
        return { mp4: toBase64(await blob.arrayBuffer()), audioCodec: support.audioCodec };
      },
    };
    (window as unknown as { promoFilm: typeof api }).promoFilm = api;
    loadFonts().then(() => { film = createFilm(ref.current!); api.ready = true; }).catch((e: unknown) => { api.error = String(e); });
  }, []);
  return <canvas ref={ref} style={{ width: 480, height: 270 }} />;
}
