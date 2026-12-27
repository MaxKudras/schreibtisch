// Schritt 59 (Aufgabe 56) – Ethernet-Switch auf der oberen Platte für Geräte am Tisch.
// Spezifikation: docs/schritte/59-ethernet-switch.md
import { teil } from './_teile.js';

const S = { x0: 265, x1: 425, z0: 1440, z1: 1540, h: 26 };

export default {
  titel: 'Ethernet-Switch am Tisch',
  kurz: '8-Port-Switch oben auf der Platte (Ports zu dir) – Geräte am Tisch einfach per LAN anstecken; Uplink zum Homelab.',
  beschreibung: [
    '8-Port-Gigabit-Switch (16 × 10 × 2,6 cm), Ports nach vorne, neben USB-Hub und Dock.',
    '1 Uplink-Kabel über Kabelklappe und Kabel-Säule zum Homelab-Switch; Dock und PC hängen auch dran.',
  ],
  offeneFragen: ['Wie viele Ports / 2,5-GbE / PoE?'],
  ansicht: { parameter: { tischhoehe: 1100 } },
  kamera: { position: [0.55, 1.32, 1.9], ziel: [0.33, 1.11, 1.5] },

  build(ctx) {
    const H = ctx.param('tischhoehe');
    const t = teil(ctx, 'ethernet-switch', { name: 'Ethernet-Switch 8 Port', masse: '160 × 26 × 100 mm', material: 'stahl_schwarz' });
    const xm = (S.x0 + S.x1) / 2, zm = (S.z0 + S.z1) / 2, b = S.x1 - S.x0, d = S.z1 - S.z0;
    t.box(b, S.h, d, 'stahl_schwarz', xm, H + S.h / 2, zm);
    for (let i = 0; i < 8; i++) {
      const x = S.x0 + 14 + i * 17;
      t.box(13, 11, 1, 'kunststoff_schwarz', x, H + 11, S.z1 + 0.4);
      t.box(3, 2, 1, i % 3 ? 'led_gruen' : 'led_orange', x - 4, H + 20, S.z1 + 0.5);
    }
    t.kabel([S.x0 + 14, H + 11, S.z1], [S.x0 + 14, H + 4, S.z1 + 30], 2.5, 'blau');
    t.kabel([xm, H + 10, S.z0], [-60, H + 3, 1150], 2.5, 'blau');
    ctx.dim('mass-switch', { from: [S.x0, H + 45, S.z1], to: [S.x1, H + 45, S.z1], label: '16 cm' });
    ctx.hinweis('Ethernet-Switch: 8 Ports, zu dir gerichtet.', [xm, H + 50, zm], {
      masse: ['mass-switch'], details: ['X 265…425, Z 1440…1540.', 'Uplink zum Homelab über die Kabel-Säule.'],
    });
  },
};
