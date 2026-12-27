// Schritt 38 (Aufgabe 35) – USB-Hub auf der oberen Platte, rechts neben dem Stream Deck.
// Spezifikation: docs/schritte/38-usb-hub.md
import { teil } from './_teile.js';

const U = { x0: 130, x1: 250, z0: 1470, z1: 1530, h: 22 };

export default {
  titel: 'USB-Hub',
  kurz: 'Alu-USB-Hub mit 7 Ports direkt neben dem Stream Deck – Anschlüsse zeigen zu dir.',
  beschreibung: [
    'Flacher Alu-Hub (12 × 6 cm) mit 4 × USB-A, 2 × USB-C und SD-Kartenleser vorne, zu dir gerichtet.',
    'Liegt rechts neben dem Stream Deck, hinter der Matte – mit einer Hand erreichbar.',
    'Kabel nach hinten in die Kabelklappe → Kabel-Säule → PC.',
  ],
  offeneFragen: ['Anzahl/Art der Ports und Lage angenommen.'],
  ansicht: { parameter: { tischhoehe: 1100 } },
  kamera: { position: [0.42, 1.32, 1.85], ziel: [0.17, 1.1, 1.48] },

  build(ctx) {
    const H = ctx.param('tischhoehe');
    const t = teil(ctx, 'usb-hub', { name: 'USB-Hub (7 Ports)', masse: '120 × 22 × 60 mm', material: 'alu' });
    const xm = (U.x0 + U.x1) / 2, zm = (U.z0 + U.z1) / 2, b = U.x1 - U.x0, d = U.z1 - U.z0;
    t.box(b, U.h, d, 'alu', xm, H + U.h / 2, zm);
    t.box(b - 4, 1, d - 4, 'kunststoff_schwarz', xm, H + U.h + 0.3, zm);
    const front = U.z1 + 0.3;
    [-44, -26, -8, 10].forEach((dx) => { t.box(13, 5, 1, 'stahl_schwarz', xm + dx, H + 11, front); t.box(9, 1.5, 1.2, 'stahl_weiss', xm + dx, H + 11.5, front); });
    [28, 40].forEach((dx) => t.box(9, 3.2, 1, 'stahl_schwarz', xm + dx, H + 11, front));
    t.box(14, 2, 1, 'stahl_schwarz', xm + 53, H + 16, front);
    t.box(3, 1.5, 1.2, 'led_rgb', xm + 53, H + 7, front);
    t.kabel([xm, H + 8, U.z0], [xm - 40, H + 4, 1300], 2.5);
    t.kabel([xm - 40, H + 4, 1300], [-60, H + 2, 1150], 2.5);
    ctx.dim('mass-usbhub', { from: [U.x0, H + 40, zm], to: [U.x1, H + 40, zm], label: '12 cm' });
    ctx.hinweis('USB-Hub: 4 × USB-A, 2 × USB-C, SD – Anschlüsse zu dir.', [xm, H + 40, U.z1], {
      masse: ['mass-usbhub'], details: ['X 130…250, Z 1470…1530 – rechts neben dem Stream Deck.', 'Kabel über die Kabelklappe und die Kabel-Säule zum PC.'],
    });
  },
};
