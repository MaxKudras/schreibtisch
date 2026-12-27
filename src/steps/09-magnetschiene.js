// Schritt 9 (Aufgabe 4) – Magnetschiene im Wyrmwood-Stil mit Holzlippen oben + unten, an beiden Platten.
// Spezifikation: docs/schritte/09-magnetschiene.md
import { SICHTBAR } from './04-platte-zarge.js';
import { UNTERPLATTE } from './05-unterplatte-boxen.js';

const KANTE_X = -400;                 // Innenkante Seitenteil (zeigt zur Person)
const LIPPE = { h: 8, vor: 12 };
const STAHL = 3;

/** Schiene an der Kante X = KANTE_X von y0 bis y1, in Abschnitten [[z0, z1], …] entlang Z, als ein Teil. */
export function schiene(ctx, id, name, y0, y1, abschnitte) {
  const { THREE } = ctx;
  const lang = abschnitte.reduce((a, [z0, z1]) => a + z1 - z0, 0);
  const g = ctx.group(id, { name, masse: `${lang} lang, ${y1 - y0} hoch, Lippen ${LIPPE.h} × ${LIPPE.vor}`, material: 'walnuss + stahl' });
  for (const [z0, z1] of abschnitte) {
  const teil = (x0, x1, ya, yb, mat) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, yb - ya, z1 - z0), ctx.mat(mat));
    m.position.set((x0 + x1) / 2, (ya + yb) / 2, (z0 + z1) / 2);
    m.castShadow = m.receiveShadow = true;
    m.userData.partId = id;
    g.add(m);
  };
  teil(KANTE_X, KANTE_X + LIPPE.vor, y1 - LIPPE.h, y1, 'walnuss');           // Lippe oben
  teil(KANTE_X, KANTE_X + STAHL, y0 + LIPPE.h, y1 - LIPPE.h, 'stahl_schwarz'); // Magnetschiene
  teil(KANTE_X, KANTE_X + LIPPE.vor, y0, y0 + LIPPE.h, 'walnuss');           // Lippe unten
  }
  return g;
}

export default {
  titel: 'Magnetschiene (Wyrmwood-Stil)',
  kurz: 'Magnetschiene an der Innenkante des Seitenteils – oben und unten, mit Holzlippen, damit Module nicht rausfallen.',
  beschreibung: [
    'An beiden Platten eine Magnetschiene für Module (wie bei Wyrmwood) – aber nur an einem Teil der Platte, nicht rundum.',
    'Oben und unten an der Schiene steht je eine Holzlippe über: Module hängen dazwischen und können nicht herausfallen.',
    'Die obere Schiene fährt mit der Platte mit; die untere sitzt in der 4 cm dicken unteren Platte.',
  ],
  offeneFragen: [
    'Kante angenommen: Innenkante des Seitenteils (Künstlerecke oben + unten). Andere/weitere Kanten?',
    'Lippen 8 mm hoch, 12 mm vorstehend; Schiene über die ganze Kantenhöhe – angenommen.',
  ],
  ansicht: { parameter: { tischhoehe: 1100 } },
  kamera: { position: [0.35, 1.25, 3.2], ziel: [-0.4, 0.8, 2.3] },

  build(ctx) {
    const H = ctx.param('tischhoehe');
    const Y = UNTERPLATTE.OBERKANTE;
    schiene(ctx, 'magnetschiene-oben', 'Magnetschiene obere Platte', H - SICHTBAR, H, [[1820, 2780]]);
    schiene(ctx, 'magnetschiene-unten', 'Magnetschiene untere Platte', Y - UNTERPLATTE.DICKE, Y, [[1800, 2800]]);

    ctx.dim('mass-schiene-oben', { from: [-370, H - SICHTBAR, 2300], to: [-370, H, 2300], label: '60 mm' });
    ctx.dim('mass-schiene-unten', { from: [-370, Y - UNTERPLATTE.DICKE, 2300], to: [-370, Y, 2300], label: '40 mm' });
    ctx.dim('mass-schiene-laenge', { from: [-360, Y + 20, 1800], to: [-360, Y + 20, 2800], label: '1000 mm' });

    ctx.hinweis('Magnetschiene oben (fährt mit der Platte).', [-390, H - 30, 2100], { masse: ['mass-schiene-oben'], details: ['Innenkante Seitenteil, Z 1820…2780.', 'Holzlippe oben + unten je 8 × 12 mm.'] });
    ctx.hinweis('Magnetschiene unten in der 4-cm-Platte.', [-390, Y - 20, 2100], { masse: ['mass-schiene-unten', 'mass-schiene-laenge'], details: ['Innenkante Seitenteil, Z 1800…2800.'] });
    ctx.hinweis('Holzlippen halten die Module – bei jeder Höhe.', [-388, H, 2600], { details: ['Module hängen zwischen den Lippen an der Stahlschiene.'] });
  },
};
