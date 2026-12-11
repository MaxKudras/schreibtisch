// Schritt 44 (Aufgabe 41) – Controller-Halter auf der oberen Platte (hinten links, unter dem Ultrawide).
// Spezifikation: docs/schritte/44-controller-halter.md
import { teil } from './_teile.js';

const C = { x: -320, z: 1355 };

export default {
  titel: 'Controller-Halter auf dem Tisch',
  kurz: 'Zweistöckiger Walnuss-Halter für 2 Controller, hinten links – flach genug für unter den Ultrawide.',
  beschreibung: [
    'Halter 15 × 15 × 9 cm mit 2 schrägen Ablagen, je ein Controller, USB-C-Ladekontakt.',
    'Steht hinten links zwischen Kontrollzentrum und Ultrawide-Fuß; bleibt unter dem Bildschirmrand (17 cm).',
  ],
  offeneFragen: ['Anzahl (2) und Lage angenommen; welche Controller (Xbox/PS)?'],
  ansicht: { parameter: { tischhoehe: 1100 } },
  kamera: { position: [-0.15, 1.35, 1.9], ziel: [-0.32, 1.17, 1.36] },

  build(ctx) {
    const H = ctx.param('tischhoehe');
    const t = teil(ctx, 'controller-halter', { name: 'Controller-Halter (2 Stück)', masse: '150 × 150 × 90 mm', material: 'walnuss' });
    [-1, 1].forEach((s) => t.box(10, 150, 90, 'walnuss', C.x + s * 70, H + 75, C.z));
    t.box(150, 10, 90, 'walnuss', C.x, H + 5, C.z);
    const controller = (y) => {
      t.box(130, 8, 70, 'walnuss', C.x, y, C.z, [0.35, 0, 0]);
      const c = y + 22;
      t.kugel(30, 'kunststoff_schwarz', C.x - 35, c, C.z, [1, 0.55, 1]);
      t.kugel(30, 'kunststoff_schwarz', C.x + 35, c, C.z, [1, 0.55, 1]);
      t.box(70, 22, 50, 'kunststoff_schwarz', C.x, c + 2, C.z - 5, [0.35, 0, 0]);
      [-1, 1].forEach((s) => t.zyl(8, 6, 'tastenkappe_grau', C.x + s * 18, c + 14, C.z + 5, [0.35, 0, 0]));
      t.zyl(5, 2, 'led_rgb', C.x, c + 15, C.z - 12, [0.35, 0, 0]);
    };
    controller(H + 30);
    controller(H + 95);
    ctx.dim('mass-controller', { from: [C.x + 90, H, C.z], to: [C.x + 90, H + 150, C.z], label: '15 cm (Bildschirm ab 17)' });
    ctx.hinweis('Controller-Halter: 2 Controller, lädt über USB-C.', [C.x, H + 180, C.z], {
      masse: ['mass-controller'], details: ['X −395…−245, Z 1310…1400.', 'Unter dem Ultrawide (der beginnt 17 cm über der Platte).'],
    });
  },
};
