"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createFilm, loadFonts, DUR, FPS, FRAMES, SEGMENTS } from "@/engine/film.js";
import { defaultConfig, swapDefaults, copyFor } from "@/engine/defaults.js";
import { checkExportSupport, exportMp4 } from "@/engine/export.js";
import Onboard from "./Onboard";
import Timeline from "./Timeline";
import Inspector from "./Inspector";
import type { Config, Update } from "./ui";
import s from "./studio.module.css";

type Film = ReturnType<typeof createFilm>;
type Track = { sampleRate: number; left: Float32Array; right: Float32Array };
type Support = { ok: boolean; reason?: string; audioCodec?: string; note?: string } | null;
type Hit = { key: string; x0: number; y0: number; x1: number; y1: number };
type Seg = { id: string; name: string; t0: number; t1: number; thumbT: number; templates: string[] };
type Stage = "onboard1" | "onboard2" | "edit";

const FEAT_T = [3.75 + 1.4, 5.625 + 1.4, 7.5 + 1.4];
const FIELD_NAMES: Record<string, string> = { appName: "App 名稱", tagline: "開場副標", dataTitle: "資料標題", dataSub: "資料副標", rating: "星等", ratingSub: "星等小字", lineCap: "打字小字", line1: "標語第一行", line2: "重點字", slogan: "一句話介紹", url: "網址", badge1: "按鈕 1", badge2: "按鈕 2", qrCaption: "QR 下方字", recruit: "招募字樣", recruitSub: "招募小字", hook: "開場問句", beforeTitle: "「以前」標題", afterTitle: "「現在」標題" };
function fieldName(k: string) {
  if (FIELD_NAMES[k]) return FIELD_NAMES[k];
  const p = k.split(".");
  if (p[0] === "words") return p[2] === "word" ? `第 ${+p[1] + 1} 個大字` : `第 ${+p[1] + 1} 個大字的小字`;
  if (p[0] === "features") return `功能${"一二三"[+p[1]]}・${({ tag: "眉標", l1: "大標第一行", l2: "大標第二行", sub: "小字", chips: "小標籤" } as Record<string, string>)[p[2]] ?? ""}`;
  if (p[0] === "cards") return `第 ${+p[1] + 1} 張卡`;
  if (p[0] === "reviews") return `評價 ${+p[1] + 1}`;
  if (p[0] === "tiles") return `功能格 ${+p[1] + 1}`;
  if (p[0] === "before") return `以前 ${+p[1] + 1}`;
  if (p[0] === "after") return `現在 ${+p[1] + 1}`;
  return "文字";
}
const segOfKey = (k: string, t: number) =>
  k === "appName" ? (t < 4 * 15 / 32 ? "intro" : "end") : k === "tagline" || k === "hook" ? "intro" : k.startsWith("words") ? "words" : k.startsWith("features") ? "features"
    : /^(dataTitle|dataSub|cards|rating|reviews|tiles|before|after)/.test(k) ? "data" : /^line/.test(k) ? "line" : "end";

function loadSoundtrack(): Promise<Track> {
  return new Promise((resolve, reject) => {
    try {
      const w = new Worker(new URL("../engine/audio.worker.js", import.meta.url), { type: "module" });
      w.onmessage = (e) => { resolve(e.data); w.terminate(); };
      w.onerror = (e) => { w.terminate(); reject(e); };
      w.postMessage(0);
    } catch (e) { reject(e); }
  }).catch(async () => (await import("@/engine/audio.js")).synthSoundtrack()) as Promise<Track>;
}
const fmt = (t: number) => `${Math.floor(t)}.${String(Math.floor((t % 1) * 10))}`;

