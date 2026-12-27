// Schritt 41 (Aufgabe 38) – Handyhalterung (MagSafe-Ständer) rechts vorne neben dem Organizer.
// Spezifikation: docs/schritte/41-handyhalterung.md
import { teil } from './_teile.js';

const P = { x: 780, z: 1640 };

export default {
  titel: 'Handyhalterung',
  kurz: 'Magnetischer Handyständer rechts vorne – Handy im Blick, lädt dabei, dreht hoch/quer.',
  beschreibung: [
    'Alu-Ständer mit Magnet-Ladepuck (MagSafe/Qi2), Handy leicht geneigt zu dir.',
    'Steht zwischen Organizer und Handschalter – im Blick, aber nicht im Weg der Maus.',
    'Puck dreht 90°: hochkant für Nachrichten, quer für Videos.',
  ],
  offeneFragen: ['Lage + Modell (MagSafe-Ständer) angenommen.'],
  parameter: {
    handy: { label: 'Handy hochkant / quer', min: 0, max: 90, start: 0, schritt: 90, einheit: '°', klick: ['handyhalterung'], klickWerte: [0, 90] },
  },
  ansicht: { parameter: { tischhoehe: 1100 } },
  kamera: { position: [0.62, 1.32, 2.05], ziel: [0.78, 1.18, 1.64] },

  build(ctx) {
    const { THREE } = ctx;
    const H = ctx.param('tischhoehe');
    const t = teil(ctx, 'handyhalterung', { name: 'Handyhalterung (Magnet, lädt)', masse: 'Fuß Ø 70, Höhe 120', material: 'alu' });
    t.zyl(35, 8, 'alu', P.x, H + 4, P.z);
    t.zyl(36, 1, 'gummi', P.x, H + 0.5, P.z);
    t.kabel([P.x, H + 8, P.z - 5], [P.x, H + 110, P.z + 10], 6, 'alu');
    // Kopf mit Puck, geneigt zu dir
    const kopf = new THREE.Group(); kopf.position.set(P.x, H + 120, P.z + 14); kopf.rotation.x = -0.25; t.g.add(kopf);
    const k = teil(ctx, 'handyhalterung', null, kopf);
    k.zyl(28, 6, 'stahl_weiss', 0, 0, 3, [Math.PI / 2, 0, 0]);
    const dreh = new THREE.Group(); dreh.rotation.z = THREE.MathUtils.degToRad(ctx.param('handy')); kopf.add(dreh);
    const h = teil(ctx, 'handyhalterung', null, dreh);
    h.box(72, 150, 8, 'kunststoff_schwarz', 0, 0, 10);
    h.box(66, 142, 1, 'bildschirm_an', 0, 0, 14.6);
    h.box(18, 4, 1, 'kunststoff_schwarz', 0, 66, 15.2);
    ctx.glow(t.g, [P.x, H + 120, P.z + 40], 150, 0x6fb0ff, 0.25);
    ctx.dim('mass-handy', { from: [P.x + 60, H, P.z], to: [P.x + 60, H + 200, P.z], label: '≈ 20 cm hoch' });
    ctx.hinweis('Handyhalterung: magnetisch, lädt, hochkant/quer (antippen).', [P.x, H + 220, P.z], {
      masse: ['mass-handy'], details: ['X 745…815, Z 1605…1675 – zwischen Organizer und Handschalter.'],
    });
  },
};
