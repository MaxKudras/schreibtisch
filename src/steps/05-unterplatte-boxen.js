// Schritt 5 – Feste untere Platte (mit Ausschnitt + Löchern), Boxen um die Beine, 3 Modi.
// Spezifikation: docs/schritte/05-unterplatte-boxen.md
import { SAEULEN } from './_gestell.js';
import { SICHTBAR } from './04-platte-zarge.js';

const OBERKANTE = 650;    // Oberkante untere Platte
const DICKE = 40;
const BOX_H = OBERKANTE - DICKE; // 610
const AUSSCHNITT = { zVon: 1000, zBis: 1100 }; // Streifen hinten für die Traverse
const LOCH = { b: 110, t: 90 };                 // Säule 90 × 70 + je 10 mm Luft
const LUFT_OBEN = 5;                             // Abstand Blende oben ↔ untere Platte im tiefsten Punkt
export const MIN_HOEHE = OBERKANTE + SICHTBAR + LUFT_OBEN; // 715

/**
 * Baut die untere Platte als extrudierte Kontur (Punkte [x, z] in mm) mit einem Loch je Säule.
 * Kontur in (x, s) mit s = −z, danach −90° um X gedreht → Extrusion entlang +Y.
 */
export function baueUnterplatte(ctx, kontur, notiz, saeulen = SAEULEN, rundeLoecher = []) {
  const { THREE } = ctx;
  const P = (x, z) => new THREE.Vector2(x, -z);
  const shape = new THREE.Shape(kontur.map(([x, z]) => P(x, z)));
  for (const s of Object.values(saeulen)) {
    const x0 = s.x - LOCH.b / 2, x1 = s.x + LOCH.b / 2, z0 = s.z - LOCH.t / 2, z1 = s.z + LOCH.t / 2;
    shape.holes.push(new THREE.Path([P(x0, z0), P(x0, z1), P(x1, z1), P(x1, z0)]));
  }
  for (const { x, z, r } of rundeLoecher) {     // runde Löcher, z. B. Müll-Einwurf
    const pfad = new THREE.Path();
    pfad.absarc(x, -z, r, 0, Math.PI * 2, true);
    shape.holes.push(pfad);
  }
  const geo = new THREE.ExtrudeGeometry(shape, { depth: DICKE, bevelEnabled: false });
  geo.rotateX(-Math.PI / 2);
  const platte = new THREE.Mesh(geo, ctx.mat('walnuss'));
  platte.position.y = BOX_H;
  return ctx.add('unterplatte', platte, {
    name: 'Untere Platte Walnuss (fest)',
    masse: `L-Form, ${DICKE} mm, Oberkante ${OBERKANTE} mm, ${notiz}, 3 Löcher ${LOCH.b} × ${LOCH.t}`,
    material: 'walnuss',
  });
}

export const UNTERPLATTE = { OBERKANTE, DICKE, BOX_H };

export default {
  titel: 'Untere feste Platte + Boxen',
  kurz: 'Zweiter, fester Tisch auf 65 cm; die Säulen fahren durch Löcher; Boxen verdecken Beine und Füße.',
  beschreibung: [
    'Untere Platte: gleiche L-Form wie oben, Walnuss 40 mm, Oberkante 65 cm – sie bleibt immer stehen.',
    'Hinten ist ein 10 cm breiter Streifen ausgeschnitten: dort läuft die Traverse vorbei, so kommen sich die Platten bis auf 5 mm nah.',
    'Für jede Hubsäule ein Loch – die obere Platte fährt durch die untere hindurch.',
    'Unter der unteren Platte steht um jedes Bein eine schwarze Box (50 cm breit), die Bein und Fuß komplett verdeckt. Die untere Platte liegt auf den Boxen.',
    'Die beiden Boxen unter der Hauptplatte sind gleich (50 × 80 cm), die unter dem Seitenteil ist kleiner (50 × 60 cm).',
    '3 Modi am Regler: Sitzen 75 cm, Stehen 110 cm, Max 200 cm (untere Platte frei nutzbar).',
  ],
  offeneFragen: [
    '„Auf diesen Boxen steht auch die obere Platte“ – umgesetzt so: Säulenfüße stehen in den Boxen am Boden, die untere Platte liegt auf den Boxen. Richtig?',
    'Kleine Box 50 × 60 cm und der dafür längs gedrehte vordere Fuß (56 cm) sind angenommen.',
    'Ausschnitt hinten 10 cm und 1 cm Luft um die Säulen sind angenommen.',
    'Beinfreiheit unter der unteren Platte nur 61 cm – Höhe der unteren Platte folgt noch.',
    'Tiefste Stellung der oberen Platte jetzt 71,5 cm (sonst stößt sie auf die untere).',
  ],
  parameter: {
    tischhoehe: {
      label: 'Höhe obere Platte (Oberkante)', min: MIN_HOEHE, max: 2000, start: 750, schritt: 5, einheit: 'cm',
      klick: ['handschalter'], klickWerte: [750, 1100, 2000],
      presets: [
        { label: 'Sitzen', wert: 750 },
        { label: 'Stehen', wert: 1100 },
        { label: 'Max', wert: 2000 },
      ],
    },
  },
  kamera: { position: [2.7, 1.55, 4.4], ziel: [-0.2, 0.55, 1.8] },

  build(ctx) {
    baueUnterplatte(ctx, [
      [-1000, AUSSCHNITT.zBis], [1000, AUSSCHNITT.zBis], [1000, 1800],
      [-400, 1800], [-400, 3000], [-1000, 3000],
    ], `hinten ${AUSSCHNITT.zBis - AUSSCHNITT.zVon} mm ausgeschnitten`);

    // --- Boxen um Beine + Füße
    const box = 'kunststoff_schwarz';
    ctx.box('box-links', { size: [500, BOX_H, 800], from: [-950, 0, 1000], material: box, name: 'Box Bein links' });
    ctx.box('box-rechts', { size: [500, BOX_H, 800], from: [450, 0, 1000], material: box, name: 'Box Bein rechts' });
    ctx.box('box-vorne', { size: [500, BOX_H, 600], from: [-950, 0, 2400], material: box, name: 'Box Bein Seitenteil (kleiner)' });

    // --- Vorderer Fuß längs, passend in die kleinere Box
    ctx.replace('fuss-vorne', () => ctx.box('fuss-vorne', { size: [70, 30, 560], from: [-735, 0, 2420], material: 'stahl_schwarz', radius: 4, name: 'Fuß vorne (längs)' }));

    // --- Maße
    ctx.dim('mass-unterplatte', { from: [1060, 0, 1800 + 40], to: [1060, OBERKANTE, 1800 + 40], label: 'untere Platte 65 cm' });
    ctx.dim('mass-boxbreite', { from: [450, 300, 1830], to: [950, 300, 1830], label: '500 mm' });
    ctx.dim('mass-ausschnitt', { from: [0, OBERKANTE + 5, AUSSCHNITT.zVon], to: [0, OBERKANTE + 5, AUSSCHNITT.zBis], label: '100 mm Ausschnitt' });
  },
};
