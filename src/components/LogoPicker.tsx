"use client";

import { useEffect, useRef, useState } from "react";
import s from "./studio.module.css";

const BOX = 440, MAG = 132, CELLS = 11;
const hexOf = (d: Uint8ClampedArray, i: number) => "#" + [d[i], d[i + 1], d[i + 2]].map((v) => v.toString(16).padStart(2, "0")).join("").toUpperCase();

// A large view of the logo with a magnifier; clicking takes the colour under the cursor.
// Works in every browser (it reads the logo's own pixels, not the screen).
export default function LogoPicker({ img, target, setTarget, onPick, onClose, hasSecond }: {
  img: ImageBitmap; target: "accent" | "accent2"; setTarget: (t: "accent" | "accent2") => void; onPick: (hex: string) => void; onClose: () => void; hasSecond: boolean;
}) {
  const view = useRef<HTMLCanvasElement>(null), mag = useRef<HTMLCanvasElement>(null);
  const src = useRef<{ data: Uint8ClampedArray; w: number; h: number; k: number; ox: number; oy: number } | null>(null);
  const [hover, setHover] = useState<{ x: number; y: number; hex: string | null } | null>(null);

  useEffect(() => {
    const k = Math.min(BOX / img.width, BOX / img.height), w = Math.round(img.width * k), h = Math.round(img.height * k);
    const off = document.createElement("canvas"); off.width = img.width; off.height = img.height;
    const ox = (BOX - w) / 2, oy = (BOX - h) / 2;
    const ctx = off.getContext("2d", { willReadFrequently: true })!; ctx.drawImage(img, 0, 0);
    src.current = { data: ctx.getImageData(0, 0, img.width, img.height).data, w: img.width, h: img.height, k, ox, oy };
    const v = view.current!.getContext("2d")!; v.clearRect(0, 0, BOX, BOX); v.imageSmoothingQuality = "high"; v.drawImage(img, ox, oy, w, h);
  }, [img]);

  const sample = (e: React.MouseEvent) => {
    const r = view.current!.getBoundingClientRect(), S = src.current!;
    const vx = (e.clientX - r.left) / r.width * BOX, vy = (e.clientY - r.top) / r.height * BOX;
    const px = Math.floor((vx - S.ox) / S.k), py = Math.floor((vy - S.oy) / S.k);
    const inside = px >= 0 && py >= 0 && px < S.w && py < S.h, i = (py * S.w + px) * 4;
    const hex = inside && S.data[i + 3] > 40 ? hexOf(S.data, i) : null;
    // magnifier: CELLS×CELLS source pixels around the cursor
    const m = mag.current!.getContext("2d")!, cs = MAG / CELLS; m.clearRect(0, 0, MAG, MAG);
    for (let yy = 0; yy < CELLS; yy++) for (let xx = 0; xx < CELLS; xx++) {
      const sx = px + xx - 5, sy = py + yy - 5;
      if (sx < 0 || sy < 0 || sx >= S.w || sy >= S.h) continue;
      const j = (sy * S.w + sx) * 4; if (S.data[j + 3] < 10) continue;
      m.fillStyle = `rgba(${S.data[j]},${S.data[j + 1]},${S.data[j + 2]},${S.data[j + 3] / 255})`; m.fillRect(xx * cs, yy * cs, cs, cs);
    }
    m.strokeStyle = "#fff"; m.lineWidth = 2; m.strokeRect(5 * cs, 5 * cs, cs, cs);
    setHover({ x: (e.clientX - r.left), y: (e.clientY - r.top), hex });
    return hex;
  };

  return (
    <div className={s.modal} onClick={onClose} data-testid="picker">
      <div className={s.modalCard} onClick={(e) => e.stopPropagation()}>
        <div className={s.modalHead}>
          <b>點標誌上的顏色</b>
          {hasSecond && (
            <div className={s.seg} role="group" aria-label="取色給">
              <button className={target === "accent" ? s.segOn : ""} onClick={() => setTarget("accent")}>主色</button>
              <button className={target === "accent2" ? s.segOn : ""} onClick={() => setTarget("accent2")}>漸層第二色</button>
            </div>
          )}
          <button className={s.ghost} onClick={onClose}>完成</button>
        </div>
        <div className={s.pickArea}>
          <canvas ref={view} width={BOX} height={BOX} className={s.pickCanvas} data-testid="picker-canvas"
            onMouseMove={sample} onMouseLeave={() => setHover(null)}
            onClick={(e) => { const hex = sample(e); if (hex) onPick(hex); }} />
          <div className={s.mag} style={{ left: hover ? hover.x + 18 : -9999, top: hover ? hover.y + 18 : -9999 }}>
            <canvas ref={mag} width={MAG} height={MAG} />
            <span><i style={{ background: hover?.hex ?? "transparent" }} />{hover?.hex ?? "透明"}</span>
          </div>
        </div>
        <p className={s.note}>移到標誌上會放大顯示，點一下就取那個顏色。</p>
      </div>
    </div>
  );
}
