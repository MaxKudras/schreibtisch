// Schritt 40 (Aufgabe 37) – Ladestation für alle Geräte auf dem festen Stück des oberen Seitenteils.
// Spezifikation: docs/schritte/40-ladestation.md
import { teil } from './_teile.js';

const L = { x0: -590, x1: -430, z0: 1830, z1: 1970 };

export default {
  titel: 'Ladestation für alle Geräte',
  kurz: 'Walnuss-Ladestation am Seitenteil: Handy, Tablet, Uhr, Ohrhörer und Controller laden an einem Ort.',
  beschreibung: [
    'Walnuss-Ständer (16 × 14 cm) mit 3 Fächern hochkant (Tablet, 2 Handys) + Qi-Ladefläche + Uhrenpuck + Ohrhörer-Mulde.',
    'Ein 100-W-USB-C-Ladegerät ist im Sockel versteckt; ein Kabel nach unten zur Steckdose.',
    'Steht auf dem festen Stück des oberen Seitenteils – links neben dir, nicht auf der Arbeitsfläche.',
  ],
  offeneFragen: ['Welche Geräte genau? (angenommen: Tablet, 2 Handys, Uhr, Ohrhörer)'],
  ansicht: { parameter: { tischhoehe: 1100, zeichenbrett: 0 } },
  kamera: { position: [-0.1, 1.45, 2.2], ziel: [-0.52, 1.15, 1.9] },

  build(ctx) {
    const H = ctx.param('tischhoehe');
    const t = teil(ctx, 'ladestation', { name: 'Ladestation (Tablet, Handys, Uhr, Ohrhörer)', masse: '160 × 140 mm', material: 'walnuss' });
    const xm = (L.x0 + L.x1) / 2, b = L.x1 - L.x0;
    // Sockel
    t.box(b, 30, L.z1 - L.z0, 'walnuss', xm, H + 15, (L.z0 + L.z1) / 2);
    // Fächer hinten (Z 1830…1900): Trennstege, Geräte hochkant
    const zf = 1865;
    [-75, -30, 15, 75].forEach((dx) => t.box(6, 60, 70, 'walnuss', xm + dx, H + 60, zf));
    const geraet = (dx, w, h, mat) => {
      t.box(9, h, w, 'kunststoff_schwarz', xm + dx, H + 30 + h / 2, zf, [0, 0, 0.12]);
      t.box(1, h - 8, w - 8, mat, xm + dx + 4.6, H + 30 + h / 2, zf, [0, 0, 0.12]);
    };
    geraet(-52, 160, 240, 'bildschirm');           // Tablet
    geraet(-7, 72, 150, 'bildschirm_an');          // Handy 1 (lädt, Bildschirm an)
    geraet(45, 72, 150, 'bildschirm');             // Handy 2
    // vorne: Qi-Fläche, Uhrenpuck, Ohrhörer-Mulde
    t.box(70, 1, 50, 'filz_dunkel', xm - 40, H + 30.5, 1935);
    t.zyl(14, 6, 'stahl_weiss', xm + 22, H + 33, 1935);
    t.box(38, 40, 10, 'kunststoff_schwarz', xm + 22, H + 52, 1935);     // Uhr
    t.box(30, 1, 34, 'bildschirm_an', xm + 22, H + 52, 1941);
    t.box(36, 14, 26, 'kunststoff_weiss', xm + 62, H + 37, 1935);      // Ohrhörer-Case
    t.box(4, 2, 1, 'led_gruen', xm + 62, H + 40, 1948.5);
    ctx.glow(t.g, [xm - 7, H + 110, zf + 20], 120, 0x6fb0ff, 0.2);
    t.kabel([xm, H + 5, L.z0], [xm, H + 3, 1803], 3);                  // zum Kabeldurchlass an der Plattenfuge (Seitenteil/Hauptplatte)
    ctx.dim('mass-lade', { from: [L.x0, H + 290, L.z1], to: [L.x1, H + 290, L.z1], label: '16 cm' });
    ctx.hinweis('Ladestation: Tablet, 2 Handys, Uhr, Ohrhörer (+ Controller über USB-C).', [xm, H + 300, 1900], {
      masse: ['mass-lade'], details: ['Auf dem festen Stück des Seitenteils, X −590…−430, Z 1830…1970.', '100-W-Ladegerät im Sockel, 1 Kabel zur Steckdose.'],
    });
  },
};
