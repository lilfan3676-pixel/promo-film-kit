"use client";

import { useMemo, useState } from "react";
import { APP_TYPES } from "@/engine/film.js";
import { dominantColor, logoPalette } from "@/engine/color.js";
import { Drop, Seg, SWATCHES, GRADIENTS, type Config, type Tpl, type Update } from "./ui";
import LogoPicker from "./LogoPicker";
import s from "./studio.module.css";

export const STYLES: { id: string; name: string; desc: string; tpl: Tpl }[] = [
  { id: "clean", name: "俐落", desc: "橫線開場、四種字效、單機換邊、示意卡", tpl: { intro: 0, words: 0, features: 0, data: 0, line: 0, end: 0 } },
  { id: "lively", name: "活潑", desc: "圖示磚、字疊字、功能格、逐字標語、下載卡", tpl: { intro: 1, words: 1, features: 0, data: 2, line: 1, end: 1 } },
  { id: "showcase", name: "展示截圖", desc: "截圖牆開場、三機並排、評價牆、下載卡", tpl: { intro: 2, words: 0, features: 1, data: 1, line: 0, end: 1 } },
  { id: "story", name: "故事感", desc: "打字機問句、字疊字、手機特寫、前後對比、逐字標語、大網址", tpl: { intro: 3, words: 1, features: 2, data: 3, line: 1, end: 2 } },
];
const TYPE_DESC: Record<string, string> = { habit: "打卡、連續天數、週報", productivity: "待辦、專注、同步", commerce: "商品、結帳、會員", finance: "記帳、預算、存錢", ai: "聊天、寫作、整理", education: "課程、測驗、背單字", social: "動態、配對、社團", travel: "行程、地圖、旅費" };
export const styleOf = (tpl: Tpl) => STYLES.find((st) => JSON.stringify(st.tpl) === JSON.stringify(tpl))?.id ?? null;

