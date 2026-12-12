// Schritt 93 (Aufgabe 99) – Büro-Sideboard links neben dem Seitenteil: A4-Drucker obendrauf,
// Schublade „Papier/Toner“, große Schublade „Archiv – erledigt“ mit Hängeregistern nach Jahr.
// Spezifikation: docs/schritte/93-drucker-archiv.md
import { teil } from './_teile.js';

export const SB = { x0: -1550, x1: -1100, z0: 1900, z1: 2450, h: 700 };   // frei: links vom Seitenteil (Orga-Wand endet bei X −1070)
const PAPIER = { y0: 520, y1: 670 }, ARCHIV = { y0: 60, y1: 510 };
const JAHRE = [['2023', 'blau'], ['2024', 'led_gruen'], ['2025', 'akzent_orange'], ['2026', 'rot']];

export default {
  titel: 'Drucker + Archiv',
  kurz: 'Büro-Sideboard links neben dem Seitenteil: A4-Drucker obendrauf, Schublade für Papier/Toner, große Archiv-Schublade mit Hängeregistern nach Jahr.',
  beschreibung: [
    'Sideboard 45 × 70 × 55 cm (Walnuss-Deckplatte wie der Tisch, Korpus schwarz) steht auf dem Boden links neben dem Seitenteil – frei, nichts hängt dort hinein, auch nicht bei Sitzhöhe.',
    'Obendrauf: A4-Multifunktionsdrucker (Drucken/Scannen) – vom Stuhl aus mit einer Drehung nach links erreichbar, das Blatt kommt nach vorne (zum Raum) raus.',
    'Obere Schublade „Papier/Toner“: 2 Pakete Papier, Ersatz-Toner, Briefumschläge.',
    'Untere, große Schublade „Archiv – erledigt“: Hängeregister nach Jahr (2023–2026) – erledigte Papiere aus der Ablage (Schritt 87) wandern hierher.',
    'Antippen der Schubladen öffnet sie (erst Papier, dann Archiv, dann zu); Antippen des Druckers druckt ein Blatt.',
  ],
  offeneFragen: [
    'Platz links neben dem Seitenteil angenommen (Front zum Raum, Schubladen ziehen nach vorne raus) – passt der Platz bei dir im Zimmer?',
    'Drucker-Größe 40 × 27 × 36 cm angenommen (typischer A4-Laser-Multifunktionsdrucker). Hast du schon ein Modell?',
  ],
  parameter: {
    buero_schublade: { label: 'Sideboard-Schublade (0 zu, 1 Papier, 2 Archiv)', min: 0, max: 2, start: 0, schritt: 1, einheit: '', klick: ['sideboard-schublade-'], klickWerte: [0, 1, 2] },
    buero_druck: { label: 'Drucker: Blatt drucken', min: 0, max: 1, start: 0, schritt: 1, einheit: '', klick: ['buero-drucker'], klickWerte: [0, 1] },
  },
  ansicht: { parameter: { tischhoehe: 1100, buero_schublade: 2, buero_druck: 1 } },
  kamera: { position: [-1.0, 1.55, 3.9], ziel: [-1.3, 0.55, 2.25] },

  build(ctx) {
    const auf = ctx.param('buero_schublade'), druck = ctx.param('buero_druck');
    const xm = (SB.x0 + SB.x1) / 2, b = SB.x1 - SB.x0, t = SB.z1 - SB.z0, zm = (SB.z0 + SB.z1) / 2;
    // Korpus
    const k = teil(ctx, 'sideboard', { name: 'Büro-Sideboard', masse: '450 × 700 × 550 mm', material: 'kunststoff_schwarz + walnuss' });
    [-1, 1].forEach((s) => k.box(18, SB.h - 40, t, 'kunststoff_schwarz', xm + s * (b / 2 - 9), 20 + (SB.h - 40) / 2, zm));   // Seiten
    k.box(b - 36, 18, t, 'kunststoff_schwarz', xm, 29, zm);                       // Boden
    k.box(b - 36, SB.h - 40, 10, 'kunststoff_schwarz', xm, 20 + (SB.h - 40) / 2, SB.z0 + 5);   // Rückwand
    k.box(b - 36, 12, t - 10, 'kunststoff_schwarz', xm, 515, zm + 5);              // Zwischenboden
    k.box(b + 10, 20, t + 10, 'walnuss', xm, SB.h - 10, zm);                        // Deckplatte (Walnuss wie der Tisch)
    [[SB.x0 + 30, SB.z0 + 30], [SB.x1 - 30, SB.z0 + 30], [SB.x0 + 30, SB.z1 - 30], [SB.x1 - 30, SB.z1 - 30]].forEach(([x, z]) => k.zyl(14, 20, 'stahl_schwarz', x, 10, z));

    // Schubladen (ziehen nach vorne, +Z)
    const lade = (id, name, y0, y1, dz, label, farbe, inhalt) => {
      const s = teil(ctx, id, { name, masse: `${b - 40} × ${y1 - y0} × ${t - 30} mm` });
      const zf = SB.z1 + dz, h = y1 - y0, ym = (y0 + y1) / 2;
      s.box(b - 6, h - 6, 18, 'kunststoff_schwarz', xm, ym, zf + 9);                 // Front (vor dem Korpus)
      s.box(160, 14, 14, 'alu', xm, y1 - 40, zf + 25);                                 // Griffleiste
      s.box(90, 28, 2, farbe, xm, y1 - 75, zf + 19);                                   // Etikett
      s.box(b - 80, 10, t - 40, 'kunststoff_schwarz', xm, y0 + 8, zf - 18 - (t - 40) / 2);   // Boden
      [-1, 1].forEach((q) => s.box(10, h - 40, t - 40, 'kunststoff_schwarz', xm + q * (b / 2 - 34), y0 + (h - 40) / 2 + 3, zf - 18 - (t - 40) / 2));
      s.box(b - 80, h - 40, 10, 'kunststoff_schwarz', xm, y0 + (h - 40) / 2 + 3, zf - t + 27);
      inhalt(s, zf - 18 - (t - 40) / 2, y0 + 13);
      return s;
    };
    lade('sideboard-schublade-papier', 'Schublade „Papier/Toner“', PAPIER.y0, PAPIER.y1, auf === 1 ? 350 : 0, 'Papier', 'kunststoff_weiss', (s, zc, yb) => {
      [-1, 1].forEach((q) => { s.box(220, 50, 150, 'papier', xm + q * 0, yb + 25 + (q > 0 ? 50 : 0), zc - 110); });   // 2 Pakete A4 (gestapelt)
      s.box(300, 6, 2, 'blau', xm, yb + 35, zc - 34);
      s.box(320, 90, 110, 'kunststoff_weiss', xm, yb + 45, zc + 60);                  // Toner-Karton
      s.box(320, 20, 2, 'akzent_orange', xm, yb + 70, zc + 116);
      s.box(240, 12, 90, 'papier', xm, yb + 96, zc + 60);                              // Briefumschläge
    });
    lade('sideboard-schublade-archiv', 'Schublade „Archiv – erledigt“', ARCHIV.y0, ARCHIV.y1, auf === 2 ? 420 : 0, 'Archiv', 'akzent_orange', (s, zc, yb) => {
      [-1, 1].forEach((q) => s.box(6, 6, t - 60, 'alu', xm + q * 175, yb + 330, zc));   // Hängeschienen
      const n = 16;
      for (let i = 0; i < n; i++) {
        const z = zc - (t - 90) / 2 + i * ((t - 90) / (n - 1)), [, m] = JAHRE[Math.floor(i / 4)];
        s.box(340, 300, 3, i % 4 === 0 ? m : 'papier', xm, yb + 175, z);               // Hängemappe (erste je Jahr farbig)
        s.box(356, 4, 4, 'stahl_schwarz', xm, yb + 330, z);                            // Aufhänger
        if (i % 4 === 0) s.box(60, 26, 3, m, xm - 120, yb + 340, z);                   // Reiter mit Jahr
      }
    });

    // A4-Drucker obendrauf
    const P = { b: 400, h: 270, t: 360, x: xm, z: zm - 20, y: SB.h };
    const d = teil(ctx, 'buero-drucker', { name: 'A4-Multifunktionsdrucker', masse: '400 × 270 × 360 mm', material: 'kunststoff_weiss' });
    d.box(P.b, 190, P.t, 'kunststoff_weiss', P.x, P.y + 95, P.z);                      // Gehäuse
    d.box(P.b, 60, P.t, 'kunststoff_grau', P.x, P.y + 220, P.z);                        // Scanner
    d.box(P.b - 4, 18, P.t - 4, 'kunststoff_weiss', P.x, P.y + 260, P.z);              // Deckel
    d.box(P.b - 60, 4, P.t - 80, 'glas', P.x, P.y + 252, P.z);                          // Scannerglas
    d.box(P.b - 40, 70, 10, 'kunststoff_grau', P.x, P.y + 45, P.z + P.t / 2 + 5);      // Papierkassette (Front)
    d.box(120, 10, 4, 'alu', P.x, P.y + 55, P.z + P.t / 2 + 11);
    d.box(P.b - 80, 6, 150, 'kunststoff_grau', P.x, P.y + 155, P.z + P.t / 2 - 75);   // Ausgabefach-Mulde
    d.box(120, 50, 6, 'bildschirm', P.x + P.b / 2 - 80, P.y + 160, P.z + P.t / 2 + 3, [-0.4, 0, 0]);   // Bedienfeld
    d.zyl(8, 6, 'led_gruen', P.x + P.b / 2 - 30, P.y + 160, P.z + P.t / 2 + 4, [Math.PI / 2, 0, 0]);
    d.box(210, 3, 230, 'papier', P.x, P.y + 162, P.z + P.t / 2 - 120 + (druck ? 140 : 0));   // Blatt im Ausgabefach (raus beim Drucken)
    d.kabel([P.x, P.y + 40, P.z - P.t / 2], [P.x, 300, SB.z0 + 20], 3);               // Strom hinten runter

    ctx.dim('mass-sb-breite', { from: [SB.x0, SB.h + 20, SB.z1 + 60], to: [SB.x1, SB.h + 20, SB.z1 + 60], label: '45 cm' });
    ctx.dim('mass-sb-hoehe', { from: [SB.x0 - 60, 0, SB.z1], to: [SB.x0 - 60, SB.h, SB.z1], label: '70 cm' });
    ctx.dim('mass-sb-abstand', { from: [SB.x1, 300, SB.z1 + 20], to: [-1000, 300, SB.z1 + 20], label: '10 cm' });
    ctx.hinweis('A4-Drucker auf dem Sideboard (antippen: drucken).', [P.x, P.y + 300, P.z], {
      details: ['Multifunktion (Drucken + Scannen), 40 × 27 × 36 cm (Annahme).', 'Oberkante Drucker 97 cm – vom Stuhl mit einer Drehung nach links erreichbar.', 'Blatt kommt nach vorne zum Raum raus.'],
    });
    ctx.hinweis('Sideboard: Papier/Toner + Archiv „erledigt“.', [SB.x0 - 30, 350, SB.z1], {
      masse: ['mass-sb-breite', 'mass-sb-hoehe', 'mass-sb-abstand'],
      details: ['45 × 70 × 55 cm, 10 cm links neben dem Seitenteil, Front zum Raum.', 'Obere Schublade: Papier, Toner, Umschläge.', 'Untere Schublade: Hängeregister 2023–2026 (farbiger Reiter je Jahr).', 'Antippen: Papier auf → Archiv auf → zu.'],
    });
  },
};
