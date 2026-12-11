// Screenshots pro Schritt und Ansicht nach shots/ (gitignored).
// Aufruf:
//   npm run shots                     → alle Schritte, Ansicht "schritt"
//   npm run shots -- 3                → nur Schritt 3, alle Ansichten
//   npm run shots -- 2-4 vorne oben   → Schritte 2..4, Ansichten vorne + oben
// Ansichten: schritt, perspektive, vorne, oben, links, rechts
import { chromium } from './pw.mjs';
import { mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { startServer } from './serve.mjs';

const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'shots');
mkdirSync(out, { recursive: true });
const [range, ...viewArgs] = process.argv.slice(2);
const allViews = ['schritt', 'perspektive', 'vorne', 'oben', 'links', 'rechts'];

const server = await startServer(0);
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
// HANDY=1 → iPhone-Größe (375 × 667) zum Prüfen des Handy-Layouts
const handy = !!process.env.HANDY;
const page = await browser.newPage(handy
  ? { viewport: { width: 375, height: 667 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }
  : { viewport: { width: 1400, height: 900 }, deviceScaleFactor: Number(process.env.DPR) || 1 });
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
await page.goto(`http://127.0.0.1:${server.address().port}/#schritt-0`);
await page.waitForFunction(() => window.__desk?.ready);
const count = await page.evaluate(() => window.__desk.count);
// RAUMLICHT=nacht|abend → Umgebung dunkler; PARAMS="licht=2,tischhoehe=1500" → Regler nach dem Schrittwechsel setzen
const raum = process.env.RAUMLICHT || '';
if (raum) await page.evaluate((r) => window.__desk.raumlicht(r), raum);
const extra = (process.env.PARAMS || '').split(',').filter(Boolean).map((kv) => kv.split('=')).map(([k, v]) => [k, Number(v)]);

let from = 0, to = count - 1;
if (range) { const [a, b] = range.split('-').map(Number); from = a; to = Number.isFinite(b) ? b : a; }
const views = viewArgs.length ? viewArgs : range && !range.includes('-') ? allViews : ['schritt'];

for (let i = from; i <= to; i++) {
  for (const v of views) {
    await page.evaluate(([n, view, ex]) => { window.__desk.goTo(n); for (const [k, w] of ex) window.__desk.setParam(k, w); window.__desk.view(view); }, [i, v, extra]);
    await page.waitForTimeout(250);
    const file = join(out, `schritt-${String(i).padStart(2, '0')}-${v}${handy ? '-handy' : ''}${raum ? `-${raum}` : ''}.png`);
    await page.screenshot({ path: file });
    console.log(file);
  }
}
await browser.close();
server.close();
if (errors.length) { console.error('Fehler:\n' + errors.join('\n')); process.exit(1); }
