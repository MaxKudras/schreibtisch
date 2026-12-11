// Schritt 67 (Aufgabe 66) – Künstlerecke: Acryl- + Ölfarben am SKÅDIS des Seitenteils, kleine Aufbewahrungsboxen an der Orga-Wand.
// Spezifikation: docs/schritte/67-kunst-farben.md
import { teil } from './_teile.js';
import { PLATTE } from './04-platte-zarge.js';
import { WAND } from './61-dokumentenhalter.js';

const XV = -970;   // Vorderseite SKÅDIS Seitenteil
const ACRYL = ['rot', 'akzent_orange', 'postit_gelb', 'pflanze', 'blau', 'amethyst', 'kunststoff_weiss', 'stahl_schwarz'];
const OEL = ['rubin', 'gold', 'ton', 'blatt_dunkel', 'fluessig_blau', 'kunststoff_weiss'];

export default {
  titel: 'Künstlerecke: Acryl- und Ölfarben, Boxen',
  kurz: 'Am SKÅDIS des Seitenteils kommt eine Tuben-Leiste dazu (8 Acryl-, 6 Ölfarben); an der Orga-Wand 3 kleine Aufbewahrungsboxen.',
  beschreibung: [
    'Schon da: Pinsel in 2 Bechern, Stifte, Magnete, Farbkasten (SKÅDIS Seitenteil), Whiteboard, Künstlerlicht.',
    'Neu: Tuben-Leiste oben am SKÅDIS – links 8 Acrylfarben, rechts 6 Ölfarben, Deckel nach unten (sofort griffbereit).',
    'Neu: 3 kleine Boxen an der Orga-Wand zwischen Dokumenthalter und Mini-Regal: Kohle/Kreide · Radierer/Knete · Spachtel/Paletten.',
  ],
  offeneFragen: ['Farbtöne und Box-Inhalte angenommen.'],
  ansicht: { parameter: { tischhoehe: 1500, zeichenbrett: 0 } },
  kamera: { position: [-0.42, 1.38, 2.28], ziel: [-0.97, 1.3, 2.3] },

  build(ctx) {
    const H = ctx.param('tischhoehe');
    const so = H - PLATTE - 60;
    const t = teil(ctx, 'kunst-farben', { name: 'Tuben-Leiste: Acryl + Öl', masse: '200 mm, 14 Tuben', material: 'alu + Tuben' });
    const yL = so - 150;
    t.box(55, 6, 205, 'alu', XV + 28, yL, 2285);
    t.box(55, 30, 4, 'alu', XV + 28, yL + 12, 2184);
    t.box(55, 30, 4, 'alu', XV + 28, yL + 12, 2386);
    const tube = (z, mat, h, r) => {   // kleine Künstlertuben (Acryl Ø 11, Öl Ø 13)
      t.zyl(r * 0.7, 12, 'kunststoff_schwarz', XV + 30, yL + 9, z);           // Deckel unten
      t.zyl(r, h, 'alu', XV + 30, yL + 15 + h / 2, z);
      t.box(1, h * 0.55, r * 1.4, mat, XV + 30.2 + r, yL + 15 + h * 0.45, z);   // Farbetikett (zur Person)
      t.box(4, 4, r * 2 + 2, 'alu', XV + 30, yL + 17 + h, z);                  // Falz
    };
    ACRYL.forEach((m, i) => tube(2196 + i * 12, m, 80, 5.5));
    OEL.forEach((m, i) => tube(2302 + i * 15, m, 95, 6.5));
    t.box(2, 12, 90, 'papier', XV + 2, yL - 12, 2235); t.box(2, 12, 75, 'papier', XV + 2, yL - 12, 2335);

    const b = teil(ctx, 'kunst-boxen', { name: 'Kleine Aufbewahrungsboxen (3)', masse: '170 × 80 × 46 mm', material: 'walnuss' });
    ['Kohle / Kreide', 'Radierer / Knete', 'Spachtel / Paletten'].forEach((n, i) => {
      const y = H + 60 + i * 95;
      b.box(46, 4, 170, 'walnuss', WAND.x1 + 23, y, 2445);
      [-1, 1].forEach((s) => b.box(46, 80, 4, 'walnuss', WAND.x1 + 23, y + 40, 2445 + s * 83));
      b.box(4, 40, 170, 'walnuss', WAND.x1 + 44, y + 20, 2445);
      b.box(1, 14, 90, 'papier', WAND.x1 + 46.5, y + 22, 2445);
      b.box(30, 20, 120, i === 0 ? 'stahl_schwarz' : i === 1 ? 'postit_pink' : 'alu', WAND.x1 + 22, y + 12, 2445);
    });
    ctx.dim('mass-tuben', { from: [XV + 60, yL - 6, 2184], to: [XV + 60, yL - 6, 2386], label: '20 cm · 14 Tuben' });
    ctx.hinweis('Tuben-Leiste: 8 Acryl, 6 Öl.', [XV + 40, yL + 140, 2285], { masse: ['mass-tuben'], details: ['Am SKÅDIS des Seitenteils, über Pinselbechern und Farbkasten.', 'Max. 6 cm tief – fährt durch den Ausschnitt.'] });
    ctx.hinweis('3 kleine Boxen an der Orga-Wand.', [WAND.x1 + 30, H + 360, 2445], { details: ['Kohle/Kreide · Radierer/Knete · Spachtel/Paletten.', 'Zwischen Dokumentenhalter und Mini-Regal.'] });
  },
};
