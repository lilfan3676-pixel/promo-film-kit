// Promo film engine (16:9, 36 beats at 128 BPM ≈ 16.9 s).
// Grew out of a hand-made launch film; the timing, camera, easing and post are the same.
// Everything brand-specific comes from a config: logo, three screenshots, accent, theme, copy,
// the app type (which set of sample cards) and a template per segment.
// Deterministic: every pixel is a pure function of (time, config), so the exporter can step it frame by frame.
import qrcode from 'qrcode-generator';

export const W = 1920, H = 1080, FPS = 60, B = 15 / 32, DUR = 36 * B;
export const FRAMES = Math.round(DUR * FPS);
const T_B = 4 * B, T_C = 8 * B, T_C2 = 12 * B, T_C3 = 16 * B, T_D = 20 * B, T_E = 28 * B, T_F = 32 * B;
export const SCENES = [[0, '開場'], [T_B, '四個大字'], [T_C, '功能一'], [T_C2, '功能二'], [T_C3, '功能三'], [T_D, '資料'], [T_E, '標語'], [T_F, '結尾']];

// Segments, their templates, and a representative time for thumbnails.
export const SEGMENTS = [
  { id: 'intro', name: '開場', t0: 0, t1: T_B, thumbT: 1.4, templates: ['橫線＋標誌彈出', '圖示磚落下', '截圖牆', '打字機', '手機飛入'] },
  { id: 'words', name: '四個大字', t0: T_B, t1: T_C, thumbT: T_B + 2.4 * B, templates: ['四種字效', '置中堆疊'] },
  { id: 'features', name: '功能', t0: T_C, t1: T_D, thumbT: T_C2 + 1.2, templates: ['單機換邊', '三機並排', '手機特寫'] },
  { id: 'data', name: '資料', t0: T_D, t1: T_E, thumbT: T_D + 2.1, templates: ['示意卡', '評價牆', '功能格', '前後對比'] },
  { id: 'line', name: '標語', t0: T_E, t1: T_F, thumbT: T_E + 3.4 * B, templates: ['兩行重點字', '逐字置中'] },
  { id: 'end', name: '結尾', t0: T_F, t1: DUR, thumbT: DUR - .4, templates: ['標誌與網址', '下載卡', '大網址'] },
];

// App types. Each has its own dashboard: cards = [kind, column, row, width, height] on a 4×2 grid,
// hero = the card the camera opens on, stops = the three places the camera visits ([col, row, w, h]).
export const APP_TYPES = [
  { id: 'habit', name: '健康習慣', hero: 0,
    cards: [['line', 0, 0, 2, 1], ['ring', 2, 0, 1, 1], ['big', 3, 0, 1, 1], ['bars', 0, 1, 1, 1], ['avatars', 1, 1, 1, 1], ['heat', 2, 1, 2, 1]],
    stops: [[0, 0, 2, 1], [2, 0, 2, 1], [0, 1, 2, 1]] },
  { id: 'productivity', name: '工具效率', hero: 0,
    cards: [['list', 0, 0, 1, 2], ['line', 1, 0, 2, 1], ['ring', 3, 0, 1, 1], ['bars', 1, 1, 1, 1], ['progress', 2, 1, 1, 1], ['big', 3, 1, 1, 1]],
    stops: [[0, 0, 1, 2], [1, 0, 3, 1], [1, 1, 3, 1]] },
  { id: 'commerce', name: '電商與訂閱', hero: 0,
    cards: [['hero', 0, 0, 2, 2], ['stars', 2, 0, 1, 1], ['progress', 3, 0, 1, 1], ['steps', 2, 1, 2, 1]],
    stops: [[0, 0, 2, 2], [2, 0, 2, 1], [2, 1, 2, 1]] },
  { id: 'finance', name: '記帳理財', hero: 0,
    cards: [['donut', 0, 0, 1, 2], ['line', 1, 0, 2, 1], ['big', 3, 0, 1, 1], ['bars', 1, 1, 1, 1], ['list', 2, 1, 2, 1]],
    stops: [[0, 0, 1, 2], [1, 0, 3, 1], [1, 1, 3, 1]] },
  { id: 'ai', name: 'AI 工具', hero: 0,
    cards: [['chat', 0, 0, 1, 2], ['line', 1, 0, 2, 1], ['big', 3, 0, 1, 1], ['bars', 1, 1, 1, 1], ['progress', 2, 1, 1, 1], ['stars', 3, 1, 1, 1]],
    stops: [[0, 0, 1, 2], [1, 0, 3, 1], [1, 1, 3, 1]] },
  { id: 'education', name: '教育學習', hero: 0,
    cards: [['quiz', 0, 0, 2, 2], ['ring', 2, 0, 1, 1], ['big', 3, 0, 1, 1], ['heat', 2, 1, 2, 1]],
    stops: [[0, 0, 2, 2], [2, 0, 2, 1], [2, 1, 2, 1]] },
  { id: 'social', name: '社群交友', hero: 0,
    cards: [['feed', 0, 0, 1, 2], ['line', 1, 0, 2, 1], ['big', 3, 0, 1, 1], ['avatars', 1, 1, 1, 1], ['list', 2, 1, 2, 1]],
    stops: [[0, 0, 1, 2], [1, 0, 3, 1], [1, 1, 3, 1]] },
  { id: 'travel', name: '旅遊與地圖', hero: 0,
    cards: [['map', 0, 0, 2, 2], ['big', 2, 0, 1, 1], ['progress', 3, 0, 1, 1], ['list', 2, 1, 2, 1]],
    stops: [[0, 0, 2, 2], [2, 0, 2, 1], [2, 1, 2, 1]] },
];
APP_TYPES.forEach(t => { t.kinds = t.cards.map(c => c[0]); });
// Which copy fields each card kind reads, with the label shown in the editor.
export const KIND_FIELDS = {
  line: [['label', '標題'], ['value', '數字'], ['unit', '單位'], ['caption', '底下小字']],
  ring: [['label', '標題'], ['caption', '左下小字'], ['value', '右下數字']],
  big: [['label', '標題'], ['value', '數字'], ['unit', '單位'], ['caption', '說明'], ['badge', '徽章'], ['delta', '右側小字']],
  bars: [['label', '標題'], ['value', '數字'], ['unit', '單位']],
  avatars: [['label', '標題'], ['line1', '第一行'], ['line2', '第二行（主色）'], ['value', '最後一顆頭像']],
  heat: [['label', '標題'], ['value', '數字'], ['unit', '單位'], ['caption', '底下小字']],
  progress: [['label', '標題'], ['value', '百分比'], ['caption', '說明'], ['delta', '右側小字']],
  list: [['label', '標題'], ['i1', '第 1 項'], ['v1', '第 1 項右側'], ['i2', '第 2 項'], ['v2', '第 2 項右側'], ['i3', '第 3 項'], ['v3', '第 3 項右側'], ['i4', '第 4 項（直式卡才顯示）'], ['v4', '第 4 項右側'], ['i5', '第 5 項（直式卡才顯示）'], ['v5', '第 5 項右側'], ['caption', '底下小字（直式卡才顯示）']],
  stars: [['label', '標題'], ['value', '星等'], ['caption', '說明']],
  donut: [['label', '標題'], ['value', '中間數字'], ['caption', '底下小字'], ['i1', '分類 1（直式卡才顯示）'], ['i2', '分類 2'], ['i3', '分類 3'], ['i4', '分類 4']],
  hero: [['label', '標題'], ['value', '大數字'], ['unit', '單位'], ['caption', '說明'], ['badge', '徽章'], ['delta', '右上小字']],
  chat: [['label', '標題'], ['i1', '使用者問'], ['i2', 'AI 回答'], ['i3', '使用者再問'], ['i4', 'AI 再回答'], ['caption', '底下小字']],
  quiz: [['label', '標題'], ['line1', '題目'], ['i1', '選項 A'], ['i2', '選項 B'], ['i3', '選項 C'], ['i4', '選項 D'], ['value', '正確答案（1～4）'], ['caption', '底下小字']],
  feed: [['label', '標題'], ['v1', '貼文 1 名字'], ['i1', '貼文 1 內容'], ['v2', '貼文 2 名字'], ['i2', '貼文 2 內容'], ['v3', '貼文 3 名字'], ['i3', '貼文 3 內容'], ['value', '愛心數']],
  map: [['label', '標題'], ['value', '右上大字'], ['i1', '地點 1'], ['i2', '地點 2'], ['i3', '地點 3'], ['i4', '地點 4'], ['caption', '底下小字']],
  steps: [['label', '標題'], ['i1', '步驟 1'], ['i2', '步驟 2'], ['i3', '步驟 3'], ['i4', '步驟 4'], ['caption', '底下小字']],
};
export const KIND_NAMES = { line: '成長曲線', ring: '目標圈', big: '大數字', bars: '每週長條', avatars: '社群頭像', heat: '日曆熱度', progress: '進度條', list: '清單', stars: '星等', donut: '圓餅圖', steps: '進度步驟', hero: '主角數字', chat: '對話', quiz: '小測驗', feed: '動態牆', map: '地圖路線' };

