// Schritt 23 (Aufgabe 18) – Keil-Auszüge unter der unteren Platte: vorne (bei den Beinen) flach, nach hinten höher.
// Spezifikation: docs/schritte/23-keil-auszuege.md
import { UNTERPLATTE } from './05-unterplatte-boxen.js';

const Y = UNTERPLATTE.BOX_H;        // Unterkante untere Platte (610)
const HV = 40, HH = 120;

/** Keil-Schublade in lokalen Koordinaten: Front bei z = 0, hinten bei z = −L, Oberkante y = 0. */
function keil(ctx, id, name, b, L, pos, rotY, auszug) {
  const { THREE } = ctx;
  const g = new THREE.Group();
  const m = (geo, mat, x, y, z, rx = 0) => { const k = new THREE.Mesh(geo, ctx.mat(mat)); k.position.set(x, y, z); k.rotation.x = rx; k.castShadow = k.receiveShadow = true; k.userData.partId = id; g.add(k); };
  // Seiten als Trapez
  const s = new THREE.Shape(); s.moveTo(0, -8); s.lineTo(-L, -8); s.lineTo(-L, -HH); s.lineTo(0, -HV); s.closePath();
  const sg = new THREE.ExtrudeGeometry(s, { depth: 12, bevelEnabled: false }); sg.rotateY(-Math.PI / 2);
  [-b / 2 + 12, b / 2].forEach((x) => { const k = new THREE.Mesh(sg, ctx.mat('kunststoff_schwarz')); k.position.set(x, 0, auszug); k.castShadow = true; k.userData.partId = id; g.add(k); });
  // Boden schräg
  const lb = Math.hypot(L, HH - HV), w = Math.atan2(HH - HV, L);
  m(new THREE.BoxGeometry(b - 24, 10, lb), 'birke_multiplex', 0, -(HV + HH) / 2 + 5, -L / 2 + auszug, -w);
  m(new THREE.BoxGeometry(b, HV - 8, 18), 'kunststoff_schwarz', 0, -HV / 2 - 4, -9 + auszug);                 // Front
  m(new THREE.BoxGeometry(b - 24, HH - 8, 12), 'birke_multiplex', 0, -HH / 2 - 4, -L + 6 + auszug);            // Rückwand
  m(new THREE.BoxGeometry(120, 6, 14), 'alu', 0, -HV + 6, 7 + auszug);                                         // Griffleiste
  // Schienen (fest)
  [-b / 2 - 6, b / 2 + 6].forEach((x) => m(new THREE.BoxGeometry(10, 8, L), 'alu', x, -4, -L / 2));
  g.position.set(...pos); g.rotation.y = rotY;
  return ctx.add(id, g, { name, masse: `${b} breit, ${L} tief, vorne ${HV} / hinten ${HH} hoch`, material: 'kunststoff_schwarz' });
}

export default {
  titel: 'Keil-Auszüge unter der unteren Platte',
  kurz: 'Unter der unteren Platte ziehen flache Schubladen raus: vorne bei den Beinen nur 4 cm, nach hinten bis 12 cm hoch.',
  beschreibung: [
    'Unter der unteren Platte hängen Auszüge in Keilform – vorne, wo die Beine sind, flach (4 cm), hinten höher (12 cm).',
    'Hauptteil: 2 Auszüge nebeneinander (zwischen Drucker und rechtem Schrank).',
    'Seitenteil: 1 Auszug, zieht zur Person, die zum Seitenteil gedreht sitzt.',
    'Regler „Keil-Auszüge“ zieht sie raus.',
  ],
  offeneFragen: ['Höhen 4 → 12 cm und Lage angenommen; hinten begrenzen Kabelwanne und Drucker die Tiefe (33 cm).'],
  parameter: {
    auszuege: { label: 'Keil-Auszüge öffnen', min: 0, max: 300, start: 0, schritt: 10, einheit: 'cm', klick: ['keil-auszug-'],
      presets: [{ label: 'Zu', wert: 0 }, { label: 'Offen', wert: 300 }] },
  },
  ansicht: { parameter: { tischhoehe: 1100, auszuege: 250, drucker: 0, schubladen: 0 } },
  kamera: { position: [0.75, 0.3, 2.75], ziel: [-0.15, 0.55, 1.75] },

  build(ctx) {
    const a = ctx.param('auszuege');
    keil(ctx, 'keil-auszug-1', 'Keil-Auszug Hauptteil links', 300, 330, [-42, Y, 1790], 0, a);
    keil(ctx, 'keil-auszug-2', 'Keil-Auszug Hauptteil rechts', 300, 330, [288, Y, 1790], 0, a);
    keil(ctx, 'keil-auszug-seite', 'Keil-Auszug Seitenteil', 460, 420, [-410, Y, 2050], Math.PI / 2, a);

    ctx.dim('mass-keil-vorne', { from: [-215, Y - HV, 1790 + a], to: [-215, Y, 1790 + a], label: '40 mm' });
    ctx.dim('mass-keil-hinten', { from: [-215, Y - HH, 1460 + a], to: [-215, Y, 1460 + a], label: '120 mm' });
    ctx.dim('mass-keil-tiefe', { from: [460, Y - 10, 1460 + a], to: [460, Y - 10, 1790 + a], label: '330 mm' });
    ctx.dim('mass-keil-seite', { from: [-830 + a, Y + 10, 2310], to: [-410 + a, Y + 10, 2310], label: '420 mm' });
    ctx.hinweis('Keil-Auszüge Hauptteil: vorne flach, hinten hoch.', [125, Y - 80, 1700 + a], { masse: ['mass-keil-vorne', 'mass-keil-hinten', 'mass-keil-tiefe'], details: ['2 × 300 mm breit, 330 mm tief.', 'Vorne 4 cm (Beinfreiheit), hinten 12 cm.'] });
    ctx.hinweis('Keil-Auszug Seitenteil.', [-500 + a, Y - 80, 2050], { masse: ['mass-keil-seite'], details: ['460 breit, 420 tief, zieht zur Person am Seitenteil.'] });
  },
};
