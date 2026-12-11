// Schritt 39 (Aufgabe 36) – Dockingstation (Thunderbolt) zwischen Ultrawide-Fuß und Organizer.
// Spezifikation: docs/schritte/39-dockingstation.md
import { teil } from './_teile.js';

const D = { x0: 150, x1: 380, z0: 1320, z1: 1410, h: 32 };

export default {
  titel: 'Dockingstation',
  kurz: 'Thunderbolt-Dock hinter dem USB-Hub: ein Kabel zum Laptop, und Monitore, Netzwerk, Strom und Peripherie hängen dran.',
  beschreibung: [
    'Thunderbolt-Dock (23 × 9 × 3 cm) liegt flach hinter dem USB-Hub, unter dem Rand des Ultrawide.',
    'Vorne: Thunderbolt-Port für den Laptop, USB-C, Klinke, Status-LED. Hinten: Monitore, LAN, Strom.',
    'Laptop einstecken → er nutzt Monitore, Tastatur, Maus, Netzwerk und lädt dabei.',
  ],
  offeneFragen: ['Modell/Größe angenommen (Thunderbolt-4-Dock). Welche Geräte sollen dran (Laptop, Tablet)?'],
  ansicht: { parameter: { tischhoehe: 1100 } },
  kamera: { position: [0.55, 1.35, 1.85], ziel: [0.26, 1.12, 1.37] },

  build(ctx) {
    const H = ctx.param('tischhoehe');
    const t = teil(ctx, 'dockingstation', { name: 'Dockingstation (Thunderbolt 4)', masse: '230 × 32 × 90 mm', material: 'alu + kunststoff' });
    const xm = (D.x0 + D.x1) / 2, zm = (D.z0 + D.z1) / 2, b = D.x1 - D.x0, d = D.z1 - D.z0;
    t.box(b, D.h - 4, d, 'stahl_schwarz', xm, H + 2 + (D.h - 4) / 2, zm);
    t.box(b - 6, 3, d - 6, 'alu', xm, H + D.h - 1.5, zm);
    [-1, 1].forEach((s) => t.box(20, 2, d - 20, 'gummi', xm + s * (b / 2 - 25), H + 1, zm));
    const f = D.z1 + 0.3;
    t.box(10, 3.5, 1, 'kunststoff_schwarz', xm - 80, H + 16, f);
    t.box(10, 3.5, 1, 'kunststoff_schwarz', xm - 60, H + 16, f);
    t.zyl(3, 1, 'kunststoff_schwarz', xm - 40, H + 16, f, [Math.PI / 2, 0, 0]);
    t.box(40, 1.5, 1.2, 'led_rgb', xm + 70, H + 16, f);
    // hinten: Kabelbündel zur Kabelklappe
    [-60, -20, 20, 60].forEach((dx) => t.kabel([xm + dx, H + 14, D.z0], [xm + dx * 0.4 - 120, H + 4, 1160], 3));
    ctx.glow(t.g, [xm + 70, H + 16, f + 4], 60, 0x6fb0ff, 0.3);
    ctx.dim('mass-dock', { from: [D.x0, H + 50, D.z1], to: [D.x1, H + 50, D.z1], label: '23 cm' });
    ctx.hinweis('Dockingstation: ein Kabel zum Laptop – Monitore, LAN, Strom hängen dran.', [xm, H + 50, zm], {
      masse: ['mass-dock'], details: ['X 150…380, Z 1320…1410, 3,2 cm hoch.', 'Vorne Thunderbolt + USB-C + Klinke, hinten Monitore/LAN/Strom.'],
    });
  },
};
