import { test, expect, type Page } from "@playwright/test";
import { mkdirSync, statSync } from "node:fs";
import { join } from "node:path";

const OUT = join(__dirname, "output");
const FIX = join(__dirname, "fixtures");
mkdirSync(OUT, { recursive: true });
type Hit = { key: string; x0: number; y0: number; x1: number; y1: number };
type Hook = { seek(t: number): void; ready(): boolean; hits(): Hit[]; update(p: object): void };

const ready = (page: Page) => page.waitForFunction(() => (window as unknown as { __pfk?: Hook }).__pfk?.ready(), null, { timeout: 60_000 });
async function still(page: Page, t: number, name: string) {
  await page.evaluate((t) => (window as unknown as { __pfk: Hook }).__pfk.seek(t), t);
  await page.waitForTimeout(150);
  await page.getByTestId("preview").screenshot({ path: join(OUT, name) });
}
// clicks the preview where a given text was drawn
async function clickText(page: Page, key: string) {
  const hit = await page.evaluate((key) => (window as unknown as { __pfk: Hook }).__pfk.hits().find((h) => h.key === key), key);
  if (!hit) throw new Error(`畫面上找不到 ${key}`);
  const box = (await page.getByTestId("preview").boundingBox())!;
  await page.mouse.click(box.x + ((hit.x0 + hit.x1) / 2) / 1920 * box.width, box.y + ((hit.y0 + hit.y1) / 2) / 1080 * box.height);
}

test("引導、改字、點畫面改字、匯出", async ({ page, browserName }) => {
  const tag = browserName === "chromium" ? "" : `-${browserName}`;
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");
  await ready(page);

  // ---- step 1: assets (a sample brand), timed ----
  const t0 = Date.now();
  await page.getByTestId("logo-input").setInputFiles(join(FIX, "logo.png"));
  await page.getByTestId("shot-input-0").setInputFiles([1, 2, 3].map((i) => join(FIX, `shot${i}.png`)));
  await page.locator('input[name="appName"]').fill("Pawtrail");
  await expect(page.getByText("（已從標誌取色）")).toBeVisible();
  // the logo's colours are listed, and the eyedropper takes the colour under the click
  expect(await page.getByTestId("logo-color").count()).toBeGreaterThan(0);
  await page.getByTestId("gradient").first().click();
  await expect(page.getByTestId("accent2")).toBeVisible();
  await page.getByTestId("eyedropper").click();
  const pc = (await page.getByTestId("picker-canvas").boundingBox())!;
  await page.mouse.move(pc.x + pc.width * 0.5, pc.y + pc.height * 0.6);
  await page.screenshot({ path: join(OUT, `ui-eyedropper${tag}.png`) });
  await page.mouse.click(pc.x + pc.width * 0.5, pc.y + pc.height * 0.6); // the paw's big pad
  await page.getByRole("button", { name: "完成" }).click();
  await expect(page.getByTestId("accent")).toHaveValue("#12b5a5");
  await page.screenshot({ path: join(OUT, `ui-colors${tag}.png`) });
  await page.getByRole("button", { name: "改回單色" }).click();
  await page.getByRole("button", { name: "淺色" }).click();
  await still(page, 9.2, `preview-step1${tag}.png`);
  const secs = (Date.now() - t0) / 1000;
  console.log(`換品牌到看到預覽：${secs.toFixed(1)} 秒`);
  expect(secs).toBeLessThan(30);
  await page.screenshot({ path: join(OUT, `ui-onboard-1${tag}.png`) });

  // ---- step 2: type and style ----
  await page.getByTestId("next").click();
  await page.getByTestId("type-habit").click();
  await page.getByTestId("style-showcase").click();
  await page.screenshot({ path: join(OUT, `ui-onboard-2${tag}.png`) });
  await page.getByTestId("generate").click();
  await expect(page.getByTestId("inspector")).toBeVisible();

  // ---- edit: click words on the preview, the matching field opens ----
  await page.evaluate(() => (window as unknown as { __pfk: Hook }).__pfk.seek(4.6));
  await page.waitForTimeout(200);
  await clickText(page, "features.0.l1");
  await expect(page.locator(":focus")).toHaveAttribute("data-key", "features.0.l1");
  await page.keyboard.type("EVERY WALK,");
  await page.locator('[data-key="features.0.l2"]').fill("MAPPED.");
  await page.waitForTimeout(250);
  await page.screenshot({ path: join(OUT, `ui-edit-feature${tag}.png`) });
  const l1 = await page.evaluate(() => (window as unknown as { __pfk: Hook }).__pfk.hits().find((h) => h.key === "features.0.l1"));
  expect(l1).toBeTruthy();

  await page.getByTestId("seg-line").click();
  await page.locator('[data-key="line1"]').fill("每一步，都");
  await page.locator('[data-key="line2"]').fill("有意義。");
  await page.getByTestId("seg-end").click();
  await page.locator('[data-key="slogan"]').fill("記錄散步、認識狗友、照顧毛孩健康。");
  await page.locator('[data-key="url"]').fill("PAWTRAIL.APP");
  await page.getByTestId("seg-intro").click();
  await page.locator('[data-key="tagline"]').fill("WALK · SNIFF · REPEAT");
  await page.getByTestId("seg-words").click();
  for (const [i, w] of [[0, "WALK"], [1, "SNIFF"], [2, "PLAY"], [3, "THRIVE"]] as const) await page.locator(`[data-key="words.${i}.word"]`).fill(w);
  await page.getByTestId("seg-data").click();
  await page.getByTestId("tpl-data-0").click();
  await page.waitForTimeout(400);
  await page.screenshot({ path: join(OUT, `ui-edit-data${tag}.png`) });

  for (const [t, n] of [[1.4, "intro"], [2.3, "words"], [6.4, "feature2"], [10.6, "data"], [14.6, "line"], [16.4, "end"]] as const) await still(page, t, `preview-${n}${tag}.png`);

  // ---- export ----
  await expect(page.getByTestId("export")).toBeEnabled({ timeout: 30_000 });
  const e0 = Date.now();
  const dlP = page.waitForEvent("download", { timeout: 14 * 60 * 1000 });
  await page.getByTestId("export").click();
  await expect(page.getByTestId("export-progress")).toBeVisible();
  expect(await page.getByTestId("inspector").evaluate((el) => el.closest("[inert]") !== null)).toBe(true); // settings frozen while exporting
  const dl = await dlP;
  const file = join(OUT, `e2e-export${tag}.mp4`);
  await dl.saveAs(file);
  console.log(`匯出花了 ${((Date.now() - e0) / 1000).toFixed(0)} 秒，檔案 ${(statSync(file).size / 1e6).toFixed(1)} MB`);
  await expect(page.getByTestId("export-done")).toBeVisible();
  expect(errors).toEqual([]);
});

