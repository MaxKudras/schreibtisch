// Schritt 6 (Aufgabe 1) – Seitenteil 1 m, Beine nach hinten, untere Platte mit Schlitz für Traverse + Kabel.
// Spezifikation: docs/schritte/06-unterplatte-kuerzen.md
import { saeule } from './_gestell.js';
import { PLATTE, baueZarge } from './04-platte-zarge.js';
import { baueUnterplatte, UNTERPLATTE } from './05-unterplatte-boxen.js';

const Y = UNTERPLATTE.OBERKANTE;              // 650
const BOX_H = UNTERPLATTE.BOX_H;              // 610
const SEITE_ENDE = 1800 + 1000;               // Seitenteil jetzt 1 m → Vorderkante Z 2800
const SCHLITZ = 1100;                         // 10 cm Schlitz hinten über die ganze Breite (Z 1000…1100)
const MITTE = { x0: -450, x1: 450, z: 1200 }; // zwischen den Boxen 20 cm frei (Z 1000…1200)
const KONSOLE = 30;
const FUSS = 30;
const TRAVERSE_HINTEN = 1070;                 // Hinterkante Konsolen = Vorderkante Traverse (Schritt 4)

// Neue Säulenpositionen: Hauptbeine 5 cm nach hinten, vorderes Bein wandert mit dem Seitenteil (−20 cm).
export const SAEULEN_NEU = {
  'saeule-links': { x: -700, z: 1350, name: 'Hubsäule links' },
  'saeule-rechts': { x: 700, z: 1350, name: 'Hubsäule rechts' },
  'saeule-vorne': { x: -700, z: 2500, name: 'Hubsäule vorne (Seitenteil)' },
};

