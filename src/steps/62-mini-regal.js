// Schritt 62 (Aufgabe 59) – Mini-Regal für Schreibwaren an der Organisationswand (über dem festen Stück vorne).
// Spezifikation: docs/schritte/62-mini-regal.md
import { teil } from './_teile.js';
import { WAND } from './61-dokumentenhalter.js';

const R = { x0: WAND.x1, x1: WAND.x1 + 100, z0: 2550, z1: 2780, boeden: [60, 220, 380, 540] };

export default {
  titel: 'Mini-Regal für Schreibwaren',
  kurz: 'Kleines Walnuss-Regal (4 Böden) an der Organisationswand: Marker, Bleistifte, Lineale, Schere, Tacker, Locher, Kleber – geordnet.',
  beschreibung: [
    'Regal 23 × 10 × 50 cm an der Wand, über dem festen Stück vorne am Seitenteil (neben dem Künstlerlicht).',
    'Böden: Marker + Textmarker im Becher · Bleistifte, Radierer, Spitzer · Lineale, Geodreieck, Schere · Tacker, Locher, Kleber, Büroklammern.',
    'Nur Arbeits-Mengen hier – Vorräte bleiben im Schrank links (Ordnungsplan).',
  ],
  offeneFragen: ['Inhalt der Böden angenommen.'],
  ansicht: { parameter: { tischhoehe: 1100, zeichenbrett: 0 } },
  kamera: { position: [-0.35, 1.5, 3.2], ziel: [-1.0, 1.35, 2.66] },

  build(ctx) {
    const H = ctx.param('tischhoehe');
    const t = teil(ctx, 'mini-regal', { name: 'Mini-Regal Schreibwaren', masse: '230 × 500 × 100 mm', material: 'walnuss' });
    const xm = (R.x0 + R.x1) / 2, zm = (R.z0 + R.z1) / 2, b = R.z1 - R.z0, d = R.x1 - R.x0;
    R.boeden.forEach((y) => t.box(d, 10, b, 'walnuss', xm, H + y, zm));
    [R.z0 + 5, R.z1 - 5].forEach((z) => t.box(d, 500, 10, 'walnuss', xm, H + 300, z));
    // Boden 1: Marker-Becher
    t.zyl(28, 80, 'keramik', xm, H + 105, R.z0 + 50);
    ['rot', 'blau', 'postit_gelb', 'akzent_orange', 'kunststoff_schwarz'].forEach((f, i) => t.zyl(6, 120, f, xm - 10 + (i % 2) * 18, H + 130, R.z0 + 38 + i * 6, [0.1 * (i - 2), 0, 0.1]));
    t.box(70, 30, 50, 'kunststoff_weiss', xm, H + 80, R.z1 - 60);           // Büroklammern-Dose
    // Boden 2: Bleistifte im Glas, Spitzer, Radierer
    t.zyl(24, 70, 'glas', xm, H + 260, R.z0 + 50);
    for (let i = 0; i < 6; i++) t.zyl(4, 170, 'postit_gelb', xm - 8 + (i % 3) * 8, H + 300, R.z0 + 42 + Math.floor(i / 3) * 14, [0.08, 0, 0.06 * (i - 3)]);
    t.box(30, 20, 20, 'alu', xm, H + 235, R.z1 - 90);
    t.box(45, 12, 22, 'kunststoff_weiss', xm, H + 231, R.z1 - 40);
    // Boden 3: Lineale, Geodreieck, Schere (stehend)
    t.box(4, 150, 30, 'alu', xm - 20, H + 460, R.z0 + 40);
    t.box(4, 150, 30, 'kunststoff_weiss', xm - 10, H + 460, R.z0 + 75);
    t.geo(new ctx.THREE.CylinderGeometry(70, 70, 3, 3), 'glas', xm, H + 425, R.z1 - 90, [0, 0, Math.PI / 2]);
    t.box(14, 90, 40, 'rot', xm + 10, H + 430, R.z1 - 30);
    // Boden 4: Tacker, Locher, Kleber
    t.box(30, 45, 120, 'kunststoff_schwarz', xm, H + 568, R.z0 + 70);
    t.box(60, 50, 60, 'stahl_weiss', xm, H + 570, R.z1 - 50);
    t.zyl(12, 60, 'postit_blau', xm + 25, H + 575, R.z1 - 100);
    ctx.dim('mass-mini-regal', { from: [R.x1 + 10, H, R.z1], to: [R.x1 + 10, H + 550, R.z1], label: '50 cm' });
    ctx.hinweis('Mini-Regal Schreibwaren (4 Böden).', [R.x1 + 30, H + 600, zm], {
      masse: ['mass-mini-regal'], details: ['Marker · Bleistifte/Radierer/Spitzer · Lineale/Geodreieck/Schere · Tacker/Locher/Kleber.', 'Vorräte im Schrank links (Ordnungsplan).'],
    });
  },
};
