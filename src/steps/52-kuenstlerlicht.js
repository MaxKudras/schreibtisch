// Schritt 52 (Aufgabe 49) – Farbechtes Licht (CRI 97, 5000 K) über der Künstlerecke / dem Zeichenbrett.
// Spezifikation: docs/schritte/52-kuenstlerlicht.md
import { teil, spot } from './_teile.js';

const STANGE = { x: -970, z: 2525 };
const LEUCHTE = { x: -700, z0: 2050, z1: 2450, ueber: 850 };

export default {
  titel: 'Farbechtes Licht für die Künstlerecke',
  kurz: 'Tageslicht-Leiste (CRI 97, 5000 K) über dem Zeichenbrett – Farben sehen aus wie bei Tageslicht.',
  beschreibung: [
    'Alu-Stange an der äußeren Ecke hinter dem Zeichenbrett, Arm nach innen, Leuchtleiste 40 cm lang 85 cm über der Platte.',
    'Farbwiedergabe CRI ≥ 97 bei 5000 K (Norm-Tageslicht für Druck/Malerei), blendfrei von oben.',
    'Steht außerhalb des Zeichenbretts – das Brett klappt bis 75° hoch, ohne anzustoßen.',
  ],
  offeneFragen: ['Lage + Bauform (Leiste an Stange) angenommen. Lieber eine Lupenleuchte mit Tageslicht?'],
  parameter: {
    kuenstlerlicht: { label: 'Künstlerlicht (5000 K)', min: 0, max: 100, start: 0, schritt: 10, einheit: '%', klick: ['kuenstlerlicht'], klickWerte: [0, 100] },
  },
  ansicht: { parameter: { tischhoehe: 1100, zeichenbrett: 30, kuenstlerlicht: 100 }, raumlicht: 'abend' },
  kamera: { position: [0.3, 2.0, 3.3], ziel: [-0.72, 1.3, 2.25] },

  build(ctx) {
    const H = ctx.param('tischhoehe');
    const p = ctx.param('kuenstlerlicht') / 100;
    const t = teil(ctx, 'kuenstlerlicht', { name: `Tageslicht-Leiste CRI 97 (${Math.round(p * 100)} %)`, masse: 'Leiste 400 × 30 × 70, Stange 950', material: 'alu' });
    const yL = H + LEUCHTE.ueber, zm = (LEUCHTE.z0 + LEUCHTE.z1) / 2;
    t.box(40, 20, 40, 'stahl_schwarz', STANGE.x, H + 10, STANGE.z);
    t.box(10, 80, 40, 'stahl_schwarz', STANGE.x - 25, H - 20, STANGE.z);
    t.zyl(10, 950, 'alu', STANGE.x, H + 475, STANGE.z);
    t.kabel([STANGE.x, yL + 60, STANGE.z], [LEUCHTE.x, yL + 60, STANGE.z], 7, 'alu');
    t.kabel([LEUCHTE.x, yL + 60, STANGE.z], [LEUCHTE.x, yL + 20, zm], 7, 'alu');
    t.box(70, 30, LEUCHTE.z1 - LEUCHTE.z0, 'alu', LEUCHTE.x, yL, zm);
    t.box(55, 2, LEUCHTE.z1 - LEUCHTE.z0 - 20, p > 0 ? 'led_tageslicht' : 'led_aus', LEUCHTE.x, yL - 16, zm);
    if (p > 0) {
      spot(ctx, t.g, 0xfdf8ff, 9 * p, [LEUCHTE.x, yL - 20, zm], [LEUCHTE.x + 150, H, zm], 0.75, 2.0, true);
      ctx.leistenGlow(t.g, [LEUCHTE.x, yL - 18, zm], LEUCHTE.z1 - LEUCHTE.z0 + 60, 90, 'z', 0xf4f6ff, 0.9 * p);
      ctx.lichtkegel(t.g, [LEUCHTE.x, yL - 18, zm], [LEUCHTE.x + 100, H + 2, zm], 380, 0xf4f6ff, 0.35 * p);
      ctx.lichtfleck(t.g, [LEUCHTE.x + 100, H + 1, zm], 700, 800, 0xf4f6ff, 0.35 * p);
    }
    ctx.dim('mass-kuenstlerlicht', { from: [LEUCHTE.x - 60, H, zm], to: [LEUCHTE.x - 60, yL, zm], label: '85 cm über der Platte' });
    ctx.hinweis('Farbechtes Licht: CRI 97, 5000 K – antippen: an/aus.', [LEUCHTE.x, yL + 120, zm], {
      masse: ['mass-kuenstlerlicht'], details: ['Stange an der äußeren Ecke (X −970, Z 2525), Leiste über X −700, Z 2050…2450.', 'Zeichenbrett klappt bis 75° hoch, ohne anzustoßen.'],
    });
  },
};
