"use client";

import { useEffect, useRef } from "react";
import { SEGMENTS } from "@/engine/film.js";
import type { Config } from "./ui";
import s from "./studio.module.css";

type Seg = { id: string; name: string; t0: number; t1: number; thumbT: number; templates: string[] };
type Thumbable = { thumb(t: number, override: object, dst: CanvasRenderingContext2D): void } | null;

// Six segment cards under the preview, each a live still of that segment as it looks now.
export default function Timeline({ film, cfg, selected, time, onSelect }: { film: Thumbable; cfg: Config; selected: string; time: number; onSelect: (seg: Seg) => void }) {
  const refs = useRef<(HTMLCanvasElement | null)[]>([]);
  useEffect(() => {
    if (!film) return;
    const id = setTimeout(() => {
      (SEGMENTS as Seg[]).forEach((sg, i) => { const c = refs.current[i]; if (c) film.thumb(sg.thumbT, {}, c.getContext("2d")!); });
    }, 180);
    return () => clearTimeout(id);
  }, [film, cfg]);
  return (
    <div className={s.timeline} data-testid="timeline">
      {(SEGMENTS as Seg[]).map((sg, i) => {
        const playing = time >= sg.t0 && time < sg.t1;
        return (
          <button key={sg.id} className={`${s.tcard} ${selected === sg.id ? s.tcardOn : ""}`} onClick={() => onSelect(sg)} data-testid={`seg-${sg.id}`}>
            <canvas ref={(el) => { refs.current[i] = el; }} width={320} height={180} />
            {playing && <i className={s.tprog} style={{ width: `${((time - sg.t0) / (sg.t1 - sg.t0)) * 100}%` }} />}
            <span><b>{sg.name}</b>{sg.templates[(cfg.tpl as Record<string, number>)[sg.id] ?? 0]}</span>
          </button>
        );
      })}
    </div>
  );
}
