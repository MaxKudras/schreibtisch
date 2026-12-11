// Schritt 55 (Aufgabe 52) – Handballenauflage vor der Tastatur (Tastatur rückt dafür 6 cm nach hinten).
// Spezifikation: docs/schritte/55-handballenauflage.md
import { teil } from './_teile.js';

const RUECK = 60;                               // Tastatur rückt nach hinten
const A = { x0: -220, x1: 220, z0: 1715, z1: 1793, h: 18 };

export default {
  titel: 'Handballenauflage',
  kurz: 'Walnuss-Handballenauflage mit Filz vor der Tastatur – die Handgelenke liegen entspannt und gerade.',
  beschreibung: [
    'Auflage 44 × 7,8 cm, 18 mm hoch (passend zur Tastaturhöhe), Walnuss mit weichem Filzpolster, rutschfest.',
    'Die Tastatur rückt dafür 6 cm nach hinten (Platz bis zum Stream Deck bleibt) – die Auflage liegt vorne auf der Matte.',
  ],
  offeneFragen: ['Auch eine Auflage für die Maus?'],
  ansicht: { parameter: { tischhoehe: 1100 } },
  kamera: { position: [0.25, 1.4, 2.2], ziel: [0.0, 1.1, 1.7] },

  build(ctx) {
    const H = ctx.param('tischhoehe') + 4;       // auf der Matte
    ctx.update('tastatur', (obj) => { obj.position.z -= RUECK; });
    const t = teil(ctx, 'handballenauflage', { name: 'Handballenauflage (Walnuss + Filz)', masse: '440 × 18 × 78 mm', material: 'walnuss + filz' });
    const xm = (A.x0 + A.x1) / 2, zm = (A.z0 + A.z1) / 2, b = A.x1 - A.x0, d = A.z1 - A.z0;
    t.box(b, A.h - 6, d, 'walnuss', xm, H + (A.h - 6) / 2, zm);
    const geo = new ctx.THREE.CylinderGeometry(d / 2 - 3, d / 2 - 3, b - 8, 32); geo.rotateZ(Math.PI / 2);
    const pol = t.geo(geo, 'filz_dunkel', xm, H + A.h - 6, zm);
    pol.scale.set(1, 0.16, 1);                                                   // flaches, weiches Polster
    t.box(b - 4, 1, d - 4, 'gummi', xm, H - 0.4 + 0.5, zm);
    ctx.dim('mass-auflage', { from: [A.x0, H + 40, A.z1 + 10], to: [A.x1, H + 40, A.z1 + 10], label: '44 cm' });
    ctx.hinweis('Handballenauflage vor der Tastatur.', [xm, H + 50, zm], {
      masse: ['mass-auflage'], details: ['Walnuss + Filzpolster, 18 mm hoch (= Tastaturvorderkante).', 'Tastatur dafür 6 cm nach hinten (Z 1570…1710).'],
    });
  },
};
