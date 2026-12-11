// Schritt 68 (Aufgabe 67) – Kabelhalter-Module für die Magnetschienen (oben rechts + unten vorne an der Werkfläche).
// Spezifikation: docs/schritte/68-kabelhalter.md
import { teil } from './_teile.js';

export default {
  titel: 'Kabelhalter an der Magnetschiene',
  kurz: 'Kleine Walnuss-Module mit Kabel-Schlitz: oben rechts für Ladekabel, unten vorne für Lötkolben, Netzteil & Co. – Kabel fallen nicht mehr runter.',
  beschreibung: [
    'Modul 30 × 40 mm, Walnuss mit Magnet, hängt wie alle Module zwischen den Holzlippen und ist frei verschiebbar.',
    'Oben rechts (neben dem Kameralicht): 2 Halter für USB-C-Ladekabel – das Kabelende hängt griffbereit außen.',
    'Unten vorne (Werkfläche, rechts): 4 Halter für Lötkolben-, Netzteil-, USB- und Airbrush-Kabel.',
  ],
  offeneFragen: ['Anzahl und Lage angenommen – die Module lassen sich überall an der Schiene umstecken.'],
  ansicht: { parameter: { tischhoehe: 1300 } },
  kamera: { position: [1.45, 1.15, 2.45], ziel: [0.75, 0.9, 1.78] },

  build(ctx) {
    const H = ctx.param('tischhoehe');
    const t = teil(ctx, 'kabelhalter', { name: 'Kabelhalter-Module (6)', masse: 'je 30 × 40 × 32 mm', material: 'walnuss + Magnet' });
    const farben = ['kunststoff_weiss', 'kunststoff_schwarz', 'blau', 'akzent_orange'];
    // oben rechts: Seite x = +1000, Modul ragt nach +X
    [1745, 1785].forEach((z, i) => {
      t.box(30, 40, 30, 'walnuss', 1018, H - 30, z);
      t.box(32, 8, 8, 'filz_dunkel', 1019, H - 22, z);
      t.kabel([1020, H - 22, z], [1040, H - 22, z], 2.2, farben[i]);
      t.kabel([1040, H - 22, z], [1046, H - 140, z + 4], 2.2, farben[i]);
      t.box(9, 22, 5, 'alu', 1046, H - 150, z + 4);
    });
    // unten vorne: Front der unteren Platte z = 1800, Modul ragt nach +Z
    [500, 560, 620, 680].forEach((x, i) => {
      t.box(30, 30, 30, 'walnuss', x, 630, 1818);
      t.box(8, 8, 32, 'filz_dunkel', x, 638, 1819);
      t.kabel([x, 638, 1820], [x, 638, 1840], 2.5, farben[i]);
      t.kabel([x, 638, 1840], [x + 4, 520, 1846], 2.5, farben[i]);
    });
    ctx.hinweis('Kabelhalter oben rechts (Ladekabel).', [1030, H + 30, 1765], { details: ['Magnet-Modul zwischen den Holzlippen, verschiebbar.'] });
    ctx.hinweis('Kabelhalter unten vorne (Werkfläche).', [590, 690, 1840], { details: ['Lötkolben · Netzteil · USB · Airbrush-Schlauch.', 'Hängen außen – kollidieren nicht mit der oberen Platte (im tiefsten Punkt 1 cm Luft).'] });
  },
};
