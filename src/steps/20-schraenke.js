// Schritt 20 (Aufgabe 15) – Die schwarzen Boxen werden Schränke mit (teils Custom-)Schubladen.
// Spezifikation: docs/schritte/20-schraenke.md
import { UNTERPLATTE } from './05-unterplatte-boxen.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const W = 18;                 // Plattenstärke Korpus
const Z_VORNE = 1800, TIEFE = 380;
// Fronten von oben nach unten: [y0, y1]
export const FRONTEN = [[460, 600], [320, 455], [170, 315], [40, 165]];

/** Korpus aus Platten (offen nach vorne). Gibt eine Gruppe zurück. */
export function korpus(ctx, id, name, x0, x1, y0, y1, z0, z1, extra = {}) {
  const { THREE } = ctx;
  const g = new THREE.Group();
  const p = (sx, sy, sz, cx, cy, cz) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), ctx.mat('kunststoff_schwarz'));
    m.position.set(cx, cy, cz); m.castShadow = m.receiveShadow = true; m.userData.partId = id; g.add(m);
  };
  p(W, y1 - y0, z1 - z0, x0 + W / 2, (y0 + y1) / 2, (z0 + z1) / 2);
  p(W, y1 - y0, z1 - z0, x1 - W / 2, (y0 + y1) / 2, (z0 + z1) / 2);
  p(x1 - x0 - 2 * W, W, z1 - z0, (x0 + x1) / 2, y0 + 30 + W / 2, (z0 + z1) / 2);
  p(x1 - x0 - 2 * W, y1 - y0 - 30, W, (x0 + x1) / 2, (y0 + 30 + y1) / 2, z0 + W / 2);
  if (extra.zwischen) extra.zwischen.forEach((x) => p(W, y1 - y0 - 30, z1 - z0, x, (y0 + 30 + y1) / 2, (z0 + z1) / 2));
  return ctx.add(id, g, { name, masse: `${x1 - x0} × ${y1 - y0} × ${z1 - z0}`, material: 'kunststoff_schwarz' });
}

/** Schublade: Front bündig bei zFront, Kasten nach hinten; auszug in mm. */
export function schublade(ctx, id, name, x0, x1, y0, y1, zFront, tiefe, auszug, einsatz = 0) {
  const { THREE } = ctx;
  const g = new THREE.Group();
  const p = (sx, sy, sz, cx, cy, cz, mat = 'kunststoff_schwarz') => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), ctx.mat(mat));
    m.position.set(cx, cy, cz + auszug); m.castShadow = m.receiveShadow = true; m.userData.partId = id; g.add(m);
  };
  const xm = (x0 + x1) / 2, b = x1 - x0, h = y1 - y0;
  const fr = new THREE.Mesh(new RoundedBoxGeometry(b - 3, h - 3, W, 2, 3), ctx.mat('lack_schwarz'));   // Front (3 mm Fuge)
  fr.position.set(xm, (y0 + y1) / 2, zFront - W / 2 + auszug); fr.castShadow = fr.receiveShadow = true; fr.userData.partId = id; g.add(fr);
  const gb = Math.min(160, b * 0.6);
  p(gb, 8, 10, xm, y1 - 22, zFront + 14, 'alu');                                         // Griffleiste
  [-1, 1].forEach((s) => p(8, 8, 10, xm + s * (gb / 2 - 10), y1 - 22, zFront + 5, 'alu'));  // Stützen
  const ik0 = x0 + 15, ik1 = x1 - 15, kh = h - 30, zh = zFront - tiefe;                  // Kasten
  p(ik1 - ik0, 10, tiefe - W, (ik0 + ik1) / 2, y0 + 10, zh + (tiefe - W) / 2, 'birke_multiplex');
  [ik0 + 6, ik1 - 6].forEach((x) => p(12, kh, tiefe - W, x, y0 + 15 + kh / 2, zh + (tiefe - W) / 2, 'birke_multiplex'));
  p(ik1 - ik0, kh, 12, (ik0 + ik1) / 2, y0 + 15 + kh / 2, zh + 6, 'birke_multiplex');
  for (let i = 1; i < einsatz; i++) {                                                    // Custom-Einsatz
    p(6, kh * 0.7, tiefe - W - 12, ik0 + (ik1 - ik0) * i / einsatz, y0 + 15 + kh * 0.35, zh + (tiefe - W) / 2, 'filz_grau');
    p(ik1 - ik0, kh * 0.7, 6, (ik0 + ik1) / 2, y0 + 15 + kh * 0.35, zh + (tiefe - W) * i / einsatz, 'filz_grau');
  }
  return ctx.add(id, g, { name, masse: `Front ${b} × ${h}, ${tiefe} tief`, material: 'kunststoff_schwarz' });
}