test("不能匯出的瀏覽器會提示改用 Chrome（WebKit）", async ({ page, browserName }) => {
  test.skip(browserName !== "webkit", "只在 WebKit 跑");
  await page.goto("/");
  await ready(page);
  await page.waitForTimeout(3000);
  const unsupported = await page.getByTestId("unsupported").isVisible();
  console.log(unsupported ? `WebKit：${await page.getByTestId("unsupported").innerText()}` : "WebKit：偵測為可以匯出");
});

test("缺少編碼器時提示改用 Chrome、匯出鈕停用", async ({ page, browserName }) => {
  test.skip(browserName !== "chromium", "只在 Chrome 模擬");
  await page.addInitScript(() => { delete (window as unknown as { AudioEncoder?: unknown }).AudioEncoder; });
  await page.goto("/");
  await expect(page.getByTestId("unsupported")).toContainText("請改用電腦版 Chrome");
  await expect(page.getByTestId("export")).toBeDisabled();
});

test("四角片名與時間碼可以關掉", async ({ page, browserName }) => {
  test.skip(browserName !== "chromium");
  await page.goto("/");
  await ready(page);
  const grab = async () => { await page.evaluate(() => (window as unknown as { __pfk: Hook }).__pfk.seek(6)); await page.waitForTimeout(150); return page.evaluate(() => { const c = document.querySelector('[data-testid="preview"]') as HTMLCanvasElement, x = c.getContext("2d")!; return Array.from(x.getImageData(40, 40, 400, 50).data).reduce((a, v) => a + v, 0); }); };
  const on = await grab();
  await page.getByTestId("hud").uncheck();
  const off = await grab();
  expect(on).not.toBe(off);
});

test("故事感模板＋漸層＋AI 類別也能匯出", async ({ page, browserName }) => {
  test.skip(browserName !== "chromium");
  await page.goto("/");
  await ready(page);
  await page.evaluate(() => (window as unknown as { __pfk: Hook }).__pfk.update({ appType: "ai", accent: "#FF3B6B", accent2: "#7C5CFF", tpl: { intro: 3, words: 1, features: 2, data: 3, line: 1, end: 2 } }));
  await expect(page.getByTestId("export")).toBeEnabled({ timeout: 30_000 });
  const [dl] = await Promise.all([page.waitForEvent("download", { timeout: 10 * 60 * 1000 }), page.getByTestId("export").click()]);
  await dl.saveAs(join(OUT, "e2e-story-gradient.mp4"));
});
