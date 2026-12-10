// Schritt 6 (Aufgabe 1) – Untere Platte hinten um 3/8 gekürzt.
// Spezifikation: docs/schritte/06-unterplatte-kuerzen.md
import { baueUnterplatte, UNTERPLATTE } from './05-unterplatte-boxen.js';

const Y = UNTERPLATTE.OBERKANTE;
const HAUPT_Z = 1000 + 800 * 3 / 8;   // 1300 → 500 mm Nutztiefe
const SEITE_X = -1000 + 600 * 3 / 8;  // −775 → 375 mm Nutzbreite

export default {
  titel: 'Untere Platte hinten gekürzt (3/8)',
  kurz: 'Hauptteil unten 50 cm tief, Seitenteil unten 37,5 cm breit – hinten wird Platz frei.',
  beschreibung: [
    'Hauptteil der unteren Platte: hinten (Wandseite) 30 cm weg = 3/8 von 80 cm → 50 cm Nutztiefe.',
    'Seitenteil der unteren Platte: an der Außenkante links 22,5 cm weg = 3/8 von 60 cm → 37,5 cm Nutzbreite.',
    'Der alte 10-cm-Ausschnitt für die Traverse steckt jetzt im großen Ausschnitt.',
    'Der frei gewordene Streifen ist später der Platz für alles, was von der oberen Platte nach unten hängt (Kabel, Müllröhre, SKÅDIS).',
    'Beim Öffnen dieses Schritts fährt die obere Platte auf Max, damit man die untere sieht.',
  ],
  offeneFragen: [
    'Die Boxen ragen jetzt hinten 30 cm (Hauptteil) bzw. links 17,5 cm (Seitenteil) über die untere Platte hinaus. Kürzen geht nicht einfach: die Füße (70 cm lang) wären dann nicht mehr verdeckt. Wie soll es sein? (Markierung 5)',
    'Das Loch der vorderen Säule liegt nur noch 2 cm von der neuen Außenkante entfernt (dünner Steg).',
    '„Hinten“ beim Seitenteil = Außenkante links (weg vom Sitzenden) – richtig verstanden?',
  ],
  ansicht: { parameter: { tischhoehe: 2000 } },
  kamera: { position: [-1.55, 2.35, 4.3], ziel: [-0.15, 0.55, 1.75] },

  build(ctx) {
    ctx.replace('unterplatte', () => baueUnterplatte(ctx, [
      [-1000, HAUPT_Z], [1000, HAUPT_Z], [1000, 1800],
      [-400, 1800], [-400, 3000], [SEITE_X, 3000], [SEITE_X, 1800], [-1000, 1800],
    ], 'hinten um 3/8 gekürzt'));

    // Maße
    ctx.removeDim('mass-ausschnitt');
    ctx.dim('mass-nutztiefe', { from: [300, Y + 8, HAUPT_Z], to: [300, Y + 8, 1800], label: '500 mm Nutztiefe' });
    ctx.dim('mass-abgeschnitten', { from: [600, Y + 8, 1000], to: [600, Y + 8, HAUPT_Z], label: '300 mm weg (3/8)' });
    ctx.dim('mass-nutzbreite-seite', { from: [SEITE_X, Y + 8, 2900], to: [-400, Y + 8, 2900], label: '375 mm' });
    ctx.dim('mass-weg-seite', { from: [-1000, Y + 8, 2900], to: [SEITE_X, Y + 8, 2900], label: '225 mm weg' });

    // Markierungen: was in diesem Schritt passiert ist
    ctx.hinweis('Hauptteil: hinterer Streifen 30 cm entfernt (3/8 von 80 cm).', [0, Y, 1150]);
    ctx.hinweis('Hauptteil: 50 cm Nutztiefe bleiben.', [-150, Y, 1550]);
    ctx.hinweis('Seitenteil: Außenstreifen 22,5 cm entfernt.', [-887, Y, 2350]);
    ctx.hinweis('Seitenteil: 37,5 cm Nutzbreite bleiben.', [-590, Y, 2350]);
    ctx.hinweis('Konflikt: Die Boxen ragen jetzt über die Platte hinaus – bitte entscheiden.', [-700, 450, 1100]);
  },
};
