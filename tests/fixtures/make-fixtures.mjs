// Builds a sample brand ("Pawtrail", a dog-walking app) for the end-to-end test:
// a transparent logo PNG and three 1179×2556 screenshots, rendered from HTML in headless Chrome.
import { chromium } from '@playwright/test';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url));
const A = '#12B5A5', INK = '#0E1A1F', BG = '#F3F7F6';
const browser = await chromium.launch({ channel: 'chrome', headless: true });

const logo = await browser.newPage({ viewport: { width: 600, height: 600 } });
await logo.setContent(`<body style="margin:0;background:transparent"><svg width="600" height="600" viewBox="0 0 100 100">
  <circle cx="50" cy="60" r="20" fill="${A}"/><circle cx="26" cy="38" r="9" fill="${A}"/><circle cx="41" cy="24" r="9" fill="${A}"/>
  <circle cx="59" cy="24" r="9" fill="${A}"/><circle cx="74" cy="38" r="9" fill="${A}"/></svg></body>`);
await logo.screenshot({ path: join(here, 'logo.png'), omitBackground: true });

const screens = [
  ['今天的散步', '已走 3.2 公里', `<div class="map"><svg viewBox="0 0 340 300" width="100%"><path d="M20 260 C 80 200, 60 120, 140 110 S 260 60, 320 30" stroke="${A}" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="320" cy="30" r="12" fill="${INK}"/></svg></div>
    <div class="row"><b>42</b><span>分鐘</span><b>3.2</b><span>公里</span><b>5,210</b><span>步</span></div>`],
  ['毛孩檔案', 'Mochi · 柴犬 · 3 歲', `<div class="big">${'<div class="bar"></div>'.repeat(7)}</div><div class="card">本週散步 6 次</div><div class="card">體重 9.4 kg</div><div class="card">下次打疫苗 12/20</div>`],
  ['附近的狗友', '大安森林公園', `${['Lucky','Bobo','Kiki','Ruby','Max'].map((n,i)=>`<div class="card"><i style="background:${i%2?A:'#cfe3e0'}"></i>${n}<small>${200+i*130} 公尺</small></div>`).join('')}`],
];
const shot = await browser.newPage({ viewport: { width: 393, height: 852 }, deviceScaleFactor: 3 });
for (const [i, [title, sub, body]] of screens.entries()) {
  await shot.setContent(`<html><body style="margin:0;background:${BG};font-family:-apple-system,'PingFang TC';color:${INK}">
  <style>.sb{display:flex;justify-content:space-between;padding:18px 32px 0;font-weight:600}.h{padding:40px 24px 8px}h1{margin:0;font-size:32px}p{margin:4px 0 0;color:#6b7a7f}
  .map{margin:16px;background:#fff;border-radius:28px;padding:16px}.row{display:grid;grid-template-columns:repeat(6,auto);gap:4px 8px;align-items:baseline;margin:8px 24px}.row b{font-size:26px}.row span{color:#6b7a7f;font-size:13px}
  .card{margin:10px 16px;background:#fff;border-radius:22px;padding:20px;font-size:17px;font-weight:600;display:flex;align-items:center;gap:14px}.card i{width:44px;height:44px;border-radius:50%;display:block}.card small{margin-left:auto;color:#6b7a7f;font-weight:400}
  .big{margin:16px;background:#fff;border-radius:28px;height:220px;display:flex;align-items:flex-end;gap:14px;padding:20px}.bar{flex:1;background:${A};border-radius:10px;opacity:.85}
  .bar:nth-child(1){height:40%}.bar:nth-child(2){height:65%}.bar:nth-child(3){height:30%}.bar:nth-child(4){height:80%}.bar:nth-child(5){height:100%;background:${INK}}.bar:nth-child(6){height:55%}.bar:nth-child(7){height:20%}
  .tab{position:fixed;bottom:24px;left:16px;right:16px;height:64px;background:#fff;border-radius:32px;box-shadow:0 4px 20px rgba(0,0,0,.06)}</style>
  <div class="sb"><span>9:41</span><span>●●●</span></div><div class="h"><h1>${title}</h1><p>${sub}</p></div>${body}<div class="tab"></div></body></html>`);
  await shot.screenshot({ path: join(here, `shot${i + 1}.png`) });
}
await browser.close();
console.log('fixtures written');
