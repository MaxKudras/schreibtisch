// Schritt 45 (Aufgabe 42) – USV (unterbrechungsfreie Stromversorgung) auf dem Boden neben dem PC.
// Spezifikation: docs/schritte/45-usv.md
import { teil } from './_teile.js';

const U = { x0: 30, x1: 180, z0: 1170, z1: 1440, h: 230 };

export default {
  titel: 'USV',
  kurz: 'Eine USV (1500 VA) steht auf dem Boden neben dem PC – bei Stromausfall laufen PC, Monitore und Homelab weiter.',
  beschreibung: [
    'Tower-USV 15 × 23 × 27 cm auf dem Boden hinten im Beinraum, links neben dem PC.',
    'Hängt zwischen Wandsteckdose und den Steckdosenleisten des Hauptorganisierers (direkt darüber).',
    'Überbrückt einen Stromausfall ein paar Minuten → PC und Homelab fahren sauber herunter. Display + Status-LED vorne.',
    'Der 3D-Drucker hängt NICHT dran (Heizbett zieht zu viel Strom).',
  ],
  offeneFragen: ['Leistung 1500 VA / ca. 900 W angenommen. Was genau soll dran (Homelab, PC, Monitore, Router)?'],
  ansicht: { parameter: { tischhoehe: 1100, laufband: 0 } },
  kamera: { position: [-0.25, 0.5, 2.3], ziel: [0.15, 0.2, 1.35] },

  build(ctx) {
    const t = teil(ctx, 'usv', { name: 'USV 1500 VA', masse: '150 × 230 × 270 mm', material: 'kunststoff_schwarz' });
    const xm = (U.x0 + U.x1) / 2, zm = (U.z0 + U.z1) / 2, b = U.x1 - U.x0, d = U.z1 - U.z0;
    t.box(b, U.h - 6, d, 'kunststoff_schwarz', xm, 6 + (U.h - 6) / 2, zm);
    [-1, 1].forEach((s) => t.box(b - 20, 6, 20, 'gummi', xm, 3, zm + s * (d / 2 - 20)));
    t.box(b - 10, U.h - 30, 1, 'stahl_schwarz', xm, U.h / 2 + 4, U.z1 + 0.5);
    t.box(60, 30, 1, 'bildschirm_an', xm, U.h - 50, U.z1 + 1.1);
    t.zyl(8, 2, 'led_gruen', xm, U.h - 95, U.z1 + 1, [Math.PI / 2, 0, 0]);
    ctx.glow(t.g, [xm, U.h - 95, U.z1 + 6], 50, 0x2bff6a, 0.4);
    // Kabel: Wand → USV, USV → Steckdosenleiste
    t.kabel([xm, 60, U.z0], [xm, 60, 1020], 4);
    t.kabel([xm + 40, U.h - 20, U.z0 + 20], [xm + 40, 490, 1290], 4);
    ctx.dim('mass-usv', { from: [U.x0, U.h + 20, U.z1], to: [U.x1, U.h + 20, U.z1], label: '15 cm' });
    ctx.dim('mass-usv-h', { from: [U.x0 - 15, 0, U.z1], to: [U.x0 - 15, U.h, U.z1], label: '23 cm' });
    ctx.hinweis('USV 1500 VA – PC, Monitore, Homelab laufen bei Stromausfall weiter.', [xm, U.h + 40, zm], {
      masse: ['mass-usv', 'mass-usv-h'], details: ['Boden, X 30…180, Z 1170…1440 (neben dem PC).', 'Speist die Steckdosenleisten im Hauptorganisierer direkt darüber.', 'Drucker nicht an der USV.'],
    });
  },
};
