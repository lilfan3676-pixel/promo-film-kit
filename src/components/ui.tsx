"use client";

import { useState } from "react";
import s from "./studio.module.css";

type Img = ImageBitmap | null;
export type Card = Record<string, string | undefined>;
export type Copy = {
  tagline: string;
  words: { word: string; sub: string }[];
  features: { tag: string; l1: string; l2: string; sub: string; chips: string[] }[];
  dataTitle: string; dataSub: string;
  cards: Card[];
  rating: string; ratingSub: string;
  reviews: { quote: string; name: string }[];
  tiles: { title: string; sub: string }[];
  lineCap: string; line1: string; line2: string;
  slogan: string; url: string; badge1: string; badge2: string; qrCaption: string; recruit: string; recruitSub: string;
  hook: string; beforeTitle: string; afterTitle: string; before: string[]; after: string[];
};
export type Tpl = { intro: number; words: number; features: number; data: number; line: number; end: number };
export type Config = {
  lang: "zh" | "en"; theme: "dark" | "light"; accent: string; accent2: string | null; appName: string; appType: string; tpl: Tpl;
  logo: Img; logoMono: boolean; shots: Img[]; hud: boolean; copy: Copy;
};
export type Update = (fn: (c: Config) => Config) => void;

export const SWATCHES = ["#FF5A24", "#FF3B6B", "#E5484D", "#FF8A00", "#FFB800", "#C6E033", "#14C38E", "#12B5A5", "#00B8D9", "#2F7BFF", "#3E63DD", "#7C5CFF", "#B04BFF", "#E93D82", "#8D6E63", "#111111"];
// curated two-colour gradients [from, to]
export const GRADIENTS: [string, string][] = [["#FF5A24", "#FFB800"], ["#FF3B6B", "#7C5CFF"], ["#7C5CFF", "#2F7BFF"], ["#2F7BFF", "#00D4C8"], ["#14C38E", "#C6E033"], ["#E93D82", "#FF8A00"], ["#00B8D9", "#7C5CFF"], ["#FFB800", "#FF3B6B"]];

// read and write a copy field by its dotted key ("features.0.l1", "cards.2.value", "tagline")
export function getKey(copy: Copy, key: string): string {
  return key.split(".").reduce<unknown>((o, k) => (o == null ? o : (o as Record<string, unknown>)[k]), copy) as string ?? "";
}
export function setKey(copy: Copy, key: string, value: string): Copy {
  const next = structuredClone(copy) as unknown as Record<string, unknown>;
  const parts = key.split("."), last = parts.pop()!;
  let o: Record<string, unknown> = next;
  for (const p of parts) { if (o[p] == null) o[p] = /^\d+$/.test(p) ? [] : {}; o = o[p] as Record<string, unknown>; }
  o[last] = value;
  return next as unknown as Copy;
}

const thumbs = new WeakMap<ImageBitmap, string>();
export function thumbURL(img: ImageBitmap) {
  if (!thumbs.has(img)) {
    const c = document.createElement("canvas"), k = Math.min(1, 200 / Math.max(img.width, img.height));
    c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
    c.getContext("2d")!.drawImage(img, 0, 0, c.width, c.height);
    thumbs.set(img, c.toDataURL());
  }
  return thumbs.get(img)!;
}

// A text field bound to a copy key. Focusing it tells the studio which key is being edited.
export function KeyField({ cfg, update, k, label, max = 40, onFocusKey, active }: { cfg: Config; update: Update; k: string; label: string; max?: number; onFocusKey?: (k: string) => void; active?: string | null }) {
  return (
    <label className={`${s.field} ${active === k ? s.fieldOn : ""}`}>
      <span>{label}</span>
      <input data-key={k} name={k} value={getKey(cfg.copy, k)} maxLength={max}
        onFocus={() => onFocusKey?.(k)}
        onChange={(e) => { const v = e.target.value; update((c) => ({ ...c, copy: setKey(c.copy, k, v) })); }} />
    </label>
  );
}

export function Drop({ label, img, onFiles, onClear, tall, testid, multiple, big }: { label: string; img: Img; onFiles: (f: File[]) => void; onClear: () => void; tall?: boolean; testid: string; multiple?: boolean; big?: boolean }) {
  const [over, setOver] = useState(false);
  return (
    <div
      className={`${s.drop} ${tall ? s.tall : ""} ${big ? s.big : ""} ${over ? s.over : ""}`}
      onDragOver={(e) => { e.preventDefault(); setOver(true); }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => { e.preventDefault(); setOver(false); const f = [...e.dataTransfer.files]; if (f.length) onFiles(f); }}
    >
      <label>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {img ? <img src={thumbURL(img)} alt="" /> : <span className={s.dropHint}>{label}</span>}
        <input type="file" accept="image/png,image/jpeg,image/webp" multiple={multiple} data-testid={testid} onChange={(e) => { const f = [...(e.target.files || [])]; if (f.length) onFiles(f); e.target.value = ""; }} />
      </label>
      {img && <button className={s.clear} onClick={onClear} aria-label="移除">×</button>}
    </div>
  );
}

export function Seg<T extends string>({ value, options, onChange, label }: { value: T; options: [T, string][]; onChange: (v: T) => void; label: string }) {
  return (
    <div className={s.seg} role="group" aria-label={label}>
      {options.map(([v, l]) => <button key={v} className={value === v ? s.segOn : ""} onClick={() => onChange(v)}>{l}</button>)}
    </div>
  );
}
