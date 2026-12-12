// Schritt 73 (Aufgabe 75) – Seitenteil oben: 2 selbstschließende Kabeldurchlässe (Feder-Klappe), Kabelkanal unter der Platte,
// Steckdosenleiste darunter.
// Spezifikation: docs/schritte/73-kabeldurchlass.md
import { teil } from './_teile.js';

// Korrektur 12.12.: nur noch je ein Durchlass ganz hinten (außen links) – hinter dem Zeichenbrett (Z 2530) und davor (Z 1900).
const DURCH = [[-895, 2530], [-895, 1900]];   // [X, Z] – hinten: Hülse geht durch eine Bohrung in der Klappfach-Konsole; vorne: neben der Kippschublade
const Z = 2530, R = 25;

export default {
  titel: 'Kabeldurchlässe + Steckdosen am Seitenteil',
  kurz: 'Je ein Kabeldurchlass mit Feder-Klappe hinten links auf beiden Seiten des Zeichenbretts (drücken, Kabel durch, loslassen – zu). Darunter Kabelkanal + Steckdosenleiste.',
  beschreibung: [
    '2 Durchlässe Ø 50 mm, beide ganz hinten (außen links, X −895): einer im festen Streifen zwischen Zeichenbrett und Klappfach (Z 2530), einer im festen Streifen auf der anderen Seite des Zeichenbretts (Z 1900). Korrektur 12.12.: die 2 vorderen entfernt.',
    'Feder-Klappe: Deckel drücken → Kabel durchstecken → loslassen, die Klappe schließt sich um das Kabel (Bürstenrand).',
    'Darunter ein flacher Kabelkanal am linken Rand verbindet beide; dort, wo keine untere Platte ist, hängt eine Steckdosenleiste (4 × Schuko + 2 × USB-C).',
    'So kannst du oben am Seitenteil Geräte anschließen (Tablet, Lampe, Lötkolben …) und Kabel allgemein nach unten führen.',
  ],
  offeneFragen: ['„Hinten“ als außen links (weg vom Hauptplatz) verstanden – dort lag der behaltene Durchlass.', 'Steckdosenleiste: 4 Schuko + 2 USB-C angenommen.'],
  ansicht: { parameter: { tischhoehe: 1100, zeichenbrett: 0 } },
  kamera: { position: [-0.25, 1.55, 3.25], ziel: [-0.75, 1.0, 2.55] },

  build(ctx) {
    const H = ctx.param('tischhoehe');
    const t = teil(ctx, 'kabeldurchlaesse', { name: 'Kabeldurchlässe mit Feder-Klappe (2)', masse: 'Ø 50 mm', material: 'alu + Bürste' });
    DURCH.forEach(([x, Z], i) => {
      t.zyl(R + 4, 2, 'alu', x, H + 1, Z, null, R + 4, 32);                     // Rand
      t.zyl(R, 54, 'kunststoff_schwarz', x, H - 27, Z, null, R, 24);            // Hülse durch die Platte bis in den Kanal
      if (i === 0) {
        t.box(2 * R - 6, 3, R, 'stahl_schwarz', x, H + 8, Z - R / 2 - 4, [-1.0, 0, 0]);   // Klappe halb offen (Kabel drin)
        t.kabel([x, H + 120, Z + 120], [x, H - 40, Z], 3, 'kunststoff_weiss');
        t.kabel([x, H + 120, Z + 120], [x + 60, H + 2, Z + 220], 3, 'kunststoff_weiss');
      } else {
        t.zyl(R - 1, 2, 'stahl_schwarz', x, H + 2.5, Z, null, R - 1, 24);       // Klappe zu
        t.box(14, 1, 3, 'alu', x, H + 3.6, Z + R - 8);                          // Drück-Mulde
      }
    });
    // Kabelkanal unter der Platte (X −929…−913: zwischen Seiten-Träger und Kante der unteren Platte, Y H−66…H−54 unter der Konsole)
    // verbindet beide Durchlässe und führt hinten runter zur Steckdosenleiste.
    t.box(16, 12, 2555 - 1875, 'kunststoff_schwarz', -921, H - 60, (1875 + 2555) / 2);   // flach: im Sitzen bleibt er über der Magnetschiene der unteren Platte
    t.box(16, 40, 16, 'kunststoff_schwarz', -921, H - 86, Z + 10);
    const s = teil(ctx, 'steckdosen-seite', { name: 'Steckdosenleiste Seitenteil (4 × Schuko, 2 × USB-C)', masse: '180 × 38 × 50 mm', material: 'kunststoff_weiss' });
    const zs = 2680;
    s.box(50, 38, 180, 'kunststoff_weiss', -970, H - 81, zs);
    for (let i = 0; i < 4; i++) { s.zyl(15, 2, 'kunststoff_weiss', -945 + 0.5, H - 81, zs - 60 + i * 38, [0, 0, Math.PI / 2]); s.box(1, 4, 4, 'kunststoff_schwarz', -944, H - 81, zs - 60 + i * 38); }
    s.box(1, 6, 14, 'kunststoff_schwarz', -944.5, H - 94, zs + 80);
    s.kabel([-921, H - 100, Z + 10], [-955, H - 90, zs - 80], 3);
    ctx.dim('mass-durchlass', { from: [-895 - R, H + 15, Z + 45], to: [-895 + R, H + 15, Z + 45], label: 'Ø 50' });
    ctx.dim('mass-durchlass-abstand', { from: [-940, H + 30, 1900], to: [-940, H + 30, Z], label: '66 cm (beidseits des Zeichenbretts)' });
    ctx.hinweis('2 Kabeldurchlässe mit Feder-Klappe (hinten, beidseits des Zeichenbretts).', [-895, H + 80, (1900 + Z) / 2], { masse: ['mass-durchlass', 'mass-durchlass-abstand'], details: ['Drücken → Kabel durch → loslassen: schließt sich von selbst.', 'Links: Klappe gerade offen mit Kabel.', 'Feste Streifen hinter (Z 2530) und vor (Z 1900) dem Zeichenbrett – es klappt weiter frei.'] });
    ctx.hinweis('Steckdosenleiste unter dem Seitenteil (links außen).', [-970, H - 140, zs], { details: ['4 × Schuko, 2 × USB-C, hängt nur dort, wo keine untere Platte ist.', 'Im Sitzen 5 mm über der Eck-Box – stößt nirgends an.', 'Kabelkanal unter der Platte führt beide Durchlässe hierher.'] });
  },
};
