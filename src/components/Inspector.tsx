"use client";

import { useEffect, useRef } from "react";
import { SEGMENTS, APP_TYPES, KIND_FIELDS, KIND_NAMES } from "@/engine/film.js";
import { KeyField, type Config, type Update } from "./ui";
import s from "./studio.module.css";

type Seg = { id: string; name: string; thumbT: number; templates: string[] };
type Thumbable = { thumb(t: number, override: object, dst: CanvasRenderingContext2D): void } | null;
const FEAT_T = [3.75 + 1.4, 5.625 + 1.4, 7.5 + 1.4];

export default function Inspector({ film, cfg, update, segId, featIdx, setFeatIdx, activeKey, onFocusKey }: {
  film: Thumbable; cfg: Config; update: Update; segId: string; featIdx: number; setFeatIdx: (i: number) => void; activeKey: string | null; onFocusKey: (k: string) => void;
}) {
  const seg = (SEGMENTS as Seg[]).find((x) => x.id === segId)!;
  const tplIdx = (cfg.tpl as Record<string, number>)[segId] ?? 0;
  const refs = useRef<(HTMLCanvasElement | null)[]>([]);
  useEffect(() => {
    if (!film) return;
    const id = setTimeout(() => seg.templates.forEach((_, i) => {
      const c = refs.current[i]; if (!c) return;
      const t = segId === "features" ? FEAT_T[featIdx] : seg.thumbT;
      film.thumb(t, { tpl: { ...cfg.tpl, [segId]: i } }, c.getContext("2d")!);
    }), 200);
    return () => clearTimeout(id);
  }, [film, cfg, segId, seg, featIdx]);

  const F = (k: string, label: string, max?: number) => <KeyField key={k} cfg={cfg} update={update} k={k} label={label} max={max} onFocusKey={onFocusKey} active={activeKey} />;
  const nameField = (
    <label className={`${s.field} ${activeKey === "appName" ? s.fieldOn : ""}`}>
      <span>App 名稱</span>
      <input data-key="appName" name="appName" value={cfg.appName} maxLength={16} onFocus={() => onFocusKey("appName")} onChange={(e) => { const v = e.target.value; update((c) => ({ ...c, appName: v })); }} />
    </label>
  );
  const types = APP_TYPES as unknown as { id: string; kinds: string[] }[];
  const kinds = (types.find((t) => t.id === cfg.appType) ?? types[0]).kinds;

  return (
    <div className={s.inspector} data-testid="inspector">
      <h2>{seg.name}</h2>
      <div className={s.lbl}>模板</div>
      <div className={s.tplRow}>
        {seg.templates.map((name, i) => (
          <button key={name} className={`${s.tplCard} ${tplIdx === i ? s.tplOn : ""}`} onClick={() => update((c) => ({ ...c, tpl: { ...c.tpl, [segId]: i } }))} data-testid={`tpl-${segId}-${i}`}>
            <canvas ref={(el) => { refs.current[i] = el; }} width={240} height={135} />
            <span>{name}</span>
          </button>
        ))}
      </div>

      <div className={s.fields}>
        {segId === "intro" && <>{tplIdx === 3 && F("hook", "開場問句（逐字打出來）", 30)}{(tplIdx === 1 || tplIdx === 2) && nameField}{F("tagline", "開場副標")}</>}

        {segId === "words" && cfg.copy.words.map((_, i) => (
          <div className={s.pair} key={i}>{F(`words.${i}.word`, `第 ${i + 1} 個大字`, 14)}{F(`words.${i}.sub`, "小字")}</div>
        ))}

        {segId === "features" && <>
          <div className={s.subtabs}>
            {[0, 1, 2].map((i) => <button key={i} className={featIdx === i ? s.segOn : ""} onClick={() => setFeatIdx(i)} data-testid={`feat-${i}`}>功能{"一二三"[i]}（截圖 {i + 1}）</button>)}
          </div>
          {F(`features.${featIdx}.tag`, "眉標", 30)}
          <div className={s.pair}>{F(`features.${featIdx}.l1`, "大標第一行", 18)}{F(`features.${featIdx}.l2`, "大標第二行（主色）", 18)}</div>
          {F(`features.${featIdx}.sub`, "小字")}
          {tplIdx !== 1
            ? <div className={s.triple}>{[0, 1, 2].map((j) => <span key={j}>{F(`features.${featIdx}.chips.${j}`, `小標籤 ${j + 1}`, 12)}</span>)}</div>
            : <p className={s.note}>三機並排不顯示小標籤。</p>}
        </>}

        {segId === "data" && <>
          {F("dataTitle", "標題")}
          {F("dataSub", "右側副標", 50)}
          {tplIdx === 0 && <>
            <div className={s.lbl}>App 類型（換整組示意卡，也會換掉整支影片裡還沒改過的範例文案）</div>
            <div className={s.subtabs}>
              {(APP_TYPES as { id: string; name: string }[]).map((t) => <button key={t.id} className={cfg.appType === t.id ? s.segOn : ""} onClick={() => update((c) => ({ ...c, appType: t.id }))}>{t.name}</button>)}
            </div>
            {kinds.map((kind, i) => (
              <div className={s.card} key={i}>
                <div className={s.cardName}>{(KIND_NAMES as Record<string, string>)[kind]}{i === 0 ? "（主角卡，鏡頭先拍它）" : ""}</div>
                <div className={s.grid2}>{(KIND_FIELDS as unknown as Record<string, [string, string][]>)[kind].map(([k, l]) => <span key={k}>{F(`cards.${i}.${k}`, l, k === "label" || k === "caption" ? 30 : 14)}</span>)}</div>
              </div>
            ))}
          </>}
          {tplIdx === 1 && <>
            <div className={s.pair}>{F("rating", "星等", 4)}{F("ratingSub", "星等下方小字")}</div>
            <p className={s.note}>評價請換成真實的使用者評價。</p>
            {cfg.copy.reviews.map((_, i) => <div className={s.card} key={i}><div className={s.cardName}>評價 {i + 1}</div>{F(`reviews.${i}.quote`, "內容", 60)}{F(`reviews.${i}.name`, "署名", 24)}</div>)}
          </>}
          {tplIdx === 2 && cfg.copy.tiles.map((_, i) => <div className={s.pair} key={i}>{F(`tiles.${i}.title`, `功能 ${i + 1}`, 12)}{F(`tiles.${i}.sub`, "說明", 24)}</div>)}
          {tplIdx === 3 && <>
            <div className={s.pair}>{F("beforeTitle", "左邊標題", 10)}{F("afterTitle", "右邊標題", 10)}</div>
            {[0, 1, 2].map((i) => <div className={s.pair} key={i}>{F(`before.${i}`, `以前 ${i + 1}`, 20)}{F(`after.${i}`, `現在 ${i + 1}`, 20)}</div>)}
          </>}
        </>}

        {segId === "line" && <>{F("lineCap", "上方打字小字")}{F("line1", "第一行（分兩拍出現）", 16)}{F("line2", "重點字（主色、最大）", 10)}</>}

        {segId === "end" && <>
          {nameField}
          {F("slogan", "一句話介紹", 50)}
          {F("url", tplIdx === 1 ? "網址（也會做成 QR Code）" : "網址", 60)}
          {tplIdx === 1 && <div className={s.triple}>{F("badge1", "按鈕 1", 16)}{F("badge2", "按鈕 2（空白就不顯示）", 16)}{F("qrCaption", "QR 下方字", 16)}</div>}
          <div className={s.pair}>{F("recruit", "招募字樣", 20)}{F("recruitSub", "招募小字", 30)}</div>
        </>}
      </div>
    </div>
  );
}
