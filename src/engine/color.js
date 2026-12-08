// Picks a brand colour from a logo: the most common saturated hue, weighted by saturation and opacity.
// Returns '#RRGGBB', or null when the logo is (near) monochrome — then the current accent is kept.
export function dominantColor(img) {
  const S = 64, c = document.createElement('canvas'); c.width = S; c.height = S;
  const x = c.getContext('2d', { willReadFrequently: true });
  const k = Math.min(S / img.width, S / img.height), w = Math.max(1, Math.round(img.width * k)), h = Math.max(1, Math.round(img.height * k));
  x.drawImage(img, 0, 0, w, h);
  const d = x.getImageData(0, 0, w, h).data;
  const bins = Array.from({ length: 24 }, () => ({ wt: 0, r: 0, g: 0, b: 0 }));
  let total = 0;
  for (let i = 0; i < d.length; i += 4) {
    const a = d[i + 3] / 255; if (a < .5) continue;
    const r = d[i] / 255, g = d[i + 1] / 255, b = d[i + 2] / 255;
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, ch = mx - mn;
    total += a;
    if (ch < .18 || l < .12 || l > .93) continue; // greys, near-black, near-white
    let hue = mx === r ? ((g - b) / ch) % 6 : mx === g ? (b - r) / ch + 2 : (r - g) / ch + 4;
    hue = (hue * 60 + 360) % 360;
    const bin = bins[Math.floor(hue / 15) % 24], wt = a * ch;
    bin.wt += wt; bin.r += d[i] * wt; bin.g += d[i + 1] * wt; bin.b += d[i + 2] * wt;
  }
  const best = bins.reduce((m, b) => (b.wt > m.wt ? b : m), bins[0]);
  if (!total || best.wt < total * .04) return null;
  const hex = v => Math.round(v / best.wt).toString(16).padStart(2, '0');
  return ('#' + hex(best.r) + hex(best.g) + hex(best.b)).toUpperCase();
}

// The logo's main colours (up to n), most used first: distinct hues, plus its darkest/lightest ink when it has few hues.
export function logoPalette(img, n = 5) {
  const S = 96, c = document.createElement('canvas'); c.width = S; c.height = S;
  const x = c.getContext('2d', { willReadFrequently: true });
  const k = Math.min(S / img.width, S / img.height), w = Math.max(1, Math.round(img.width * k)), h = Math.max(1, Math.round(img.height * k));
  x.drawImage(img, 0, 0, w, h);
  const d = x.getImageData(0, 0, w, h).data;
  const bins = Array.from({ length: 24 }, () => ({ wt: 0, r: 0, g: 0, b: 0 })), greys = { wt: 0, dark: null, light: null };
  for (let i = 0; i < d.length; i += 4) {
    const a = d[i + 3] / 255; if (a < .5) continue;
    const r = d[i] / 255, g = d[i + 1] / 255, b = d[i + 2] / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), ch = mx - mn, l = (mx + mn) / 2;
    if (ch < .18) { greys.wt += a; if (!greys.dark || l < greys.dark[3]) greys.dark = [d[i], d[i + 1], d[i + 2], l]; if (!greys.light || l > greys.light[3]) greys.light = [d[i], d[i + 1], d[i + 2], l]; continue; }
    let hue = mx === r ? ((g - b) / ch) % 6 : mx === g ? (b - r) / ch + 2 : (r - g) / ch + 4;
    hue = (hue * 60 + 360) % 360;
    const bin = bins[Math.floor(hue / 15) % 24], wt = a * ch;
    bin.wt += wt; bin.r += d[i] * wt; bin.g += d[i + 1] * wt; bin.b += d[i + 2] * wt;
  }
  const hex = (r, g, b) => '#' + [r, g, b].map(v => Math.round(v).toString(16).padStart(2, '0')).join('').toUpperCase();
  const order = bins.map((b, i) => [b, i]).filter(([b]) => b.wt > 0).sort((a, b) => b[0].wt - a[0].wt);
  const picked = [], used = [];
  for (const [b, i] of order) {
    if (picked.length >= n) break;
    if (used.some(u => Math.min(Math.abs(u - i), 24 - Math.abs(u - i)) <= 1)) continue;
    if (b.wt < order[0][0].wt * .04) break;
    used.push(i); picked.push(hex(b.r / b.wt, b.g / b.wt, b.b / b.wt));
  }
  for (const gq of [greys.dark, greys.light]) if (picked.length < n && gq && greys.wt > 0 && !(gq[3] > .95 && picked.length)) picked.push(hex(gq[0], gq[1], gq[2]));
  return [...new Set(picked)];
}
