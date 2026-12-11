// Schritt 88 (Aufgabe 94) – Projektlager: Rollwagen unter dem unteren Seitenteil.
// Oben Fächer „zu reparieren / zu verkaufen / Ersatzteile“, Mitte Projekt-Boxen P1–P4, unten luftdichter Eimer für 10 kg Ton.
// Spezifikation: docs/schritte/88-projektlager.md
import { teil } from './_teile.js';

export const LAGER = { x0: -850, x1: -450, z0: 1850, z1: 2300, h: 485 };   // unter dem unteren Seitenteil (frei bis y 490)

export default {
  titel: 'Projektlager (Rollwagen)',
  kurz: 'Rollwagen unter dem unteren Seitenteil: Reparieren / Verkaufen / Ersatzteile, 4 Projekt-Boxen, luftdichter Eimer für 10 kg Ton.',
  beschreibung: [
    'Rollwagen 40 × 45 cm, 48,5 cm hoch, auf 4 Rollen – steht unter dem unteren Seitenteil (Whiteboard-/Künstler-Ecke), lässt sich nach rechts in den Beinraum herausziehen.',
    'Oben 3 offene Fächer mit Etikett: „zu reparieren“ (rot), „zu verkaufen“ (grün), „Ersatzteile“ (blau).',
    'Mitte: 4 durchsichtige Projekt-Boxen P1–P4 – jedes laufende Projekt hat seine Box.',
    'Unten: luftdichter Eimer mit Deckel für 10 kg Ton (bleibt feucht), daneben Ton-Werkzeug.',
  ],
  offeneFragen: [
    'Wagen statt fester Boxen angenommen; er zieht nach rechts in den Beinraum heraus (vorne steht die Homelab-Box) – dafür muss der Stuhl kurz weg. Ok?',
    'Größe der Geräte zum Reparieren/Verkaufen unbekannt – größere Geräte passen hier nicht (Fächer je ca. 12 × 40 cm).',
  ],
  parameter: {
    lager_auszug: { label: 'Projektlager herausziehen', min: 0, max: 400, start: 0, schritt: 50, einheit: 'cm', klick: ['projektlager'], klickWerte: [0, 400] },
  },
  ansicht: { parameter: { lager_auszug: 0, tischhoehe: 1100 } },
  kamera: { position: [-0.2, 0.7, 3.3], ziel: [-0.65, 0.25, 2.07] },

  build(ctx) {
    const a = ctx.param('lager_auszug');
    const L = { ...LAGER, x0: LAGER.x0 + a, x1: LAGER.x1 + a };   // zieht nach rechts in den Beinraum heraus
    const z0 = L.z0, z1 = L.z1, zm = (z0 + z1) / 2, xm = (L.x0 + L.x1) / 2, b = L.x1 - L.x0, t = z1 - z0;
    const p = teil(ctx, 'projektlager', { name: 'Projektlager-Rollwagen', masse: '400 × 485 × 450 mm', material: 'stahl_schwarz + kunststoff' });
    // Rollen + Gestell
    [[L.x0 + 30, z0 + 30], [L.x1 - 30, z0 + 30], [L.x0 + 30, z1 - 30], [L.x1 - 30, z1 - 30]].forEach(([x, z]) => {
      p.zyl(22, 18, 'kunststoff_schwarz', x, 22, z, [0, 0, Math.PI / 2]); p.box(30, 10, 30, 'stahl_schwarz', x, 45, z);
    });
    [55, 280, 380].forEach((y) => p.box(b, 10, t, 'stahl_schwarz', xm, y, zm));   // Böden
    [[L.x0 + 8, z0 + 8], [L.x1 - 8, z0 + 8], [L.x0 + 8, z1 - 8], [L.x1 - 8, z1 - 8]].forEach(([x, z]) => p.box(16, 435, 16, 'stahl_schwarz', x, 267.5, z));
    // Ebene unten: Ton-Eimer + Werkzeug
    p.zyl(125, 195, 'kunststoff_weiss', xm - 50, 157.5, zm, null, 115);
    p.zyl(128, 14, 'akzent_orange', xm - 50, 262, zm);
    p.box(60, 60, 20, 'ton', xm - 50, 160, zm + 128);   // Ton-Probe sichtbar an der Front
    p.box(60, 20, 140, 'birke_multiplex', L.x1 - 45, 70, zm + 60);
    [0, 25].forEach((dz) => p.zyl(4, 130, 'birke_multiplex', L.x1 - 45, 84, zm + 20 + dz, [Math.PI / 2, 0, 0]));
    // Ebene Mitte: Projekt-Boxen P1–P4 (2 × 2)
    const pf = ['akzent_orange', 'blau', 'gelb', 'rot'];
    for (let i = 0; i < 4; i++) {
      const x = L.x0 + 25 + (i % 2) * 180 + 85, z = z0 + 20 + Math.floor(i / 2) * 210 + 100;
      p.box(170, 80, 200, 'glas', x, 325, z);
      p.box(170, 8, 200, 'kunststoff_weiss', x, 369, z);
      p.box(60, 20, 2, pf[i], x, 335, z + 101);
    }
    // Ebene oben: 3 Fächer
    const fach = [['rot', 'zu reparieren'], ['led_gruen', 'zu verkaufen'], ['blau', 'Ersatzteile']];
    fach.forEach(([m], i) => {
      const x = L.x0 + 20 + i * 120 + 60;
      p.box(116, 4, t - 30, 'kunststoff_schwarz', x, 387, zm);
      [-1, 1].forEach((s) => p.box(4, 95, t - 30, 'kunststoff_schwarz', x + s * 56, 432.5, zm));
      p.box(116, 95, 4, 'kunststoff_schwarz', x, 432.5, z1 - 17);
      p.box(80, 22, 2, m, x, 455, z1 - 14);
    });
    p.box(70, 40, 100, 'lack_schwarz', L.x0 + 80, 409, zm - 60);           // Gerät zum Reparieren
    p.box(60, 30, 80, 'kunststoff_weiss', L.x0 + 200, 404, zm - 40);       // Gerät zum Verkaufen
    [0, 1, 2].forEach((k) => p.box(30, 20, 40, 'alu', L.x0 + 300 + (k % 2) * 40, 399, zm - 80 + k * 60));

    ctx.dim('mass-lager-hoehe', { from: [L.x1 + 30, 0, z1], to: [L.x1 + 30, L.h, z1] });
    ctx.hinweis('Projektlager-Rollwagen (antippen: herausziehen).', [xm, L.h + 120, z1], {
      masse: ['mass-lager-hoehe'],
      details: ['Oben: zu reparieren (rot) / zu verkaufen (grün) / Ersatzteile (blau).', 'Mitte: Projekt-Boxen P1–P4.', 'Unten: luftdichter Eimer für 10 kg Ton + Ton-Werkzeug.', 'Steht unter dem unteren Seitenteil, frei bis 49 cm Höhe.'],
    });
  },
};
