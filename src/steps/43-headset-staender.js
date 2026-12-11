// Schritt 43 (Aufgabe 40) – Headset-Ständer auf der oberen Platte (rechts vorne).
// Spezifikation: docs/schritte/43-headset-staender.md
import { teil } from './_teile.js';

const P = { x: 935, z: 1680 };

export default {
  titel: 'Headset-Ständer auf dem Tisch',
  kurz: 'Alu-Headset-Ständer mit RGB-Fuß rechts vorne auf der Platte – zusätzlich zum Magnet-Halter an der Seite.',
  beschreibung: [
    'Ständer 11 × 30 × 14 cm: Walnuss-Fuß mit Lichtring, Alu-Stab, gepolsterter Bügel.',
    'Steht rechts vorne in der Ecke, rechts vom Handschalter – mit der rechten Hand greifbar.',
    'Der Magnet-Halter an der Tischseite bleibt für ein zweites Headset.',
  ],
  offeneFragen: ['Lage rechts vorne angenommen. Im Fuß ein USB-Hub (wie viele Ständer)? – nicht gebaut.'],
  ansicht: { parameter: { tischhoehe: 1100 } },
  kamera: { position: [0.6, 1.45, 2.2], ziel: [0.92, 1.25, 1.68] },

  build(ctx) {
    const H = ctx.param('tischhoehe');
    const t = teil(ctx, 'headset-staender', { name: 'Headset-Ständer (Tisch)', masse: '110 × 300 × 140 mm', material: 'alu + walnuss' });
    t.box(100, 14, 130, 'walnuss', P.x, H + 7, P.z);
    t.box(90, 2, 120, 'led_lila', P.x, H + 1, P.z);
    ctx.lichtfleck(t.g, [P.x, H + 0.6, P.z], 220, 260, 0xa24dff, 0.35);
    t.zyl(9, 280, 'alu', P.x, H + 154, P.z - 30);
    t.box(110, 10, 34, 'alu', P.x, H + 296, P.z - 30);
    t.box(100, 6, 28, 'filz_dunkel', P.x, H + 303, P.z - 30);
    // Headset: Bügel + 2 Ohrmuscheln
    t.torus(85, 9, 'kunststoff_schwarz', P.x, H + 225, P.z - 30, [0, Math.PI / 2, 0], Math.PI);
    t.torus(80, 6, 'filz_dunkel', P.x, H + 225, P.z - 30, [0, Math.PI / 2, 0], Math.PI);
    [-1, 1].forEach((s) => {
      t.zyl(42, 34, 'kunststoff_schwarz', P.x, H + 160, P.z - 30 + s * 85, [Math.PI / 2, 0, 0]);
      t.zyl(36, 12, 'filz_dunkel', P.x, H + 160, P.z - 30 + s * 63, [Math.PI / 2, 0, 0]);
      t.torus(30, 2, 'led_rgb', P.x, H + 160, P.z - 30 + s * 103);
    });
    t.kabel([P.x, H + 140, P.z + 55], [P.x - 10, H + 60, P.z + 60], 2);
    ctx.dim('mass-headset-staender', { from: [P.x - 70, H, P.z + 70], to: [P.x - 70, H + 306, P.z + 70], label: '30 cm' });
    ctx.hinweis('Headset-Ständer auf dem Tisch (rechts vorne).', [P.x, H + 340, P.z], {
      masse: ['mass-headset-staender'], details: ['X 885…985, Z 1550…1745.', 'Fuß mit lila Lichtring; der Magnet-Halter an der Seite bleibt.'],
    });
  },
};
