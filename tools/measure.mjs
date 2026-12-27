// Gibt für einen Schritt alle Teile mit Bounding-Box in mm aus (gemessen im echten Modell).
// Aufruf: npm run masse -- 3        (ohne Nummer: letzter Schritt)
//         npm run masse -- 3 --json
import { chromium } from './pw.mjs';
import { startServer } from './serve.mjs';

const arg = process.argv[2];
const json = process.argv.includes('--json');
const server = await startServer(0);
const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(`http://127.0.0.1:${server.address().port}/`);
await page.waitForFunction(() => window.__desk?.ready);
const res = await page.evaluate((n) => {
  const d = window.__desk;
  d.goTo(n === undefined || n === '--json' ? d.count - 1 : Number(n));
  return { step: d.current(), error: d.error(), parts: d.parts().map((p) => ({ id: p.id, name: p.name, addedIn: p.addedIn, changedIn: p.changedIn, ...d.bounds(p.id) })) };
}, arg);
await browser.close();
server.close();
if (res.error) { console.error(res.error); process.exit(1); }
if (json) { console.log(JSON.stringify(res, null, 1)); process.exit(0); }
console.log(`Schritt ${res.step} – Bounding-Boxen in mm (min → max, Größe)`);
for (const p of res.parts) {
  const size = p.max.map((v, i) => v - p.min[i]);
  console.log(`${p.id.padEnd(24)} [${p.min.join(', ')}] → [${p.max.join(', ')}]  = ${size.join(' × ')}  (seit ${p.addedIn}${p.changedIn !== p.addedIn ? `, geändert ${p.changedIn}` : ''})`);
}
