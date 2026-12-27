// Findet Teile, die sich durchdringen (Mesh gegen Mesh als orientierte Boxen, SAT-Test).
// Aufruf: npm run kollision -- [schritt]          (ohne Nummer: letzter Schritt)
//         PARAMS="tischhoehe=750" npm run kollision -- 91
//         npm run kollision -- 1-91         (Bereich: je Paar, in welchen Schritten es auftritt)
//         TIEFE=5 → nur Durchdringungen ab 5 mm melden (Standard 3 mm)
// Gewollte Durchdringungen (Kabel durch Löcher, Säulen durch Platten …) stehen in ERLAUBT.
import { chromium } from './pw.mjs';
import { startServer } from './serve.mjs';

const ERLAUBT = [
  // [Teil-A-Präfix, Teil-B-Präfix] – Reihenfolge egal
  ['boden', ''], ['wand', ''], ['decke', ''],
  ['saeule-', 'unterplatte'], ['saeule-', 'box-'], ['saeule-', 'schrank-'], ['fuss-', 'box-'],     // Säulen fahren durch Löcher / Boxen verdecken Beine
  ['schrank-', 'schublade-'], ['schrank-', 'muell'], ['schrank-', 'schranklicht'], ['box-vorne', 'homelab-'], ['schrank-links', 'drucker-auszug'],   // Inhalt in Korpus
  ['kabeldurchlaesse', 'platte-seite'], ['kabeldurchlaesse', 'konsole-vorne'],                   // Hülse durch Platte + Bohrung in der Konsole
  ['kabelkanal', 'steckdose'], ['muell-einwurf-unten', 'muelleimer'], ['muellroehre', 'muelleimer'],
  ['mikrofon', 'platte-haupt'], ['kameralicht', 'platte-haupt'], ['kameralicht', 'zarge'], ['kuenstlerlicht', 'platte-seite'], ['kuenstlerlicht', 'zarge'],   // Klemmen
  ['monitor-arme', 'monitor-'], ['monitorlicht', 'monitor-'], ['eck-regal', 'handyhalterung'],   // Halter/Klemmen am Gerät
  ['versteckkasten', 'platte-haupt'], ['led-unten', ''], ['keil-auszug', 'werkstatt-set'],   // Werkstatt-Set liegt im Keil-Auszug
  ['box-', 'muell'], ['box-', 'kabelspine'], ['schrank-links', 'kabelspine'], ['pc-kabel', 'schrank-rechts'], ['schrank-rechts', 'pc-tuer'],                     // frühe Platzhalter-Boxen: Inhalt liegt innen
  ['konsole-', 'traeger-'], ['regal', 'regal-staebe'],                                             // Holzverbindungen / Stäbe in Haltern
  ['airbrush-abluft', 'turm-schublade'], ['maus', 'schreibtischmatte'], ['maus', 'platte-haupt'],   // Maus-Schale: untere Hälfte steckt im Pad (Optik)                                                           // Schlauch wird zum Öffnen abgezogen (Hinweis in Schritt 29)                                            // eingelassen / LED-Leisten kleben
];
const arg = process.argv[2];
const tiefe = Number(process.env.TIEFE || 3) / 1000;   // Meter
const params = (process.env.PARAMS || 'tischhoehe=1100').split(',').filter(Boolean).map((s) => s.split('=')).map(([k, v]) => [k, Number(v)]);

const server = await startServer(0);
const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(`http://127.0.0.1:${server.address().port}/`);
await page.waitForFunction(() => window.__desk?.ready);
let [von, bis] = arg && arg.includes('-') ? arg.split('-').map(Number) : [arg === undefined ? undefined : Number(arg)];
if (bis === undefined) bis = von;
const laeufe = [];
for (let n = von; ; n++) {
  laeufe.push(await page.evaluate(([n, ps]) => {
    const d = window.__desk;
    d.goTo(n === null ? d.count - 1 : n);
    for (const [k, v] of ps) d.setParam(k, v);
    return { step: d.current(), error: d.error(), boxen: d.meshBoxen(), namen: Object.fromEntries(d.parts().map((p) => [p.id, p.name])) };
  }, [n === undefined || Number.isNaN(n) ? null : n, params]));
  if (!(n < bis)) break;
}
await browser.close();
server.close();