export default {
  titel: 'Schränke mit Schubladen',
  kurz: 'Die schwarzen Boxen sind jetzt Schränke: je 4 Schubladen, die obersten mit Custom-Einsätzen; rechts eine Tür zum Mülleimer.',
  beschreibung: [
    'Die beiden Boxen unter der unteren Platte sind Schränke (Korpus 18 mm, schwarz).',
    'Links 4 Schubladen 50 cm breit, rechts 4 Schubladen 30 cm breit – die obersten mit Custom-Fächern (Filz).',
    'Rechts außen eine Tür, dahinter der Mülleimer aus Schritt 12.',
    'Regler „Schubladen öffnen“ zieht alles raus.',
  ],
  offeneFragen: [
    'Anzahl/Höhen der Schubladen angenommen; welche custom sind und was rein kommt → Ordnungsplan (Aufgabe 19).',
    'Schubladen nur 38 cm tief (die Säule läuft durch den Schrank).',
  ],
  parameter: {
    schubladen: { label: 'Schubladen öffnen', min: 0, max: 350, start: 0, schritt: 10, einheit: 'cm', klick: ['schublade-', 'muell-tuer', 'homelab-schublade-', 'schrank-'],
      presets: [{ label: 'Zu', wert: 0 }, { label: 'Offen', wert: 350 }] },
  },
  ansicht: { parameter: { tischhoehe: 1100, schubladen: 300 } },
  kamera: { position: [0, 1.35, 3.7], ziel: [0, 0.3, 1.6] },

  build(ctx) {
    const { THREE } = ctx;
    const a = ctx.param('schubladen');
    const yO = UNTERPLATTE.BOX_H;
    ctx.remove('box-links'); ctx.remove('box-rechts');
    korpus(ctx, 'schrank-links', 'Schrank links (Korpus)', -950, -450, 0, yO, 1000, Z_VORNE);
    korpus(ctx, 'schrank-rechts', 'Schrank rechts (Korpus)', 450, 950, 0, yO, 1000, Z_VORNE, { zwischen: [757] });
    FRONTEN.forEach(([y0, y1], i) => {
      schublade(ctx, `schublade-l${i + 1}`, `Schublade links ${i + 1}${i === 0 ? ' (Custom-Fächer)' : ''}`, -947, -453, y0, y1, Z_VORNE, TIEFE, a * (i === 0 ? 1 : 0.6 + 0.1 * i), i === 0 ? 4 : 0);
      schublade(ctx, `schublade-r${i + 1}`, `Schublade rechts ${i + 1}${i === 0 ? ' (Custom-Fächer)' : ''}`, 453, 754, y0, y1, Z_VORNE, TIEFE, a * (i === 0 ? 1 : 0.6 + 0.1 * i), i === 0 ? 3 : 0);
    });
    // Tür vor dem Mülleimer: Scharnier rechts (X 948)
    const tuer = new THREE.Group();
    tuer.position.set(948, 0, Z_VORNE);
    tuer.rotation.y = -THREE.MathUtils.degToRad(90 * a / 350);
    const t = new THREE.Mesh(new THREE.BoxGeometry(188, 560, W), ctx.mat('kunststoff_schwarz'));
    t.position.set(-94, 320, -W / 2); t.castShadow = true; t.userData.partId = 'muell-tuer';
    const gr = new THREE.Mesh(new THREE.BoxGeometry(14, 80, 14), ctx.mat('alu'));
    gr.position.set(-170, 480, 7); gr.userData.partId = 'muell-tuer';
    tuer.add(t, gr);
    ctx.add('muell-tuer', tuer, { name: 'Tür Mülleimer', masse: '188 × 560', material: 'kunststoff_schwarz' });

    ctx.dim('mass-schublade-tiefe', { from: [-960, 610, Z_VORNE - TIEFE], to: [-960, 610, Z_VORNE], label: '380 mm tief' });
    ctx.dim('mass-schublade-breite', { from: [-947, 620, Z_VORNE + a + 20], to: [-453, 620, Z_VORNE + a + 20], label: '494 mm' });
    ctx.dim('mass-schublade-r', { from: [453, 620, Z_VORNE + a + 20], to: [754, 620, Z_VORNE + a + 20], label: '301 mm' });
    ctx.hinweis('Schrank links: 4 Schubladen.', [-700, 400, Z_VORNE + a * 0.8], { masse: ['mass-schublade-breite', 'mass-schublade-tiefe'], details: ['Fronten 140 / 135 / 145 / 125 mm hoch.', 'Nur 38 cm tief – dahinter läuft die Säule.'] });
    ctx.hinweis('Custom-Fächer in den obersten Schubladen.', [-700, 590, Z_VORNE + a - 150], { details: ['Filz-Einsätze (4 × 4 bzw. 3 × 3 Fächer) – Inhalt kommt mit dem Ordnungsplan.'] });
    ctx.hinweis('Schrank rechts: 4 Schubladen + Tür zum Mülleimer.', [850, 300, Z_VORNE + 30], { masse: ['mass-schublade-r'], details: ['Schubladen 30 cm breit, Tür 19 cm breit (Scharnier rechts).'] });
  },
};
