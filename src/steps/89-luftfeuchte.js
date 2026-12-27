// Schritt 89 (Aufgabe 95) – Luftbefeuchter + Luftentfeuchter neben dem Luftreiniger, gesteuert über den Luftsensor (Schritt 63).
// Spezifikation: docs/schritte/89-luftfeuchte.md
import { teil } from './_teile.js';

const ENT = { x0: 1190, x1: 1430, z0: 2040, z1: 2240, h: 480 };   // Luftentfeuchter (Boden, hinter dem Luftreiniger zum Raum hin)
const BEF = { x: 1310, z: 2420, r: 100, h: 300 };                 // Luftbefeuchter (Boden, daneben)

export default {
  titel: 'Luftbefeuchter + Luftentfeuchter',
  kurz: 'Befeuchter und Entfeuchter neben dem Luftreiniger – halten die Luftfeuchte bei 40–60 % (gut für Holz, Ton, Papier und Elektronik).',
  beschreibung: [
    'Luftentfeuchter (Kompressor, Wassertank 2 l) und Ultraschall-Luftbefeuchter stehen rechts neben dem Tisch beim Luftreiniger.',
    'Der Luftsensor (Schritt 63) misst die Feuchte; das Smart Home schaltet automatisch: unter 40 % Befeuchter an, über 60 % Entfeuchter an.',
    'Regler „Luftfeuchte“ zeigt die Automatik: je nach Wert läuft der passende Apparat (Anzeige grün/blau/orange).',
    'Wichtig für Walnuss-Platten (reißen bei trockener Luft), Ton (trocknet aus), Papier und den 3D-Druck-Filament.',
  ],
  offeneFragen: [
    'Größen angenommen (Entfeuchter 24 × 48 × 20 cm, Befeuchter Ø 20 × 30 cm).',
    'Kombigerät (kann beides) wäre platzsparender – zwei Geräte angenommen, wie gewünscht.',
  ],
  parameter: {
    luftfeuchte: { label: 'Luftfeuchte (Raum)', min: 20, max: 80, start: 50, schritt: 5, einheit: '%', klick: ['luftentfeuchter', 'luftbefeuchter'], klickWerte: [30, 50, 70] },
  },
  ansicht: { parameter: { tischhoehe: 1100, laufband: 0, luftfeuchte: 30 } },
  kamera: { position: [0.6, 1.2, 3.6], ziel: [1.3, 0.3, 2.2] },

  build(ctx) {
    const f = ctx.param('luftfeuchte');
    const befAn = f < 40, entAn = f > 60;
    // Entfeuchter
    const e = teil(ctx, 'luftentfeuchter', { name: `Luftentfeuchter (${entAn ? 'läuft' : 'Bereitschaft'})`, masse: '240 × 480 × 200 mm', material: 'kunststoff_weiss' });
    const exm = (ENT.x0 + ENT.x1) / 2, ezm = (ENT.z0 + ENT.z1) / 2;
    e.box(ENT.x1 - ENT.x0, ENT.h - 20, ENT.z1 - ENT.z0, 'kunststoff_weiss', exm, 20 + (ENT.h - 20) / 2, ezm);
    [[ENT.x0 + 20, ENT.z0 + 20], [ENT.x1 - 20, ENT.z0 + 20], [ENT.x0 + 20, ENT.z1 - 20], [ENT.x1 - 20, ENT.z1 - 20]].forEach(([x, z]) => e.zyl(12, 20, 'kunststoff_schwarz', x, 10, z));
    for (let i = 0; i < 8; i++) e.box(200, 4, 2, 'kunststoff_schwarz', exm, ENT.h - 60 - i * 14, ENT.z1 + 1);   // Lamellen
    e.box(180, 140, 2, 'wasser', exm, 120, ENT.z1 + 1);                                                       // Tankfenster
    e.box(160, 50, 2, 'wasser', exm, 80, ENT.z1 + 2);
    e.box(50, 14, 2, entAn ? 'led_orange' : 'led_aus', exm, ENT.h - 15, ENT.z1 + 1);
    if (entAn) ctx.glow(e.g, [exm, ENT.h - 15, ENT.z1 + 10], 140, 0xffa040, 0.3);
    // Befeuchter
    const b = teil(ctx, 'luftbefeuchter', { name: `Luftbefeuchter (${befAn ? 'läuft' : 'Bereitschaft'})`, masse: `Ø ${2 * BEF.r} × ${BEF.h} mm`, material: 'kunststoff_weiss' });
    b.zyl(BEF.r, 80, 'kunststoff_weiss', BEF.x, 40, BEF.z, null, BEF.r, 40);
    b.zyl(BEF.r - 5, BEF.h - 100, 'wasser', BEF.x, 80 + (BEF.h - 100) / 2, BEF.z, null, BEF.r - 5, 40);
    b.zyl(BEF.r - 3, 20, 'kunststoff_weiss', BEF.x, BEF.h - 10, BEF.z, null, BEF.r - 3, 40);
    b.zyl(18, 12, 'kunststoff_schwarz', BEF.x, BEF.h + 6, BEF.z);
    b.torus(BEF.r - 10, 3, befAn ? 'led_blau' : 'led_aus', BEF.x, 70, BEF.z, [Math.PI / 2, 0, 0]);
    if (befAn) {
      for (let i = 0; i < 6; i++) b.kugel(16 + i * 6, 'nebel', BEF.x + Math.sin(i) * 10, BEF.h + 30 + i * 45, BEF.z - i * 6, [1, 1.3, 1]);
      ctx.glow(b.g, [BEF.x, 70, BEF.z], 260, 0x2f8cff, 0.3);
    }
    const stand = befAn ? 'zu trocken → Befeuchter läuft' : entAn ? 'zu feucht → Entfeuchter läuft' : 'ideal (40–60 %) → beide in Bereitschaft';
    ctx.dim('mass-entfeuchter', { from: [ENT.x1 + 30, 0, ENT.z1], to: [ENT.x1 + 30, ENT.h, ENT.z1], label: '48 cm' });
    ctx.hinweis(`Luftbefeuchter + Luftentfeuchter – ${f} %: ${stand}.`, [1310, 620, 2240], {
      masse: ['mass-entfeuchter'],
      details: ['Automatik über den Luftsensor: < 40 % Befeuchter, > 60 % Entfeuchter.', 'Schützt Walnuss-Platten, Ton, Papier, Filament.', 'Antippen: 30 % / 50 % / 70 % durchspielen.'],
    });
  },
};