// Orientierte Box aus lokaler Box + Matrix (column-major)
function obb(b) {
  const e = b.m, c = [(b.min[0] + b.max[0]) / 2, (b.min[1] + b.max[1]) / 2, (b.min[2] + b.max[2]) / 2];
  const h = [(b.max[0] - b.min[0]) / 2, (b.max[1] - b.min[1]) / 2, (b.max[2] - b.min[2]) / 2];
  const ax = [[e[0], e[1], e[2]], [e[4], e[5], e[6]], [e[8], e[9], e[10]]];
  const len = ax.map((a) => Math.hypot(...a));
  const mitte = [e[0] * c[0] + e[4] * c[1] + e[8] * c[2] + e[12], e[1] * c[0] + e[5] * c[1] + e[9] * c[2] + e[13], e[2] * c[0] + e[6] * c[1] + e[10] * c[2] + e[14]];
  const u = ax.map((a, i) => a.map((v) => v / (len[i] || 1)));
  const hw = h.map((v, i) => v * len[i]);
  // Welt-AABB für schnellen Vortest
  const r = [0, 1, 2].map((k) => u.reduce((s, a, i) => s + Math.abs(a[k]) * hw[i], 0));
  return { mitte, u, hw, lo: mitte.map((v, k) => v - r[k]), hi: mitte.map((v, k) => v + r[k]), id: b.id, typ: b.typ };
}
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const kreuz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
// kleinste Überlappung über alle Trennachsen (≤ 0 → getrennt)
function eindringen(A, B) {
  const d = [B.mitte[0] - A.mitte[0], B.mitte[1] - A.mitte[1], B.mitte[2] - A.mitte[2]];
  const achsen = [...A.u, ...B.u];
  for (const a of A.u) for (const b of B.u) { const k = kreuz(a, b); const l = Math.hypot(...k); if (l > 1e-6) achsen.push(k.map((v) => v / l)); }
  let min = Infinity;
  for (const n of achsen) {
    const ra = A.u.reduce((s, a, i) => s + Math.abs(dot(a, n)) * A.hw[i], 0);
    const rb = B.u.reduce((s, b, i) => s + Math.abs(dot(b, n)) * B.hw[i], 0);
    const o = ra + rb - Math.abs(dot(d, n));
    if (o < min) min = o;
    if (min <= 0) return 0;
  }
  return min;
}
const erlaubt = (a, b) => ERLAUBT.some(([x, y]) => (a.startsWith(x) && b.startsWith(y)) || (a.startsWith(y) && b.startsWith(x)));
let gesamt = 0;
const ueber = new Map(), bereich = laeufe.length > 1;
for (const res of laeufe) {
if (res.error) { console.error(res.error); process.exit(1); }
// Kabel (Stäbe/Schläuche) und Formen mit Aussparungen (Extrude/Shape/Lathe, gebogene Bildschirme) sind als Box zu grob → nur mit ALLE=1
const grob = (b) => b.kabel || (b.typ === 'CylinderGeometry' && Math.min(b.max[0] - b.min[0], b.max[2] - b.min[2]) <= 10 && b.max[1] - b.min[1] > 80) || /Extrude|Shape|Lathe|Tube|Torus|Ring/.test(b.typ) || (b.id === 'monitor-ultrawide' && b.typ === 'CylinderGeometry');
const nurPaar = process.env.PAAR ? process.env.PAAR.split(',') : null;
const B = res.boxen.filter((b) => process.env.ALLE || !grob(b)).filter((b) => !nurPaar || nurPaar.includes(b.id)).map((b) => Object.assign(obb(b), { kabel: b.kabel }));
const paare = new Map();
for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) {
  const a = B[i], b = B[j];
  if (a.id === b.id || erlaubt(a.id, b.id)) continue;
  if (a.lo[0] > b.hi[0] || b.lo[0] > a.hi[0] || a.lo[1] > b.hi[1] || b.lo[1] > a.hi[1] || a.lo[2] > b.hi[2] || b.lo[2] > a.hi[2]) continue;
  const t = eindringen(a, b);
  if (t <= tiefe) continue;
  const key = [a.id, b.id].sort().join(' ⟷ ');
  const p = paare.get(key) || { n: 0, max: 0, ort: null };
  p.n++; if (t > p.max) { p.max = t; p.typ = `${a.id === key.split(' ⟷ ')[0] ? a.typ + '/' + b.typ : b.typ + '/' + a.typ}`; p.ort = a.mitte.map((v, k) => Math.round(((v + b.mitte[k]) / 2) * 1000)); }
  paare.set(key, p);
}
const liste = [...paare.entries()].sort((x, y) => y[1].max - x[1].max);
if (bereich) { for (const [k, p] of liste) { const u = ueber.get(k) || { schritte: [], max: 0, ort: p.ort }; u.schritte.push(res.step); if (p.max > u.max) { u.max = p.max; u.ort = p.ort; } ueber.set(k, u); } continue; }
console.log(`Schritt ${res.step} (${params.map((p) => p.join('=')).join(', ')}): ${liste.length} Teil-Paare durchdringen sich > ${tiefe * 1000} mm`);
if (nurPaar) for (const b of B) console.log(b.id, b.typ, 'Mitte', b.mitte.map((v) => Math.round(v * 1000)).join(','), 'halb', b.hw.map((v) => Math.round(v * 1000)).join(','));
for (const [k, p] of liste) console.log(`${String(Math.round(p.max * 1000)).padStart(5)} mm  ${k}  (${p.n}×, ${p.typ.replace(/Geometry/g, '')}, bei ≈ [${p.ort.join(', ')}])`);
gesamt += liste.length;
}
if (bereich) {
  const zus = (l) => l.reduce((r, n) => { const x = r[r.length - 1]; if (x && x[1] === n - 1) x[1] = n; else r.push([n, n]); return r; }, []).map(([a, b]) => (a === b ? a : `${a}–${b}`)).join(', ');
  console.log(`Schritte ${von}–${bis} (${params.map((p) => p.join('=')).join(', ')}): ${ueber.size} Teil-Paare`);
  for (const [k, u] of [...ueber.entries()].sort((x, y) => y[1].max - x[1].max)) console.log(`${String(Math.round(u.max * 1000)).padStart(5)} mm  ${k}  Schritte ${zus(u.schritte)}  bei ≈ [${u.ort.join(', ')}]`);
}
