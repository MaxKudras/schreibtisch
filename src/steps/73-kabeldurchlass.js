// Schritt 73 (Aufgabe 75) – Seitenteil oben: 3 selbstschließende Kabeldurchlässe (Feder-Klappe), Kabelkanal in der Zarge,
// Steckdosenleiste darunter.
// Spezifikation: docs/schritte/73-kabeldurchlass.md
import { teil } from './_teile.js';

const DURCH = [-880, -700, -480];       // X der Durchlässe, alle bei Z 2530 (festes Stück zwischen Zeichenbrett und Klappfach)
const Z = 2530, R = 25;

export default {
  titel: 'Kabeldurchlässe + Steckdosen am Seitenteil',
  kurz: 'Im festen Streifen des Seitenteils: 3 Kabeldurchlässe mit Feder-Klappe (drücken, Kabel durch, loslassen – zu). Darunter Kabelkanal + Steckdosenleiste.',
  beschreibung: [
    '3 Durchlässe Ø 50 mm im festen Streifen zwischen Zeichenbrett und Klappfach (Z 2505…2555) – das Zeichenbrett klappt weiter frei.',
    'Feder-Klappe: Deckel drücken → Kabel durchstecken → loslassen, die Klappe schließt sich um das Kabel (Bürstenrand).',
    'Darunter in der Zarge ein flacher Kabelkanal nach links außen; dort, wo keine untere Platte ist, hängt eine Steckdosenleiste (4 × Schuko + 2 × USB-C).',
    'So kannst du oben am Seitenteil Geräte anschließen (Tablet, Lampe, Lötkolben …) und Kabel allgemein nach unten führen.',
  ],
  offeneFragen: ['Lage im Streifen hinter dem Zeichenbrett angenommen (vorne sitzt jetzt das Kontrollzentrum). Lieber woanders?', 'Steckdosenleiste: 4 Schuko + 2 USB-C angenommen.'],
  ansicht: { parameter: { tischhoehe: 1100, zeichenbrett: 0 } },
  kamera: { position: [-0.25, 1.55, 3.25], ziel: [-0.75, 1.0, 2.55] },

  build(ctx) {
    const H = ctx.param('tischhoehe');
    const t = teil(ctx, 'kabeldurchlaesse', { name: 'Kabeldurchlässe mit Feder-Klappe (3)', masse: 'Ø 50 mm', material: 'alu + Bürste' });
    DURCH.forEach((x, i) => {
      t.zyl(R + 4, 2, 'alu', x, H + 1, Z, null, R + 4, 32);                     // Rand
      t.zyl(R, 58, 'kunststoff_schwarz', x, H - 29, Z, null, R, 24);            // Hülse durch Platte + Zarge
      if (i === 0) {
        t.box(2 * R - 6, 3, R, 'stahl_schwarz', x, H + 8, Z - R / 2 - 4, [-1.0, 0, 0]);   // Klappe halb offen (Kabel drin)
        t.kabel([x, H + 120, Z + 120], [x, H - 40, Z], 3, 'kunststoff_weiss');
        t.kabel([x, H + 120, Z + 120], [x + 60, H + 2, Z + 220], 3, 'kunststoff_weiss');
      } else {
        t.zyl(R - 1, 2, 'stahl_schwarz', x, H + 2.5, Z, null, R - 1, 24);       // Klappe zu
        t.box(14, 1, 3, 'alu', x, H + 3.6, Z + R - 8);                          // Drück-Mulde
      }
    });
    // Kabelkanal in der Zarge (Z 2508…2552, Y H−55…H−25) bis links außen, dann runter zur Leiste
    t.box(1000 - 460 + 20, 30, 44, 'kunststoff_schwarz', (-960 + -460) / 2, H - 40, Z);
    t.box(30, 60, 30, 'kunststoff_schwarz', -978, H - 70, Z + 30);
    const s = teil(ctx, 'steckdosen-seite', { name: 'Steckdosenleiste Seitenteil (4 × Schuko, 2 × USB-C)', masse: '180 × 38 × 50 mm', material: 'kunststoff_weiss' });
    const zs = 2680;
    s.box(50, 38, 180, 'kunststoff_weiss', -970, H - 81, zs);
    for (let i = 0; i < 4; i++) { s.zyl(15, 2, 'kunststoff_weiss', -945 + 0.5, H - 81, zs - 60 + i * 38, [0, 0, Math.PI / 2]); s.box(1, 4, 4, 'kunststoff_schwarz', -944, H - 81, zs - 60 + i * 38); }
    s.box(1, 6, 14, 'kunststoff_schwarz', -944.5, H - 94, zs + 80);
    s.kabel([-978, H - 100, Z + 30], [-970, H - 100, zs - 90], 3);
    ctx.dim('mass-durchlass', { from: [DURCH[0] - R, H + 15, Z + 45], to: [DURCH[0] + R, H + 15, Z + 45], label: 'Ø 50' });
    ctx.dim('mass-durchlass-abstand', { from: [DURCH[0], H + 30, Z - 45], to: [DURCH[2], H + 30, Z - 45], label: '40 cm (3 Stück)' });
    ctx.hinweis('3 Kabeldurchlässe mit Feder-Klappe.', [-700, H + 80, Z], { masse: ['mass-durchlass', 'mass-durchlass-abstand'], details: ['Drücken → Kabel durch → loslassen: schließt sich von selbst.', 'Links: Klappe gerade offen mit Kabel.', 'Im festen Streifen Z 2505…2555 (Zeichenbrett klappt frei).'] });
    ctx.hinweis('Steckdosenleiste unter dem Seitenteil (links außen).', [-970, H - 140, zs], { details: ['4 × Schuko, 2 × USB-C, hängt nur dort, wo keine untere Platte ist.', 'Im Sitzen 5 mm über der Eck-Box – stößt nirgends an.', 'Kabelkanal in der Zarge führt alle 3 Durchlässe hierher.'] });
  },
};
