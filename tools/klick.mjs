// Antippen testen: node tools/klick.mjs <schritt> '["teil-id", …]' – tippt jedes Teil an (wie ein Finger) und zeigt geänderte Regler.
import { chromium } from './pw.mjs';
import { startServer } from './serve.mjs';
const server = await startServer(0);
const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 900, height: 700 } });
await pg.goto(`http://127.0.0.1:${server.address().port}/#schritt-${process.argv[2]}`);
await pg.waitForFunction(() => window.__desk?.ready);
for (const id of JSON.parse(process.argv[3])) {
  const vor = await pg.evaluate(() => window.__desk.werte());
  const l = await pg.evaluate((id) => window.__desk.tippe(id), id);
  await pg.waitForTimeout(900);
  const nach = await pg.evaluate(() => window.__desk.werte());
  const diff = Object.keys(nach).filter((k) => nach[k] !== vor[k]).map((k) => `${k}: ${vor[k]} → ${nach[k]}`);
  console.log(`${id}: ${l ?? '– keine Aktion –'} ${diff.join(', ')}`);
}
await b.close(); server.close();
