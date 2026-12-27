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
const TRAVERSE = { y: 60, t: 50 };            // gleiches Profil wie die Traverse hinten (Schritt 4)
const SCHLITZ_LINKS = -900;                   // 10 cm Schlitz an der linken Außenkante (X −1000…−900)
const ZARGE = 20;

// Neue Säulenpositionen: alle 5 cm nach hinten – Hauptteil Richtung Wand, Seitenteil Richtung Außenkante links
// (die Ecksäule links beides); das Bein des Seitenteils wandert außerdem mit dem kürzeren Seitenteil (−20 cm).
// Korrektur 11.12. (2): Bein Seitenteil steht in einer Linie mit dem linken Hauptbein (X −750) – vorher X −600.
export const SAEULEN_NEU = {
  'saeule-links': { x: -750, z: 1350, name: 'Hubsäule links' },
  'saeule-rechts': { x: 700, z: 1350, name: 'Hubsäule rechts' },
  'saeule-vorne': { x: -750, z: 2500, name: 'Hubsäule vorne (Seitenteil)' },
};

/** Kontur der unteren Platte seit diesem Schritt (X, Z) – von späteren Schritten wiederverwendet. */
export const UNTERPLATTE_KONTUR = [
  [SCHLITZ_LINKS, SCHLITZ], [MITTE.x0, SCHLITZ], [MITTE.x0, MITTE.z], [MITTE.x1, MITTE.z], [MITTE.x1, SCHLITZ],
  [1000, SCHLITZ], [1000, 1800], [-400, 1800], [-400, SEITE_ENDE], [SCHLITZ_LINKS, SEITE_ENDE],
  [SCHLITZ_LINKS, SEITE_ENDE - 500], [-1000 + 150, SEITE_ENDE - 500], [-1000 + 150, 1800], [SCHLITZ_LINKS, 1800],
];
export const UNTERPLATTE_NOTIZ = 'Schlitz 100 mm hinten + links, zwischen den Boxen 200 / 150 mm frei';

