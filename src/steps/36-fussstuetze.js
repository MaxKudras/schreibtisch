// Schritt 36 (Aufgabe 33) – kippbare Fußstütze im Beinraum unter der Tastatur.
// Spezifikation: docs/schritte/36-fussstuetze.md
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const F = { x0: -185, x1: 215, z0: 1460, z1: 1790 };
const BRETT_T = 320, GELENK_Y = 40, KISSEN = 60;

export default {
  titel: 'Fußstütze',
  kurz: 'Weiche, kippbare Fußstütze (Samt-Schaumkissen) im Beinraum unter der Tastatur – Neigung 0 bis 20°.',
  beschreibung: [
    'Ergonomische Fußstütze auf dem Boden, mittig unter der Tastatur.',
    'Weich: Kissen aus Memory-Schaum (6 cm) mit Samtbezug auf dem kippbaren Brett – nichts Hartes. Gelenk vorne, hinten hoch: Neigung 0–20° (Antippen: 0 / 10 / 20°).',
    'Sitzt zwischen Drucker (links) und PC (rechts); das Laufband liegt davor und kommt ihr nicht in die Quere.',
  ],
  offeneFragen: [
    'Lage und Größe (40 × 33 cm) angenommen.',
    'Kissen 6 cm Memory-Schaum angenommen – lieber dicker/weicher?',
  ],
  parameter: {
    fussstuetze: { label: 'Fußstütze Neigung', min: 0, max: 20, start: 10, schritt: 1, einheit: '°', klick: ['fussstuetze'],
      klickWerte: [0, 10, 20] },
  },
  ansicht: { parameter: { tischhoehe: 750, fussstuetze: 15, laufband: 0 } },
  kamera: { position: [0.55, 0.55, 2.45], ziel: [0.0, 0.12, 1.62] },

  build(ctx) {
    const { THREE } = ctx;
    const id = 'fussstuetze';
    const a = THREE.MathUtils.degToRad(ctx.param('fussstuetze'));
    const g = ctx.group(id, { name: 'Fußstütze (weiches Kissen)', masse: '400 × 330, Kissen 60, Neigung 0–20°', material: 'Samt + Memory-Schaum' });
    const m = (parent, geo, mat, x, y, z, rot) => {
      const k = new THREE.Mesh(geo, ctx.mat(mat)); k.position.set(x, y, z); if (rot) k.rotation.set(...rot);
      k.castShadow = k.receiveShadow = true; k.userData.partId = id; parent.add(k); return k;
    };
    const B = F.x1 - F.x0, xm = (F.x0 + F.x1) / 2;

    // Gestell: zwei Kufen + Querstreben
    for (const s of [-1, 1]) m(g, new THREE.BoxGeometry(24, 30, F.z1 - F.z0), 'kunststoff_schwarz', xm + s * (B / 2 - 12), 15, (F.z0 + F.z1) / 2);
    for (const z of [F.z0 + 30, F.z1 - 20]) m(g, new THREE.BoxGeometry(B - 48, 16, 20), 'kunststoff_schwarz', xm, 8, z);
    for (const s of [-1, 1]) m(g, new THREE.CylinderGeometry(9, 9, 14, 16), 'alu', xm + s * (B / 2 - 12), GELENK_Y, F.z1 - 20, [0, 0, Math.PI / 2]);

    // Stütze hinten: Bügel, der das Brett in der Neigung hält
    const hinten = GELENK_Y + BRETT_T * Math.sin(a);
    const stuetzeZ = F.z1 - 20 - BRETT_T * Math.cos(a) + 40;
    for (const s of [-1, 1]) {
      const hgt = Math.max(4, hinten - 30);
      m(g, new THREE.BoxGeometry(14, hgt, 14), 'alu', xm + s * (B / 2 - 40), 30 + hgt / 2 - 10, stuetzeZ);
    }

    // Trittbrett, Gelenk vorne (zu dir), hinten hebt sich
    const brett = new THREE.Group();
    brett.position.set(xm, GELENK_Y, F.z1 - 20);
    brett.rotation.x = a;
    g.add(brett);
    m(brett, new THREE.BoxGeometry(B, 12, BRETT_T), 'kunststoff_schwarz', 0, -4, -BRETT_T / 2 + 10);
    // Korrektur 11.12.: weiches Kissen statt Gummi-Noppen – Memory-Schaum 6 cm mit Samtbezug
    const kissen = m(brett, new RoundedBoxGeometry(B - 6, KISSEN, BRETT_T - 6, 4, 22), 'samt_petrol', 0, 2 + KISSEN / 2, -BRETT_T / 2 + 10);
    m(brett, new THREE.BoxGeometry(B - 70, 1, 3), 'filz_dunkel', 0, 2 + KISSEN + 0.2, -BRETT_T / 2 + 10);      // Ziernaht
    m(brett, new THREE.BoxGeometry(3, 1, BRETT_T - 70), 'filz_dunkel', 0, 2 + KISSEN + 0.2, -BRETT_T / 2 + 10);

    // --- Maße + Markierungen
    ctx.dim('mass-fuss-breite', { from: [F.x0, 5, F.z1 + 25], to: [F.x1, 5, F.z1 + 25], label: '40 cm' });
    ctx.dim('mass-fuss-tiefe', { from: [F.x1 + 20, 5, F.z0], to: [F.x1 + 20, 5, F.z1], label: '33 cm' });
    ctx.dim('mass-fuss-hoehe', { from: [F.x0 - 20, 0, F.z1 - 20 - BRETT_T * Math.cos(a)], to: [F.x0 - 20, hinten + 10 + KISSEN, F.z1 - 20 - BRETT_T * Math.cos(a)], label: `hinten ${Math.round(hinten + 10 + KISSEN)} mm` });
    ctx.hinweis(`Fußstütze, Neigung ${Math.round(ctx.param('fussstuetze'))}° – antippen: 0 / 10 / 20°.`, [xm, hinten + 40 + KISSEN, (F.z0 + F.z1) / 2], {
      masse: ['mass-fuss-breite', 'mass-fuss-tiefe', 'mass-fuss-hoehe'],
      details: ['X −185…215, Z 1460…1790 (mittig unter der Tastatur).', 'Links Drucker, rechts PC, davor das Laufband – alles frei.', 'Memory-Schaum 6 cm, Samtbezug (abnehmbar, waschbar), Gelenk vorne.'],
    });
  },
};
