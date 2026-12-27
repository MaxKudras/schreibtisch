// Schritt 54 (Aufgabe 51) – Getränke-Ecke: Wasserkaraffe, Gläser, Sirupe auf einem Tablett am Seitenteil.
// Spezifikation: docs/schritte/54-getraenke.md
import { teil } from './_teile.js';

const T = { x0: -960, x1: -610, z0: 1820, z1: 1985 };

export default {
  titel: 'Getränke-Ecke: Karaffe, Gläser, Sirupe',
  kurz: 'Walnuss-Tablett am Seitenteil mit Wasserkaraffe, 2 Gläsern und 3 Sirupflaschen.',
  beschreibung: [
    'Tablett 35 × 16,5 cm auf dem festen Stück des oberen Seitenteils (links neben dir).',
    'Glaskaraffe 1 l, 2 Gläser auf Filzuntersetzern, 3 Sirupflaschen (Himbeere, Orange, Waldmeister) mit Ausgießer.',
    'Erhöhter Rand gegen Umkippen; nicht auf der Arbeitsfläche, weg von Tastatur und Technik.',
  ],
  offeneFragen: ['Lage + Größe angenommen. Wasser-Zubehör (Wasserfilter/Sprudler) auch? Wie viele Gläser?'],
  ansicht: { parameter: { tischhoehe: 1100, zeichenbrett: 0 } },
  kamera: { position: [-0.45, 1.5, 2.4], ziel: [-0.79, 1.2, 1.9] },

  build(ctx) {
    const H = ctx.param('tischhoehe');
    const t = teil(ctx, 'getraenke-ecke', { name: 'Getränke-Tablett (Karaffe, Gläser, Sirupe)', masse: '350 × 165 mm', material: 'walnuss + glas' });
    const xm = (T.x0 + T.x1) / 2, zm = (T.z0 + T.z1) / 2, b = T.x1 - T.x0, d = T.z1 - T.z0;
    t.box(b, 8, d, 'walnuss', xm, H + 4, zm);
    [-1, 1].forEach((s) => { t.box(b, 22, 8, 'walnuss', xm, H + 11, zm + s * (d / 2 - 4)); t.box(8, 22, d, 'walnuss', xm + s * (b / 2 - 4), H + 11, zm); });
    const y = H + 8;
    // Karaffe
    const K = { x: -895, z: 1900 };
    t.zyl(50, 200, 'glas', K.x, y + 100, K.z, null, 55, 32);
    t.zyl(25, 60, 'glas', K.x, y + 230, K.z, null, 45, 32);
    t.zyl(47, 150, 'wasser', K.x, y + 76, K.z, null, 52, 32);
    t.zyl(26, 12, 'walnuss', K.x, y + 266, K.z);
    // Gläser
    [[-815, 1945], [-765, 1945]].forEach(([x, z]) => {
      t.zyl(36, 3, 'filz_dunkel', x, y + 1.5, z);
      t.zyl(32, 100, 'glas', x, y + 53, z, null, 28, 24);
      t.zyl(29, 40, 'wasser', x, y + 23, z, null, 27, 24);
    });
    // Sirupe
    [[-720, 1860, 'sirup_rot'], [-665, 1860, 'sirup_orange'], [-692, 1940, 'sirup_gruen']].forEach(([x, z, mat]) => {
      t.zyl(26, 150, 'glas', x, y + 75, z, null, 26, 24);
      t.zyl(24, 120, mat, x, y + 62, z, null, 24, 24);
      t.zyl(10, 45, 'glas', x, y + 172, z);
      t.zyl(8, 18, 'alu', x, y + 203, z);
      t.box(34, 40, 1, 'papier', x, y + 80, z + 26);
    });
    ctx.dim('mass-getraenke', { from: [T.x0, H + 320, T.z1], to: [T.x1, H + 320, T.z1], label: '35 cm' });
    ctx.hinweis('Getränke-Ecke: Karaffe, 2 Gläser, 3 Sirupe.', [xm, H + 330, zm], {
      masse: ['mass-getraenke'], details: ['Seitenteil vorne, X −960…−610, Z 1820…1985.', 'Rand gegen Umkippen, weg von der Technik.'],
    });
  },
};