export default {
  titel: 'Seitenteil 1 m, Beine nach hinten, Schlitz unten',
  kurz: 'Seitenteil oben + unten auf 1 m; Beine 5 cm nach hinten; untere Platte nur hinten für Traverse und Kabel ausgespart.',
  beschreibung: [
    'Seitenteil (oben UND unten) nicht mehr 1,20 m, sondern 1 m lang – Vorderkante jetzt bei 2,80 m statt 3,00 m.',
    'Alle Beine 5 cm nach hinten: Hauptbeine Richtung Wand (Säulenmitte 35 cm hinter der Hinterkante), beim Seitenteil „hinten“ = Außenkante links. Die Ecksäule links wandert beides.',
    'Das Bein des Seitenteils wandert mit dem kürzeren Seitenteil 20 cm zurück und steht in einer Linie mit dem linken Hauptbein (X −750) – Korrektur 11.12.',
    'Die beiden Hauptbeine stehen in einer Linie (Z 1350); linkes Hauptbein und Bein Seitenteil ebenfalls (X −750). Direkt unter der Platte verbindet ein Träger das Bein des Seitenteils mit dem linken Hauptbein.',
    'Kleine Box gedreht: Wer zum Seitenteil gedreht sitzt, hat 40 cm Front vor sich (Homelab + Schubladen), die Box geht 60 cm tief. Der Fuß zeigt zu dieser Person.',
    'Zwischen der linken Hauptbox und der kleinen Box ist die untere Platte an der Außenkante 15 cm tief ausgeschnitten.',
    'Der Träger zwischen den Beinen des L sitzt jetzt wie die Traverse direkt hinter der Blende an der Außenkante links.',
    'Untere Platte: über den Boxen bleibt alles – nichts mehr 3/8 weg.',
    '10 cm Schlitz hinten über die ganze Breite (Traverse) und 10 cm Schlitz links an der Außenkante (Träger Seitenteil).',
    'Zwischen den beiden Boxen hinten 20 cm frei: Platz für die Kabelführung (z. B. Kabelkette) von oben nach unten.',
    'Beim Öffnen dieses Schritts fährt die obere Platte auf Max, damit man die untere sieht.',
  ],
  offeneFragen: [
    'Rechte Hauptsäule nur Richtung Wand verschoben (nicht nach rechts) – richtig?',
    'Bein Seitenteil auf X −750 gerückt (statt linkes Hauptbein auf −600): dort ist links Platz in der Box, das Rack weicht aus. Der Außenrahmen-Träger bleibt zusätzlich.',
    'Träger Seitenteil im gleichen Profil wie die Traverse (60 × 50 mm) angenommen; ragt wie sie 20 mm unter die Blende.',
    'Fuß Seitenteil 56 cm, liegt in der 60-cm-Box (Säule nicht ganz mittig auf dem Fuß). Schlitze 10 cm und Kabelbereich 20 cm × 90 cm (zwischen den Boxen) sind angenommen – Kabelweg selbst kommt in Aufgabe 3.',
  ],
  ansicht: { parameter: { tischhoehe: 2000 } },
  kamera: { position: [-2.8, 2.6, 4.6], ziel: [-0.3, 0.55, 1.7] },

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
    const xL = S['saeule-links'].x;
    ctx.replace('konsole-links', () => ctx.box('konsole-links', { size: [60, KONSOLE, 1750 - TRAVERSE_HINTEN], from: [xL - 30, konsoleY, TRAVERSE_HINTEN], material: stahl, name: 'Konsole Säule links' }));
    ctx.replace('konsole-vorne', () => ctx.box('konsole-vorne', { size: [560, KONSOLE, 60], from: [-1000 + ZARGE, konsoleY, zV - 30], material: stahl, name: 'Konsole Säule vorne' }));
    // Träger zwischen den Beinen des L: wie die Traverse hinten an die Außenkante (direkt hinter der Blende)
    ctx.replace('traeger-seite', () => ctx.box('traeger-seite', { size: [TRAVERSE.t, TRAVERSE.y, zV - 30 - TRAVERSE_HINTEN], from: [-1000 + ZARGE, unterPlatte - TRAVERSE.y, TRAVERSE_HINTEN], material: stahl, name: 'Träger Seitenteil (Außenkante)' }));
    // Verbindung Bein Seitenteil ↔ linkes Hauptbein: Träger direkt unter der Platte, in Linie mit der Konsole links
    ctx.box('traeger-beine', { size: [50, KONSOLE, zV - 30 - 1750], from: [xL - 25, konsoleY, 1750], material: stahl, name: 'Träger Bein Seitenteil ↔ Bein links' });
    ctx.replace('fuss-links', () => ctx.box('fuss-links', { size: [70, FUSS, 700], from: [xL - 35, 0, 1000], material: stahl, radius: 4, name: 'Fuß links' }));
    ctx.replace('fuss-rechts', () => ctx.box('fuss-rechts', { size: [70, FUSS, 700], from: [665, 0, 1000], material: stahl, radius: 4, name: 'Fuß rechts' }));
    // Fuß zeigt zur Person, die zum Seitenteil gedreht sitzt (quer, entlang X), liegt komplett in der Box
    ctx.replace('fuss-vorne', () => ctx.box('fuss-vorne', { size: [560, FUSS, 70], from: [-990, 0, zV - 35], material: stahl, radius: 4, name: 'Fuß Seitenteil (quer)' }));

    // --- Kleine Box wandert mit (bündig zur neuen Vorderkante)
    // Zum Seitenteil gedreht gesehen: vorne 40 cm breit (Nutzer 11.12., vorher 50), 60 cm tief (= ganze Breite des Seitenteils)
    ctx.replace('box-vorne', () => ctx.box('box-vorne', { size: [600, BOX_H, 400], from: [-1000, 0, SEITE_ENDE - 400], material: 'kunststoff_schwarz', name: 'Box Bein Seitenteil (40 breit, 60 tief)' }));

    // --- Untere Platte: voll über den Boxen, Schlitz hinten, Mitte 20 cm frei
    ctx.replace('unterplatte', () => baueUnterplatte(ctx, UNTERPLATTE_KONTUR, UNTERPLATTE_NOTIZ, S));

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
    ctx.dim('mass-ausschnitt-seite', { from: [-1000, Y + 8, 2050], to: [-850, Y + 8, 2050], label: '150 mm' });
    ctx.dim('mass-box-seite', { from: [-1000, 300, SEITE_ENDE + 40], to: [-400, 300, SEITE_ENDE + 40], label: 'Box 600 tief' });
    ctx.dim('mass-box-seite-breit', { from: [-370, 300, SEITE_ENDE - 400], to: [-370, 300, SEITE_ENDE], label: '400 breit' });
    ctx.dim('mass-schlitz-links', { from: [-1000, Y + 8, 2700], to: [SCHLITZ_LINKS, Y + 8, 2700], label: '100 mm' });
    ctx.dim('mass-saeule-aussen', { from: [-1000, Y + 8, 2400], to: [S['saeule-vorne'].x, Y + 8, 2400], label: '250 mm' });
    ctx.dim('mass-saeule-innen', { from: [S['saeule-vorne'].x, Y + 8, 2400], to: [-400, Y + 8, 2400], label: '350 mm' });
    ctx.dim('mass-beine-linie', { from: [xL, konsoleY - 10, S['saeule-links'].z], to: [xL, konsoleY - 10, zV], label: 'Bein links ↔ Bein Seitenteil: eine Linie (X −750)' });
    ctx.dim('mass-saeule-hinten', { from: [850, Y + 8, 1000], to: [850, Y + 8, S['saeule-rechts'].z], label: '350 mm' });

    // --- Markierungen
    ctx.hinweis('Seitenteil oben + unten jetzt 1 m lang (vorher 1,20 m).', [-700, Y, SEITE_ENDE - 60], { masse: ['mass-tiefe-seite', 'mass-unten-seite', 'mass-breite-seite'], details: ['Oben: Platte 600 × 1000 mm, Vorderkante Z 2800 (vorher 3000).', 'Unten: gleiche Länge, Blende läuft mit.'] });
    ctx.hinweis('Bein Seitenteil in einer Linie mit dem linken Hauptbein (X −750).', [-750, BOX_H / 2, SEITE_ENDE - 300], { masse: ['mass-saeule-aussen', 'mass-saeule-innen', 'mass-beine-linie'], details: ['Säulenmitte X −750, Z 2500 (vorher X −700, Z 2700; dann −600).', 'Abstand zur linken Außenkante 250 mm, zum rechten Rand 350 mm – wie das linke Hauptbein.'] });
    ctx.hinweis('Träger direkt unter der Platte: Bein Seitenteil ↔ linkes Hauptbein.', [-750, konsoleY - 20, 2100], { masse: ['mass-beine-linie'], details: ['50 × 30 mm Stahl, X −775…−725, Z 1750…2470 – verlängert die Konsole links bis zur Konsole des Seitenteils.', 'Liegt im Hohlraum (wie die Konsolen) → stößt bei keiner Höhe an die untere Platte.', 'Der Rahmen an der Außenkante bleibt (an ihm hängen Whiteboard + SKÅDIS).'] });
    ctx.hinweis('Hauptbeine 5 cm Richtung Wand; Ecksäule links zusätzlich 5 cm zur Außenkante.', [700, Y + 250, S['saeule-rechts'].z], { masse: ['mass-saeule-hinten'], details: ['Rechts: X 700, Z 1350 (vorher 1400).', 'Ecksäule links: X −750, Z 1350 (vorher −700 / 1400).', 'Abstand Säulenmitte ↔ Hinterkante 350 mm.'] });
    ctx.hinweis('10 cm Schlitz über die ganze Breite – Platz für die Traverse zwischen den Beinen.', [550, Y, 1050], { masse: ['mass-schlitz'], details: ['Schlitz Z 1000…1100 über die ganze Breite.', 'Traverse 60 × 50 mm liegt bei Z 1020…1070 – auch bei 71,5 cm Tischhöhe kein Kontakt.'] });
    ctx.hinweis('Zwischen den Boxen 20 cm frei – Platz für die Kabelführung nach unten.', [150, Y, 1150], { masse: ['mass-kabel-tiefe', 'mass-kabel-breite'], details: ['Frei: X −450…450, Z 1000…1200 (900 × 200 mm).', 'Hier kommt in Aufgabe 3 die Kabelführung durch.'] });
    ctx.hinweis('Über den Boxen bleibt die Platte voll.', [-650, Y, 1600]);
    ctx.hinweis('Zwischen Hauptbox und kleiner Box: 15 cm ausgeschnitten (wie hinten zwischen den Boxen).', [-925, Y, 2050], { masse: ['mass-ausschnitt-seite'], details: ['Frei: X −1000…−850, Z 1800…2300.'] });
    ctx.hinweis('Kleine Box gedreht: zum Seitenteil gedreht sitzend vorne 40 cm breit, 60 cm tief; Fuß zeigt zu dir.', [-400, BOX_H / 2, SEITE_ENDE - 200], { masse: ['mass-box-seite', 'mass-box-seite-breit'], details: ['Box X −1000…−400 (60 cm tief), Z 2400…2800 (40 cm Front).', 'Fuß 560 mm quer (X −990…−430), zeigt zur Person am Seitenteil.'] });
    ctx.hinweis('Seitenteil: 10 cm Schlitz an der Außenkante links – dort läuft jetzt der Träger zwischen den Beinen (wie die Traverse hinten).', [-950, Y, 2150], { masse: ['mass-schlitz-links'], details: ['Schlitz X −1000…−900 über die ganze Länge.', 'Träger 50 × 60 mm bei X −980…−930, direkt hinter der Blende.'] });
  },
};
