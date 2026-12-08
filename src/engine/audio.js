// Synthesises the soundtrack (128 BPM, 36 beats ≈ 16.9 s) in pure JS — no samples, no deps.
// Returns mastered float stereo instead of writing a WAV.
export function synthSoundtrack() {
  const SR = 48000, B = 15 / 32, DUR = 36 * B, N = Math.round(SR * DUR);
  const L = new Float32Array(N), R = new Float32Array(N), duck = new Float32Array(N).fill(1);
  const TAU = Math.PI * 2;
  let seed = 1; const noise = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 2147483648 - 1; };
  const hz = m => 440 * Math.pow(2, (m - 69) / 12);
  function voice(t0, dur, fn, gain = 1, pan = 0, ducked = true) {
    const i0 = Math.floor(t0 * SR), n = Math.floor(dur * SR), gl = gain * Math.cos((pan + 1) * Math.PI / 4), gr = gain * Math.sin((pan + 1) * Math.PI / 4);
    for (let i = 0; i < n && i0 + i < N; i++) { if (i0 + i < 0) continue; const s = fn(i / SR, i) * (ducked ? duck[i0 + i] : 1); L[i0 + i] += s * gl * 1.414; R[i0 + i] += s * gr * 1.414; }
  }
  const lp = (cut) => { let y = 0; return (x, c = cut) => (y += (x - y) * Math.min(1, TAU * c / SR)); };
  const kick = (t0, g = 1) => { for (let i = 0, i0 = Math.floor(t0 * SR); i < SR * .3 && i0 + i < N; i++) duck[i0 + i] = Math.min(duck[i0 + i], 1 - .65 * Math.exp(-i / SR * 9));
    let ph = 0; voice(t0, .42, t => { ph += TAU * (46 + 130 * Math.exp(-t * 38)) / SR; return Math.tanh(Math.sin(ph) * 2.2) * Math.exp(-t * 9) + noise() * .25 * Math.exp(-t * 300); }, .8 * g, 0, false); };
  const hatE = (t0, g, pan, dec = 70) => { const f = lp(7000); voice(t0, .15, t => { const x = noise(); return (x - f(x)) * Math.exp(-t * dec); }, g, pan); };
  const clap = (t0, g = 1) => { const f = lp(2600), f2 = lp(700); voice(t0, .25, t => { const x = noise(), b = f(x) - f2(x); return b * (Math.exp(-t * 26) + .6 * Math.exp(-Math.abs(t - .012) * 400) + .5 * Math.exp(-Math.abs(t - .024) * 400)) * 2.2; }, .34 * g, 0, false); };
  const bass = (t0, dur, f) => { const flt = lp(300); let ph = 0; voice(t0, dur, t => { ph += f / SR; const saw = 2 * (ph % 1) - 1; return (flt(saw, 180 + 900 * Math.exp(-t * 14)) + Math.sin(TAU * ph) * .7) * Math.min(1, t * 400) * Math.exp(-t * 3.5) * Math.min(1, (dur - t) * 60); }, .45); };
  const pluck = (t0, f, g, pan) => { const flt = lp(3000); let ph = 0; const one = (tt, gg, pp) => voice(tt, .32, t => { ph += f / SR; const x = (2 * (ph % 1) - 1) * .6 + Math.sign(Math.sin(TAU * ph * 2.003)) * .25; return flt(x, 500 + 5200 * Math.exp(-t * 22)) * Math.exp(-t * 15) * Math.min(1, t * 900); }, gg, pp); one(t0, g, pan); one(t0 + B * .75, g * .35, -pan); one(t0 + B * 1.5, g * .14, pan); };
  const pad = (t0, dur, notes, g) => notes.forEach((m) => [-.006, .006].forEach((dt, j) => voice(t0, dur, t => { const e = Math.min(1, t / .25) * Math.min(1, (dur - t) / .25); return (Math.sin(TAU * hz(m) * (1 + dt) * t) + .3 * Math.sin(TAU * hz(m) * 2 * (1 + dt) * t)) * e; }, g, j ? .6 : -.6)));
  const riser = (t0, dur, g) => { const f = lp(400), f2 = lp(400); let ph = 0; voice(t0, dur, t => { const k = t / dur, x = noise(), c = 300 + 9000 * k * k; ph += (160 + 900 * k * k) / SR; return ((f(x, c) - f2(x, c * .4)) * 1.4 + Math.sin(TAU * ph) * .22) * k * k; }, g, 0, false); };
  const whoosh = (t0, dur, g, pan = 0) => { const f = lp(400), f2 = lp(400); voice(t0 - dur * .6, dur, t => { const k = t / dur, c = 500 + 5000 * Math.sin(Math.PI * k); const x = noise(); return (f(x, c) - f2(x, c * .5)) * Math.pow(Math.sin(Math.PI * k), 2) * 2; }, g, pan, false); };
  const impact = (t0, g, tail = 1.6) => { const f = lp(900); let ph = 0; voice(t0, tail, t => { ph += TAU * (38 + 60 * Math.exp(-t * 10)) / SR; return Math.tanh(Math.sin(ph) * 2) * Math.exp(-t * 3.2) + f(noise(), 300 + 6000 * Math.exp(-t * 6)) * Math.exp(-t * 4) * 1.4; }, g, 0, false);
    const h = lp(5000); voice(t0, tail, t => { const x = noise(); return (x - h(x)) * Math.exp(-t * 3.5) * .5; }, g * .5, 0, false); };
  const blip = (t0, f, g, pan = 0) => voice(t0, .25, t => Math.sin(TAU * f * t) * Math.exp(-t * 22) * Math.min(1, t * 2000), g, pan, false);

  const CH = [[45, 57, 60, 64, 69], [41, 53, 57, 60, 65], [48, 55, 60, 64, 67], [43, 55, 59, 62, 67]]; // Am F C G
  const chordAt = b => CH[[0, 1, 2, 1, 3, 0, 1, 0][Math.floor((b - 4) / 4)]];

  for (let b = 4; b < 32; b++) if (b < 26 || b >= 28) kick(b * B, b >= 28 ? 1.1 : 1);
  voice(0, 4 * B, t => (Math.sin(TAU * 55 * t) + .4 * Math.sin(TAU * 110.4 * t) + .2 * Math.sin(TAU * 165 * t)) * Math.min(1, t / .5) * Math.min(1, (4 * B - t) / .05), .22, 0, false);
  whoosh(.5, .7, .25, -.4); blip(.62, 880, .12, -.2); blip(.8, 1175, .1, .1); blip(1.28, 1760, .2, .25); blip(1.28, 880, .14, .25);
  riser(1.0, 4 * B - 1.0, 1.1); impact(4 * B, .55, 1.2);
  for (let b = 4; b < 32; b++) {
    const t = b * B, ch = chordAt(b), build = b >= 26 && b < 28;
    if (!build) { bass(t + B / 2, B * .46, hz(ch[0] - 12)); if (b % 2) bass(t + B * .75, B * .22, hz(ch[0])); }
    if (b >= 5 && b % 2 && !build) clap(t);
    if (b >= 8 && !build) { hatE(t + B / 2, .3, .15, 45); if (b >= 20) { hatE(t + B / 4, .08, -.4, 110); hatE(t + B * .75, .08, .4, 110); } }
    if (b >= 8 && !build) for (let q = 0; q < 4; q++) { const n = ch[1 + [0, 2, 1, 3][q]] + (b >= 20 && q === 3 ? 12 : 0); pluck(t + q * B / 4, hz(n), b >= 20 ? .22 : .17, q % 2 ? .5 : -.5); }
  }
  for (let b = 4; b < 8; b++) impact(b * B, .22, .5);
  pad(20 * B, 6 * B, CH[3].slice(1), .028); pad(24 * B, 2 * B, CH[0].slice(1), .03);
  whoosh(8 * B, .6, .4, .5); whoosh(12 * B, .8, .45, -.6); whoosh(16 * B, .8, .45, .6); whoosh(20 * B, .6, .5); impact(20 * B, .4, 1);
  riser(25 * B, 3 * B, 1.5);
  for (let i = 0; i < 16; i++) clap(26 * B + i * B / 8, .5 + i * .1);
  impact(28 * B, .6, 1.2); impact(30 * B, .9, 1.5); whoosh(30 * B, .5, .5);
  riser(31 * B, B, .8);
  impact(32 * B, 1.1, 1.87); pad(32 * B, 4 * B, [45, 52, 57, 60, 64, 69], .05);
  voice(32 * B, 4 * B, t => Math.sin(TAU * 55 * t) * Math.exp(-t * 1.2), .35, 0, false);
  [69, 72, 76, 81].forEach((m, i) => pluck(32 * B + .56 + i * .09, hz(m), .14, i % 2 ? .5 : -.5));

  // master: soft clip + fade tail (same curve as the WAV writer)
  let raw = 0; for (let i = 0; i < N; i++) raw = Math.max(raw, Math.abs(L[i]), Math.abs(R[i]));
  const drive = 1.25 / raw, norm = .89 / Math.tanh(1.25);
  for (let i = 0; i < N; i++) { const fade = Math.min(1, (N - i) / (SR * .35)); L[i] = Math.tanh(L[i] * drive) * norm * fade; R[i] = Math.tanh(R[i] * drive) * norm * fade; }
  return { sampleRate: SR, left: L, right: R };
}
