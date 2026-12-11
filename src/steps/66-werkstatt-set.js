// Schritt 66 (Aufgabe 65) – Werkstatt-Set im rechten Keil-Auszug: Löten, Reparieren, 3D-Druck nachbearbeiten.
// Spezifikation: docs/schritte/66-werkstatt-set.md
import { teil } from './_teile.js';

const Y = 610, HV = 40, HH = 120, VORNE = 1790, L = 330;

export default {
  titel: 'Werkfläche unten: Werkstatt-Set',
  kurz: 'Für Elektronik, Reparaturen und 3D-Druck-Nachbearbeitung liegt ein flaches Werkstatt-Set im rechten Keil-Auszug – direkt an der Metallplatte.',
  beschreibung: [
    'Die Werkfläche unten ist schon da: Metallplatte (Kleben, Hämmern, Chemie, Löten), Schneidmatte (Schneiden, Basteln, Nachbearbeiten), Airbrush-Kammer, Arbeitsleuchte, Luftreiniger.',
    'Was fehlte: Löt- und Reparatur-Werkzeug. Es liegt flach im rechten Keil-Auszug (die untere Fläche muss bei tiefem Tisch frei bleiben):',
    'Akku-Lötkolben im Etui, klappbare dritte Hand mit Lupe, Mini-Schraubstock (Saugfuß), Feilen + Entgrater, Silikon-Lötmatte (gerollt).',
    'Zum Arbeiten raus auf die Metallplatte, danach zurück – nichts bleibt auf der unteren Platte stehen.',
  ],
  offeneFragen: ['Akku-Lötkolben statt Lötstation angenommen (flach, kein Kabel). Brauchst du eine richtige Station/Heißluft? Dann bräuchte sie einen festen Platz.'],
  ansicht: { parameter: { tischhoehe: 1500, auszuege: 260 } },
  kamera: { position: [0.65, 1.05, 2.45], ziel: [0.3, 0.55, 1.85] },

  build(ctx) {
    const a = ctx.param('auszuege');
    const t = teil(ctx, 'werkstatt-set', { name: 'Werkstatt-Set (im Keil-Auszug rechts)', material: 'diverse' });
    // Oberkante Boden des Keils an Stelle z (Welt), Auszug eingerechnet
    const boden = (z) => Y - HV - (HH - HV) * Math.min(1, Math.max(0, (VORNE + a - z) / L)) + 6;
    const auf = (sx, sy, sz, mat, x, z, rot) => t.box(sx, sy, sz, mat, x, boden(z) + sy / 2, z, rot);
    // Lötkolben-Etui + Kolben
    auf(200, 26, 52, 'kunststoff_schwarz', 220, VORNE + a - 245);
    t.zyl(7, 170, 'alu', 220, boden(VORNE + a - 245) + 34, VORNE + a - 245, [0, 0, Math.PI / 2]);
    t.zyl(2.5, 30, 'kupfer', 125, boden(VORNE + a - 245) + 34, VORNE + a - 245, [0, 0, Math.PI / 2]);
    // dritte Hand (zusammengeklappt) mit Lupe
    auf(110, 16, 80, 'stahl_schwarz', 365, VORNE + a - 250);
    t.torus(32, 4, 'alu', 365, boden(VORNE + a - 250) + 30, VORNE + a - 250, [Math.PI / 2, 0, 0]);
    t.zyl(30, 2, 'glas', 365, boden(VORNE + a - 250) + 30, VORNE + a - 250);
    // Mini-Schraubstock
    auf(90, 40, 60, 'akzent_orange', 360, VORNE + a - 150);
    t.zyl(26, 10, 'gummi', 360, boden(VORNE + a - 150) - 1, VORNE + a - 150);
    // Feilen + Entgrater
    [0, 1, 2].forEach((i) => auf(150, 6, 10, i === 2 ? 'akzent_orange' : 'stahl_schwarz', 220, VORNE + a - 150 + i * 16));
    // Silikon-Lötmatte gerollt
    t.zyl(20, 260, 'akzent_orange', 285, boden(VORNE + a - 70) + 20, VORNE + a - 70, [0, 0, Math.PI / 2]);

    ctx.hinweis('Werkstatt-Set im rechten Keil-Auszug.', [290, Y - 20, VORNE + a - 150], {
      details: ['Akku-Lötkolben, dritte Hand mit Lupe, Mini-Schraubstock, Feilen + Entgrater, Silikon-Lötmatte.', 'Raus auf die Metallplatte → arbeiten → zurück.'],
    });
    ctx.hinweis('Werkfläche unten: was wo gemacht wird.', [150, Y + 60, 1600], {
      details: [
        'Metallplatte: Elektronik zusammenbauen/löten, Geräte reparieren, kleben, hämmern, Chemie.',
        'Schneidmatte: schneiden, basteln, 3D-Druck nachbearbeiten, kleine Werkstücke.',
        'Airbrush-Kammer (faltbar) für Airbrush-/Sprühprojekte; Luftreiniger filtert Dämpfe.',
        'Licht: Arbeitsleuchte (Gelenkarm) + Unterbau-LEDs der oberen Platte.',
      ],
    });
  },
};
