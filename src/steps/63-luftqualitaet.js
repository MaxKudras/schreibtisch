// Schritt 63 (Aufgabe 60) – Luftqualität: Sensor mit Anzeige am Tisch + Luftreiniger mit Aktivkohle neben dem Tisch.
// Spezifikation: docs/schritte/63-luftqualitaet.md
import { teil } from './_teile.js';
import { luftWerte } from './_bildschirme.js';
import { WAND } from './61-dokumentenhalter.js';

const L = { x: 1270, z: 1850, r: 130, h: 620 };

export default {
  titel: 'Luftqualität: Sensor + Luftreiniger',
  kurz: 'Luftsensor (CO₂, Feinstaub, VOC, Temperatur, Feuchte) oben an der Orga-Wand + Luftreiniger mit Aktivkohle neben dem Tisch.',
  beschreibung: [
    'Sensor mit Anzeige oben auf dem Mini-Regal – im Blick vom Seitenteil und vom Hauptplatz; meldet Werte auch ans Smart Home (Lüften-Erinnerung).',
    'Luftreiniger (HEPA + Aktivkohle) rechts neben dem Tisch: filtert Feinstaub vom 3D-Drucker und Dämpfe von Airbrush/Löten.',
    'Leuchtring zeigt die Luftqualität (grün = gut).',
  ],
  offeneFragen: ['Luftreiniger-Größe angenommen; reicht einer, oder zusätzlich eine Absaugung direkt an der Airbrush-Kammer?'],
  ansicht: { parameter: { tischhoehe: 1100, laufband: 0 } },
  kamera: { position: [0.3, 1.9, 4.3], ziel: [0.0, 1.0, 2.0] },

  build(ctx) {
    const { THREE } = ctx;
    const H = ctx.param('tischhoehe');
    // Sensor oben auf dem Mini-Regal
    const s = teil(ctx, 'luftsensor', { name: 'Luftqualitäts-Sensor', masse: '90 × 60 × 40 mm', material: 'kunststoff_weiss' });
    const sx = WAND.x1 + 50, sy = H + 596, sz = 2738;   // Korrektur 12.12.: auf der Box statt in den Sachen auf dem Regal
    const g = new THREE.Group(); g.position.set(sx, sy, sz); g.rotation.y = Math.PI / 2; s.g.add(g);
    const k = teil(ctx, 'luftsensor', null, g);
    k.box(90, 60, 40, 'kunststoff_weiss', 0, 30, 0);
    const bild = k.geo(new THREE.PlaneGeometry(76, 46), 'bildschirm', 0, 32, 20.5); bild.material = luftWerte();
    ctx.glow(s.g, [sx + 30, sy + 30, sz], 120, 0x2bff6a, 0.25);
    // Luftreiniger
    const r = teil(ctx, 'luftreiniger', { name: 'Luftreiniger (HEPA + Aktivkohle)', masse: `Ø ${2 * L.r} × ${L.h} mm`, material: 'kunststoff_weiss' });
    r.zyl(L.r, L.h - 40, 'kunststoff_weiss', L.x, 20 + (L.h - 40) / 2, L.z, null, L.r, 48);
    r.zyl(L.r + 1, L.h - 140, 'filz_grau', L.x, 60 + (L.h - 140) / 2, L.z, null, L.r + 1, 48);
    r.zyl(L.r - 5, 20, 'kunststoff_schwarz', L.x, L.h - 10, L.z);
    r.torus(L.r - 20, 3, 'led_gruen', L.x, L.h + 1, L.z, [Math.PI / 2, 0, 0]);
    r.zyl(L.r - 10, 20, 'kunststoff_weiss', L.x, 10, L.z);
    ctx.glow(r.g, [L.x, L.h + 20, L.z], 320, 0x2bff6a, 0.25);
    ctx.dim('mass-reiniger', { from: [L.x + L.r + 20, 0, L.z], to: [L.x + L.r + 20, L.h, L.z], label: '62 cm' });
    ctx.hinweis('Luftsensor: CO₂, Feinstaub, VOC, Temperatur, Feuchte.', [sx + 40, sy + 120, sz], { details: ['Oben auf dem Mini-Regal (Orga-Wand).', 'Werte gehen ans Smart Home → Lüften-Erinnerung.'] });
    ctx.hinweis('Luftreiniger rechts neben dem Tisch.', [L.x, L.h + 80, L.z], { masse: ['mass-reiniger'], details: ['HEPA + Aktivkohle: Drucker-Feinstaub, Airbrush-/Lötdämpfe.', 'Grüner Ring = Luft gut.'] });
  },
};
