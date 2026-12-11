// Nahaufnahme für Detailprüfung: node tools/nah.mjs <schritt> "[x,y,z]" "[zx,zy,zz]" (Meter) ['[["regler",wert]]'] [raumlicht] [datei]
import { chromium } from './pw.mjs';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join } from 'node:path';
const root = new URL('..', import.meta.url).pathname;
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.mjs': 'text/javascript' };
const server = createServer(async (q, r) => { try { const p = join(root, decodeURIComponent(q.url.split('?')[0].split('#')[0]) === '/' ? 'index.html' : decodeURIComponent(q.url.split('?')[0])); r.writeHead(200, { 'content-type': types[extname(p)] || 'application/octet-stream' }); r.end(await readFile(p)); } catch { r.writeHead(404); r.end(); } }).listen(0);
const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 900, height: 700 } });
await pg.goto(`http://127.0.0.1:${server.address().port}/#schritt-${process.argv[2]}`);
await pg.waitForFunction(() => window.__desk?.ready);
await pg.evaluate(([cam, tgt, ex, raum]) => { for (const [k, v] of ex) window.__desk.setParam(k, v); if (raum) window.__desk.raumlicht(raum); window.__desk.kamera(cam, tgt); }, [JSON.parse(process.argv[3]), JSON.parse(process.argv[4]), JSON.parse(process.argv[5] || '[]'), process.argv[6] || '']);
await pg.waitForTimeout(Number(process.env.WARTE || 400));
await pg.screenshot({ path: process.argv[7] || '/tmp/claude-0/s/401964857468/scratchpad/nah.png' });
await b.close(); server.close();
