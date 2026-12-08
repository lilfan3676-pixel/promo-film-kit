import { test, type Page } from "@playwright/test";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

const OUT = join(__dirname, "output", "templates");
const FIX = join(__dirname, "fixtures");
mkdirSync(OUT, { recursive: true });
type Hook = { update(p: object): void; seek(t: number): void; ready(): boolean };
const hook = (page: Page) => page.evaluate.bind(page);

const SHOTS: Record<string, [number, number][]> = {
  intro: [[0, 0.75], [0, 1.4], [1, 0.75], [1, 1.4], [2, 0.75], [2, 1.4], [3, 0.7], [3, 1.35], [3, 1.7], [4, 0.6], [4, 1.45]],
  words: [[0, 2.3], [0, 3.3], [1, 2.3], [1, 3.3]],
  features: [[0, 4.6], [0, 6.5], [1, 4.6], [1, 6.5], [1, 8.6], [2, 4.6], [2, 6.9], [2, 8.9]],
  data: [[0, 11.3], [1, 11.3], [2, 11.3], [3, 10.2], [3, 11.6]],
  line: [[0, 14.6], [1, 13.9], [1, 14.3], [1, 14.7]],
  end: [[0, 16.6], [1, 16.6], [2, 15.6], [2, 16.6]],
};

test("每段每個模板與四種 App 類型的定格", async ({ page, browserName }) => {
  test.skip(browserName !== "chromium");
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");
  await page.waitForFunction(() => (window as unknown as { __pfk?: Hook }).__pfk?.ready());
  await page.getByTestId("logo-input").setInputFiles(join(FIX, "logo.png"));
  await page.getByTestId("shot-input-0").setInputFiles([1, 2, 3].map((i) => join(FIX, `shot${i}.png`)));
  await page.evaluate(() => (window as unknown as { __pfk: Hook }).__pfk.update({ appName: "Pawtrail", accent: "#12B5A5" }));
  const snap = async (patch: object, t: number, name: string) => {
    await page.evaluate(([p, t]) => { const h = (window as unknown as { __pfk: Hook }).__pfk; h.update(p as object); h.seek(t as number); }, [patch, t] as const);
    await page.waitForTimeout(160);
    await page.getByTestId("preview").screenshot({ path: join(OUT, name) });
  };
  const base = { intro: 0, words: 0, features: 0, data: 0, line: 0, end: 0 };
  for (const [seg, list] of Object.entries(SHOTS)) for (const [i, t] of list) await snap({ tpl: { ...base, [seg]: i } }, t, `${seg}-${i}-t${t}.png`);
  for (const type of ["habit", "productivity", "commerce", "finance", "ai", "education", "social", "travel"]) {
    // the camera tour: hero close-up, second stop, third stop, whole board
    for (const d of [0.3, 0.7, 1.25, 1.95, 2.8]) await snap({ appType: type, tpl: base }, 9.375 + d, `cards-${type}-d${d}.png`);
    await snap({ appType: type, lang: "en", tpl: base }, 12.2, `cards-${type}-en.png`);
    await page.evaluate(() => (window as unknown as { __pfk: Hook }).__pfk.update({ lang: "zh" }));
  }
  // a gradient accent across the big surfaces
  const story = { intro: 3, words: 1, features: 2, data: 3, line: 1, end: 2 };
  for (const [t, n] of [[1.7, "intro"], [2.0, "words"], [4.6, "feature"], [14.3, "line"], [16.6, "end"]] as const) await snap({ appType: "ai", accent: "#FF3B6B", accent2: "#7C5CFF", tpl: story }, t, `gradient-${n}.png`);
  await snap({ appType: "travel", theme: "light", accent: "#2F7BFF", accent2: "#00D4C8", tpl: base }, 1.85, "gradient-light-wipe.png");
  await page.evaluate(() => (window as unknown as { __pfk: Hook }).__pfk.update({ accent: "#12B5A5", accent2: null, theme: "dark" }));
  await snap({ appType: "commerce", theme: "light", tpl: { intro: 2, words: 1, features: 1, data: 1, line: 1, end: 1 } }, 16.6, "light-end-download.png");
  if (errors.length) throw new Error(errors.join("\n"));
});

test("下載卡的 QR Code 解得出網址", async ({ page, browserName }) => {
  test.skip(browserName !== "chromium");
  const { PNG } = await import("pngjs");
  const jsQR = (await import("jsqr")).default;
  await page.goto("/");
  await page.waitForFunction(() => (window as unknown as { __pfk?: Hook }).__pfk?.ready());
  for (const [theme, url] of [["dark", "Pawtrail.APP/DL?ref=Film"], ["light", "https://example.com/beta?ref=film"]]) {
    await page.evaluate(([theme, url]) => {
      const h = (window as unknown as { __pfk: Hook }).__pfk;
      h.update({ theme, tpl: { intro: 0, words: 0, features: 0, data: 0, line: 0, end: 1 } });
      h.seek(16.7);
    }, [theme, url]);
    await page.evaluate((url) => (window as unknown as { __pfk: { setUrl(u: string): void; seek(t: number): void } }).__pfk.setUrl(url), url);
    await page.evaluate(() => (window as unknown as { __pfk: Hook }).__pfk.seek(16.7));
    await page.waitForTimeout(200);
    const data = await page.evaluate(() => (document.querySelector('[data-testid="preview"]') as HTMLCanvasElement).toDataURL("image/png"));
    const png = PNG.sync.read(Buffer.from(data.split(",")[1], "base64"));
    const code = jsQR(new Uint8ClampedArray(png.data), png.width, png.height);
    const want = url.startsWith("http") ? url : "https://pawtrail.app/DL?ref=Film"; // host lowercased, path kept
    console.log(`${theme}：QR 解出 ${code?.data ?? "（解不出）"}`);
    if (code?.data !== want) throw new Error(`QR 不符：要 ${want}，得到 ${code?.data}`);
  }
});
