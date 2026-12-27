// Misst, wie lange ein Neuaufbau (Regler ändern) im Browser dauert: node tools/tempo.mjs [schritt]
import { chromium } from './pw.mjs';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join } from 'node:path';
const root = new URL('..', import.meta.url).pathname;
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
const server = createServer(async (q, r) => { try { const u = decodeURIComponent(q.url.split('?')[0]); const p = join(root, u === '/' ? 'index.html' : u); r.writeHead(200, { 'content-type': types[extname(p)] || 'application/octet-stream' }); r.end(await readFile(p)); } catch { r.writeHead(404); r.end(); } }).listen(0);
const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1200, height: 800 } });
await pg.goto(`http://127.0.0.1:${server.address().port}/#schritt-${process.argv[2] ?? 32}`);
await pg.waitForFunction(() => window.__desk?.ready);
const t = await pg.evaluate(() => { const z = []; for (let i = 0; i < 5; i++) { const a = performance.now(); window.__desk.setParam('tischhoehe', 1000 + i * 100); z.push(performance.now() - a); } return z; });
const n = await pg.evaluate(() => { let m = 0; window.__desk.parts(); return m; });
console.log('Neuaufbau ms:', t.map((x) => Math.round(x)).join(', '));
await b.close(); server.close();
