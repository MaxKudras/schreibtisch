// Schritt 64 (Aufgabe 63) – Optionale Fuß-Hängematte unter der unteren Platte (abnehmbare Stange).
// Spezifikation: docs/schritte/64-fuss-haengematte.md
import { teil } from './_teile.js';

const STANGE = { x0: -235, x1: 450, y: 575, z: 1830 };
const MATTE = { x0: -150, x1: 200, y: 300, durchhang: 45, tiefe: 220 };

export default {
  titel: 'Fuß-Hängematte (optional)',
  kurz: 'Weiche Stoff-Hängematte für die Füße: hängt an einer abnehmbaren Stange vorne unter der unteren Platte – einhängen, wenn du sie willst.',
  beschreibung: [
    'Zwei kleine Halter bleiben fest: links unter der unteren Platte (neben dem Keil-Auszug), rechts an der Seitenwand des rechten Schranks.',
    'Stange Ø 20 mm einklicken → Hängematte (Baumwolle, 35 × 22 cm) hängt ca. 30 cm über dem Boden, mittig im Beinraum.',
    'Regler/Antippen: eingehängt ↔ abgenommen. Eingehängt blockiert die Stange die Keil-Auszüge – zum Öffnen kurz aushängen.',
    'Kommt der Fußstütze nicht in die Quere (liegt darüber/davor) – du nimmst entweder das eine oder das andere.',
  ],
  offeneFragen: ['Höhe 30 cm über dem Boden angenommen – lieber höher (im Stehen nicht nutzbar, nur im Sitzen)?'],
  parameter: {
    haengematte: { label: 'Fuß-Hängematte', min: 0, max: 1, start: 0, schritt: 1, klick: ['fuss-haengematte'], klickWerte: [0, 1] },
  },
  ansicht: { parameter: { tischhoehe: 750, haengematte: 1, laufband: 0, auszuege: 0 } },
  kamera: { position: [0.55, 0.6, 2.75], ziel: [0.05, 0.35, 1.8] },

  build(ctx) {
    const an = ctx.param('haengematte') >= 0.5;
    const t = teil(ctx, 'fuss-haengematte', { name: `Fuß-Hängematte (${an ? 'eingehängt' : 'abgenommen'})`, masse: '350 × 220 mm, Stange 685 × Ø 20', material: 'Baumwolle + Stahl' });
    // feste Halter (L-Winkel)
    t.box(20, 10, 60, 'stahl_schwarz', STANGE.x0, 605, 1810);
    t.box(20, 40, 12, 'stahl_schwarz', STANGE.x0, 585, 1836);
    t.box(10, 50, 60, 'stahl_schwarz', 445, 585, 1810 - 30 + 30);
    t.box(20, 12, 20, 'stahl_schwarz', 440, 575, 1836);
    if (an) {
      t.kabel([STANGE.x0, STANGE.y, STANGE.z], [STANGE.x1 - 10, STANGE.y, STANGE.z], 10, 'stahl_schwarz');
      // Gurte: je Ende 2 (vorne/hinten) zur Stange
      const yE = MATTE.y + 10;
      for (const x of [MATTE.x0, MATTE.x1]) for (const dz of [-MATTE.tiefe / 2, MATTE.tiefe / 2]) {
        t.kabel([x, STANGE.y - 8, STANGE.z], [x, yE, STANGE.z + dz], 4, 'stoff_natur');
      }
      [MATTE.x0, MATTE.x1].forEach((x) => t.box(14, 10, 26, 'kunststoff_schwarz', x, STANGE.y - 12, STANGE.z));
      // Stoff mit Durchhang (Kettenlinie angenähert)
      const n = 14, b = (MATTE.x1 - MATTE.x0) / n;
      for (let i = 0; i < n; i++) {
        const u = (i + 0.5) / n, y = yE - MATTE.durchhang * Math.sin(Math.PI * u);
        const neig = -MATTE.durchhang * Math.PI / (MATTE.x1 - MATTE.x0) * Math.cos(Math.PI * u);
        t.box(b + 2, 6, MATTE.tiefe, 'stoff_natur', MATTE.x0 + (i + 0.5) * b, y, STANGE.z, [0, 0, Math.atan(neig)]);
      }
      ctx.dim('mass-haengematte-hoehe', { from: [MATTE.x1 + 30, 0, STANGE.z], to: [MATTE.x1 + 30, MATTE.y + 10 - MATTE.durchhang, STANGE.z], label: `${Math.round((MATTE.y + 10 - MATTE.durchhang) / 10)} cm über dem Boden` });
    }
    ctx.dim('mass-haengematte-breite', { from: [MATTE.x0, MATTE.y + 60, STANGE.z + 130], to: [MATTE.x1, MATTE.y + 60, STANGE.z + 130], label: '35 cm' });
    ctx.hinweis(`Fuß-Hängematte – ${an ? 'eingehängt' : 'abgenommen'} (antippen zum Umschalten).`, [25, an ? 380 : 560, STANGE.z + 40], {
      masse: an ? ['mass-haengematte-hoehe', 'mass-haengematte-breite'] : ['mass-haengematte-breite'],
      details: ['Weiche Baumwolle, 35 × 22 cm, mittig im Beinraum.', 'Stange abnehmbar; Halter bleiben (links unter der Platte, rechts am Schrank).', 'Eingehängt: Keil-Auszüge zu.'],
    });
  },
};