export default function Studio() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const filmRef = useRef<Film | null>(null);
  const [film, setFilm] = useState<Film | null>(null);
  const [cfg, setCfg] = useState<Config>(() => defaultConfig("zh") as Config);
  const [stage, setStage] = useState<Stage>("onboard1");
  const [segId, setSegId] = useState("intro");
  const [featIdx, setFeatIdx] = useState(0);
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [hover, setHover] = useState<Hit | null>(null);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [playing, setPlaying] = useState(true);
  const [sound, setSound] = useState(false);
  const [time, setTime] = useState(0);
  const [track, setTrack] = useState<Track | null>(null);
  const [support, setSupport] = useState<Support>(null);
  const [exp, setExp] = useState<{ done: number; total: number; started: number; at: number } | null>(null);
  const [result, setResult] = useState<{ url: string; name: string; size: number; secs: number } | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const hitsRef = useRef<Hit[]>([]);

  const clock = useRef({ offset: 0, start: 0, playing: true, audio: false });
  const actx = useRef<AudioContext | null>(null);
  const abuf = useRef<AudioBuffer | null>(null);
  const node = useRef<AudioBufferSourceNode | null>(null);
  const exporting = useRef(false);
  const dirty = useRef(true);
  const cfgRef = useRef(cfg);

  const now = () => (clock.current.audio && actx.current ? actx.current.currentTime : performance.now() / 1000);
  const currentT = useCallback(() => {
    const c = clock.current;
    const t = c.playing ? c.offset + (now() - c.start) : c.offset;
    return ((t % DUR) + DUR) % DUR;
  }, []);
  const stopNode = () => { try { node.current?.stop(); } catch {} node.current = null; };
  const restart = useCallback((t: number, playingNext: boolean, audioNext: boolean) => {
    stopNode();
    const c = clock.current;
    c.offset = t; c.playing = playingNext; c.audio = audioNext && !!abuf.current && !!actx.current;
    if (c.playing && c.audio && actx.current && abuf.current) {
      const src = actx.current.createBufferSource();
      src.buffer = abuf.current; src.loop = true; src.connect(actx.current.destination);
      src.start(0, t); node.current = src;
    }
    c.start = now();
    dirty.current = true;
    setPlaying(playingNext);
  }, []);

  // boot: fonts, engine, soundtrack, capability check
  useEffect(() => {
    let alive = true, raf = 0, last = -1;
    (async () => {
      try {
        await loadFonts();
        if (!alive || !canvasRef.current) return;
        const f = createFilm(canvasRef.current);
        filmRef.current = f; f.setConfig(cfgRef.current); setFilm(f); setReady(true);
        const loop = () => {
          raf = requestAnimationFrame(loop);
          if (exporting.current) return;
          const t = currentT(), fr = Math.min(FRAMES - 1, Math.floor(t * FPS));
          if (fr !== last || dirty.current) { hitsRef.current = f.renderFrame(fr, 1, true) || []; last = fr; dirty.current = false; setTime(t); }
        };
        loop();
      } catch (e) { setError(e instanceof Error ? e.message : String(e)); }
    })();
    loadSoundtrack().then((tr) => alive && setTrack(tr));
    checkExportSupport().then((r) => alive && setSupport(r));
    return () => { alive = false; cancelAnimationFrame(raf); stopNode(); };
  }, [currentT]);

  useEffect(() => { cfgRef.current = cfg; filmRef.current?.setConfig(cfg); dirty.current = true; }, [cfg]);

  const update: Update = useCallback((fn) => setCfg((prev) => {
    const next = fn(prev);
    return next.lang !== prev.lang || next.appType !== prev.appType
      ? { ...next, copy: swapDefaults(next.copy, copyFor(prev.appType, prev.lang), copyFor(next.appType, next.lang)) } : next;
  }), []);

  // test hook
  useEffect(() => {
    (window as unknown as { __pfk: object }).__pfk = {
      update: (patch: Partial<Config>) => update((c) => ({ ...c, ...patch })),
      setUrl: (url: string) => update((c) => ({ ...c, copy: { ...c.copy, url } })),
      seek: (t: number) => { restart(t, false, false); setSound(false); },
      hits: () => hitsRef.current,
      ready: () => !!filmRef.current,
    };
  }, [restart, update]);

  const togglePlay = () => restart(currentT(), !clock.current.playing, sound);
  const toggleSound = async () => {
    if (!track) return;
    if (!actx.current) {
      const ctx = new AudioContext({ sampleRate: track.sampleRate });
      const b = ctx.createBuffer(2, track.left.length, track.sampleRate);
      b.copyToChannel(new Float32Array(track.left), 0); b.copyToChannel(new Float32Array(track.right), 1);
      actx.current = ctx; abuf.current = b;
    }
    await actx.current.resume();
    const next = !sound; setSound(next); restart(currentT(), clock.current.playing, next);
  };
  const seek = (t: number) => restart(t, clock.current.playing, sound);
  const finishOnboarding = () => { setStage("edit"); restart(0, true, sound); };

  // ---------- click-to-edit on the preview ----------
  const toCanvas = (e: React.MouseEvent) => { const r = canvasRef.current!.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 1920, (e.clientY - r.top) / r.height * 1080]; };
  const hitAt = (x: number, y: number) => {
    const pad = 8;
    const inside = hitsRef.current.filter((h) => x >= h.x0 - pad && x <= h.x1 + pad && y >= h.y0 - pad && y <= h.y1 + pad);
    return inside.sort((a, b) => (a.x1 - a.x0) * (a.y1 - a.y0) - (b.x1 - b.x0) * (b.y1 - b.y0))[0] ?? null;
  };
  const focusField = (key: string) => setTimeout(() => {
    const el = document.querySelector<HTMLInputElement>(`[data-key="${CSS.escape(key)}"]`);
    if (el) { el.scrollIntoView({ block: "center", behavior: "smooth" }); el.focus({ preventScroll: true }); el.select(); }
  }, 80);
  const openKey = (key: string) => {
    const t = currentT();
    setSegId(segOfKey(key, t));
    if (key.startsWith("features.")) setFeatIdx(+key.split(".")[1]);
    setActiveKey(key);
    restart(t, false, sound);
    if (stage !== "edit") setStage("edit");
    focusField(key);
  };
  const onPreviewClick = (e: React.MouseEvent) => { if (exp) return; const [x, y] = toCanvas(e); const h = hitAt(x, y); if (h) openKey(h.key); };
  const onPreviewMove = (e: React.MouseEvent) => { if (exp) return; const [x, y] = toCanvas(e); const h = hitAt(x, y); setHover((cur) => (cur?.key === h?.key && cur?.x0 === h?.x0 ? cur : h)); };
  // focusing a field from the inspector shows that part of the film, paused
  const onFocusKey = (key: string) => {
    setActiveKey(key);
    const t = currentT(), sid = segOfKey(key, t), sg = (SEGMENTS as Seg[]).find((x) => x.id === sid)!;
    const target = key.startsWith("features.") ? FEAT_T[+key.split(".")[1]] : sg.thumbT;
    const visible = hitsRef.current.some((h) => h.key === key);
    restart(visible ? t : target, false, sound);
  };
  const selectSeg = (sg: Seg) => { setSegId(sg.id); setActiveKey(null); restart(sg.t0 + .01, true, sound); };

  // ---------- export ----------
  const startExport = async () => {
    const f = filmRef.current;
    if (!f || !track || !support?.ok) return;
    if (result) URL.revokeObjectURL(result.url);
    setResult(null); setHover(null);
    const ac = new AbortController(); abortRef.current = ac;
    exporting.current = true; stopNode();
    const started = performance.now();
    setExp({ done: 0, total: FRAMES, started, at: started });
    try {
      let lastUi = 0;
      const blob = await exportMp4(f, track, {
        audioCodec: support.audioCodec, signal: ac.signal,
        onProgress: (done: number, total: number) => { const n = performance.now(); if (n - lastUi > 120 || done === total) { lastUi = n; setExp({ done, total, started, at: n }); } },
      });
      const url = URL.createObjectURL(blob);
      const name = `${(cfg.appName || "promo").replace(/[^\w一-鿿-]+/g, "-").toLowerCase()}-${cfg.lang}-${cfg.theme}.mp4`;
      setResult({ url, name, size: blob.size, secs: (performance.now() - started) / 1000 });
      const a = document.createElement("a"); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
    } catch (e) {
      if (!(e instanceof DOMException && e.name === "AbortError")) setError(`匯出失敗：${e instanceof Error ? e.message : String(e)}`);
    } finally {
      exporting.current = false; abortRef.current = null; setExp(null);
      restart(currentT(), clock.current.playing, sound);
    }
  };

  const pct = exp ? exp.done / exp.total : 0;
  const eta = exp && exp.done > 20 ? ((exp.at - exp.started) / exp.done) * (exp.total - exp.done) / 1000 : null;
  const editing = stage === "edit";
  const steps: [Stage, string][] = [["onboard1", "素材"], ["onboard2", "類型與風格"], ["edit", "挑模板、改字"]];
  const stepIdx = steps.findIndex(([st]) => st === stage);

  return (
    <div className={`${s.app} ${editing ? s.modeEdit : s.modeOnboard}`}>
      <header className={s.top}>
        <div className={s.brand}><span className={s.dot} style={{ background: cfg.accent }} /><b>宣傳影片產生器</b></div>
        <nav className={s.stepper} inert={!!exp}>
          {steps.map(([st, label], i) => (
            <button key={st} className={`${s.st} ${i === stepIdx ? s.stOn : ""} ${i < stepIdx ? s.stDone : ""}`} onClick={() => { if (st === stage) return; if (st === "edit") finishOnboarding(); else setStage(st); }} data-testid={`step-${i + 1}`}>
              <i>{i < stepIdx ? "✓" : i + 1}</i>{label}
            </button>
          ))}
        </nav>
        <div className={s.topRight}>
          <a className={s.gh} href="https://github.com/lilfan3676-pixel/promo-film-kit" target="_blank" rel="noreferrer" aria-label="GitHub 原始碼">
            <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>
            <span>開源</span>
          </a>
          <button className={s.primary} onClick={startExport} disabled={!ready || !track || !support?.ok || !!exp} data-testid="export">
            {!support ? "檢查瀏覽器…" : !track ? "配樂合成中…" : "匯出 mp4"}
          </button>
        </div>
      </header>

      <div className={s.body}>
        <section className={`${s.left} ${exp ? s.locked : ""}`} inert={!!exp}>{!editing && <Onboard cfg={cfg} update={update} step={stage === "onboard1" ? 1 : 2} setStep={(n) => setStage(n === 1 ? "onboard1" : "onboard2")} onDone={finishOnboarding} />}</section>

        <main className={s.stage}>
          <div className={s.frame}>
            <div className={s.canvasWrap} onClick={onPreviewClick} onMouseMove={onPreviewMove} onMouseLeave={() => setHover(null)} style={{ cursor: hover ? "pointer" : "default" }}>
              <canvas ref={canvasRef} className={s.canvas} data-testid="preview" />
              {hover && !exp && (
                <div className={s.hitBox} style={{ left: `${hover.x0 / 19.2}%`, top: `${hover.y0 / 10.8}%`, width: `${(hover.x1 - hover.x0) / 19.2}%`, height: `${(hover.y1 - hover.y0) / 10.8}%` }}>
                  <span>{fieldName(hover.key)}</span>
                </div>
              )}
              {!ready && !error && <div className={s.loading}>載入字型與引擎…</div>}
              {exp && (
                <div className={s.overlay} data-testid="export-progress">
                  <div className={s.ovCard}>
                    <strong>匯出中 {Math.round(pct * 100)}%</strong>
                    <div className={s.bar}><i style={{ width: `${pct * 100}%` }} /></div>
                    <span>第 {exp.done} / {exp.total} 格{eta != null ? ` · 約剩 ${Math.ceil(eta)} 秒` : ""}</span>
                    <button className={s.ghost} onClick={(e) => { e.stopPropagation(); abortRef.current?.abort(); }}>取消</button>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className={s.transport}>
            <button className={s.round} onClick={togglePlay} aria-label={playing ? "暫停" : "播放"} disabled={!!exp} data-testid="play">
              {playing ? <svg viewBox="0 0 24 24" width="16" height="16"><rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor" /><rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor" /></svg>
                : <svg viewBox="0 0 24 24" width="16" height="16"><path d="M7 5v14l12-7z" fill="currentColor" /></svg>}
            </button>
            <input className={s.range} type="range" min={0} max={DUR} step={1 / FPS} value={time} onChange={(e) => seek(+e.target.value)} disabled={!!exp} aria-label="時間軸" />
            <span className={s.time}>{fmt(time)} / {fmt(DUR)}</span>
            <button className={`${s.chip} ${sound ? s.on : ""}`} onClick={toggleSound} disabled={!track || !!exp}>{!track ? "配樂合成中…" : sound ? "配樂：開" : "配樂：關"}</button>
          </div>

          {editing && <div inert={!!exp} className={exp ? s.locked : ""}><Timeline film={film} cfg={cfg} selected={segId} time={time} onSelect={selectSeg} /></div>}

          <div className={s.msgs}>
            {editing && !exp && !result && !error && <p className={s.note}>點畫面上的字就能直接改。</p>}
            {support && !support.ok && <p className={s.warn} data-testid="unsupported">這個瀏覽器不能匯出影片（{support.reason}）。預覽可以照常使用；要下載 mp4，請改用電腦版 Chrome。</p>}
            {support?.note && <p className={s.note}>{support.note}</p>}
            {error && <p className={s.warn}>{error}</p>}
            {result && <p className={s.note} data-testid="export-done">完成：{result.name}（{(result.size / 1e6).toFixed(1)} MB，花了 {Math.round(result.secs)} 秒）· <a href={result.url} download={result.name}>再下載一次</a></p>}
          </div>
        </main>

        {editing && (
          <aside className={`${s.right} ${exp ? s.locked : ""}`} inert={!!exp}>
            <Inspector film={film} cfg={cfg} update={update} segId={segId} featIdx={featIdx} setFeatIdx={(i) => { setFeatIdx(i); restart(FEAT_T[i], false, sound); }} activeKey={activeKey} onFocusKey={onFocusKey} />
          </aside>
        )}
      </div>
    </div>
  );
}