export default {
  titel: 'Seitenteil 1 m, Beine nach hinten, Schlitz unten',
  kurz: 'Seitenteil oben + unten auf 1 m; Beine 5 cm nach hinten; untere Platte nur hinten für Traverse und Kabel ausgespart.',
  beschreibung: [
    'Seitenteil (oben UND unten) nicht mehr 1,20 m, sondern 1 m lang – Vorderkante jetzt bei 2,80 m statt 3,00 m.',
    'Die beiden Hauptbeine stehen 5 cm weiter hinten (Säulenmitte 35 cm statt 40 cm hinter der Hinterkante).',
    'Das Bein des Seitenteils wandert mit dem kürzeren Seitenteil 20 cm nach hinten, die kleine Box ebenfalls.',
    'Untere Platte: über den Boxen bleibt alles – nichts mehr 3/8 weg. Das Seitenteil unten ist wieder volle 60 cm breit.',
    'Hinten über die ganze Breite ein 10 cm Schlitz: dort läuft die Traverse zwischen den Beinen vorbei.',
    'Zwischen den beiden Boxen hinten 20 cm frei: Platz für die Kabelführung (z. B. Kabelkette) von oben nach unten.',
    'Beim Öffnen dieses Schritts fährt die obere Platte auf Max, damit man die untere sieht.',
  ],
  offeneFragen: [
    'Vorderes Bein: nur mit dem Seitenteil mitgewandert (Säule 30 cm vor der Vorderkante wie bisher), nicht zusätzlich 5 cm – sonst ragt der 56-cm-Fuß hinten aus der 60-cm-Box. Soll es trotzdem 5 cm mehr sein (Box dann 65 cm)?',
    'Schlitz 10 cm und Kabelbereich 20 cm × 90 cm (zwischen den Boxen) sind angenommen – Kabelweg selbst kommt in Aufgabe 3.',
  ],
  ansicht: { parameter: { tischhoehe: 2000 } },
  kamera: { position: [1.9, 2.5, 4.2], ziel: [-0.2, 0.55, 1.7] },

  build(ctx) {
    const H = ctx.param('tischhoehe');
    const unterPlatte = H - PLATTE;
    const konsoleY = unterPlatte - KONSOLE;
    const stahl = 'stahl_schwarz';
    const S = SAEULEN_NEU;

    // --- Oberes Seitenteil 1 m + Blende
    ctx.replace('platte-seite', () => ctx.box('platte-seite', { size: [600, PLATTE, 1000], from: [-1000, unterPlatte, 1800], material: 'walnuss', radius: 2, name: 'Seitenteil Walnuss (20 mm, 1 m)' }));
    ctx.replace('zarge', () => baueZarge(ctx, H, SEITE_ENDE));

    // --- Gestell: Säulen, Konsolen, Füße an neuen Positionen
    for (const [id, p] of Object.entries(S)) ctx.replace(id, () => saeule(ctx, id, { ...p, unten: FUSS, oben: konsoleY }));
    const zV = S['saeule-vorne'].z;
    ctx.replace('konsole-vorne', () => ctx.box('konsole-vorne', { size: [560, KONSOLE, 60], from: [-980, konsoleY, zV - 30], material: stahl, name: 'Konsole Säule vorne' }));
    ctx.replace('traeger-seite', () => ctx.box('traeger-seite', { size: [60, KONSOLE, zV - 30 - TRAVERSE_HINTEN], from: [-730, konsoleY, TRAVERSE_HINTEN], material: stahl, name: 'Träger Seitenteil' }));
    ctx.replace('fuss-links', () => ctx.box('fuss-links', { size: [70, FUSS, 700], from: [-735, 0, 1000], material: stahl, radius: 4, name: 'Fuß links' }));
    ctx.replace('fuss-rechts', () => ctx.box('fuss-rechts', { size: [70, FUSS, 700], from: [665, 0, 1000], material: stahl, radius: 4, name: 'Fuß rechts' }));
    ctx.replace('fuss-vorne', () => ctx.box('fuss-vorne', { size: [70, FUSS, 560], from: [-735, 0, zV - 280], material: stahl, radius: 4, name: 'Fuß vorne (längs)' }));

    // --- Kleine Box wandert mit (bündig zur neuen Vorderkante)
    ctx.replace('box-vorne', () => ctx.box('box-vorne', { size: [500, BOX_H, 600], from: [-950, 0, SEITE_ENDE - 600], material: 'kunststoff_schwarz', name: 'Box Bein Seitenteil (kleiner)' }));

    // --- Untere Platte: voll über den Boxen, Schlitz hinten, Mitte 20 cm frei
    ctx.replace('unterplatte', () => baueUnterplatte(ctx, [
      [-1000, SCHLITZ], [MITTE.x0, SCHLITZ], [MITTE.x0, MITTE.z], [MITTE.x1, MITTE.z], [MITTE.x1, SCHLITZ],
      [1000, SCHLITZ], [1000, 1800], [-400, 1800], [-400, SEITE_ENDE], [-1000, SEITE_ENDE],
    ], 'hinten 100 mm Schlitz, Mitte 200 mm frei', S));

    // --- Maße
    ctx.removeDim('mass-ausschnitt');
    ctx.removeDim('mass-tiefe-seite');
    ctx.removeDim('mass-breite-seite');
    ctx.dim('mass-tiefe-seite', { from: [-1030, H + 30, 1800], to: [-1030, H + 30, SEITE_ENDE], label: '1000 mm' });
    ctx.dim('mass-breite-seite', { from: [-1000, H + 30, SEITE_ENDE + 30], to: [-400, H + 30, SEITE_ENDE + 30], label: '600 mm' });
    ctx.dim('mass-schlitz', { from: [700, Y + 8, 1000], to: [700, Y + 8, SCHLITZ], label: '100 mm Schlitz' });
    ctx.dim('mass-kabel-tiefe', { from: [-300, Y + 8, 1000], to: [-300, Y + 8, MITTE.z], label: '200 mm' });
    ctx.dim('mass-kabel-breite', { from: [MITTE.x0, Y + 8, MITTE.z + 40], to: [MITTE.x1, Y + 8, MITTE.z + 40], label: '900 mm frei für Kabel' });
    ctx.dim('mass-unten-seite', { from: [-1060, Y, 1800], to: [-1060, Y, SEITE_ENDE], label: 'unten 1000 mm' });
    ctx.dim('mass-saeule-hinten', { from: [850, Y + 8, 1000], to: [850, Y + 8, S['saeule-rechts'].z], label: '350 mm' });

    // --- Markierungen
    ctx.hinweis('Seitenteil oben + unten jetzt 1 m lang (vorher 1,20 m).', [-700, Y, SEITE_ENDE - 60]);
    ctx.hinweis('Vorderes Bein + kleine Box 20 cm nach hinten mitgewandert.', [-700, BOX_H / 2, SEITE_ENDE - 300]);
    ctx.hinweis('Hauptbeine 5 cm nach hinten (Säulenmitte 35 cm hinter der Hinterkante).', [700, Y + 250, S['saeule-rechts'].z]);
    ctx.hinweis('10 cm Schlitz über die ganze Breite – Platz für die Traverse zwischen den Beinen.', [550, Y, 1050]);
    ctx.hinweis('Zwischen den Boxen 20 cm frei – Platz für die Kabelführung nach unten.', [150, Y, 1150]);
    ctx.hinweis('Über den Boxen bleibt die Platte voll – Seitenteil unten wieder 60 cm breit.', [-700, Y, 1600]);
  },
};
