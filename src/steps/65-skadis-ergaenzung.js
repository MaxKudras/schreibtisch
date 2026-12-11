// Schritt 65 (Aufgabe 64) – SKÅDIS hinten ergänzt: Schrauben-Sets, Kabelbinder, Klettband, Elektronik (ESP, Sensoren).
// Spezifikation: docs/schritte/65-skadis-ergaenzung.md
import { teil } from './_teile.js';
import { SICHTBAR } from './04-platte-zarge.js';

const Z = 1005;   // Vorderseite der Lochwand

export default {
  titel: 'SKÅDIS: Schrauben-Sets, Kabelbinder, Elektronik',
  kurz: 'Die große Lochwand hinten bekommt, was noch fehlte: 4 Sortimentskästen mit Standard-Schrauben, Kabelbinder, Klettband und Kästen für ESP32/Sensoren.',
  beschreibung: [
    'Schon da: Tastaturen, Mäuse, Headsets, Hammer, Schraubendreher, Zange, Werkzeugkoffer, Schreibzeug.',
    'Neu links: 2 Ablagen mit 4 Sortimentskästen – standardisierte Schrauben-Sets (M2, M2,5, M3, M4/M5 + Muttern, Einpressmuttern), damit jedes Projekt sein Set hat.',
    'Neu rechts unten: Klettband-Rollen, Kabelbinder (2 Größen), Kasten ESP32/Mikrocontroller und Kasten Sensoren.',
    'Alles höchstens 8 cm tief – passt durch den 15-cm-Schlitz der unteren Platte bei jeder Höhe.',
  ],
  offeneFragen: ['Schraubengrößen der Sets angenommen (M2–M5). Welche nutzt du wirklich?'],
  ansicht: { parameter: { tischhoehe: 1500 } },
  kamera: { position: [0.0, 1.2, 2.75], ziel: [0.0, 1.1, 1.0] },

  build(ctx) {
    const H = ctx.param('tischhoehe');
    const oben = H - SICHTBAR, unten = oben - 600;
    const t = teil(ctx, 'skadis-ergaenzung', { name: 'SKÅDIS: Schrauben-Sets, Kabelbinder, Klett, Elektronik', material: 'diverse' });
    const fach = (x, y, b, beschr, farben) => {          // Sortimentskasten, durchsichtig, bunte Fächer
      t.box(b, 70, 66, 'glas', x, y + 35, Z + 40);
      for (let i = 0; i < 6; i++) t.box(b / 6 - 6, 14, 50, farben[i % farben.length], x - b / 2 + (i + 0.5) * b / 6, y + 9, Z + 40);
      t.box(b * 0.6, 14, 1, 'papier', x, y + 52, Z + 73.5);
      return beschr;
    };
    const sets = [];
    for (const [y, a, b] of [[oben - 205, ['M2', 'M2,5'], ['M3', 'Muttern']], [oben - 110, ['M4 / M5', 'Einpress'], ['Projekt-Set', 'Unterlegsch.']]]) {
      t.box(300, 8, 76, 'alu', -410, y - 4, Z + 38);
      [-555, -265].forEach((x) => t.box(8, 40, 70, 'alu', x + (x < -400 ? 4 : -4), y - 24, Z + 35));
      sets.push(fach(-485, y, 135, a.join(' + '), ['stahl_schwarz', 'alu', 'silber']));
      sets.push(fach(-335, y, 135, b.join(' + '), ['gold', 'alu', 'stahl_schwarz']));
    }
    // rechts unten: Klett + Kabelbinder
    t.zyl(3, 40, 'alu', 395, unten + 225, Z + 20, [Math.PI / 2, 0, 0]);
    [['kunststoff_schwarz', 0], ['blau', 22]].forEach(([mat, dz]) => t.torus(32, 11, mat, 395, unten + 190, Z + 14 + dz, null));
    t.zyl(3, 40, 'alu', 455, unten + 240, Z + 20, [Math.PI / 2, 0, 0]);
    for (let i = 0; i < 14; i++) t.box(4, 180 - (i % 2) * 60, 1.5, i % 2 ? 'kunststoff_weiss' : 'kunststoff_schwarz', 448 + (i % 7) * 2.2, unten + 235 - (180 - (i % 2) * 60) / 2, Z + 26 + Math.floor(i / 7) * 3);
    t.box(26, 14, 16, 'kunststoff_schwarz', 455, unten + 236, Z + 26);
    // Elektronik-Kästen
    t.box(130, 8, 80, 'alu', 550, unten + 56, Z + 40);
    [[unten + 60, 'ESP32 / µC'], [unten + 150, 'Sensoren']].forEach(([y, n], j) => {
      if (j) t.box(130, 8, 80, 'alu', 550, y - 4, Z + 40);
      t.box(120, 72, 70, 'glas', 550, y + 36, Z + 40);
      for (let i = 0; i < 4; i++) {
        t.box(48, 3, 22, 'platine', 522 + (i % 2) * 56, y + 6 + Math.floor(i / 2) * 26, Z + 30);
        t.box(14, 4, 12, j ? 'alu' : 'stahl_schwarz', 522 + (i % 2) * 56, y + 10 + Math.floor(i / 2) * 26, Z + 30);
      }
      t.box(70, 14, 1, 'papier', 550, y + 58, Z + 75.5);
    });
    ctx.dim('mass-skadis-sets', { from: [-560, oben - 30, Z + 90], to: [-260, oben - 30, Z + 90], label: '30 cm · 4 Kästen' });
    ctx.hinweis('Schrauben-Sets: 4 Sortimentskästen (Standard-Schrauben).', [-410, oben - 20, Z + 60], {
      masse: ['mass-skadis-sets'], details: sets.concat(['Jedes Projekt nimmt sein Set mit; Nachschub im Schrank rechts.']),
    });
    ctx.hinweis('Kabelbinder, Klettband, ESP32/Sensoren.', [480, unten + 270, Z + 60], {
      details: ['Klettband-Rollen schwarz/blau, Kabelbinder 2 Größen.', 'Kasten 1: ESP32, Arduino, Pico. Kasten 2: Sensoren (Temperatur, Bewegung, Licht …).'],
    });
  },
};