export default function Onboard({ cfg, update, step, setStep, onDone }: { cfg: Config; update: Update; step: 1 | 2; setStep: (n: 1 | 2) => void; onDone: () => void }) {
  const [err, setErr] = useState<string | null>(null);
  const [autoAccent, setAutoAccent] = useState<string | null>(null);
  const read = async (f: File) => {
    if (!f.type.startsWith("image/")) throw new Error("請上傳圖片檔（PNG、JPG、WebP）");
    return createImageBitmap(f);
  };
  const upLogo = async (f: File) => {
    try {
      setErr(null);
      const img = await read(f), col = dominantColor(img);
      setAutoAccent(col);
      update((c) => ({ ...c, logo: img, ...(col ? { accent: col } : {}) }));
    } catch (e) { setErr((e as Error).message); }
  };
  // several files dropped on one slot fill that slot and the ones after it
  const upShots = async (i: number, files: File[]) => {
    try {
      setErr(null);
      const imgs = await Promise.all(files.slice(0, 3 - i).map(read));
      update((c) => { const shots = [...c.shots]; imgs.forEach((img, k) => { shots[i + k] = img; }); return { ...c, shots }; });
    } catch (e) { setErr((e as Error).message); }
  };
  const set = (patch: Partial<Config>) => update((c) => ({ ...c, ...patch }));
  const cur = styleOf(cfg.tpl);
  const logoColors = useMemo(() => (cfg.logo ? (logoPalette(cfg.logo, 5) as string[]) : []), [cfg.logo]);
  const [picker, setPicker] = useState<null | "accent" | "accent2">(null);
  const same = (a?: string | null, b?: string | null) => !!a && !!b && a.toLowerCase() === b.toLowerCase();
  const pick = (hex: string, target: "accent" | "accent2") => set(target === "accent" ? { accent: hex } : { accent2: hex });
  const bgOf = (a: string, b: string | null) => (b ? `linear-gradient(135deg, ${a}, ${b})` : a);

  if (step === 1) return (
    <div className={s.onboard}>
      <div className={s.obHead}><h2>放上你的 App</h2><p>標誌、三張截圖和名字。右邊會即時換成你的樣子。</p></div>
      <div className={s.assetRow}>
        <div className={s.logoCol}>
          <span className={s.lbl}>標誌（透明 PNG）</span>
          <Drop big label="拖進來或點一下" img={cfg.logo} onFiles={(f) => upLogo(f[0])} onClear={() => set({ logo: null })} testid="logo-input" />
          <label className={s.check}><input type="checkbox" checked={cfg.logoMono} onChange={(e) => set({ logoMono: e.target.checked })} /><span>改成單色</span></label>
        </div>
        <div className={s.shotCol}>
          <span className={s.lbl}>App 截圖 × 3（可一次拖三張）</span>
          <div className={s.shots}>
            {[0, 1, 2].map((i) => (
              <Drop key={i} tall multiple label={`第 ${i + 1} 張`} img={cfg.shots[i]} onFiles={(f) => upShots(i, f)} onClear={() => update((c) => { const shots = [...c.shots]; shots[i] = null; return { ...c, shots }; })} testid={`shot-input-${i}`} />
            ))}
          </div>
        </div>
      </div>
      {err && <p className={s.warn}>{err}</p>}
      <label className={s.field}><span>App 名稱</span><input name="appName" value={cfg.appName} maxLength={16} onChange={(e) => set({ appName: e.target.value })} /></label>
      <div className={s.colors}>
        <div className={s.colorHead}>
          <span className={s.lbl}>主色{autoAccent && same(cfg.accent, autoAccent) ? "（已從標誌取色）" : ""}</span>
          <span className={s.preview} style={{ background: bgOf(cfg.accent, cfg.accent2) }} data-testid="accent-preview" />
        </div>
        {cfg.logo && (
          <div className={s.swatchRow}>
            <span className={s.rowLbl}>標誌的顏色</span>
            <div className={s.swatches}>
              {logoColors.map((c) => <button key={c} className={`${s.swatch} ${same(cfg.accent, c) ? s.sel : ""}`} style={{ background: c }} onClick={() => set({ accent: c })} aria-label={c} title={c} data-testid="logo-color" />)}
              <button className={s.dropper} onClick={() => setPicker("accent")} data-testid="eyedropper" title="從標誌上點選顏色">
                <svg viewBox="0 0 24 24" width="15" height="15"><path d="M14.5 4.5l5 5M17 2.8a2.4 2.4 0 013.4 3.4l-2.2 2.2-3.4-3.4L17 2.8zM14.8 5L4 15.8V20h4.2L19 9.2" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
                滴管
              </button>
            </div>
          </div>
        )}
        <div className={s.swatchRow}>
          <span className={s.rowLbl}>單色</span>
          <div className={s.swatches}>
            {SWATCHES.map((c) => <button key={c} className={`${s.swatch} ${!cfg.accent2 && same(cfg.accent, c) ? s.sel : ""}`} style={{ background: c }} onClick={() => set({ accent: c, accent2: null })} aria-label={c} title={c} />)}
          </div>
        </div>
        <div className={s.swatchRow}>
          <span className={s.rowLbl}>漸層</span>
          <div className={s.swatches}>
            {GRADIENTS.map(([a, b]) => <button key={a + b} className={`${s.swatch} ${s.gswatch} ${same(cfg.accent, a) && same(cfg.accent2, b) ? s.sel : ""}`} style={{ background: bgOf(a, b) }} onClick={() => set({ accent: a, accent2: b })} aria-label={`${a} → ${b}`} data-testid="gradient" />)}
          </div>
        </div>
        <div className={s.swatchRow}>
          <span className={s.rowLbl}>自訂</span>
          <div className={s.swatches}>
            <label className={s.picker}><input type="color" value={cfg.accent} onChange={(e) => set({ accent: e.target.value.toUpperCase() })} data-testid="accent" /><span>{cfg.accent.toUpperCase()}</span></label>
            {cfg.accent2
              ? <><span className={s.arrow}>→</span><label className={s.picker}><input type="color" value={cfg.accent2} onChange={(e) => set({ accent2: e.target.value.toUpperCase() })} data-testid="accent2" /><span>{cfg.accent2.toUpperCase()}</span></label>
                  <button className={s.linkBtn} onClick={() => set({ accent2: null })}>改回單色</button></>
              : <button className={s.linkBtn} onClick={() => set({ accent2: logoColors.find((c) => !same(c, cfg.accent)) ?? "#7C5CFF" })} data-testid="add-gradient">加第二色變漸層</button>}
          </div>
        </div>
        {picker && cfg.logo && <LogoPicker img={cfg.logo} target={picker} setTarget={setPicker} hasSecond={!!cfg.accent2} onPick={(hex) => pick(hex, picker)} onClose={() => setPicker(null)} />}
      </div>
      <div className={s.segRow}>
        <Seg label="深淺色" value={cfg.theme} options={[["dark", "深色"], ["light", "淺色"]]} onChange={(v) => set({ theme: v })} />
        <Seg label="語言" value={cfg.lang} options={[["zh", "中文"], ["en", "English"]]} onChange={(v) => set({ lang: v })} />
      </div>
      <label className={s.check}><input type="checkbox" checked={cfg.hud} onChange={(e) => set({ hud: e.target.checked })} data-testid="hud" /><span>四角顯示片名與時間碼</span></label>
      <div className={s.obFoot}>
        <button className={s.linkBtn} onClick={onDone}>跳過，直接編輯</button>
        <button className={s.primary} onClick={() => setStep(2)} data-testid="next">下一步</button>
      </div>
    </div>
  );

  return (
    <div className={s.onboard}>
      <div className={s.obHead}><h2>你的 App 是哪一類？</h2><p>會帶入那一類的文案範本與資料卡，之後每個字都能改。</p></div>
      <div className={s.types}>
        {(APP_TYPES as { id: string; name: string }[]).map((t) => (
          <button key={t.id} className={`${s.ty} ${cfg.appType === t.id ? s.tyOn : ""}`} onClick={() => set({ appType: t.id })} data-testid={`type-${t.id}`}>
            <b>{t.name}</b><span>{TYPE_DESC[t.id]}</span>
          </button>
        ))}
      </div>
      <div>
        <div className={s.lbl}>風格（一次配好六段的模板，之後每段都能再換）</div>
        <div className={s.styles}>
          {STYLES.map((st) => (
            <button key={st.id} className={`${s.ty} ${cur === st.id ? s.tyOn : ""}`} onClick={() => set({ tpl: { ...st.tpl } })} data-testid={`style-${st.id}`}>
              <b>{st.name}</b><span>{st.desc}</span>
            </button>
          ))}
        </div>
      </div>
      <div className={s.obFoot}>
        <button className={s.ghost} onClick={() => setStep(1)}>上一步</button>
        <button className={s.primary} onClick={onDone} data-testid="generate">產生影片</button>
      </div>
    </div>
  );
}
