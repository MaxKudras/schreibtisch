// Schritt 60 (Aufgabe 57) – Wireless-Charging-Fläche vorne rechts: Handy einfach hinlegen.
// Spezifikation: docs/schritte/60-ladeflaeche.md
import { teil } from './_teile.js';

const Q = { x: 550, z: 1752 };

export default {
  titel: 'Wireless-Charging-Fläche',
  kurz: 'Kabellose Ladefläche vorne rechts vor dem Organizer – Handy einfach hinlegen, Lichtring zeigt Laden an.',
  beschreibung: [
    'Flaches Qi2-Ladepad (Filz, 10 × 9 cm) vorne rechts zwischen Organizer und Tischkante.',
    'Handy hinlegen → lädt; der Ring leuchtet grün. Zusätzlich laden Handyhalterung und Ladestation kabellos.',
  ],
  offeneFragen: ['Lieber unsichtbar in die Platte eingelassen (dann muss das Klappfach darunter ausweichen)?'],
  ansicht: { parameter: { tischhoehe: 1100 } },
  kamera: { position: [0.7, 1.35, 2.15], ziel: [0.55, 1.1, 1.74] },

  build(ctx) {
    const H = ctx.param('tischhoehe');
    const t = teil(ctx, 'ladeflaeche', { name: 'Wireless-Ladefläche (Qi2)', masse: '100 × 5 × 90 mm', material: 'filz + alu' });
    t.box(100, 4, 86, 'alu', Q.x, H + 2, Q.z);
    t.box(94, 1, 80, 'filz_dunkel', Q.x, H + 4.5, Q.z);
    t.torus(30, 1.5, 'led_gruen', Q.x, H + 5, Q.z, [Math.PI / 2, 0, 0]);
    // Handy liegt drauf
    t.box(155, 8, 74, 'kunststoff_schwarz', Q.x - 5, H + 9, Q.z);
    t.box(149, 1, 68, 'bildschirm_an', Q.x - 5, H + 13.5, Q.z);
    ctx.glow(t.g, [Q.x, H + 6, Q.z], 140, 0x2bff6a, 0.35);
    t.kabel([Q.x + 50, H + 2, Q.z - 30], [Q.x + 80, H + 2, 1712], 2);
    ctx.dim('mass-qi', { from: [Q.x - 50, H + 30, Q.z + 50], to: [Q.x + 50, H + 30, Q.z + 50], label: '10 cm' });
    ctx.hinweis('Wireless-Ladefläche: Handy hinlegen, lädt.', [Q.x, H + 40, Q.z], {
      masse: ['mass-qi'], details: ['Vorne rechts, X 500…600, Z 1709…1795.', 'Grüner Ring = lädt.'],
    });
  },
};
