#!/usr/bin/env node
// Renders a promo film from a JSON spec, headless, with your installed Google Chrome.
//
//   node render.mjs spec.json                      -> <appName>.mp4 next to the spec
//   node render.mjs spec.json --out film.mp4
//   node render.mjs spec.json --stills ./stills    -> one PNG per scene, to check copy first (seconds, not minutes)
//   node render.mjs spec.json --url http://localhost:3000/render   (a local copy of the site)
//   node render.mjs spec.json --fast               -> 1 motion-blur sample per frame instead of 6 (drafts)
//
// Image paths in the spec (logo, shots) are read from disk relative to the spec file.
// Nothing is uploaded: the page runs the engine inside your own Chrome and hands the mp4 back.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname, resolve, extname, join } from "node:path";
import { execSync } from "node:child_process";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const DEFAULT_URL = "https://promo-film-kit.vercel.app/render";
// The moments the stills are taken at, one per scene (seconds).
const SCENES = [["1-intro", 1.4], ["2-words", 2.3], ["3-feature1", 5.15], ["4-feature2", 7.0], ["5-feature3", 8.9], ["6-data", 11.3], ["7-line", 14.6], ["8-end", 16.6]];

const args = process.argv.slice(2);
const flag = (n) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : undefined; };
const specPath = args.find((a, i) => !a.startsWith("--") && !["--out", "--stills", "--url"].includes(args[i - 1]));
if (!specPath) { console.error("用法：node render.mjs spec.json [--out film.mp4] [--stills 資料夾] [--url 網址] [--fast]"); process.exit(1); }

// playwright-core is installed next to this script on first run
function loadPlaywright() {
  const req = createRequire(join(HERE, "package.json"));
  try { return req("playwright-core"); } catch {
    console.error("第一次使用：安裝 playwright-core（只用你已經裝好的 Chrome，不另外下載瀏覽器）…");
    execSync("npm install --no-audit --no-fund --silent", { cwd: HERE, stdio: "inherit" });
    return req("playwright-core");
  }
}

const MIME = { ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".gif": "image/gif" };
function dataUrl(p, base) {
  if (!p || p.startsWith("data:") || /^https?:/.test(p)) return p ?? null;
  const file = resolve(base, p);
  if (!existsSync(file)) throw new Error(`找不到圖片：${file}`);
  return `data:${MIME[extname(file).toLowerCase()] || "image/png"};base64,${readFileSync(file).toString("base64")}`;
}

const specFile = resolve(specPath), base = dirname(specFile);
const spec = JSON.parse(readFileSync(specFile, "utf8"));
spec.logo = dataUrl(spec.logo, base);
spec.shots = (spec.shots || []).map((s) => dataUrl(s, base));

const { chromium } = loadPlaywright();
let browser;
try {
  browser = await chromium.launch({ channel: "chrome", headless: true, args: ["--enable-webgl", "--ignore-gpu-blocklist", "--enable-unsafe-swiftshader"] });
} catch (e) {
  console.error("打不開 Google Chrome。這個工具需要電腦上裝好 Chrome（Playwright 內建的 Chromium 沒有 H.264 編碼器）。\n" + e.message);
  process.exit(1);
}
try {
  const page = await browser.newPage({ viewport: { width: 640, height: 360 } });
  const url = flag("--url") || DEFAULT_URL;
  await page.goto(url, { waitUntil: "load", timeout: 60_000 });
  await page.waitForFunction(() => window.promoFilm?.ready || window.promoFilm?.error, null, { timeout: 60_000 });
  const err = await page.evaluate(() => window.promoFilm.error);
  if (err) throw new Error(err);

  const stillsDir = flag("--stills");
  if (stillsDir) {
    const dir = resolve(stillsDir); mkdirSync(dir, { recursive: true });
    for (const [name, t] of SCENES) {
      const png = await page.evaluate(([s, t]) => window.promoFilm.still(s, t, 2), [spec, t]);
      writeFileSync(join(dir, `${name}.png`), Buffer.from(png.split(",")[1], "base64"));
    }
    console.log(`定格圖已存到 ${dir}（${SCENES.length} 張）`);
  } else {
    const out = resolve(flag("--out") || join(base, `${(spec.appName || "promo").replace(/[^\w一-鿿-]+/g, "-").toLowerCase()}.mp4`));
    const started = Date.now();
    const timer = setInterval(async () => {
      const p = await page.evaluate(() => window.promoFilmProgress).catch(() => null);
      if (p) process.stderr.write(`\r算圖中 ${Math.round((p[0] / p[1]) * 100)}%（${p[0]}/${p[1]} 格）`);
    }, 1000);
    const { mp4, audioCodec } = await page.evaluate(([s, n]) => window.promoFilm.render(s, n), [spec, args.includes("--fast") ? 1 : 6]);
    clearInterval(timer);
    writeFileSync(out, Buffer.from(mp4, "base64"));
    process.stderr.write("\n");
    console.log(`完成：${out}（${(Buffer.byteLength(mp4, "base64") / 1e6).toFixed(1)} MB，${Math.round((Date.now() - started) / 1000)} 秒，配樂 ${audioCodec}）`);
  }
} finally {
  await browser.close();
}
