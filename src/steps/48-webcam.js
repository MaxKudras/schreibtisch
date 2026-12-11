// Schritt 48 (Aufgabe 45) – Webcam auf dem Ultrawide, zwischen den beiden großen Monitoren = Augenhöhe.
// Spezifikation: docs/schritte/48-webcam.md
import { teil } from './_teile.js';
import { UW } from './13-monitore.js';

export default {
  titel: 'Webcam',
  kurz: '4K-Webcam mittig auf dem Ultrawide – genau zwischen den Monitoren und damit auf Augenhöhe.',
  beschreibung: [
    'Webcam (9 × 2,2 × 3 cm) klemmt mittig auf der Oberkante des Ultrawide, unter dem großen Monitor (3 mm Luft).',
    'Sitzt ca. 4–5 cm über deiner Augenhöhe auf den Bildschirmen → du schaust fast in die Kamera.',
    'Mit Sichtschutz-Schieber; Kabel hinter dem Monitor zur Stange.',
  ],
  offeneFragen: ['Modell (4K, 9 cm breit) angenommen. Lieber eine Spiegelreflex-/Systemkamera am Arm?'],
  parameter: {
    webcam: { label: 'Webcam-Sichtschutz', min: 0, max: 1, start: 0, schritt: 1, einheit: '', klick: ['webcam'], klickWerte: [0, 1],
      presets: [{ label: 'Offen', wert: 0 }, { label: 'Zu', wert: 1 }] },
  },
  ansicht: { parameter: { tischhoehe: 1100 } },
  kamera: { position: [0.12, 1.66, 1.62], ziel: [0.0, 1.64, 1.22] },

  build(ctx) {
    const H = ctx.param('tischhoehe');
    const t = teil(ctx, 'webcam', { name: 'Webcam 4K', masse: '90 × 22 × 30 mm', material: 'kunststoff_schwarz' });
    const oben = H + UW.unten + UW.h, z = UW.z + 2;
    t.box(90, 22, 30, 'kunststoff_schwarz', 0, oben + 12, z + 18, null);
    t.box(30, 30, 5, 'kunststoff_schwarz', 0, oben - 13, z + 4);               // Klemme vorne
    t.box(30, 4, 28, 'kunststoff_schwarz', 0, oben + 1.5, z + 12);
    t.zyl(8, 2, 'glas', 0, oben + 12, z + 34, [Math.PI / 2, 0, 0]);
    t.zyl(9, 1, 'stahl_schwarz', 0, oben + 12, z + 33.5, [Math.PI / 2, 0, 0]);
    t.box(3, 3, 1, 'led_rgb', 28, oben + 12, z + 33.6);
    if (ctx.param('webcam') >= 0.5) t.box(24, 20, 1.5, 'kunststoff_schwarz', 0, oben + 12, z + 35);   // Sichtschutz zu
    t.kabel([0, oben + 12, z + 3], [0, oben - 120, z - 40], 2);
    ctx.dim('mass-webcam', { from: [60, H, z + 40], to: [60, oben + 12, z + 40], label: `${Math.round((oben + 12 - H) / 10)} cm über der Platte` });
    ctx.hinweis('Webcam zwischen den Monitoren – auf Augenhöhe.', [0, oben + 60, z + 30], {
      masse: ['mass-webcam'], details: ['Mittig auf dem Ultrawide, 3 mm unter dem oberen Monitor.', 'Antippen: Sichtschutz auf/zu.'],
    });
  },
};
