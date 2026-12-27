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
  kamera: { position: [0.62, 1.66, 1.75], ziel: [0.52, 1.6, 1.28] },

  build(ctx) {
    const H = ctx.param('tischhoehe');
    const { THREE } = ctx;
    // Korrektur 11.12.: an den rechten Rand des Ultrawide (stört den oberen Monitor nicht mehr → der kann tiefer)
    const XS = UW.b / 2 - 70, w = Math.asin(XS / UW.R);
    const oben = H + UW.unten + UW.h, zs = UW.z + UW.R - Math.sqrt(UW.R * UW.R - XS * XS);
    const g = ctx.group('webcam', { name: 'Webcam 4K (rechter Rand Ultrawide)', masse: '90 × 22 × 30 mm', material: 'kunststoff_schwarz' });
    const kopf = new THREE.Group(); kopf.position.set(XS, oben, zs); kopf.rotation.y = -w; g.add(kopf);
    const t = teil(ctx, 'webcam', null, kopf);
    t.box(90, 22, 30, 'kunststoff_schwarz', 0, 12, 18, null);
    t.box(30, 30, 5, 'kunststoff_schwarz', 0, -13, 4);               // Klemme vorne
    t.box(30, 4, 28, 'kunststoff_schwarz', 0, 1.5, 12);
    t.zyl(8, 2, 'glas', 0, 12, 34, [Math.PI / 2, 0, 0]);
    t.zyl(9, 1, 'stahl_schwarz', 0, 12, 33.5, [Math.PI / 2, 0, 0]);
    t.box(3, 3, 1, 'led_rgb', 28, 12, 33.6);
    if (ctx.param('webcam') >= 0.5) t.box(24, 20, 1.5, 'kunststoff_schwarz', 0, 12, 35);   // Sichtschutz zu
    t.kabel([0, 12, 3], [0, -120, -40], 2);
    ctx.dim('mass-webcam', { from: [XS + 70, H, zs + 40], to: [XS + 70, oben + 12, zs + 40], label: `${Math.round((oben + 12 - H) / 10)} cm über der Platte` });
    ctx.hinweis('Webcam am rechten Rand des Ultrawide.', [XS, oben + 60, zs + 30], {
      masse: ['mass-webcam'], details: ['Korrektur 11.12.: vorher mittig – jetzt rechts außen, zur Person gedreht.', 'So kann der obere Monitor direkt (12 mm) auf den Ultrawide rücken.', 'Antippen: Sichtschutz auf/zu.'],
    });
  },
};