// ---------- math ----------
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const pr = (t, s, d) => cl((t - s) / d);
const lerp = (a, b, k) => a + (b - a) * k;
const expoOut = k => (k >= 1 ? 1 : 1 - Math.pow(2, -10 * k));
const expoIn = k => (k <= 0 ? 0 : Math.pow(2, 10 * k - 10));
const expoIO = k => (k <= 0 ? 0 : k >= 1 ? 1 : k < .5 ? Math.pow(2, 20 * k - 10) / 2 : (2 - Math.pow(2, -20 * k + 10)) / 2);
const cubicOut = k => 1 - Math.pow(1 - k, 3);
const spring = s => (s <= 0 ? 0 : 1 - Math.exp(-7 * s) * Math.cos(12 * s));
const rnd = seed => () => { let t = (seed += 0x6D2B79F5); t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const TAU = Math.PI * 2;
const CJK_RE = /[⺀-鿿가-힯豈-﫿＀-￯]/;
const hasCJK = s => CJK_RE.test(s || '');

// ---------- colour ----------
const hexRGB = hex => { const h = hex.replace('#', ''); const v = h.length === 3 ? h.split('').map(c => c + c).join('') : h; const n = parseInt(v, 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
const toHex = ([r, g, b]) => '#' + [r, g, b].map(v => Math.round(cl(v, 0, 255)).toString(16).padStart(2, '0')).join('');
const mixHex = (a, b, k) => { const A = hexRGB(a), Bc = hexRGB(b); return toHex(A.map((v, i) => lerp(v, Bc[i], k))); };
const lum = hex => { const [r, g, b] = hexRGB(hex).map(v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return .2126 * r + .7152 * g + .0722 * b; };
const contrast = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };

function palette(theme, accent, accent2) {
  const light = theme === 'light';
  const base = light
    ? { bg: '#F4F3F0', ink: '#0B0B0C', mut: '#55555A', sub: '#8A8A90', surf: '#FFFFFF', surf2: '#ECEBE7', line: '#DAD9D4', up: '#0FA36A', dim: '#9A9994', card0: '#FFFFFF', card1: '#F1F0EC' }
    : { bg: '#080808', ink: '#FDFDFD', mut: '#A3A3A3', sub: '#777777', surf: '#101010', surf2: '#1A1A1A', line: '#303030', up: '#3DDC97', dim: '#000', card0: '#1d1d20', card1: '#0a0a0b' };
  const ok = v => /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(v || '');
  const acc = ok(accent) ? accent : '#FF5A24', acc2 = ok(accent2) && accent2.toLowerCase() !== acc.toLowerCase() ? accent2 : null;
  // text on the accent is judged against the gradient's middle, so it reads on both ends
  const mid = acc2 ? mixHex(acc, acc2, .5) : acc;
  const onAcc = contrast(base.bg, mid) >= 2.6 ? base.bg : contrast(base.ink, mid) >= contrast(base.bg, mid) ? base.ink : base.bg;
  const rgb = hexRGB(acc).join(',');
  return { ...base, acc, acc2, soft: mixHex(acc, '#ffffff', .18), onAcc, rgb, accA: a => `rgba(${rgb},${a})`, accMix: k => mixHex(acc, base.bg, k) };
}

// ---------- copy helpers ----------
// Animates the first number inside a string (keeps prefix, suffix, decimals and thousands commas).
function countUp(str, k, from = 0) {
  const m = String(str).match(/-?\d[\d,]*(\.\d+)?/);
  if (!m) return str;
  const raw = m[0], target = parseFloat(raw.replace(/,/g, '')), dec = (raw.split('.')[1] || '').length;
  const v = lerp(target * from, target, k);
  let s = v.toFixed(dec);
  if (raw.includes(',') || Math.abs(target) >= 10000) s = Number(s).toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec });
  return str.slice(0, m.index) + s + str.slice(m.index + raw.length);
}
const numOf = (str, dflt) => { const m = String(str || '').match(/-?\d+(\.\d+)?/); return m ? parseFloat(m[0]) : dflt; };
// Splits the tagline's first line in two beats: at the last space, else after the last comma, else in half.
function splitLine(s) {
  s = s || '';
  const sp = s.trimEnd().lastIndexOf(' ');
  if (sp > 0) return [s.slice(0, sp + 1), s.slice(sp + 1)];
  const cm = Math.max(s.lastIndexOf('，'), s.lastIndexOf(','), s.lastIndexOf('、'));
  if (cm > 0 && cm < s.length - 1) return [s.slice(0, cm + 1), s.slice(cm + 1)];
  const ch = [...s], h = Math.ceil(ch.length / 2);
  return [ch.slice(0, h).join(''), ch.slice(h).join('')];
}
const splitEnd = s => { const m = (s || '').match(/^(.*?)([。.!！?？]*)$/s); return [m[1], m[2]]; };
// adds https:// when missing; only the host is lowercased (paths and short links are case-sensitive)
const qrUrl = u => { u = (u || '').trim(); if (!u) return ''; if (/^[a-z]+:\/\//i.test(u)) return u; const i = u.search(/[/?#]/); return 'https://' + (i < 0 ? u.toLowerCase() : u.slice(0, i).toLowerCase() + u.slice(i)); };

export function createFilm(out) {
  out.width = W; out.height = H;
  const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const octx = out.getContext('2d');
  const sc = mk(W, H), g = sc.getContext('2d');
  const ac = mk(W, H), actx = ac.getContext('2d');

  // ---------- config-derived state ----------
  let cfg, C, EN, LIGHT, GOP, GK, X, TPL; // X = copy
  let logoSrc = null, logoKey = '';
  const DEFAULT_TPL = { intro: 0, words: 0, features: 0, data: 0, line: 0, end: 0 };
  function setConfig(next) {
    cfg = next; X = next.copy; EN = next.lang === 'en'; LIGHT = next.theme === 'light';
    TPL = { ...DEFAULT_TPL, ...(next.tpl || {}) };
    C = palette(next.theme, next.accent, next.accent2);
    GOP = LIGHT ? 'source-over' : 'lighter'; GK = LIGHT ? .55 : 1;
    const key = [next.logo ? 'img' : 'auto', next.logoMono, C.ink, C.acc, C.onAcc, next.appName].join('|');
    if (key !== logoKey || next.logo !== logoSrc?.img) { logoKey = key; logoSrc = buildLogo(next.logo); }
  }

  // ---------- hit regions: where each editable text was drawn (preview only) ----------
  let hits = null;
  function addHit(c, key, x, y, w, h, a) {
    if (!hits || !key || (c !== g && c !== octx) || a < .15) return;
    const m = c.getTransform(), xs = [], ys = [];
    for (const [px, py] of [[x, y], [x + w, y], [x, y + h], [x + w, y + h]]) { xs.push(m.a * px + m.c * py + m.e); ys.push(m.b * px + m.d * py + m.f); }
    const box = { key, x0: Math.min(...xs), y0: Math.min(...ys), x1: Math.max(...xs), y1: Math.max(...ys) };
    if (box.x1 - box.x0 < 4 || box.y1 - box.y0 < 4) return;
    hits.push(box);
  }

  // ---------- type ----------
  const CJKF = '"PingFang TC","PingFang SC","Noto Sans TC","Microsoft JhengHei","Heiti TC",sans-serif';
  const U = (w, s) => `${w} ${s}px Unb,${CJKF}`;
  const P = (w, s) => `${w} ${s}px Plex,${CJKF}`;
  const Z = (w, s) => (EN ? `${w} ${s}px Plex,${CJKF}` : `${w} ${s}px ${CJKF}`);
  // display face for a string: Unbounded for Latin, the CJK face (a touch lighter) for Chinese
  const D = (str, w, s) => (hasCJK(str) ? `${Math.min(w, 700)} ${s}px ${CJKF}` : U(w, s));
  const sizeOf = font => parseFloat(font.match(/([\d.]+)px/)[1]);
  const L = (zh, en) => (EN ? en : zh);

  function T(c, str, x, y, font, fill, o = {}) {
    if (!str) return;
    c.save(); c.font = font; c.letterSpacing = (o.ls || 0) + 'px';
    c.textAlign = o.align || 'left'; c.textBaseline = o.base || 'alphabetic';
    c.globalAlpha *= o.a ?? 1;
    if (hits && o.key) { const w = c.measureText(str).width, s = sizeOf(font), x0 = o.align === 'center' ? x - w / 2 : o.align === 'right' ? x - w : x; addHit(c, o.key, x0, y - s * .92, w, s * 1.18, c.globalAlpha); }
    if (o.stroke) { c.lineWidth = o.lw || 2; c.strokeStyle = fill; c.lineJoin = 'round'; c.strokeText(str, x, y); }
    else { c.fillStyle = fill; c.fillText(str, x, y); if (o.bold) { c.lineWidth = sizeOf(font) * o.bold; c.strokeStyle = fill; c.lineJoin = 'round'; c.strokeText(str, x, y); } }
    c.restore();
  }
  function width(c, str, font, ls = 0) { c.save(); c.font = font; c.letterSpacing = ls + 'px'; const w = c.measureText(str || '').width; c.restore(); return w; }
  const fit = (c, str, fontFn, target, max = 1e9) => { const w = width(c, str, fontFn(100)); return w > 0 ? Math.min(max, 100 * target / w) : max; };
  const fitT = (str, fontFn, target, max) => fontFn(Math.min(max, fit(g, str, fontFn, target, max)));
  function wrap(c, str, font, maxW, maxLines = 3) {
    c.save(); c.font = font;
    const toks = hasCJK(str) ? [...(str || '')] : (str || '').split(/(\s+)/);
    const lines = []; let cur = '';
    const PUNCT = /^[，。、！？：；）」』,.!?:;)]$/; // never start a line with closing punctuation
    for (const tk of toks) { const test = cur + tk; if (c.measureText(test).width > maxW && cur.trim() && !PUNCT.test(tk)) { lines.push(cur.trim()); cur = tk.trimStart(); } else cur = test; }
    if (cur.trim()) lines.push(cur.trim());
    if (lines.length > maxLines) { lines.length = maxLines; let l = lines[maxLines - 1]; while (l.length && c.measureText(l + '…').width > maxW) l = l.slice(0, -1); lines[maxLines - 1] = l + '…'; }
    c.restore(); return lines;
  }

  function rise(c, str, x, y, font, fill, t0, t, o = {}) {
    if (!str) return;
    c.save(); c.font = font; c.letterSpacing = (o.ls || 0) + 'px';
    const size = sizeOf(font), tw = c.measureText(str).width;
    let cx = o.align === 'center' ? x - tw / 2 : o.align === 'right' ? x - tw : x;
    const st = o.stagger ?? 0.03, d = o.dur ?? 0.45;
    if (hits && o.key) { const k0 = expoOut(pr(t, t0, d)), ko = o.out != null ? expoIn(pr(t, o.out, .22)) : 0; if (k0 > .3 && ko < .7) addHit(c, o.key, cx, y - size * .92, tw, size * 1.18, c.globalAlpha); }
    c.beginPath(); c.rect(cx - size * .3, y - size * 1.02, tw + size * .6, size * 1.32); c.clip();
    c.fillStyle = fill; c.textBaseline = 'alphabetic'; c.textAlign = 'left';
    if (o.bold) { c.lineWidth = size * o.bold; c.strokeStyle = fill; c.lineJoin = 'round'; }
    // each character sits where it would in the whole string (keeps kerning, so the total width matches width())
    const chars = [...str], x0 = cx;
    let pre = '';
    chars.forEach((ch, i) => {
      const k = expoOut(pr(t, t0 + i * st, d));
      const ko = o.out != null ? expoIn(pr(t, o.out + i * st * .4, .22)) : 0;
      const xx = x0 + (pre ? c.measureText(pre).width : 0);
      if (k > 0 && ko < 1) { const yy = y + (1 - k) * size * 1.3 - ko * size * 1.35; c.fillText(ch, xx, yy); if (o.bold) c.strokeText(ch, xx, yy); }
      pre += ch;
    });
    c.restore();
  }
  const rr = (c, x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };
  const smoothK = k => k * k * (3 - 2 * k);
  function star(c, x, y, r, k, col, track) {
    const path = () => { c.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr2 = i % 2 ? r * .45 : r; c.lineTo(x + Math.cos(a) * rr2, y + Math.sin(a) * rr2); } c.closePath(); };
    path(); c.fillStyle = track; c.fill();
    if (k > 0) { c.save(); path(); c.clip(); c.fillStyle = col; c.fillRect(x - r, y - r, r * 2 * cl(k), r * 2); c.restore(); }
  }

  // ---------- logo: any image; the whole mark pops ----------
  function buildLogo(img) {
    let src = img;
    if (!src) { // a placeholder badge with the app's initial
      const s = 512, c = mk(s, s), x = c.getContext('2d');
      rr(x, 16, 16, s - 32, s - 32, 132); x.fillStyle = C.acc; x.fill();
      const ch = [...(cfg.appName || 'A').trim()][0] || 'A';
      x.font = hasCJK(ch) ? `700 300px ${CJKF}` : `900 300px Unb,${CJKF}`; x.fillStyle = C.onAcc; x.textAlign = 'center'; x.textBaseline = 'middle';
      x.fillText(ch.toUpperCase(), s / 2, s / 2 + 14);
      src = c;
    }
    const iw = src.width, ih = src.height;
    let draw = src;
    if (img && cfg.logoMono) { const c = mk(iw, ih), x = c.getContext('2d'); x.drawImage(src, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = C.ink; x.fillRect(0, 0, iw, ih); draw = c; }
    return { img, draw, iw, ih };
  }
  // logo box for a nominal height h: wide wordmarks are capped at 2.4h wide
  const logoBox = (h, maxW = 2.4) => { const { iw, ih } = logoSrc, s = Math.min(h / ih, h * maxW / iw); return [iw * s, ih * s]; };
  function logo(c, cx, cy, h, pop, a = 1, maxW) {
    if (pop <= 0 || a <= 0) return;
    const [w, hh] = logoBox(h, maxW);
    c.save(); c.globalAlpha *= a * cl(pop * 3); c.translate(cx, cy); c.scale(pop, pop);
    c.drawImage(logoSrc.draw, -w / 2, -hh / 2, w, hh); c.restore();
  }
  // the logo on an app-icon tile (an uploaded logo sits on a neutral tile; the placeholder badge is its own tile)
  function iconTile(c, cx, cy, s, pop, a = 1) {
    if (pop <= 0) return;
    c.save(); c.globalAlpha *= a * cl(pop * 3); c.translate(cx, cy); c.scale(pop, pop);
    if (logoSrc.img) {
      c.save(); c.shadowColor = 'rgba(0,0,0,.25)'; c.shadowBlur = s * .12; c.shadowOffsetY = s * .04;
      rr(c, -s / 2, -s / 2, s, s, s * .23); c.fillStyle = LIGHT ? '#FFFFFF' : C.surf2; c.fill(); c.restore();
      rr(c, -s / 2, -s / 2, s, s, s * .23); c.strokeStyle = C.line; c.lineWidth = 1.5; c.stroke();
      const [w, hh] = logoBox(s * .6, 1); c.drawImage(logoSrc.draw, -w / 2, -hh / 2, w, hh);
    } else { const [w, hh] = logoBox(s, 1); c.drawImage(logoSrc.draw, -w / 2, -hh / 2, w, hh); }
    c.restore();
  }

  function ecg(c, y, t, speed, amp, col, lw, a) {
    const per = 520, shape = [[0, 0], [150, 0], [185, -1], [222, .85], [258, -.28], [300, 0]];
    c.save(); c.globalAlpha *= a; c.strokeStyle = col; c.lineWidth = lw; c.lineJoin = 'round'; c.lineCap = 'round';
    c.beginPath(); const off = -((t * speed) % per) - per;
    for (let x0 = off, first = true; x0 < W + per; x0 += per) for (const [dx, dy] of shape) { first ? c.moveTo(x0 + dx, y + dy * amp) : c.lineTo(x0 + dx, y + dy * amp); first = false; }
    c.stroke(); c.restore();
  }
  function glowAt(c, x, y, r, a, col = C.rgb) {
    const gr = c.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, `rgba(${col},${a * GK})`); gr.addColorStop(1, `rgba(${col},0)`);
    c.fillStyle = gr; c.fillRect(x - r, y - r, r * 2, r * 2);
  }
  const fill = col => { g.fillStyle = col; g.fillRect(-100, -100, W + 200, H + 200); };
  function AG(x0, y0, x1, y1, c = g) {
    if (!C.acc2) return C.acc;
    const gr = c.createLinearGradient(x0, y0, x1, y1); gr.addColorStop(0, C.acc); gr.addColorStop(1, C.acc2); return gr;
  }
  const fillAcc = () => { g.fillStyle = AG(0, 0, W, H); g.fillRect(-100, -100, W + 200, H + 200); };
  const dotGrid = a => { g.save(); g.globalAlpha = a; g.fillStyle = C.ink; for (let x = 60; x < W; x += 60) for (let y = 60; y < H; y += 60) g.fillRect(x - 1, y - 1, 2, 2); g.restore(); };
  const tagline = (t, y = 880) => T(g, X.tagline, 960, y, hasCJK(X.tagline) ? Z(600, 28) : U(500, 22), C.mut, { align: 'center', ls: hasCJK(X.tagline) ? 6 : 10, a: pr(t, 1.2, .3), key: 'tagline' });

  // ---------- screens: the uploaded screenshots, or neutral mock screens ----------
  const mockCache = new Map();
  function mockScreen(i) {
    const key = [i, C.acc, cfg.theme, cfg.lang].join('|');
    if (mockCache.has(key)) return mockCache.get(key);
    const cv = mk(780, 1688), m = cv.getContext('2d'); m.scale(2, 2);
    const r = rnd(11 + i * 3);
    m.fillStyle = C.bg; m.fillRect(0, 0, 390, 844);
    T(m, '9:41', 34, 44, P(600, 16), C.ink);
    T(m, [L('今天', 'Today'), L('進度', 'Progress'), L('朋友', 'Friends')][i], 24, 112, Z(700, 30), C.ink);
    T(m, L(`截圖 ${i + 1}`, `Screenshot ${i + 1}`), 24, 138, Z(500, 13), C.sub);
    rr(m, 20, 162, 350, 190, 28); m.fillStyle = C.surf; m.fill(); m.strokeStyle = C.line; m.lineWidth = 1; m.stroke();
    if (i === 0) { m.save(); m.lineWidth = 16; m.lineCap = 'round'; m.strokeStyle = C.surf2; m.beginPath(); m.arc(110, 257, 56, 0, TAU); m.stroke(); m.strokeStyle = C.acc; m.beginPath(); m.arc(110, 257, 56, -Math.PI / 2, -Math.PI / 2 + TAU * .72); m.stroke(); m.restore(); T(m, '72%', 110, 265, U(700, 22), C.ink, { align: 'center' }); rr(m, 200, 218, 140, 14, 7); m.fillStyle = C.surf2; m.fill(); rr(m, 200, 246, 100, 14, 7); m.fill(); rr(m, 200, 274, 120, 14, 7); m.fill(); }
    else if (i === 1) { for (let j = 0; j < 7; j++) { const hh = 30 + r() * 110; rr(m, 44 + j * 44, 322 - hh, 26, hh, 8); m.fillStyle = j === 4 ? C.acc : C.surf2; m.fill(); } }
    else { for (let j = 0; j < 4; j++) { m.fillStyle = j === 0 ? C.acc : C.surf2; m.beginPath(); m.arc(70 + j * 60, 230, 24, 0, TAU); m.fill(); } rr(m, 46, 290, 296, 14, 7); m.fillStyle = C.surf2; m.fill(); }
    for (let j = 0; j < 5; j++) {
      const y = 376 + j * 76; rr(m, 20, y, 350, 64, 22); m.fillStyle = C.surf; m.fill(); m.strokeStyle = C.line; m.lineWidth = 1; m.stroke();
      m.fillStyle = j === 1 ? C.acc : C.surf2; m.beginPath(); m.arc(54, y + 32, 15, 0, TAU); m.fill();
      rr(m, 82, y + 20, 110 + r() * 120, 10, 5); m.fillStyle = C.line; m.fill(); rr(m, 82, y + 38, 60 + r() * 60, 8, 4); m.fillStyle = C.surf2; m.fill();
    }
    if (mockCache.size > 24) mockCache.clear();
    mockCache.set(key, cv); return cv;
  }
  const screenImg = i => cfg.shots?.[i] || mockScreen(i);
  // draws screen i covering (x, y, w, h)
  function cover(c, img, x, y, w, h, z = 1) {
    const s = Math.max(w / img.width, h / img.height) * z, iw = img.width * s, ih = img.height * s;
    c.imageSmoothingQuality = 'high'; c.drawImage(img, x + (w - iw) / 2, y + (h - ih) / 2, iw, ih);
  }

  // =====================================================================
  // Phone — screens painted into a 2D canvas, projected in WebGL with real perspective
  // =====================================================================
  const PW = 418, PH = 872, pc = mk(PW * 2, PH * 2), p = pc.getContext('2d');
  const glc = mk(W, H), gl = glc.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: true });
  let uTint, uSheen, glTex;
  (function initGL() {
    if (!gl) throw new Error('這個瀏覽器不支援 WebGL2');
    const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
    const prog = gl.createProgram();
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, `#version 300 es
      in vec4 p; in vec2 uv; out vec2 v; void main(){ v = uv; gl_Position = p; }`));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, `#version 300 es
      precision highp float; in vec2 v; uniform sampler2D tx; uniform vec4 tint; uniform float sheen; out vec4 o;
      void main(){ vec4 c = texture(tx, v);
        c.rgb = mix(c.rgb, tint.rgb * c.a, tint.a);
        float band = smoothstep(.22, 0., abs((v.x + v.y * .55) - sheen));
        c.rgb += band * .11 * c.a * (1. - tint.a);
        o = c; }`));
    gl.bindAttribLocation(prog, 0, 'p'); gl.bindAttribLocation(prog, 1, 'uv');
    gl.linkProgram(prog); gl.useProgram(prog);
    uTint = gl.getUniformLocation(prog, 'tint'); uSheen = gl.getUniformLocation(prog, 'sheen');
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.enableVertexAttribArray(0); gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 24, 0); gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 24, 16);
    glTex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, glTex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    const an = gl.getExtension('EXT_texture_filter_anisotropic'); if (an) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 8);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.viewport(0, 0, W, H);
  })();

  function drawPhone(c, o) {
    gl.bindTexture(gl.TEXTURE_2D, glTex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, pc); gl.generateMipmap(gl.TEXTURE_2D);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    const d = Math.PI / 180, cy = Math.cos(o.ry * d), sy = Math.sin(o.ry * d), cx = Math.cos(o.rx * d), sx = Math.sin(o.rx * d), cz = Math.cos(o.rz * d), sz = Math.sin(o.rz * d), f = 2400;
    const proj = (lx, ly, lz) => {
      let x = lx * cz - ly * sz, y = lx * sz + ly * cz, z = lz;
      let y2 = y * cx - z * sx, z2 = y * sx + z * cx; y = y2; z = z2;
      let x2 = x * cy + z * sy; z2 = -x * sy + z * cy; x = x2 * o.s; y *= o.s; z = z2 * o.s;
      const w = (f + z) / f, nx = (o.x + x / w) / W * 2 - 1, ny = 1 - (o.y + y / w) / H * 2;
      return [nx * w, ny * w, 0, w];
    };
    const quad = (lz, tint) => {
      const hw = PW / 2, hh = PH / 2, v = [[-hw, -hh, 0, 0], [hw, -hh, 1, 0], [-hw, hh, 0, 1], [hw, hh, 1, 1]];
      const data = new Float32Array(24); v.forEach(([x, y, u, w], i) => data.set([...proj(x, y, lz), u, w], i * 6));
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW); gl.uniform4f(uTint, ...tint); gl.uniform1f(uSheen, o.sheen ?? -1);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };
    for (let i = 10; i >= 1; i--) { const l = .1 + .16 * Math.sin(i / 10 * Math.PI); quad(i * 1.5, [l, l, l * 1.04, 1]); }
    quad(0, [0, 0, 0, 0]);
    c.drawImage(glc, 0, 0);
  }
  // the phone body; paint(…) draws into the 390×844 screen
  function phoneBody(paint) {
    p.setTransform(2, 0, 0, 2, 0, 0); p.clearRect(0, 0, PW, PH);
    rr(p, 0, 0, PW, PH, 66); p.fillStyle = '#19191b'; p.fill();
    rr(p, 1.5, 1.5, PW - 3, PH - 3, 65); p.strokeStyle = '#4a4a4e'; p.lineWidth = 1.5; p.stroke();
    p.save(); p.translate(14, 14); rr(p, 0, 0, 390, 844, 52); p.clip(); p.fillStyle = C.bg; p.fillRect(0, 0, 390, 844);
    paint();
    rr(p, 132, 16, 126, 36, 18); p.fillStyle = '#000'; p.fill();
    p.restore();
  }
  const screen = (i, q) => cover(p, screenImg(i), 0, 0, 390, 844, lerp(1.06, 1, expoOut(pr(q, 0, .9))));

  // =====================================================================
  // Opening (0 → beat 4)
  // =====================================================================
  // ① a bar slides in, the logo pops, punches on the blip, then a disc swallows the frame
  function introBar(t) {
    fill(C.bg); dotGrid(.1 * pr(t, 0, .6));
    const h = 360 * (1 + t * .03), cx = 960, cy = 500, [lw, lh] = logoBox(h), br = Math.min(lw, lh) * .2;
    const kin = cubicOut(pr(t, .12, .5)), kret = expoIO(pr(t, 1.0, .4));
    const x1 = lerp(-40, cx, kin), x0 = lerp(-40, cx, kret);
    g.save(); g.strokeStyle = C.ink; g.lineWidth = br * .55; g.lineCap = 'round';
    if (x1 > x0 + 1) { g.beginPath(); g.moveTo(x0, cy); g.lineTo(x1, cy); g.stroke(); }
    g.restore();
    if (t > .12 && t < 1.3) { g.save(); g.globalCompositeOperation = GOP; glowAt(g, t < .62 ? x1 : cx, cy, 300, .28 * (1 - pr(t, 1.0, .3))); g.restore(); }
    logo(g, cx, cy, h, spring((t - .56) * .9) * punch(t));
    shock(t, cx, cy, Math.max(lw, lh) * .55);
    tagline(t);
    const kw = expoIn(pr(t, 1.5, T_B - 1.5));
    if (kw > 0) { const r = br + kw * 2300; g.fillStyle = AG(cx - r, cy - r, cx + r, cy + r); g.beginPath(); g.arc(cx, cy, r, 0, TAU); g.fill(); }
  }
  const punch = t => 1 + (t > 1.28 ? .14 * Math.exp(-(t - 1.28) * 9) * Math.sin((t - 1.28) * 22) : 0);
  function shock(t, cx, cy, r0) { const ks = pr(t, 1.28, .5); if (ks > 0 && ks < 1) { g.save(); g.strokeStyle = C.acc; g.globalAlpha = (1 - ks) * .9; g.lineWidth = 6 * (1 - ks) + 1; g.beginPath(); g.arc(cx, cy, r0 + expoOut(ks) * 420, 0, TAU); g.stroke(); g.restore(); } }
  // ② the app icon drops in on the blips, the name types out, the tile grows to fill the frame
  function introTile(t) {
    fill(C.bg); dotGrid(.08 * pr(t, 0, .6));
    const s = 300, cx = 960, cy = 440;
    const drop = expoOut(pr(t, .12, .42)), y = lerp(-260, cy, drop);
    const land = t > .5 ? Math.exp(-(t - .5) * 10) * Math.sin((t - .5) * 26) : 0;
    g.save(); g.globalCompositeOperation = GOP; glowAt(g, cx, cy + 40, 520, .22 * pr(t, .4, .4)); g.restore();
    g.save(); g.translate(cx, y); g.scale(1 + land * .08, 1 - land * .1); g.translate(-cx, -y);
    iconTile(g, cx, y, s, pr(t, .1, .05) * punch(t));
    g.restore();
    shock(t, cx, cy, s * .6);
    const name = cfg.appName || '', chars = [...name], n = Math.floor(cl((t - .62) / .07, 0, chars.length));
    const nf = fitT(name, z => D(name, 900, z), 1100, 130), typed = chars.slice(0, n).join('');
    T(g, typed, 960 - width(g, name, nf) / 2, 760, nf, C.ink, { key: 'appName' });
    if (n < chars.length && t > .6 && Math.floor(t * 8) % 2 === 0) { g.fillStyle = C.acc; g.fillRect(960 - width(g, name, nf) / 2 + width(g, typed, nf) + 8, 760 - sizeOf(nf) * .72, 8, sizeOf(nf) * .74); }
    tagline(t, 870);
    const kw = expoIn(pr(t, 1.5, T_B - 1.5));
    if (kw > 0) { const z = lerp(s, 2600, kw); rr(g, cx - z / 2, cy - z / 2, z, z, lerp(s * .23, 0, kw)); g.fillStyle = AG(cx - z / 2, cy - z / 2, cx + z / 2, cy + z / 2); g.fill(); }
  }
  // ③ a tilted wall of the screenshots scrolls behind the popping logo
  function introWall(t) {
    fill(C.bg);
    g.save(); g.translate(960, 540); g.rotate(-.21); g.scale(1.05 + t * .04, 1.05 + t * .04); g.translate(-960, -540);
    const cw = 270, chh = 585, gap = 34, a = pr(t, 0, .5);
    for (let col = -3; col <= 3; col++) {
      const dir = col % 2 ? 1 : -1, off = (t * 140 * dir) % (chh + gap), x = 960 + col * (cw + gap) - cw / 2;
      for (let row = -2; row <= 2; row++) {
        const y = 540 + row * (chh + gap) - chh / 2 + off + (col % 2) * 180, img = screenImg(((col + row) % 3 + 3) % 3);
        g.save(); g.globalAlpha = a * .9; rr(g, x, y, cw, chh, 34); g.clip(); cover(g, img, x, y, cw, chh); g.restore();
        g.save(); g.globalAlpha = a; rr(g, x, y, cw, chh, 34); g.strokeStyle = C.line; g.lineWidth = 2; g.stroke(); g.restore();
      }
    }
    g.restore();
    const vg = g.createRadialGradient(960, 500, 120, 960, 500, 900); vg.addColorStop(0, C.bg); vg.addColorStop(.45, LIGHT ? 'rgba(244,243,240,.82)' : 'rgba(8,8,8,.78)'); vg.addColorStop(1, LIGHT ? 'rgba(244,243,240,.35)' : 'rgba(8,8,8,.3)');
    g.fillStyle = vg; g.fillRect(0, 0, W, H);
    const [lw, lh] = logoBox(300);
    logo(g, 960, 480, 300, spring((t - .56) * .9) * punch(t));
    shock(t, 960, 480, Math.max(lw, lh) * .55);
    const nm = cfg.appName || ''; T(g, nm, 960, 760, fitT(nm, z => D(nm, 900, z), 900, 80), C.ink, { align: 'center', a: pr(t, .8, .3), key: 'appName' });
    tagline(t, 850);
    const kw = expoIn(pr(t, 1.5, T_B - 1.5));
    if (kw > 0) { const r = 60 + kw * 2300; g.fillStyle = AG(960 - r, 480 - r, 960 + r, 480 + r); g.beginPath(); g.arc(960, 480, r, 0, TAU); g.fill(); }
  }


  // ④ a question types itself out; the logo slams in on the blip and knocks it away
  function introType(t) {
    fill(C.bg); dotGrid(.06 * pr(t, 0, .5));
    const hook = X.hook || '', chars = [...hook], cj = hasCJK(hook), f = cj ? z => `700 ${z}px ${CJKF}` : z => U(800, z);
    const s = fit(g, hook, f, 1500, 120), full = width(g, hook, f(s)), x0 = 960 - full / 2, y = 560 + s * .32;
    const n = Math.floor(cl((t - .12) / .95) * chars.length), typed = chars.slice(0, n).join(''), ko = expoOut(pr(t, 1.26, .16));
    g.save(); g.globalAlpha = 1 - ko; g.translate(960, y); g.scale(1 + ko * .25, 1 + ko * .25); g.translate(-960, -y);
    T(g, typed, x0, y - ko * 40, f(s), C.ink, { key: 'hook' });
    if (hits && n === 0 && hook) addHit(g, 'hook', x0, y - s * .9, full, s * 1.15, 1);
    if (t < 1.28 && Math.floor(t * 7) % 2 === 0) { g.fillStyle = AG(0, y - s, 0, y); g.fillRect(x0 + width(g, typed, f(s)) + 10, y - s * .78, Math.max(6, s * .07), s * .9); }
    g.restore();
    const z = t < 1.28 ? 0 : lerp(2.6, 1, expoOut(pr(t, 1.28, .22)));
    if (z > 0) { logo(g, 960, 500, 300, z * punch(t)); shock(t, 960, 500, 180); }
    tagline(t, 880);
    const kw = expoIn(pr(t, 1.5, T_B - 1.5));
    if (kw > 0) { const r = 60 + kw * 2300; g.fillStyle = AG(960 - r, 500 - r, 960 + r, 500 + r); g.beginPath(); g.arc(960, 500, r, 0, TAU); g.fill(); }
  }
  // ⑤ a phone spins in from off screen; its screen lights up with the logo on the blip
  function introPhone(t) {
    fill(C.bg); dotGrid(.06 * pr(t, 0, .5));
    const k = expoOut(pr(t, .1, 1.0)), lit = pr(t, 1.28, .12), pop = spring((t - 1.28) * 1.1);
    g.save(); g.globalCompositeOperation = GOP; glowAt(g, 960, 540, 900, .3 * lit * (1 - pr(t, 1.6, .3))); g.restore();
    phoneBody(() => {
      p.fillStyle = C.bg; p.fillRect(0, 0, 390, 844);
      if (lit > 0) { p.save(); p.globalCompositeOperation = GOP; glowAt(p, 195, 422, 300, .5 * lit); p.restore(); logo(p, 195, 410, 150, pop); T(p, cfg.appName || '', 195, 560, fitT(cfg.appName || '', z => D(cfg.appName || '', 900, z), 300, 40), C.ink, { align: 'center', a: pr(t, 1.45, .2) }); }
    });
    drawPhone(g, { x: lerp(2350, 960, k), y: lerp(1500, 540, k), s: .92, ry: lerp(-70, -8, k) + Math.sin(t * 2) * 2, rx: lerp(35, 6, k), rz: lerp(28, 2, k), sheen: lerp(-.4, 2.2, pr(t, .9, .9)) });
    shock(t, 960, 540, 300);
    T(g, X.tagline, 960, 1030, hasCJK(X.tagline) ? Z(600, 24) : U(500, 20), C.mut, { align: 'center', ls: 8, a: pr(t, 1.3, .3), key: 'tagline' });
    const kw = expoIn(pr(t, 1.5, T_B - 1.5));
    if (kw > 0) { const r = 80 + kw * 2300; g.fillStyle = AG(960 - r, 540 - r, 960 + r, 540 + r); g.beginPath(); g.arc(960, 540, r, 0, TAU); g.fill(); }
  }
  // =====================================================================
  // Four words, one per beat (beats 4 → 8)
  // =====================================================================
  function wordsCycle(t) {
    const k = cl(Math.floor((t - T_B) / B), 0, 3), u = t - (T_B + k * B), word = X.words[k]?.word || '', key = `words.${k}.word`;
    const fg = k === 0 ? C.onAcc : k === 2 ? C.bg : C.ink;
    if (k === 0) {
      fillAcc();
      const s = fit(g, word, z => D(word, 900, z), 1300, 560);
      g.save(); g.translate(960, 540); g.scale(1 + u * .1, 1 + u * .1); g.translate(-960, -540);
      rise(g, word, 960, 540 + s * .36, D(word, 900, s), C.onAcc, T_B, t, { align: 'center', stagger: .028, dur: .32, key });
      g.restore();
    } else if (k === 1) {
      fill(C.bg);
      const s = Math.min(208, fit(g, word, z => D(word, 900, z), 1400)), f = D(word, 900, s), rw = width(g, word + '  ', f) || 1;
      const row = (word + '  ').repeat(Math.ceil((W + rw * 7) / rw));
      for (let i = -2; i <= 2; i++) {
        const dir = i % 2 ? -1 : 1, x = -rw * 2.5 + dir * (expoOut(pr(u, 0, .42)) * 420 + u * 160) + (i * 137 % rw);
        const y = 540 + i * 226 + s * .36;
        if (i === 0) T(g, row, x, y, f, C.ink); else T(g, row, x, y, f, C.ink, { stroke: 1, lw: 2.5, a: .34 });
      }
      if (hits) addHit(g, key, 340, 540 - s * .6, 1240, s * 1.2, 1);
      g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = C.acc; const kb = expoOut(pr(u, .08, .3));
      g.fillRect(960 - 560 * kb, 540 - 118, 1120 * kb, 236); g.restore();
    } else if (k === 2) {
      fill(C.ink);
      const s = fit(g, word, z => D(word, 900, z), 1300, 560), z = lerp(3.2, 1, expoOut(pr(u, 0, .3)));
      g.save(); g.translate(960, 500); g.scale(z, z);
      T(g, word, 0, s * .36, D(word, 900, s), C.bg, { align: 'center', key });
      g.restore();
      g.fillStyle = C.acc; g.fillRect(310, 500 + s * .36 + 46, 1300 * expoOut(pr(u, .1, .32)), 30);
    } else {
      fill(C.bg);
      const kk = expoOut(pr(u, 0, .38)), s = fit(g, word, z => D(word, 900, z), 1480, 600), ls = lerp(-34, 8, kk);
      g.save(); g.translate(960, 540); g.scale(1, lerp(2.8, 1, kk));
      for (let j = 4; j >= 1; j--) T(g, word, 0, s * .36 - j * lerp(120, 30, kk), D(word, 900, s), C.acc, { align: 'center', ls, stroke: 1, lw: 2.5, a: .55 / j });
      const ww = width(g, word, D(word, 900, s), ls); T(g, word, 0, s * .36, D(word, 900, s), AG(-ww / 2, 0, ww / 2, 0), { align: 'center', ls, key });
      g.restore();
    }
    wordChrome(k, u, fg, 930, 'right');
  }
  function wordChrome(k, u, fg, subY, align) {
    const a = pr(u, .06, .12), sub = X.words[k]?.sub || '';
    T(g, `0${k + 1}`, 110, 190, U(700, 34), fg, { a });
    g.save(); g.globalAlpha = a; g.fillStyle = fg; g.fillRect(180, 176, 90 * expoOut(pr(u, .06, .3)), 3); g.restore();
    const fs = Math.min(46, fit(g, sub, z => Z(600, z), 1500));
    T(g, sub, align === 'right' ? 1810 : 960, subY, Z(600, fs), fg, { align, a, key: `words.${k}.sub` });
  }
  // ② each word slams into the centre; the earlier ones stack above and fade
  function wordsStack(t) {
    const k = cl(Math.floor((t - T_B) / B), 0, 3), u = t - (T_B + k * B);
    const fg = k === 0 ? C.onAcc : C.ink;
    if (k === 0) fillAcc(); else fill(C.bg);
    for (let j = 0; j < k; j++) {
      const w = X.words[j]?.word || '', lift = expoOut(pr(u, 0, .3)), y = 360 - (k - 1 - j) * 104 - lift * 30;
      T(g, w, 960, y, D(w, 900, Math.min(84, fit(g, w, z => D(w, 900, z), 1200))), j === 0 && k > 0 ? C.acc : C.ink, { align: 'center', a: .5 / (k - j) * (1 - .3 * lift) + .1 });
    }
    const word = X.words[k]?.word || '', s = fit(g, word, z => D(word, 900, z), 1400, 300);
    const z = lerp(1.7, 1, expoOut(pr(u, 0, .2))), sh = u < .2 ? Math.sin(u * 90) * (1 - u / .2) * 10 : 0;
    g.save(); g.translate(960 + sh, 600); g.scale(z, z);
    T(g, word, 0, s * .36, D(word, 900, s), k === 3 ? C.acc : fg, { align: 'center', a: pr(u, 0, .04), key: `words.${k}.word` });
    g.restore();
    g.save(); g.globalAlpha = pr(u, .05, .1); g.fillStyle = k === 0 ? C.onAcc : C.acc; const lw = 120 * expoOut(pr(u, .05, .25)); g.fillRect(960 - lw / 2, 600 + s * .36 + 40, lw, 6); g.restore();
    wordChrome(k, u, fg, 600 + s * .36 + 120, 'center');
  }

  // =====================================================================
  // Features, three phones (beats 8 → 20)
  // =====================================================================
  function chips(list, x, y, t0, t, tout, keyBase) {
    const items = (list || []).map((s, j) => [s, j]).filter(([s]) => s);
    let fs = 26; const total = () => items.reduce((s, [it]) => s + width(g, it, Z(600, fs)) + 48 + 14, -14);
    while (fs > 16 && total() > 800) fs -= 1;
    let cx = x;
    items.forEach(([s, j], i) => {
      const w = width(g, s, Z(600, fs)) + 48, k = spring(t - t0 - i * .07), a = pr(t, t0 + i * .07, .1) * (1 - pr(t, tout, .15));
      if (a > 0) { g.save(); g.globalAlpha = a; g.translate(cx + w / 2, y); g.scale(lerp(.6, 1, k), lerp(.6, 1, k)); rr(g, -w / 2, -28, w, 56, 28); g.strokeStyle = C.line; g.lineWidth = 2; g.stroke(); T(g, s, 0, fs * .35, Z(600, fs), C.ink, { align: 'center', key: `${keyBase}.${j}` }); g.restore(); }
      cx += w + 14;
    });
  }
  const FEAT = [{ t0: T_C, t1: T_C2, x: 150 }, { t0: T_C2, t1: T_C3, x: 990 }, { t0: T_C3, t1: T_D, x: 150 }];
  const bigName = () => { const n = (cfg.appName || '').toUpperCase(); return [n, D(n, 900, 1050)]; };
  const sheenAt = t => (t > T_C3 + .3 ? lerp(-.4, 2.2, pr(t, T_C3 + .4, 1.2)) : t > T_C2 + .3 ? lerp(-.4, 2.2, pr(t, T_C2 + .4, 1.2)) : lerp(-.4, 2.2, pr(t - T_C, .5, 1.3)));
  // ① one phone swinging side to side, copy on the other side
  function featuresSwing(t) {
    const c = t - T_C; fill(C.bg);
    const [bn, bf] = bigName(); T(g, bn, 40 - c * 90, 930, bf, C.ink, { stroke: 1, lw: 2, a: .07 });
    const en = expoOut(pr(c, 0, .95)), m1 = expoIO(pr(t, T_C2 - .05, .75)), m2 = expoIO(pr(t, T_C3 - .05, .75)), zo = expoIn(pr(t, T_D - .3, .3));
    const r1 = lerp(-62, -26, en) + Math.min(c, 1.9) * 3.5, r2 = 24 - (t - T_C2) * 3.5, r3 = -26 + (t - T_C3) * 3.5;
    const o = {
      x: lerp(lerp(1400, 540, m1), 1400, m2), y: lerp(1800, 548, en) - zo * 60, s: .97 * (1 + zo * .9),
      ry: lerp(lerp(r1, r2, m1), r3, m2) * (1 - zo),
      rx: lerp(30, 7, en) * (1 - zo), rz: lerp(lerp(lerp(12, 3.5, en), -3.5, m1), 3.5, m2) * (1 - zo), sheen: sheenAt(t),
    };
    g.save(); g.globalCompositeOperation = GOP; glowAt(g, o.x, o.y + 40, 820, .2 * en); g.restore();
    const sl1 = expoIO(pr(t, T_C2 - .08, .5)), sl2 = expoIO(pr(t, T_C3 - .08, .5)), at = sl1 + sl2, qs = [t - T_C, t - T_C2 - .2, t - T_C3 - .2];
    phoneBody(() => { for (let i = 0; i < 3; i++) { const off = (i - at) * 390; if (off <= -390 || off >= 390) continue; p.save(); p.translate(off, 0); p.globalAlpha = 1 - cl(-off / 390) * .6; screen(i, qs[i]); p.restore(); } });
    drawPhone(g, o);
    sideCopy(t, ft => ft.x);
  }
  // the tag, two-line title, sub and chips beside the phone
  function sideCopy(t, xOf) {
    FEAT.forEach((ft, i) => {
      const cp = X.features[i]; if (!cp) return;
      if (t < ft.t0 - .05 || t > ft.t1 + .1) return;
      const q = t - ft.t0, oo = ft.t1 - (i === 2 ? .28 : .22), a = 1 - pr(t, oo, .16), x = xOf(ft), d = i === 0 ? .32 : .3, kb = `features.${i}`;
      const ff = z => D(cp.l1 + cp.l2, 700, z);
      const longer = width(g, cp.l1, ff(100)) > width(g, cp.l2, ff(100)) ? cp.l1 : cp.l2;
      const s = Math.min(fit(g, longer, ff, 800), 124);
      g.save(); g.globalAlpha = pr(q, .3, .2) * a; g.fillStyle = C.acc; g.beginPath(); g.arc(x + 9, 318, 9, 0, TAU); g.fill(); g.restore();
      T(g, cp.tag, x + 34, 328, P(600, Math.min(26, fit(g, cp.tag, z => P(600, z), 740, 26))), C.acc, { ls: 5, a: pr(q, .3, .2) * a, key: `${kb}.tag` });
      rise(g, cp.l1, x, 470, ff(s), C.ink, ft.t0 + d, t, { out: oo, key: `${kb}.l1` });
      rise(g, cp.l2, x, 470 + s * 1.12, ff(s), AG(x, 0, x + width(g, cp.l2, ff(s)), 0), ft.t0 + d + .1, t, { out: oo + .04, key: `${kb}.l2` });
      T(g, cp.sub, x, 720, Z(500, Math.min(36, fit(g, cp.sub, z => Z(500, z), 800))), C.mut, { a: pr(q, .72, .3) * a, key: `${kb}.sub` });
      chips(cp.chips, x, 810, ft.t0 + .92, t, oo, `${kb}.chips`);
    });
  }

  // ③ a close-up: one big phone, long screenshots scroll slowly, copy on the left
  function featuresClose(t) {
    const c = t - T_C; fill(C.bg);
    const [bn, bf] = bigName(); T(g, bn, 40 - c * 90, 930, bf, C.ink, { stroke: 1, lw: 2, a: .06 });
    const en = expoOut(pr(c, 0, .95)), zo = expoIn(pr(t, T_D - .3, .3));
    const o = { x: 1360, y: lerp(1900, 590, en) - zo * 60, s: 1.32 * (1 + zo * .5), ry: (lerp(-40, -14, en) + Math.sin(c * 1.4) * 2.5) * (1 - zo), rx: lerp(24, 5, en) * (1 - zo), rz: lerp(10, 2, en) * (1 - zo), sheen: sheenAt(t) };
    g.save(); g.globalCompositeOperation = GOP; glowAt(g, o.x, o.y, 900, .22 * en); g.restore();
    const sl1 = expoIO(pr(t, T_C2 - .1, .45)), sl2 = expoIO(pr(t, T_C3 - .1, .45)), at = sl1 + sl2, starts = [T_C, T_C2, T_C3], ends = [T_C2, T_C3, T_D];
    phoneBody(() => {
      for (let i = 0; i < 3; i++) {
        const off = (i - at) * 844; if (off <= -844 || off >= 844) continue;
        const img = screenImg(i), s2 = 390 / img.width, ih = img.height * s2, q = pr(t, starts[i] + .3, ends[i] - starts[i] - .2);
        p.save(); p.translate(0, off);
        if (ih > 860) p.drawImage(img, 0, -(ih - 844) * smoothK(q), 390, ih);
        else cover(p, img, 0, 0, 390, 844, lerp(1.18, 1.02, smoothK(q)));
        p.restore();
      }
    });
    drawPhone(g, o);
    sideCopy(t, () => 150);
  }
  // ② three phones side by side; the one being talked about steps forward
  function featuresTrio(t) {
    const c = t - T_C; fill(C.bg);
    const [bn, bf] = bigName(); T(g, bn, 40 - c * 90, 930, bf, C.ink, { stroke: 1, lw: 2, a: .05 });
    const act = expoIO(pr(t, T_C2 - .1, .6)) + expoIO(pr(t, T_C3 - .1, .6)), zo = expoIn(pr(t, T_D - .3, .3));
    const xs = [470, 960, 1450], wts = [0, 1, 2].map(i => cl(1 - Math.abs(act - i)));
    g.save(); g.globalCompositeOperation = GOP; glowAt(g, xs[0] + (act / 2) * 980, 760, 700, .2 * expoOut(pr(c, 0, .8))); g.restore();
    [0, 1, 2].sort((a, b) => wts[a] - wts[b]).forEach(i => {
      const w = wts[i], ent = expoOut(pr(c, .02 + i * .09, .9));
      phoneBody(() => screen(i, t - [T_C, T_C2, T_C3][i] + .2));
      const o = { x: xs[i], y: lerp(1750, 720 - w * 24, ent) - zo * 40, s: lerp(.6, .8, w) * (1 + zo * .5 * w), ry: (i - act) * -16 * (1 - zo), rx: lerp(28, 6, ent) * (1 - zo), rz: (i - 1) * 2.5 * (1 - zo) * (1 - w), sheen: w > .5 ? sheenAt(t) : -1 };
      g.save(); g.globalAlpha = lerp(.42, 1, w) * (1 - zo * (1 - w)); drawPhone(g, o); g.restore();
    });
    FEAT.forEach((ft, i) => {
      const cp = X.features[i]; if (!cp) return;
      if (t < ft.t0 - .05 || t > ft.t1 + .1) return;
      const q = t - ft.t0, oo = ft.t1 - (i === 2 ? .28 : .22), a = 1 - pr(t, oo, .16), d = i === 0 ? .32 : .3, kb = `features.${i}`;
      const head = cp.l1 + ' ' + cp.l2, ff = z => D(head, 700, z), s = Math.min(fit(g, head, ff, 1600), 104);
      const w1 = width(g, cp.l1, ff(s)) + s * .32, x0 = 960 - (w1 + width(g, cp.l2, ff(s))) / 2;
      const tf = P(600, 24), tw = width(g, cp.tag, tf, 5);
      g.save(); g.globalAlpha = pr(q, .3, .2) * a; g.fillStyle = C.acc; g.beginPath(); g.arc(960 - tw / 2 - 22, 118, 8, 0, TAU); g.fill(); g.restore();
      T(g, cp.tag, 960 + 4, 126, tf, C.acc, { ls: 5, align: 'center', a: pr(q, .3, .2) * a, key: `${kb}.tag` });
      rise(g, cp.l1, x0, 244, ff(s), C.ink, ft.t0 + d, t, { out: oo, key: `${kb}.l1` });
      rise(g, cp.l2, x0 + w1, 244, ff(s), AG(x0 + w1, 0, x0 + w1 + width(g, cp.l2, ff(s)), 0), ft.t0 + d + .1, t, { out: oo + .04, key: `${kb}.l2` });
      T(g, cp.sub, 960, 306, Z(500, Math.min(30, fit(g, cp.sub, z => Z(500, z), 1400))), C.mut, { align: 'center', a: pr(q, .6, .3) * a, key: `${kb}.sub` });
    });
  }

  // =====================================================================
  // Data (beats 20 → 28)
  // =====================================================================
  const CURVE = [0, .1, .08, .24, .36, .32, .52, .56, .68, .72, .88, 1];
  // Card kinds. Each draws into a w×h card at the origin; l = seconds since the card arrived; k = key prefix.
  const KINDS = {
    line(w, h, l, cd, k) {
      const kk = cubicOut(pr(l, .15, 1.5)), v = countUp(cd.value, kk), f = fitT(cd.value, z => D(cd.value, 700, z), w > 600 ? 260 : 200, 86);
      T(g, v, 36, 150, f, C.acc, { key: `${k}.value` }); T(g, cd.unit, 46 + width(g, v, f), 150, Z(500, 30), C.mut, { key: `${k}.unit` });
      const x0 = w > 600 ? 330 : 36, x1 = w - 60, y0 = w > 600 ? 90 : 190, y1 = h - 60, px = i => lerp(x0, x1, i / 11), py = v => lerp(y1, y0, v);
      g.save(); g.strokeStyle = C.line; g.lineWidth = 1; g.setLineDash([4, 8]); for (let i = 0; i < 4; i++) { const y = lerp(y0, y1, i / 3); g.beginPath(); g.moveTo(x0, y); g.lineTo(x1, y); g.stroke(); } g.restore();
      const n = kk * 11, pts = []; for (let i = 0; i <= Math.floor(n); i++) pts.push([px(i), py(CURVE[i])]);
      if (n < 11) { const i = Math.floor(n), fr = n - i; pts.push([px(i + fr), py(lerp(CURVE[i], CURVE[i + 1], fr))]); }
      if (pts.length > 1) {
        const gr = g.createLinearGradient(0, y0, 0, y1); gr.addColorStop(0, C.accA(.32)); gr.addColorStop(1, C.accA(0));
        g.beginPath(); pts.forEach((q, i) => (i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]))); g.lineTo(pts.at(-1)[0], y1); g.lineTo(x0, y1); g.closePath(); g.fillStyle = gr; g.fill();
        g.beginPath(); pts.forEach((q, i) => (i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]))); g.strokeStyle = C.acc; g.lineWidth = 5; g.lineJoin = 'round'; g.lineCap = 'round'; g.stroke();
        const e = pts.at(-1), pu = (l * 1.6) % 1; g.fillStyle = C.ink; g.beginPath(); g.arc(e[0], e[1], 9, 0, TAU); g.fill();
        g.save(); g.globalAlpha = (1 - pu) * .7; g.strokeStyle = C.acc; g.lineWidth = 3; g.beginPath(); g.arc(e[0], e[1], 9 + pu * 34, 0, TAU); g.stroke(); g.restore();
      }
      if (w > 600) T(g, cd.caption, 36, h - 44, fitT(cd.caption, z => Z(500, z), 270, 24), C.sub, { a: pr(l, .6, .4), key: `${k}.caption` });
    },
    ring(w, h, l, cd, k) {
      const kk = cubicOut(pr(l, .15, 1.1)), cx = w / 2, cy = 196, n = Math.min(3, Math.floor(kk * 3 + .001));
      for (let i = 0; i < 3; i++) { const a0 = -Math.PI / 2 + i * TAU / 3 + .1, a1 = a0 + TAU / 3 - .2, f = cl(kk * 3 - i); g.save(); g.lineWidth = 30; g.lineCap = 'round'; g.strokeStyle = C.surf2; g.beginPath(); g.arc(cx, cy, 96, a0, a1); g.stroke(); if (f > 0) { g.strokeStyle = C.acc; g.beginPath(); g.arc(cx, cy, 96, a0, lerp(a0, a1, f)); g.stroke(); } g.restore(); }
      T(g, `${n}/3`, cx, cy + 16, U(700, 46), C.ink, { align: 'center' });
      T(g, cd.caption, 36, h - 42, fitT(cd.caption, z => Z(500, z), 200, 22), C.mut, { key: `${k}.caption` }); T(g, cd.value, w - 36, h - 40, fitT(cd.value, z => D(cd.value, 700, z), 150, 30), C.ink, { align: 'right', key: `${k}.value` });
    },
    big(w, h, l, cd, k) {
      const kk = cubicOut(pr(l, .15, 1.2)), v = countUp(cd.value, kk, .83), f = fitT(cd.value + cd.unit, z => D(cd.value, 700, z), 300, 100);
      T(g, v, 36, 196, f, C.ink, { key: `${k}.value` }); T(g, cd.unit, 46 + width(g, v, f), 196, D(cd.unit, 500, sizeOf(f) * .4), C.acc, { key: `${k}.unit` });
      T(g, cd.caption, 36, 252, fitT(cd.caption, z => Z(500, z), 350, 26), C.mut, { key: `${k}.caption` });
      const kp = spring(l - 1.0), bw = Math.max(104, width(g, cd.badge, U(900, 24), 2) + 44);
      if (kp > 0 && cd.badge) { g.save(); g.translate(36 + bw / 2, 318); g.scale(kp, kp); rr(g, -bw / 2, -24, bw, 48, 24); g.fillStyle = C.acc; g.fill(); T(g, cd.badge, 0, 10, D(cd.badge, 900, 24), C.onAcc, { align: 'center', ls: 2, key: `${k}.badge` }); g.restore(); }
      T(g, cd.delta, w - 36, 330, D(cd.delta, 700, 26), C.ink, { align: 'right', a: pr(l, 1.0, .2), key: `${k}.delta` });
    },
    bars(w, h, l, cd, k) {
      const vals = [.7, 0, .85, .55, 1, 0, .4], f = fitT(cd.value, z => D(cd.value, 700, z), 160, 86);
      T(g, cd.value, 36, 160, f, C.ink, { a: pr(l, .1, .2), key: `${k}.value` }); T(g, cd.unit, 46 + width(g, cd.value, f), 160, Z(500, hasCJK(cd.unit) ? 30 : 24), C.mut, { a: pr(l, .1, .2), key: `${k}.unit` });
      const days = L('一二三四五六日', 'MTWTFSS'), step = (w - 72) / 7;
      vals.forEach((v, i) => { const x = 40 + i * step, bh = Math.max(8, 150 * v * spring(l - .2 - i * .06)); rr(g, x, h - 78 - bh, 34, bh, 10); g.fillStyle = i === 4 ? C.acc : v ? C.ink : C.surf2; g.fill(); T(g, days[i], x + 17, h - 38, Z(500, 20), i === 4 ? C.acc : C.sub, { align: 'center' }); });
    },
    avatars(w, h, l, cd, k) {
      const f = fitT(cd.line1.length > cd.line2.length ? cd.line1 : cd.line2, z => Z(600, z), 350, 62);
      T(g, cd.line1, 36, 150, f, C.ink, { a: pr(l, .1, .2), key: `${k}.line1` }); T(g, cd.line2, 36, 224, f, C.acc, { a: pr(l, .2, .2), key: `${k}.line2` });
      ['A', 'K', 'M', 'J', cd.value || '+12'].forEach((s, i) => { const kk = spring(l - .3 - i * .09); if (kk <= 0) return; const x = 74 + i * 62, y = h - 92; g.save(); g.translate(x, y); g.scale(kk, kk); g.fillStyle = C.surf; g.beginPath(); g.arc(0, 0, 46, 0, TAU); g.fill(); g.fillStyle = i === 0 ? C.acc : i === 4 ? C.line : C.surf2; g.beginPath(); g.arc(0, 0, 40, 0, TAU); g.fill(); T(g, s, 0, i === 4 ? 8 : 12, U(700, i === 4 ? Math.min(22, fit(g, s, z => U(700, z), 60)) : 32), i === 0 ? C.onAcc : C.ink, { align: 'center', key: i === 4 ? `${k}.value` : null }); g.restore(); });
    },
    heat(w, h, l, cd, k) {
      const kk = cubicOut(pr(l, .15, 1.3)), v = countUp(cd.value, kk), f = fitT(cd.value, z => D(cd.value, 700, z), 260, 110);
      T(g, v, 36, 190, f, C.ink, { key: `${k}.value` }); T(g, cd.unit, 50 + width(g, v, f), 190, Z(500, hasCJK(cd.unit) ? 40 : 26), C.mut, { key: `${k}.unit` });
      T(g, cd.caption, 36, h - 44, fitT(cd.caption, z => Z(500, z), 300, 24), C.sub, { a: pr(l, .6, .4), key: `${k}.caption` });
      const r = rnd(7), cols = 12, rows = 6, s = 34, gp = 9, x0 = w - 40 - cols * (s + gp) + gp, y0 = 86;
      for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) { const v2 = r(), on = spring(l - .2 - (i + j * .6) * .045); rr(g, x0 + i * (s + gp), y0 + j * (s + gp), s, s, 9); g.fillStyle = C.surf2; g.fill(); if (on > 0 && v2 > .22) { g.save(); g.globalAlpha = cl(on) * (v2 > .7 ? 1 : v2 > .45 ? .6 : .28); g.fillStyle = C.acc; g.fill(); g.restore(); } }
    },
    progress(w, h, l, cd, k) {
      const target = cl(numOf(cd.value, 72) / 100), kk = cubicOut(pr(l, .2, 1.2)), v = countUp(cd.value, kk);
      const f = fitT(cd.value, z => D(cd.value, 700, z), w - 80, 96);
      T(g, v, 36, 172, f, C.ink, { key: `${k}.value` });
      T(g, cd.caption, 36, 226, fitT(cd.caption, z => Z(500, z), w - 80, 26), C.mut, { key: `${k}.caption` });
      rr(g, 36, 270, w - 72, 22, 11); g.fillStyle = C.surf2; g.fill();
      if (kk > 0) { rr(g, 36, 270, Math.max(22, (w - 72) * target * kk), 22, 11); g.fillStyle = C.acc; g.fill(); }
      for (let i = 1; i < 4; i++) { g.fillStyle = C.surf; g.fillRect(36 + (w - 72) * i / 4 - 1.5, 270, 3, 22); }
      T(g, cd.delta, w - 36, h - 42, fitT(cd.delta, z => Z(600, z), w - 80, 24), C.acc, { align: 'right', a: pr(l, .9, .3), key: `${k}.delta` });
    },
    list(w, h, l, cd, k) {
      const tall = h > 500, rows = [1, 2, 3, 4, 5].slice(0, tall ? 5 : 3).map(i => [cd[`i${i}`], cd[`v${i}`], i]).filter(r => r[0]);
      const rh = Math.min(tall ? 118 : 999, (h - 110 - (tall ? 80 : 0)) / Math.max(3, rows.length));
      rows.forEach(([name, val, i], j) => {
        const st = tall ? .09 : .14, y = 92 + j * rh, kk = spring(l - .15 - j * st), a = pr(l, .15 + j * st, .1); if (a <= 0) return;
        g.save(); g.globalAlpha *= a; g.translate((1 - cl(kk)) * 60, 0);
        if (j) { g.fillStyle = C.line; g.fillRect(36, y - 4, w - 72, 1); }
        const ck = spring(l - (tall ? .5 : .7) - j * (tall ? .14 : .18)); g.strokeStyle = C.line; g.lineWidth = 2; g.beginPath(); g.arc(58, y + rh / 2, 18, 0, TAU); g.stroke();
        if (ck > 0 && (!tall || j < 3)) { g.save(); g.translate(58, y + rh / 2); g.scale(ck, ck); g.fillStyle = C.acc; g.beginPath(); g.arc(0, 0, 19, 0, TAU); g.fill(); g.strokeStyle = C.onAcc; g.lineWidth = 3.5; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(-8, 0); g.lineTo(-2, 6); g.lineTo(9, -6); g.stroke(); g.restore(); }
        T(g, name, 96, y + rh / 2 + 10, fitT(name, z => Z(600, z), w - (tall ? 200 : 340), 30), C.ink, { key: `${k}.i${i}` });
        T(g, val, w - 36, y + rh / 2 + 10, D(val || '', 700, tall ? 24 : 28), C.mut, { align: 'right', key: `${k}.v${i}` });
        g.restore();
      });
      if (tall) T(g, cd.caption, 36, h - 44, fitT(cd.caption, z => Z(600, z), w - 72, 26), C.acc, { a: pr(l, 1.4, .3), key: `${k}.caption` });
    },
    stars(w, h, l, cd, k) {
      const kk = cubicOut(pr(l, .15, 1.2)), target = cl(numOf(cd.value, 4.8), 0, 5), v = countUp(cd.value, kk, .6);
      T(g, v, 36, 196, fitT(cd.value, z => D(cd.value, 700, z), 260, 110), C.ink, { key: `${k}.value` });
      for (let i = 0; i < 5; i++) star(g, 58 + i * 64, 262, 26, cl(target * kk - i), C.acc, C.surf2);
      T(g, cd.caption, 36, h - 42, fitT(cd.caption, z => Z(500, z), w - 80, 24), C.mut, { a: pr(l, .6, .3), key: `${k}.caption` });
    },
    donut(w, h, l, cd, k) {
      const tall = h > 500, kk = cubicOut(pr(l, .1, tall ? .9 : 1.2)), parts = [.42, .26, .18, .14], cx = w / 2, cy = tall ? 270 : 196, r = tall ? 140 : 104, cols = [C.acc, C.accMix(.35), C.accMix(.6), C.surf2];
      let a0 = -Math.PI / 2;
      parts.forEach((f, i) => { const a1 = a0 + TAU * f * kk; g.save(); g.lineWidth = tall ? 46 : 34; g.strokeStyle = cols[i]; g.beginPath(); g.arc(cx, cy, r, a0, Math.max(a0, a1 - .04)); g.stroke(); g.restore(); a0 += TAU * f * kk; });
      T(g, countUp(cd.value, kk), cx, cy + 14, fitT(cd.value, z => D(cd.value, 700, z), tall ? 200 : 150, tall ? 52 : 40), C.ink, { align: 'center', key: `${k}.value` });
      if (tall) parts.forEach((f, i) => {
        const y = 498 + i * 62, a = pr(l, .45 + i * .09, .2); if (a <= 0) return;
        g.save(); g.globalAlpha *= a; g.fillStyle = cols[i]; g.beginPath(); g.arc(50, y - 8, 10, 0, TAU); g.fill(); g.restore();
        T(g, cd[`i${i + 1}`], 74, y, fitT(cd[`i${i + 1}`] || '', z => Z(600, z), w - 200, 26), C.ink, { a, key: `${k}.i${i + 1}` });
        T(g, `${Math.round(f * 100)}%`, w - 36, y, U(700, 24), C.mut, { align: 'right', a });
      });
      T(g, cd.caption, 36, h - 42, fitT(cd.caption, z => Z(500, z), w - 80, 22), C.mut, { a: pr(l, .6, .3), key: `${k}.caption` });
    },
    hero(w, h, l, cd, k) {
      const kk = cubicOut(pr(l, .2, 1.5)), v = countUp(cd.value, kk), f = fitT(cd.value, z => D(cd.value, 800, z), w * .6, 230);
      T(g, v, 44, 300, f, C.ink, { key: `${k}.value` });
      T(g, cd.unit, 60 + width(g, v, f), 300, D(cd.unit, 600, Math.round(sizeOf(f) * .3)), C.acc, { key: `${k}.unit` });
      T(g, cd.delta, w - 44, 120, D(cd.delta, 700, 44), C.acc, { align: 'right', a: pr(l, .9, .2), key: `${k}.delta` });
      T(g, cd.caption, 48, 372, fitT(cd.caption, z => Z(500, z), w - 96, 32), C.mut, { a: pr(l, .5, .3), key: `${k}.caption` });
      const kp = spring(l - 1.0), bw = Math.max(120, width(g, cd.badge, U(900, 26), 2) + 50);
      if (kp > 0 && cd.badge) { g.save(); g.translate(48 + bw / 2, 436); g.scale(kp, kp); rr(g, -bw / 2, -27, bw, 54, 27); g.fillStyle = C.acc; g.fill(); T(g, cd.badge, 0, 10, D(cd.badge, 900, 26), C.onAcc, { align: 'center', ls: 2, key: `${k}.badge` }); g.restore(); }
      // twelve bars rising under a trend line
      const x0 = 48, x1 = w - 48, yb = h - 56, yt = 520, n = 12, bwid = (x1 - x0) / n - 14;
      for (let i = 0; i < n; i++) {
        const v2 = .25 + CURVE[i] * .75, bh = (yb - yt) * v2 * spring(l - .3 - i * .05), x = x0 + i * (bwid + 14);
        if (bh <= 0) continue; rr(g, x, yb - bh, bwid, bh, 10); g.fillStyle = i === n - 1 ? C.acc : C.surf2; g.fill();
      }
      const kl = cubicOut(pr(l, .6, 1.2)); if (kl > 0) {
        g.save(); g.beginPath(); for (let i = 0; i <= Math.floor(kl * 11); i++) { const x = x0 + i * (bwid + 14) + bwid / 2, y = yb - (yb - yt) * (.25 + CURVE[i] * .75) - 24; i ? g.lineTo(x, y) : g.moveTo(x, y); }
        g.strokeStyle = C.acc; g.lineWidth = 5; g.lineJoin = 'round'; g.lineCap = 'round'; g.stroke(); g.restore();
      }
    },
    steps(w, h, l, cd, k) {
      const items = [1, 2, 3, 4].map(i => cd[`i${i}`] || '');
      const x0 = 80, x1 = w - 80, y = 210, kk = cubicOut(pr(l, .3, 1.6)), at = kk * 3;
      g.fillStyle = C.surf2; rr(g, x0, y - 5, x1 - x0, 10, 5); g.fill();
      g.fillStyle = C.acc; rr(g, x0, y - 5, Math.max(10, (x1 - x0) * at / 3), 10, 5); g.fill();
      items.forEach((s, i) => {
        const x = lerp(x0, x1, i / 3), on = at >= i - .01;
        g.save(); g.translate(x, y); 
        g.fillStyle = on ? C.acc : C.surf2; g.beginPath(); g.arc(0, 0, 24, 0, TAU); g.fill();
        if (on) { g.strokeStyle = C.onAcc; g.lineWidth = 3.5; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(-9, 0); g.lineTo(-3, 6); g.lineTo(9, -7); g.stroke(); }
        g.restore();
        T(g, s, x, y + 70, fitT(s, z => Z(600, z), 180, 26), on ? C.ink : C.sub, { align: 'center', key: `${k}.i${i + 1}` });
      });
      const tx = lerp(x0, x1, at / 3); g.save(); g.globalCompositeOperation = GOP; glowAt(g, tx, y, 90, .3); g.restore();
      T(g, cd.caption, 36, h - 44, fitT(cd.caption, z => Z(500, z), w - 80, 24), C.sub, { a: pr(l, .6, .4), key: `${k}.caption` });
    },

    chat(w, h, l, cd, k) {
      const f = Z(500, 24), lh = 34, maxW = w - 150;
      let y = 96;
      [1, 2, 3, 4].forEach((n, j) => {
        const text = cd[`i${n}`]; if (!text || y > h - 120) return;
        const user = n % 2 === 1, t0 = .1 + j * .34, a = pr(l, t0, .12); if (a <= 0) return;
        const typed = user ? text : [...text].slice(0, Math.floor(cl((l - t0 - .12) / .5) * [...text].length)).join('');
        const lines = wrap(g, text, f, maxW, 4), bh = lines.length * lh + 26;
        const bw = Math.min(maxW, Math.max(...lines.map(ln => width(g, ln, f)))) + 40, x = user ? w - 36 - bw : 36;
        if (!user && l < t0 + .14) { // typing dots
          g.save(); g.globalAlpha *= a; rr(g, x, y, 96, 52, 26); g.fillStyle = C.surf2; g.fill();
          for (let d = 0; d < 3; d++) { g.fillStyle = C.sub; g.globalAlpha = a * (.4 + .6 * Math.abs(Math.sin(l * 10 + d))); g.beginPath(); g.arc(x + 28 + d * 20, y + 26, 5, 0, TAU); g.fill(); }
          g.restore(); y += 70; return;
        }
        g.save(); g.globalAlpha *= a; g.translate(0, (1 - expoOut(pr(l, t0, .25))) * 24);
        rr(g, x, y, bw, bh, 22); g.fillStyle = user ? C.acc : C.surf2; g.fill();
        const shown = wrap(g, typed, f, maxW, 4);
        shown.forEach((ln, i) => T(g, ln, x + 20, y + 40 + i * lh, f, user ? C.onAcc : C.ink, { key: `${k}.i${n}` }));
        g.restore(); y += bh + 18;
      });
      T(g, cd.caption, 36, h - 44, fitT(cd.caption, z => Z(600, z), w - 72, 24), C.acc, { a: pr(l, 1.6, .3), key: `${k}.caption` });
    },
    quiz(w, h, l, cd, k) {
      const qf = Z(700, Math.min(44, fit(g, cd.line1, z => Z(700, z), (w - 96) * 1.6))), ql = wrap(g, cd.line1, qf, w - 96, 2);
      ql.forEach((ln, i) => T(g, ln, 48, 150 + i * sizeOf(qf) * 1.3, qf, C.ink, { a: pr(l, .05, .2), key: `${k}.line1` }));
      const ans = cl(Math.round(numOf(cd.value, 2)), 1, 4), reveal = pr(l, 1.05, .15), y0 = 150 + ql.length * sizeOf(qf) * 1.3 + 30, oh = Math.min(104, (h - y0 - 110) / 4 - 16);
      [1, 2, 3, 4].forEach((n, j) => {
        const y = y0 + j * (oh + 16), kk = spring(l - .25 - j * .1), a = pr(l, .25 + j * .1, .1); if (a <= 0) return;
        const right = n === ans, on = right && reveal > 0;
        g.save(); g.globalAlpha *= a * (reveal > 0 && !right ? 1 - .5 * reveal : 1); g.translate((1 - cl(kk)) * 50, 0);
        rr(g, 48, y, w - 96, oh, oh / 2); g.fillStyle = on ? C.acc : C.surf2; g.fill();
        if (!on) { g.strokeStyle = C.line; g.lineWidth = 1.5; g.stroke(); }
        g.fillStyle = on ? C.onAcc : C.surf; g.beginPath(); g.arc(48 + oh / 2, y + oh / 2, oh * .3, 0, TAU); g.fill();
        T(g, 'ABCD'[j], 48 + oh / 2, y + oh / 2 + 9, U(700, 24), on ? C.acc : C.mut, { align: 'center' });
        T(g, cd[`i${n}`], 48 + oh + 10, y + oh / 2 + 11, fitT(cd[`i${n}`] || '', z => Z(600, z), w - 260 - oh, 30), on ? C.onAcc : C.ink, { key: `${k}.i${n}` });
        if (on) { const ck = spring(l - 1.1); g.save(); g.translate(w - 96, y + oh / 2); g.scale(ck, ck); g.strokeStyle = C.onAcc; g.lineWidth = 6; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(-14, 0); g.lineTo(-4, 10); g.lineTo(16, -12); g.stroke(); g.restore(); }
        g.restore();
      });
      if (reveal > 0) { g.save(); g.globalCompositeOperation = GOP; glowAt(g, w / 2, y0 + (ans - 1) * (oh + 16) + oh / 2, 420, .25 * (1 - pr(l, 1.1, .8))); g.restore(); }
      T(g, cd.caption, 48, h - 48, fitT(cd.caption, z => Z(600, z), w - 96, 26), C.mut, { a: pr(l, 1.3, .3), key: `${k}.caption` });
    },
    feed(w, h, l, cd, k) {
      const off = l * 70, ph = 330;
      g.save(); rr(g, 0, 80, w, h - 80, 0); g.clip();
      [1, 2, 3].forEach((n, j) => {
        const y = 96 + j * (ph + 20) - off, a = pr(l, .05 + j * .15, .15); if (a <= 0 || y > h || y + ph < 80) return;
        g.save(); g.globalAlpha *= a;
        rr(g, 24, y, w - 48, ph, 26); g.fillStyle = C.surf2; g.fill();
        g.fillStyle = j === 0 ? C.acc : C.line; g.beginPath(); g.arc(64, y + 44, 22, 0, TAU); g.fill();
        T(g, cd[`v${n}`], 98, y + 52, Z(700, 22), C.ink, { key: `${k}.v${n}` });
        T(g, cd[`i${n}`], 44, y + 106, fitT(cd[`i${n}`] || '', z => Z(500, z), w - 88, 24), C.ink, { key: `${k}.i${n}` });
        const gr = g.createLinearGradient(0, y + 130, 0, y + 260); gr.addColorStop(0, C.accA(.55)); gr.addColorStop(1, C.accA(.15));
        rr(g, 44, y + 128, w - 88, 140, 16); g.fillStyle = gr; g.fill();
        const likes = j === 0 ? countUp(cd.value || '128', cubicOut(pr(l, .4, 1.2)), .4) : String(36 + j * 17), hp = spring(l - .5 - j * .15);
        g.save(); g.translate(58, y + 302); g.scale(.6 + .4 * cl(hp), .6 + .4 * cl(hp)); g.fillStyle = C.acc; g.beginPath(); g.moveTo(0, 8); g.bezierCurveTo(-18, -4, -12, -18, 0, -8); g.bezierCurveTo(12, -18, 18, -4, 0, 8); g.fill(); g.restore();
        T(g, likes, 82, y + 310, U(700, 22), C.ink, { key: j === 0 ? `${k}.value` : null });
        g.restore();
      });
      g.restore();
    },
    map(w, h, l, cd, k) {
      g.save(); rr(g, 24, 80, w - 48, h - 104, 24); g.clip();
      g.fillStyle = C.surf2; g.fillRect(24, 80, w - 48, h - 104);
      g.strokeStyle = C.line; g.lineWidth = 1; for (let x = 24; x < w; x += 56) { g.beginPath(); g.moveTo(x, 80); g.lineTo(x, h); g.stroke(); } for (let y = 80; y < h; y += 56) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
      g.fillStyle = C.accA(.08); [[.2, .35, 120], [.72, .7, 160], [.55, .25, 90]].forEach(([fx, fy, r]) => { g.beginPath(); g.arc(w * fx, 80 + (h - 104) * fy, r, 0, TAU); g.fill(); });
      g.restore();
      const P = [[.16, .78], [.36, .4], [.64, .62], [.84, .26]].map(([fx, fy]) => [24 + (w - 48) * fx, 80 + (h - 104) * fy]);
      const kk = cubicOut(pr(l, .3, 1.5)), segs = 3, at = kk * segs;
      g.save(); g.strokeStyle = C.acc; g.lineWidth = 7; g.lineCap = 'round'; g.setLineDash([2, 16]); g.beginPath(); g.moveTo(...P[0]);
      for (let i = 0; i < segs; i++) { const f = cl(at - i); if (f <= 0) break; const [ax, ay] = P[i], [bx, by] = P[i + 1], mx = (ax + bx) / 2, my = Math.min(ay, by) - 80; const q = (t2) => [(1 - t2) * (1 - t2) * ax + 2 * (1 - t2) * t2 * mx + t2 * t2 * bx, (1 - t2) * (1 - t2) * ay + 2 * (1 - t2) * t2 * my + t2 * t2 * by]; for (let s2 = 1; s2 <= 24; s2++) g.lineTo(...q(f * s2 / 24)); }
      g.stroke(); g.restore();
      P.forEach(([x, y], i) => {
        const pop = spring((l - .3 - (i ? (i / segs) * 1.5 * .8 : 0)) * 1.2); if (pop <= 0) return;
        g.save(); g.translate(x, y); g.scale(pop, pop);
        g.fillStyle = i === 3 ? C.acc : C.ink; g.beginPath(); g.arc(0, -26, 20, Math.PI * .85, Math.PI * .15); g.lineTo(0, 0); g.closePath(); g.fill();
        g.fillStyle = i === 3 ? C.onAcc : C.bg; g.beginPath(); g.arc(0, -26, 8, 0, TAU); g.fill(); g.restore();
        const lab = cd[`i${i + 1}`]; if (lab) { const lf = Z(700, 24), lw = width(g, lab, lf) + 28; g.save(); g.globalAlpha *= cl(pop); rr(g, x - lw / 2, y + 10, lw, 40, 20); g.fillStyle = C.surf; g.fill(); g.strokeStyle = C.line; g.lineWidth = 1; g.stroke(); T(g, lab, x, y + 38, lf, C.ink, { align: 'center', key: `${k}.i${i + 1}` }); g.restore(); }
      });
      T(g, cd.value, w - 44, 60, D(cd.value || '', 700, 30), C.acc, { align: 'right', a: pr(l, .4, .3), key: `${k}.value` });
      if (cd.caption) { const cf = Z(600, 24), cw = width(g, cd.caption, cf) + 36; g.save(); g.globalAlpha *= pr(l, 1.5, .3); rr(g, 48, h - 92, cw, 48, 24); g.fillStyle = C.surf; g.fill(); g.restore(); T(g, cd.caption, 66, h - 60, cf, C.ink, { a: pr(l, 1.5, .3), key: `${k}.caption` }); }
    },
  };
  const BLANK = { label: '', value: '', unit: '', caption: '', badge: '', delta: '', line1: '', line2: '', i1: '', i2: '', i3: '', i4: '', i5: '', v1: '', v2: '', v3: '', v4: '', v5: '' };
  const typeOf = () => APP_TYPES.find(a => a.id === cfg.appType) || APP_TYPES[0];
  const cell = (c, r, w, h) => ({ x: 80 + c * 446, y: 196 + r * 409, w: w * 422 + (w - 1) * 24, h: h * 385 + (h - 1) * 24 });
  // camera tour over the dashboard: the hero card, two more stops on the beat, then the whole board
  const STOP_T = [0, 2 * B, 3.5 * B], OVER_T = 5 * B, AX = 960, AY = 615;
  function stopCam(R, k) {
    // wide cards are framed whole; tall and square ones are framed by width (gently) and the camera tilts down them
    const tall = R.h > 500, s = tall ? Math.min(1.42, 1760 * .92 / R.w) : Math.min(2, 1760 * .92 / R.w), fits = R.h * s <= 820;
    const cx = R.x + R.w / 2 + (fits ? lerp(-16, 16, k) / s : 0);
    const cy = fits ? R.y + R.h / 2 : lerp(R.y + (AY - 205) / s, R.y + R.h - (1035 - AY) / s, smoothK(k));
    return { s, cx, cy };
  }
  const mixCam = (a, b, k) => ({ s: Math.exp(lerp(Math.log(a.s), Math.log(b.s), k)), cx: lerp(a.cx, b.cx, k), cy: lerp(a.cy, b.cy, k) });
  function camAt(d, rects) {
    const O = { s: 1, cx: AX, cy: AY }, ends = [STOP_T[1], STOP_T[2], OVER_T], tr = .17;
    let cam;
    if (d < ends[0] - tr) cam = stopCam(rects[0], pr(d, 0, ends[0] - tr));
    else if (d < ends[0] + tr) cam = mixCam(stopCam(rects[0], 1), stopCam(rects[1], 0), expoIO(pr(d, ends[0] - tr, 2 * tr)));
    else if (d < ends[1] - tr) cam = stopCam(rects[1], pr(d, ends[0] + tr, ends[1] - ends[0] - 2 * tr));
    else if (d < ends[1] + tr) cam = mixCam(stopCam(rects[1], 1), stopCam(rects[2], 0), expoIO(pr(d, ends[1] - tr, 2 * tr)));
    else if (d < ends[2] - .12) cam = stopCam(rects[2], pr(d, ends[1] + tr, ends[2] - ends[1] - tr - .12));
    else cam = mixCam(stopCam(rects[2], 1), O, expoIO(pr(d, ends[2] - .12, .45)));
    const punchIn = rects[0].h > 500 ? 1 : lerp(1.18, 1, expoOut(pr(d, 0, .7)));
    return { ...cam, s: cam.s * punchIn };
  }
  function dataTour(d, t) {
    const ty = typeOf(), rects = ty.stops.map(r => cell(...r)), cam = camAt(d, rects);
    const inside = (R, S) => { const cx = R.x + R.w / 2, cy = R.y + R.h / 2; return cx > S.x && cx < S.x + S.w && cy > S.y && cy < S.y + S.h; };
    g.save(); g.translate(AX, AY); g.scale(cam.s, cam.s); g.translate(-cam.cx, -cam.cy);
    const order = [0, 0, 0];
    ty.cards.forEach(([kind, c, r, w, h], i) => {
      const cd = cell(c, r, w, h), si = rects.findIndex(R => inside(cd, R));
      const t0 = si < 0 ? STOP_T[2] + .05 + i * .04 : (si === 0 ? .04 : STOP_T[si] - .1) + (order[si] = (order[si] ?? 0) + 1) * .06 - .06;
      const hero = i === ty.hero;
      // the hero is already mid-build when the segment opens, so the close-up is never empty
      const l = hero ? d + .35 : d - t0, k = spring((hero ? d + .12 : l) * 1.1), a = hero ? 1 : pr(l, 0, .14), ky = expoIn(pr(d, 2.95 + i * .035, .3));
      if (a <= 0) return;
      const copy = { ...BLANK, ...(X.cards[i] || {}) }, key = `cards.${i}`;
      const cx = cd.x + cd.w / 2, cy = lerp(cd.y + cd.h / 2, 540, ky);
      g.save(); g.globalAlpha = a; g.translate(cx, cy + (1 - k) * 90); g.scale(lerp(.86, 1, k), lerp(.86, 1, k) * Math.max(.004, 1 - ky));
      g.translate(-cd.w / 2, -cd.h / 2);
      rr(g, 0, 0, cd.w, cd.h, 34); g.fillStyle = ky > .9 ? C.acc : C.surf; g.fill(); g.strokeStyle = ky > .5 ? C.acc : hero ? AG(0, 0, cd.w, cd.h) : C.line; g.lineWidth = hero ? 3 : 1.5; g.stroke();
      if (ky < .9) { g.save(); g.clip(); g.globalAlpha *= 1 - ky; T(g, copy.label, 36, 58, fitT(copy.label, z => Z(500, z), cd.w - 72, 24), hero ? C.acc : C.mut, { key: `${key}.label` }); (KINDS[kind] || KINDS.big)(cd.w, cd.h, l, copy, key); g.restore(); }
      g.restore();
    });
    g.restore();
    // keep the title readable while the camera is close in
    const band = cl((cam.s - 1) / .25);
    if (band > 0) { const gr = g.createLinearGradient(0, 0, 0, 250); gr.addColorStop(0, C.bg); gr.addColorStop(.62, C.bg); gr.addColorStop(1, LIGHT ? 'rgba(244,243,240,0)' : 'rgba(8,8,8,0)'); g.save(); g.globalAlpha = band; g.fillStyle = gr; g.fillRect(0, 0, W, 250); g.restore(); }
    const ho = 1 - pr(d, 2.9, .2);
    rise(g, X.dataTitle, 80, 158, fitT(X.dataTitle, z => D(X.dataTitle, 700, z), 1000, 44), C.ink, T_D + .1, t, { stagger: .012, out: T_D + 2.9, key: 'dataTitle' });
    T(g, X.dataSub, 1840, 154, fitT(X.dataSub, z => Z(500, z), 700, 28), C.mut, { align: 'right', a: pr(d, .5, .3) * ho, key: 'dataSub' });
  }
  // ② a big rating and two columns of reviews drifting past
  function dataReviews(d) {
    const kk = cubicOut(pr(d, .2, 1.2)), target = cl(numOf(X.rating, 4.9), 0, 5);
    const rf = fitT(X.rating, z => D(X.rating, 800, z), 640, 250);
    T(g, countUp(X.rating, kk, .6), 80, 560, rf, C.ink, { a: pr(d, .1, .2), key: 'rating' });
    for (let i = 0; i < 5; i++) { const s = spring(d - .4 - i * .08); if (s <= 0) continue; g.save(); g.translate(118 + i * 92, 650); g.scale(s, s); star(g, 0, 0, 38, cl(target * kk - i), C.acc, C.surf2); g.restore(); }
    T(g, X.ratingSub, 80, 760, fitT(X.ratingSub, z => Z(500, z), 680, 34), C.mut, { a: pr(d, .6, .3), key: 'ratingSub' });
    const revs = (X.reviews || []).map((r, i) => [r, i]).filter(([r]) => r && (r.quote || r.name));
    if (!revs.length) return;
    g.save(); rr(g, 860, 196, 980, 800, 0); g.clip();
    const cw = 478, chh = 250, gap = 22;
    [0, 1].forEach(col => {
      const dir = col ? -1 : 1, x = 860 + col * (cw + gap), off = d * 42 * dir + (col ? -130 : 0);
      for (let row = -1; row < 5; row++) {
        const [rv, ri] = revs[((row * 2 + col) % revs.length + revs.length) % revs.length];
        const y = 196 + row * (chh + gap) - off, a = pr(d, .15 + col * .12 + (row + 1) * .05, .3);
        if (a <= 0 || y > 1000 || y + chh < 196) continue;
        g.save(); g.globalAlpha = a; g.translate(0, (1 - a) * 60);
        rr(g, x, y, cw, chh, 28); g.fillStyle = C.surf; g.fill(); g.strokeStyle = C.line; g.lineWidth = 1.5; g.stroke();
        for (let s = 0; s < 5; s++) star(g, x + 40 + s * 30, y + 44, 12, 1, C.acc, C.surf2);
        const qf = Z(500, 27), lines = wrap(g, rv.quote, qf, cw - 64, 3);
        lines.forEach((ln, j) => T(g, ln, x + 30, y + 100 + j * 40, qf, C.ink, { key: `reviews.${ri}.quote` }));
        T(g, rv.name, x + 30, y + chh - 26, Z(600, 21), C.sub, { key: `reviews.${ri}.name` });
        g.restore();
      }
    });
    g.restore();
    const fadeTop = g.createLinearGradient(0, 196, 0, 276), fadeBot = g.createLinearGradient(0, 916, 0, 996);
    fadeTop.addColorStop(0, C.bg); fadeTop.addColorStop(1, LIGHT ? 'rgba(244,243,240,0)' : 'rgba(8,8,8,0)');
    fadeBot.addColorStop(0, LIGHT ? 'rgba(244,243,240,0)' : 'rgba(8,8,8,0)'); fadeBot.addColorStop(1, C.bg);
    g.fillStyle = fadeTop; g.fillRect(850, 190, 1000, 86); g.fillStyle = fadeBot; g.fillRect(850, 916, 1000, 86);
  }
  // ③ six features in a grid, each ticked off in turn
  function dataTiles(d) {
    const tw = (1760 - 48) / 3, th = 385;
    (X.tiles || []).slice(0, 6).forEach((tl, i) => {
      const col = i % 3, row = Math.floor(i / 3), x = 80 + col * (tw + 24), y = 196 + row * (th + 24);
      const l = d - .06 - i * .075, k = spring(l * 1.1), a = pr(l, 0, .14); if (a <= 0) return;
      g.save(); g.globalAlpha = a; g.translate(x + tw / 2, y + th / 2 + (1 - k) * 140); g.scale(lerp(.85, 1, k), lerp(.85, 1, k)); g.translate(-tw / 2, -th / 2);
      rr(g, 0, 0, tw, th, 34); g.fillStyle = C.surf; g.fill(); g.strokeStyle = C.line; g.lineWidth = 1.5; g.stroke();
      const ck = spring(d - 1.0 - i * B / 2);
      g.strokeStyle = C.line; g.lineWidth = 3; g.beginPath(); g.arc(84, 92, 40, 0, TAU); g.stroke();
      if (ck > 0) { g.save(); g.translate(84, 92); g.scale(ck, ck); g.fillStyle = C.acc; g.beginPath(); g.arc(0, 0, 41, 0, TAU); g.fill(); g.strokeStyle = C.onAcc; g.lineWidth = 6; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(-16, 0); g.lineTo(-5, 11); g.lineTo(17, -12); g.stroke(); g.restore(); }
      T(g, String(i + 1).padStart(2, '0'), tw - 40, 76, U(700, 26), C.sub, { align: 'right' });
      T(g, tl.title, 44, 236, fitT(tl.title, z => Z(700, z), tw - 88, 46), C.ink, { key: `tiles.${i}.title` });
      const sf = Z(500, 26); wrap(g, tl.sub, sf, tw - 88, 2).forEach((ln, j) => T(g, ln, 44, 292 + j * 38, sf, C.mut, { key: `tiles.${i}.sub` }));
      g.restore();
    });
  }

  // ④ before and after: a messy grey column, a line sweeps across, a tidy accent column
  function dataBA(d) {
    const L0 = 80, R0 = 990, colW = 850;
    T(g, X.beforeTitle, L0 + 20, 262, Z(700, 44), C.sub, { a: pr(d, .05, .2), key: 'beforeTitle' });
    const tilt = [-.06, .04, -.03], dx = [0, 120, 40];
    (X.before || []).slice(0, 3).forEach((txt, i) => {
      const sp = spring(d - .12 - i * .14); if (sp <= 0 || !txt) return;
      const y = 320 + i * 205, w2 = colW - 180;
      g.save(); g.translate(L0 + 40 + dx[i] + w2 / 2, y + 80); g.rotate(tilt[i] * cl(sp)); g.scale(lerp(.8, 1, cl(sp)), lerp(.8, 1, cl(sp)));
      rr(g, -w2 / 2, -80, w2, 160, 18); g.fillStyle = C.surf2; g.fill(); g.strokeStyle = C.line; g.lineWidth = 1.5; g.stroke();
      g.strokeStyle = C.sub; g.lineWidth = 4; g.lineCap = 'round'; g.beginPath(); g.moveTo(-w2 / 2 + 44, -14); g.lineTo(-w2 / 2 + 72, 14); g.moveTo(-w2 / 2 + 72, -14); g.lineTo(-w2 / 2 + 44, 14); g.stroke();
      T(g, txt, -w2 / 2 + 100, 12, fitT(txt, z => Z(600, z), w2 - 140, 34), C.mut, { key: `before.${i}` });
      g.restore();
    });
    const kl = expoOut(pr(d, .7, .5)), lx = 945;
    g.save(); g.strokeStyle = AG(0, 196, 0, 990); g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); g.moveTo(lx, 210); g.lineTo(lx, 210 + 780 * kl); g.stroke(); g.restore();
    const ar = spring(d - 1.0); if (ar > 0) { g.save(); g.translate(lx, 600); g.scale(ar, ar); g.fillStyle = AG(-40, -40, 40, 40); g.beginPath(); g.arc(0, 0, 40, 0, TAU); g.fill(); g.strokeStyle = C.onAcc; g.lineWidth = 6; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(-14, 0); g.lineTo(14, 0); g.moveTo(4, -11); g.lineTo(15, 0); g.lineTo(4, 11); g.stroke(); g.restore(); }
    T(g, X.afterTitle, R0 + 20, 262, Z(700, 44), AG(R0, 0, R0 + 300, 0), { a: pr(d, 1.0, .2), key: 'afterTitle' });
    (X.after || []).slice(0, 3).forEach((txt, i) => {
      const t0 = 1.1 + i * .16, sp = spring(d - t0), a = pr(d, t0, .1); if (a <= 0 || !txt) return;
      const y = 320 + i * 205;
      g.save(); g.globalAlpha *= a; g.translate((1 - cl(sp)) * 80, 0);
      rr(g, R0 + 20, y, colW - 40, 160, 24); g.fillStyle = C.surf; g.fill(); g.strokeStyle = i === 0 ? AG(R0, y, R0 + colW, y + 160) : C.line; g.lineWidth = i === 0 ? 2.5 : 1.5; g.stroke();
      const ck = spring(d - t0 - .25); if (ck > 0) { g.save(); g.translate(R0 + 90, y + 80); g.scale(ck, ck); g.fillStyle = AG(-28, -28, 28, 28); g.beginPath(); g.arc(0, 0, 28, 0, TAU); g.fill(); g.strokeStyle = C.onAcc; g.lineWidth = 5; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(-11, 0); g.lineTo(-3, 8); g.lineTo(12, -9); g.stroke(); g.restore(); }
      T(g, txt, R0 + 140, y + 92, fitT(txt, z => Z(700, z), colW - 200, 38), C.ink, { key: `after.${i}` });
      g.restore();
    });
  }
  function sD(t) {
    const d = t - T_D; fill(C.bg);
    if (TPL.data === 0) { dataTour(d, t); lineOut(d); return; }
    const cam = expoOut(pr(d, 0, 1.3));
    g.save(); g.translate(960, 540); g.rotate(lerp(-.07, 0, cam)); const z = lerp(1.35, 1, cam) + d * .008; g.scale(z, z); g.translate(-960, -540);
    const ho = 1 - pr(d, 2.9, .2);
    rise(g, X.dataTitle, 80, 158, fitT(X.dataTitle, z => D(X.dataTitle, 700, z), 1000, 44), C.ink, T_D + .1, t, { stagger: .012, out: T_D + 2.9, key: 'dataTitle' });
    T(g, X.dataSub, 1840, 154, fitT(X.dataSub, z => Z(500, z), 700, 28), C.mut, { align: 'right', a: pr(d, .5, .3) * ho, key: 'dataSub' });
    const ky = expoIn(pr(d, 2.95, .38));
    g.save(); g.translate(0, 540); g.scale(1, Math.max(.004, 1 - ky)); g.translate(0, -540);
    if (ky < .97) { g.globalAlpha = 1 - ky * .6; ([null, dataReviews, dataTiles, dataBA][TPL.data] || dataReviews)(d); }
    g.restore();
    g.restore();
    lineOut(d);
  }
  // the cards fold into a glowing line that hands over to the tagline
  function lineOut(d) {
    const kl = pr(d, 3.3, .1);
    if (kl > 0) { const hw = 880 * (1 - expoIn(pr(d, 3.42, T_E - T_D - 3.42))); g.save(); g.globalAlpha = kl; g.strokeStyle = C.acc; g.lineWidth = 6; g.lineCap = 'round'; g.shadowColor = C.acc; g.shadowBlur = 30; g.beginPath(); g.moveTo(960 - hw, 540); g.lineTo(960 + hw, 540); g.stroke(); g.restore(); }
  }

  // =====================================================================
  // The line (beats 28 → 32)
  // =====================================================================
  const RAYS = (() => { const r = rnd(21); return Array.from({ length: 70 }, () => [r() * TAU, .3 + r() * .7, .4 + r() * .6]); })();
  function rays(hx, hy, kh) {
    g.save(); g.globalCompositeOperation = GOP; glowAt(g, hx, hy, 900, .22 * (1 - kh * .5));
    g.strokeStyle = C.acc; g.lineCap = 'round';
    RAYS.forEach(([a, len, sp]) => { const r0 = 330 + expoOut(pr(kh, 0, sp)) * 900, r1 = r0 + len * 320 * (1 - kh); g.globalAlpha = (1 - kh) * .7; g.lineWidth = 3; g.beginPath(); g.moveTo(hx + Math.cos(a) * r0, hy + Math.sin(a) * r0 * .7); g.lineTo(hx + Math.cos(a) * r1, hy + Math.sin(a) * r1 * .7); g.stroke(); });
    g.restore();
  }
  function lineCaption(e, x) {
    const cj = hasCJK(X.lineCap), f = cj ? Z(500, 26) : U(500, 24), ls = cj ? 6 : 9, cap = [...(X.lineCap || '')];
    if (hits && e > .2 && X.lineCap) addHit(g, 'lineCap', x, 196 - sizeOf(f) * .92, width(g, X.lineCap, f, ls), sizeOf(f) * 1.18, 1);
    T(g, cap.slice(0, Math.floor(e * 36)).join(''), x, 196, f, C.mut, { ls });
  }
  const capWidth = () => { const cj = hasCJK(X.lineCap); return width(g, X.lineCap, cj ? Z(500, 26) : U(500, 24), cj ? 6 : 9); };
  // ① two lines; the key word lands on the third beat
  function lineTwo(t) {
    const e = t - T_E, hit = T_E + 2 * B, ex = expoIn(pr(t, T_F - .2, .2)); fill(C.bg);
    g.save(); g.translate(960, 540); g.scale(1 + ex * .5 + e * .012, 1 + ex * .5 + e * .012); g.translate(-960, -540); g.globalAlpha = 1 - ex * .6;
    ecg(g, 985, t, 900, 60, C.acc, 4, .5 * pr(e, 0, .2));
    const [P1, P2] = splitLine(X.line1), [HIT, END] = splitEnd(X.line2);
    const cjk = hasCJK(X.line1 + X.line2), ff = cjk ? z => `600 ${z}px ${CJKF}` : z => U(900, z), x0 = 170;
    const s1 = fit(g, P1 + P2, ff, 1500, cjk ? 196 : 230), s2 = fit(g, HIT + END, ff, 1560, 440);
    const Y1 = 556 - (90 + s2 * .78 - s1 * .8) / 2, Y2 = Y1 + 90 + s2 * .78;
    const f1 = ff(s1), w1 = width(g, P1, f1), w2 = width(g, HIT, ff(s2));
    const hx = x0 + w2 / 2, hy = Y2 - s2 * .36, kh = pr(t, hit, .9);
    if (kh > 0) rays(hx, hy, kh);
    lineCaption(e, x0 + 6);
    const bo = cjk ? .028 : 0;
    rise(g, P1, x0, Y1, f1, C.ink, T_E, t, { bold: bo, stagger: .04, dur: .3, key: 'line1' });
    rise(g, P2, x0 + w1, Y1, f1, C.ink, T_E + B, t, { bold: bo, stagger: .035, dur: .3, key: 'line1' });
    if (t >= hit) {
      const k = expoOut(pr(t, hit, .32)), z = lerp(2.8, 1, k);
      g.save(); g.translate(hx, hy); g.scale(z, z); g.globalAlpha *= pr(t, hit, .04);
      T(g, HIT, 0, s2 * .36, ff(s2), AG(-w2 / 2, 0, w2 / 2, 0), { align: 'center', bold: cjk ? .035 : 0, key: 'line2' }); g.restore();
    }
    rise(g, END, x0 + w2 + (cjk ? 20 : 8), Y2, cjk ? f1 : ff(s2), C.ink, T_E + 3 * B, t, { bold: bo, stagger: .04, dur: .3 });
    g.restore();
  }
  // ② one piece per beat, flashed in the centre, then the whole line settles
  function lineFlash(t) {
    const e = t - T_E, b = cl(Math.floor(e / B), 0, 3), u = e - b * B, ex = expoIn(pr(t, T_F - .2, .2));
    if (b === 2) fillAcc(); else fill(C.bg);
    g.save(); g.translate(960, 540); g.scale(1 + ex * .5, 1 + ex * .5); g.translate(-960, -540); g.globalAlpha = 1 - ex * .6;
    const [P1, P2] = splitLine(X.line1), [HIT, END] = splitEnd(X.line2);
    const cjk = hasCJK(X.line1 + X.line2), ff = cjk ? z => `700 ${z}px ${CJKF}` : z => U(900, z);
    if (b < 3) {
      const word = [P1.trim(), P2.trim(), HIT + END][b], s = fit(g, word, ff, 1500, b === 2 ? 460 : 340), z = lerp(1.45, 1, expoOut(pr(u, 0, .22)));
      if (b === 1) ecg(g, 540, t, 900, 80, C.acc, 4, .35);
      g.save(); g.translate(960, 540); g.scale(z, z);
      T(g, word, 0, s * .36, ff(s), b === 2 ? C.onAcc : C.ink, { align: 'center', bold: cjk ? .03 : 0, key: b === 2 ? 'line2' : 'line1' });
      g.restore();
    } else {
      const s1 = fit(g, X.line1, ff, 1300, 150), s2 = fit(g, HIT + END, ff, 1500, 330), blockH = s1 * .8 + s1 * .2 + 36 + s2 * .82, y1 = 560 - blockH / 2 + s1 * .8, y2 = y1 + s1 * .2 + 36 + s2 * .8;
      rays(960, y2 - s2 * .36, pr(u, 0, .9));
      rise(g, X.line1, 960, y1, ff(s1), C.ink, T_E + 3 * B, t, { align: 'center', stagger: .02, dur: .28, key: 'line1' });
      const k = expoOut(pr(u, 0, .3)); g.save(); g.translate(960, y2 - s2 * .36); g.scale(lerp(1.3, 1, k), lerp(1.3, 1, k));
      T(g, HIT + END, 0, s2 * .36, ff(s2), C.acc, { align: 'center', bold: cjk ? .03 : 0, key: 'line2' }); g.restore();
      lineCaption(1, 960 - capWidth() / 2);
    }
    g.restore();
  }

  // =====================================================================
  // Lockup (beats 32 → 36)
  // =====================================================================
  const DUST = (() => { const r = rnd(5); return Array.from({ length: 46 }, () => [r() * W, r() * H, .5 + r() * 2.2, 14 + r() * 40, r()]); })();
  function endBackdrop(f) {
    fill(C.bg);
    g.save(); g.globalCompositeOperation = GOP; glowAt(g, 960, 1180, 1100, .3 + .05 * Math.sin(f * 3)); glowAt(g, 960, 320, 520, .1 * pr(f, .2, .6));
    DUST.forEach(([x, y, r, sp, ph]) => { g.globalAlpha = .1 + .25 * (.5 + .5 * Math.sin(f * 2 + ph * 9)); g.fillStyle = C.soft; g.beginPath(); g.arc(x + Math.sin(f + ph * 6) * 12, ((y - f * sp) % H + H) % H, r, 0, TAU); g.fill(); });
    g.restore();
  }
  function recruit(f, x, y, align) {
    const kb = pr(f, 1.15, .3); if (kb <= 0) return;
    const s = X.recruit || '', tf = fitT(s, z => Z(700, z), 1200, 30), tw = width(g, s, tf, 8), x0 = align === 'center' ? x - tw / 2 : x + 26;
    if (s) { g.save(); g.globalAlpha = kb; g.fillStyle = C.acc; g.beginPath(); g.arc(x0 - 24, y - 10, 7 * (.75 + .25 * Math.sin(f * 7)), 0, TAU); g.fill(); g.restore(); }
    T(g, s, align === 'center' ? x + 4 : x0, y, tf, C.ink, { align, ls: 8, a: kb, key: 'recruit' });
    T(g, X.recruitSub, align === 'center' ? x : x0, y + 46, P(500, 20), C.sub, { align, ls: 4, a: pr(f, 1.3, .3), key: 'recruitSub' });
  }
  // ① logo, name, the line, url pill, call to action
  function endLockup(t) {
    const f = t - T_F; endBackdrop(f);
    const z = 1.06 - .06 * expoOut(pr(f, 0, 1.4));
    g.save(); g.translate(960, 540); g.scale(z, z); g.translate(-960, -540);
    const mh = 190, my = 268, [lw, lh] = logoBox(mh);
    logo(g, 960, my, mh, spring((f - .06) * 1.1));
    const ks = pr(f, .5, .5); if (ks > 0 && ks < 1) { g.save(); g.strokeStyle = C.acc; g.globalAlpha = 1 - ks; g.lineWidth = 3; g.beginPath(); g.arc(960, my, Math.max(lw, lh) * .55 + expoOut(ks) * 190, 0, TAU); g.stroke(); g.restore(); }
    const name = cfg.appName || '';
    rise(g, name, 960, 630, fitT(name, z => D(name, 900, z), 1500, 220), C.ink, T_F + .22, t, { align: 'center', stagger: .07, dur: .55, ls: 6, key: 'appName' });
    const ka = expoOut(pr(f, .62, .7));
    T(g, X.slogan, 960, 726, fitT(X.slogan, z => Z(500, z), 1500, 38), C.mut, { align: 'center', ls: lerp(14, 3, ka), a: pr(f, .62, .35), key: 'slogan' });
    const kp = spring(f - .9), ap = pr(f, .9, .1);
    if (ap > 0 && X.url) { const uf = fitT(X.url, z => U(700, z), 1100, 28), w = Math.max(400, width(g, X.url, uf, 5) + 110); g.save(); g.globalAlpha = ap; g.translate(960, 830); g.scale(lerp(.6, 1, kp), lerp(.6, 1, kp)); rr(g, -w / 2, -36, w, 72, 36); g.fillStyle = AG(-w / 2, 0, w / 2, 0); g.fill(); T(g, X.url, 4, 11, uf, C.onAcc, { align: 'center', ls: 5, key: 'url' }); g.restore(); }
    recruit(f, 960, 930, 'center');
    g.restore();
  }
  // ② a download card: icon, name, store buttons and a scannable QR code of the url
  let qrCache = { url: null, qr: null };
  function qrMatrix(url) {
    if (qrCache.url !== url) { let qr = null; try { if (url) { qr = qrcode(0, 'M'); qr.addData(url); qr.make(); } } catch { qr = null; } qrCache = { url, qr }; }
    return qrCache.qr;
  }
  function endDownload(t) {
    const f = t - T_F; endBackdrop(f);
    const z = 1.04 - .04 * expoOut(pr(f, 0, 1.4));
    g.save(); g.translate(960, 540); g.scale(z, z); g.translate(-960, -540);
    const lx = 200;
    iconTile(g, lx + 100, 330, 200, spring((f - .06) * 1.1));
    const name = cfg.appName || '';
    rise(g, name, lx, 600, fitT(name, z => D(name, 900, z), 900, 150), C.ink, T_F + .2, t, { stagger: .06, dur: .5, ls: 4, key: 'appName' });
    T(g, X.slogan, lx, 676, fitT(X.slogan, z => Z(500, z), 880, 34), C.mut, { a: pr(f, .5, .3), key: 'slogan' });
    let bx = lx;
    [['badge1', X.badge1], ['badge2', X.badge2]].forEach(([key, s], i) => {
      if (!s) return; const bf = Z(700, 28), w = width(g, s, bf) + 110, k = spring(f - .75 - i * .1), a = pr(f, .75 + i * .1, .1);
      if (a > 0) { g.save(); g.globalAlpha = a; g.translate(bx + w / 2, 784); g.scale(lerp(.6, 1, k), lerp(.6, 1, k)); rr(g, -w / 2, -40, w, 80, 24); g.fillStyle = C.ink; g.fill();
        g.fillStyle = C.bg; g.beginPath(); g.moveTo(-w / 2 + 34, -12); g.lineTo(-w / 2 + 34, 12); g.lineTo(-w / 2 + 54, 0); g.closePath(); g.fill();
        T(g, s, -w / 2 + 70, 10, bf, C.bg, { key }); g.restore(); }
      bx += w + 18;
    });
    recruit(f, lx, 920, 'left');
    // QR card
    const url = qrUrl(X.url), qr = qrMatrix(url), qs = 420, qx = 1470 - qs / 2, qy = 520 - qs / 2, kq = spring((f - .35) * 1.1), aq = pr(f, .35, .1);
    if (aq > 0) {
      g.save(); g.globalAlpha = aq; g.translate(1470, 520); g.scale(lerp(.7, 1, kq), lerp(.7, 1, kq)); g.rotate(lerp(.12, 0, cl(kq))); g.translate(-1470, -520);
      g.save(); g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 50; g.shadowOffsetY = 20; rr(g, qx - 30, qy - 30, qs + 60, qs + 60, 40); g.fillStyle = '#FFFFFF'; g.fill(); g.restore();
      if (qr) {
        const n = qr.getModuleCount(), u = qs / n, rev = pr(f, .45, .7);
        g.fillStyle = '#0A0A0A';
        for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (qr.isDark(r, c) && (r + c) / (2 * n) <= rev * 1.02) g.fillRect(qx + c * u, qy + r * u, u + .4, u + .4);
      } else T(g, L('填網址後產生', 'Add a URL'), 1470, 530, Z(600, 30), '#888', { align: 'center' });
      g.restore();
      T(g, X.qrCaption, 1470, qy + qs + 100, Z(600, 30), C.ink, { align: 'center', a: pr(f, .7, .3), key: 'qrCaption' });
      T(g, X.url, 1470, qy + qs + 146, U(600, 22), C.sub, { align: 'center', ls: 4, a: pr(f, .8, .3), key: 'url' });
    }
    g.restore();
  }


  // ③ the url is the hero: letters pop in one by one
  function endBigUrl(t) {
    const f = t - T_F; endBackdrop(f);
    const name = cfg.appName || '', nf = fitT(name, z => D(name, 900, z), 700, 56), nw = width(g, name, nf), [lw2] = logoBox(70, 2), gx = 960 - (lw2 + 24 + nw) / 2;
    logo(g, gx + lw2 / 2, 300, 70, spring((f - .05) * 1.2));
    T(g, name, gx + lw2 + 24, 300 + sizeOf(nf) * .36, nf, C.ink, { a: pr(f, .1, .2), key: 'appName' });
    const url = X.url || '', uf = fitT(url, z => U(900, z), 1720, 250), chars = [...url], uw = width(g, url, uf), us = sizeOf(uf), x0 = 960 - uw / 2, y = 590 + us * .36;
    const grad = AG(x0, 0, x0 + uw, 0);
    if (hits && url) addHit(g, 'url', x0, y - us * .9, uw, us * 1.15, 1);
    let pre = '';
    chars.forEach((ch, i) => {
      const k = spring((f - .3 - i * .035) * 1.25); const xx = x0 + (pre ? width(g, pre, uf) : 0); pre += ch;
      if (k <= 0) return;
      const cw = width(g, ch, uf);
      g.save(); g.translate(xx + cw / 2, y - us * .35); g.scale(k, k); g.translate(-(xx + cw / 2), -(y - us * .35));
      g.globalAlpha *= cl(k * 2); g.font = uf; g.fillStyle = grad; g.textBaseline = 'alphabetic'; g.fillText(ch, xx, y + (1 - cl(k)) * 40); g.restore();
    });
    const kb = expoOut(pr(f, .9, .5)); if (kb > 0) { g.fillStyle = grad; g.fillRect(960 - uw / 2 * kb, y + 40, uw * kb, 10); }
    T(g, X.slogan, 960, y + 130, fitT(X.slogan, z => Z(500, z), 1500, 36), C.mut, { align: 'center', a: pr(f, .7, .3), key: 'slogan' });
    recruit(f, 960, 960, 'center');
  }
  // =====================================================================
  // Master
  // =====================================================================
  const INTRO = [introBar, introTile, introWall, introType, introPhone], WORDS = [wordsCycle, wordsStack], FEATS = [featuresSwing, featuresTrio, featuresClose], LINES = [lineTwo, lineFlash], ENDS = [endLockup, endDownload, endBigUrl];
  const pick = (list, i) => list[i] || list[0];
  const HITS = [[T_B, 9], [T_B + B, 7], [T_B + 2 * B, 12], [T_B + 3 * B, 7], [T_C, 5], [T_C3, 3], [T_D, 8], [T_E, 6], [T_E + B, 6], [T_E + 2 * B, 26], [T_E + 3 * B, 6], [T_F, 12]];
  const FLASH = [[T_C, .45], [T_D, .6], [T_E, .5], [T_E + 2 * B, .35], [T_F, 1]];
  function scene(t) {
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
    let dx = 0, dy = 0;
    for (const [h, a] of HITS) if (t >= h) { const e = a * Math.exp(-(t - h) * 15); dx += e * Math.sin((t - h) * 95); dy += e * Math.cos((t - h) * 78) * .8; }
    g.save(); g.translate(dx, dy);
    if (t < T_B) pick(INTRO, TPL.intro)(t); else if (t < T_C) pick(WORDS, TPL.words)(t); else if (t < T_D) pick(FEATS, TPL.features)(t); else if (t < T_E) sD(t); else if (t < T_F) pick(LINES, TPL.line)(t); else pick(ENDS, TPL.end)(t);
    g.restore();
    for (const [h, a] of FLASH) if (t >= h) { const al = a * Math.exp(-(t - h) * 20); if (al > .004) { g.globalAlpha = LIGHT ? al * .5 : al; g.fillStyle = LIGHT ? '#FFFFFF' : C.ink; g.fillRect(0, 0, W, H); g.globalAlpha = 1; } }
  }

  const GRAIN = Array.from({ length: 4 }, (_, n) => { const c = mk(512, 512), x = c.getContext('2d'), im = x.createImageData(512, 512), r = rnd(100 + n); for (let i = 0; i < im.data.length; i += 4) { const v = r() * 255; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 13; } x.putImageData(im, 0, 0); return c; });
  const tagWord = (s, n) => { const w = (s || '').split(/\s+[—–-]\s+|\s+/)[0]; return w && !hasCJK(w) ? w.toUpperCase() : `FEATURE ${n}`; };
  function post(t, i) {
    const c = octx;
    const vg = c.createRadialGradient(960, 540, 500, 960, 540, 1150); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, `rgba(0,0,0,${LIGHT ? .1 : .34})`);
    c.fillStyle = vg; c.fillRect(0, 0, W, H);
    const r = rnd(i * 7 + 1), gc = GRAIN[i % 4], ox = Math.floor(r() * 512), oy = Math.floor(r() * 512);
    for (let x = -ox; x < W; x += 512) for (let y = -oy; y < H; y += 512) c.drawImage(gc, x, y);
    if (!cfg.hud) return;
    const k = Math.floor((t - T_B) / B), inWords = t >= T_B - .06 && t < T_C;
    const lightBg = inWords && (k <= 0 || (TPL.words === 0 && k === 2)), col = lightBg ? (k <= 0 ? C.onAcc : C.bg) : (TPL.line === 1 && t >= T_E + 2 * B && t < T_E + 3 * B) ? C.onAcc : C.ink;
    const a = .6 * pr(t, .1, .4) * (1 - pr(t, T_F - .1, .1));
    if (a <= 0) return;
    const names = ['01 SIGNAL', '02 WORDS', `03 ${tagWord(X.features[0]?.tag, 1)}`, `04 ${tagWord(X.features[1]?.tag, 2)}`, `05 ${tagWord(X.features[2]?.tag, 3)}`, '06 DATA', '07 LINE', `08 ${(cfg.appName || '').toUpperCase()}`];
    const si = SCENES.filter(s => t >= s[0]).length - 1, fr = String(i % FPS).padStart(2, '0'), se = String(Math.floor(t)).padStart(2, '0');
    const nm = (cfg.appName || '').toUpperCase(), nf = D(nm, 900, 20);
    T(c, nm, 56, 70, nf, col, { a, ls: 3 }); T(c, 'FILM', 56 + width(c, nm, nf, 3) + 14, 69, P(500, 16), col, { a, ls: 4 });
    T(c, `00:${se}:${fr}`, W - 56, 69, P(500, 16), col, { a, ls: 3, align: 'right' });
    T(c, names[si], 56, H - 52, D(names[si], 500, 16), col, { a, ls: 4 });
    c.save(); c.globalAlpha = a * .5; c.fillStyle = col; c.fillRect(W - 296, H - 59, 240, 2); c.globalAlpha = a; c.fillRect(W - 296, H - 59, 240 * t / DUR, 2); c.restore();
  }

  // samples: motion-blur sub-frames. record: collect where each editable text landed (preview only).
  function renderFrame(i, samples = 6, record = false) {
    const t = i / FPS;
    const found = record ? [] : null;
    hits = found;
    for (let s = 0; s < samples; s++) {
      if (s > 0) hits = null; // only the first sub-frame records
      scene(Math.min(DUR - 1e-4, t + (s / samples) * .5 / FPS)); // 180° shutter
      actx.globalAlpha = 1 / (s + 1); actx.drawImage(sc, 0, 0);
    }
    octx.globalAlpha = 1; octx.drawImage(ac, 0, 0);
    hits = null;
    post(t, i);
    return found;
  }
  // Renders one still (no blur, no post) with a temporary config change, scaled into dst — for template thumbnails.
  function thumb(t, override, dst) {
    const prev = cfg; setConfig({ ...prev, ...override });
    try { scene(Math.min(DUR - 1e-4, t)); dst.drawImage(sc, 0, 0, dst.canvas.width, dst.canvas.height); }
    finally { setConfig(prev); }
  }

  return { canvas: out, setConfig, renderFrame, thumb };
}

// Fonts are shared by every film instance; load once.
let fontsReady = null;
export function loadFonts(base = '/fonts') {
  if (fontsReady) return fontsReady;
  const fonts = [['Unb', 500, 'Unbounded_500Medium'], ['Unb', 700, 'Unbounded_700Bold'], ['Unb', 800, 'Unbounded_900Black'], ['Unb', 900, 'Unbounded_900Black'], ['Plex', 400, 'IBMPlexSans_400Regular'], ['Plex', 500, 'IBMPlexSans_500Medium'], ['Plex', 600, 'IBMPlexSans_600SemiBold'], ['Plex', 700, 'IBMPlexSans_700Bold']];
  fontsReady = Promise.all(fonts.map(([fam, w, file]) => new FontFace(fam, `url(${base}/${file}.ttf)`, { weight: String(w) }).load().then(f => document.fonts.add(f))));
  return fontsReady;
}
