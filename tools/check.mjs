// Rendert JEDEN Schritt in Chromium und bricht ab, sobald etwas schiefgeht:
// Konsolenfehler, Exceptions in build(), doppelte IDs, Teile unter dem Boden.
// Aufruf: npm run check
import { chromium } from './pw.mjs';
import { startServer } from './serve.mjs';

const server = await startServer(0);
const url = `http://127.0.0.1:${server.address().port}/`;
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const page = await browser.newPage({ viewport: { width: 1400, height: 900 } });
const problems = [];
page.on('console', (m) => { if (m.type() === 'error') problems.push(`Konsole: ${m.text()}`); });
page.on('pageerror', (e) => problems.push(`Exception: ${e.message}`));

// CHECK_DIST=1 → gebaute Einzeldatei prüfen; NO_WEBGL2=1 → altes Gerät ohne WebGL2 simulieren
if (process.env.NO_WEBGL2) {
  await page.addInitScript(() => {
    const orig = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...a) { return type === 'webgl2' ? null : orig.call(this, type, ...a); };
  });
}
await page.goto(url + (process.env.CHECK_DIST ? 'dist/index.html' : '') + '#schritt-0');
await page.waitForFunction(() => window.__desk?.ready, null, { timeout: 15000 });
const count = await page.evaluate(() => window.__desk.count);

for (let i = Number(process.env.START || 0); i < count; i++) {
  const r = await page.evaluate((n) => {
    window.__desk.goTo(n);
    const parts = window.__desk.parts();
    const below = parts.filter((p) => p.id !== 'boden' && window.__desk.bounds(p.id).min[1] < -1).map((p) => p.id);
    return { error: window.__desk.error(), n: parts.length, below };
  }, i);
  if (r.error) problems.push(`Schritt ${i}: ${r.error}`);
  // Jeden Regler an Minimum und Maximum testen
  const extremes = await page.evaluate((n) => {
    const d = window.__desk; const out = [];
    for (const p of d.params()) {
      for (const v of [p.min, p.max]) {
        d.setParam(p.name, v);
        const below = d.parts().filter((x) => x.id !== 'boden' && d.bounds(x.id).min[1] < -1).map((x) => x.id);
        out.push({ name: p.name, v, error: d.error(), below });
      }
      d.setParam(p.name, p.start);
    }
    return out;
  }, i);
  for (const e of extremes) {
    if (e.error) problems.push(`Schritt ${i}, ${e.name}=${e.v}: ${e.error}`);
    if (e.below.length) problems.push(`Schritt ${i}, ${e.name}=${e.v}: Teile unter dem Fußboden: ${e.below.join(', ')}`);
  }
  if (r.below.length) problems.push(`Schritt ${i}: Teile unter dem Fußboden: ${r.below.join(', ')}`);
  console.log(`Schritt ${i}: ${r.n} Teile ${r.error ? '✗' : '✓'}`);
}

await browser.close();
server.close();
if (problems.length) { console.error('\nPROBLEME:\n- ' + problems.join('\n- ')); process.exit(1); }
console.log(`\nAlle ${count} Schritte OK.`);
