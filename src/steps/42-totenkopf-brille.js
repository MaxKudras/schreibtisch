// Schritt 42 (Aufgabe 39) – Platz für die Bildschirmbrille: ein Totenkopf trägt sie, solange du sie nicht trägst.
// Spezifikation: docs/schritte/42-totenkopf-brille.md
import { teil } from './_teile.js';

const S = { x: -905, z: 1650 };

export default {
  titel: 'Totenkopf mit Bildschirmbrille',
  kurz: 'Ein Totenkopf vorne links trägt deine Bildschirmbrille, solange du sie nicht aufhast.',
  beschreibung: [
    'Totenkopf (14 × 16 × 17 cm) auf einem Walnuss-Sockel, vorne links auf der oberen Platte – links neben dem Kontrollzentrum.',
    'Er trägt die Bildschirmbrille; Antippen = du nimmst sie (Brille weg) / legst sie zurück.',
    'Im Sockel eine Filzmulde für das Brillentuch.',
  ],
  offeneFragen: ['Größe/Material des Totenkopfs angenommen (Kunstharz, knochenfarben).'],
  parameter: {
    brille: { label: 'Brille auf dem Totenkopf', min: 0, max: 1, start: 1, schritt: 1, einheit: '', klick: ['totenkopf'], klickWerte: [1, 0],
      presets: [{ label: 'Auf dem Kopf', wert: 1 }, { label: 'Ich trage sie', wert: 0 }] },
  },
  ansicht: { parameter: { tischhoehe: 1100, brille: 1 } },
  kamera: { position: [-0.8, 1.36, 2.12], ziel: [-0.9, 1.2, 1.65] },

  build(ctx) {
    const H = ctx.param('tischhoehe');
    const t = teil(ctx, 'totenkopf', { name: 'Totenkopf mit Bildschirmbrille', masse: '140 × 200 × 170 mm', material: 'knochen + walnuss' });
    const y0 = H + 30;
    // Sockel
    t.box(150, 30, 170, 'walnuss', S.x, H + 15, S.z);
    t.box(60, 1, 30, 'filz_dunkel', S.x, H + 30.5, S.z + 65);
    // Schädel (Blick zu dir, +Z)
    t.kugel(68, 'knochen', S.x, y0 + 105, S.z - 5, [1, 1.0, 1.15]);
    t.kugel(50, 'knochen', S.x, y0 + 45, S.z + 20, [1, 0.8, 1]);          // Oberkiefer / Wangen
    t.kugel(36, 'knochen', S.x, y0 + 14, S.z + 22, [1, 0.45, 1]);                 // Unterkiefer
    for (let i = -3; i <= 3; i++) t.box(8, 10, 3, 'kunststoff_weiss', S.x + i * 9, y0 + 28, S.z + 66);  // Zähne
    [-1, 1].forEach((s) => {
      t.kugel(17, 'kunststoff_schwarz', S.x + s * 25, y0 + 88, S.z + 67, [1, 0.9, 0.5]);  // Augenhöhlen
    });
    t.geo(new ctx.THREE.ConeGeometry(9, 18, 3), 'kunststoff_schwarz', S.x, y0 + 64, S.z + 72, [0.3, 0, Math.PI]); // Nase
    // Bildschirmbrille
    if (ctx.param('brille') >= 0.5) {
      [-1, 1].forEach((s) => {
        t.torus(22, 2.2, 'stahl_schwarz', S.x + s * 27, y0 + 88, S.z + 84);
        t.geo(new ctx.THREE.CircleGeometry(21, 24), 'glas', S.x + s * 27, y0 + 88, S.z + 84);
        t.box(2.5, 3, 120, 'stahl_schwarz', S.x + s * 72, y0 + 92, S.z + 24);   // Bügel
      });
      t.box(12, 2.5, 3, 'stahl_schwarz', S.x, y0 + 92, S.z + 84);              // Steg
    }
    ctx.dim('mass-totenkopf', { from: [S.x - 75, H, S.z + 100], to: [S.x - 75, y0 + 175, S.z + 100], label: '≈ 20 cm' });
    ctx.hinweis(ctx.param('brille') >= 0.5 ? 'Totenkopf trägt die Bildschirmbrille.' : 'Brille weg – du trägst sie gerade.', [S.x, y0 + 200, S.z], {
      masse: ['mass-totenkopf'], details: ['Vorne links, X −980…−830, Z 1565…1735 (links neben dem Kontrollzentrum).', 'Antippen: Brille nehmen / zurücklegen.', 'Filzmulde im Sockel für das Brillentuch.'],
    });
  },
};
