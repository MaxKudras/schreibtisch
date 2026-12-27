// Schritt 46 (Aufgabe 43) – Lautsprecher 3.1: links, Mitte, rechts auf der Platte + Subwoofer auf dem Boden.
// Spezifikation: docs/schritte/46-lautsprecher.md
import { teil } from './_teile.js';

const SAT = { b: 100, h: 160, t: 110, z0: 1195 };   // Korrektur 12.12.: 4,5 cm weiter hinten, sonst stieß der rechte in den Hochkant-Monitor
const LINKS = -710, RECHTS = 710;
const MITTE = { x0: -110, x1: 110, z0: 1318, z1: 1398, h: 60 };   // Korrektur 12.12.: 22 cm breit, frei von Dockingstation + Monitorfuß
const SUB = { x0: -195, x1: 5, z0: 1160, z1: 1380, h: 300 };

export default {
  titel: 'Lautsprecher 3.1',
  kurz: 'Links, Mitte, rechts auf der Platte (bewegen sich mit) + Subwoofer auf dem Boden.',
  beschreibung: [
    '2 Satelliten (10 × 16 × 11 cm) links und rechts hinten auf der oberen Platte, zu dir gerichtet – fahren mit, bleiben auf Ohrhöhe.',
    'Center (22 × 6 × 8 cm) flach vor dem Leisten-Monitor, unter dem Ultrawide (Korrektur 12.12.: schmaler, damit er nicht in die Dockingstation ragt).',
    'Subwoofer (20 × 30 × 22 cm) auf dem Boden hinten im Beinraum (neben der USV).',
    'Verstärker ist im Subwoofer; Kabel über die Kabel-Säule.',
  ],
  offeneFragen: [
    '3.1 = links + Mitte + rechts + Subwoofer. Für echten Surround bräuchte man zusätzlich 2 Lautsprecher hinter dir (5.1) – willst du das?',
    'Größen angenommen; der rechte Satellit steht 1 cm unter dem hochkant-Monitor.',
  ],
  ansicht: { parameter: { tischhoehe: 1100 } },
  kamera: { position: [0.0, 1.6, 2.7], ziel: [0.0, 1.05, 1.3] },

  build(ctx) {
    const H = ctx.param('tischhoehe');
    const t = teil(ctx, 'lautsprecher', { name: 'Lautsprecher 3.1 (L, C, R + Subwoofer)', masse: 'Satellit 100 × 160 × 110, Center 220 × 60 × 80, Sub 200 × 300 × 220', material: 'walnuss + filz' });
    const sat = (x) => {
      const zm = SAT.z0 + SAT.t / 2;
      t.box(SAT.b, SAT.h, SAT.t, 'walnuss', x, H + SAT.h / 2, zm);
      t.box(SAT.b - 8, SAT.h - 8, 2, 'filz_dunkel', x, H + SAT.h / 2, SAT.z0 + SAT.t + 1);
      t.zyl(30, 3, 'kunststoff_schwarz', x, H + 55, SAT.z0 + SAT.t + 2, [Math.PI / 2, 0, 0]);
      t.zyl(12, 3, 'alu', x, H + 120, SAT.z0 + SAT.t + 2, [Math.PI / 2, 0, 0]);
    };
    sat(LINKS); sat(RECHTS);
    const cx = (MITTE.x0 + MITTE.x1) / 2, cz = (MITTE.z0 + MITTE.z1) / 2;
    t.box(MITTE.x1 - MITTE.x0, MITTE.h, MITTE.z1 - MITTE.z0, 'walnuss', cx, H + MITTE.h / 2, cz);
    t.box(MITTE.x1 - MITTE.x0 - 8, MITTE.h - 8, 2, 'filz_dunkel', cx, H + MITTE.h / 2, MITTE.z1 + 1);
    // Subwoofer
    const sx = (SUB.x0 + SUB.x1) / 2, sz = (SUB.z0 + SUB.z1) / 2;
    t.box(SUB.x1 - SUB.x0, SUB.h - 10, SUB.z1 - SUB.z0, 'walnuss', sx, 10 + (SUB.h - 10) / 2, sz);
    [-1, 1].forEach((a) => [-1, 1].forEach((b) => t.zyl(10, 10, 'gummi', sx + a * 80, 5, sz + b * 90)));
    t.zyl(80, 4, 'kunststoff_schwarz', sx, 160, SUB.z1 + 1, [Math.PI / 2, 0, 0]);
    t.zyl(30, 4, 'alu', sx, 160, SUB.z1 + 2, [Math.PI / 2, 0, 0]);
    t.zyl(4, 2, 'led_warm', sx, 280, SUB.z1 + 1, [Math.PI / 2, 0, 0]);
    t.kabel([sx, 250, SUB.z0], [0, 480, 1150], 3);
    ctx.dim('mass-ls-abstand', { from: [LINKS, H + SAT.h + 30, 1300], to: [RECHTS, H + SAT.h + 30, 1300], label: '142 cm Abstand' });
    ctx.dim('mass-sub', { from: [SUB.x0 - 15, 0, SUB.z1], to: [SUB.x0 - 15, SUB.h, SUB.z1], label: '30 cm' });
    ctx.hinweis('Satelliten links + rechts – zu dir gerichtet, fahren mit.', [LINKS, H + SAT.h + 40, 1295], {
      masse: ['mass-ls-abstand'], details: ['X ±660…760, Z 1195…1305.', 'Links neben der Leuchte, rechts unter dem hochkant-Monitor.'],
    });
    ctx.hinweis('Center vor dem Leisten-Monitor.', [cx, H + 90, cz], { details: ['22 × 6 × 8 cm, X −110…110, Z 1318…1398.'] });
    ctx.hinweis('Subwoofer auf dem Boden (Verstärker drin).', [sx, SUB.h + 40, sz], { masse: ['mass-sub'], details: ['X −195…5, Z 1160…1380, neben der USV.'] });
  },
};
