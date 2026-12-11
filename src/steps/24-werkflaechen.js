// Schritt 24 (Aufgabe 21) – Werkflächen auf der unteren Platte: Edelstahlplatte + Gummi-/Schneidmatte.
// Spezifikation: docs/schritte/24-werkflaechen.md
import { UNTERPLATTE } from './05-unterplatte-boxen.js';

const Y = UNTERPLATTE.OBERKANTE;
const METALL = { x0: 150, x1: 650 }, MATTE = { x0: -350, x1: 130 }, Z0 = 1400, Z1 = 1790, D = 3;

export default {
  titel: 'Metallplatte + Schneidmatte',
  kurz: 'Auf der unteren Platte vorne: eine Edelstahlplatte (Kleber, Hämmern, Chemie) und eine Gummi-/Schneidmatte (Schneiden, Basteln).',
  beschreibung: [
    'Rechts eine Edelstahlplatte 50 × 39 cm: Sekundenkleber, Hämmern, Chemie – nichts klebt fest, nichts brennt ein.',
    'Links daneben eine Gummi-/Schneidmatte 48 × 39 cm zum Schneiden und Basteln.',
    'Beide auf dem Hauptteil der unteren Platte (Werkstatt-Ecke), vorne an der Kante.',
  ],
  offeneFragen: ['Seite (Hauptteil unten) und Größen angenommen; aufgelegt statt eingelassen. Auch aufs Seitenteil?'],
  ansicht: { parameter: { tischhoehe: 1300, auszuege: 0 } },
  kamera: { position: [0.3, 1.45, 2.6], ziel: [0.15, 0.62, 1.6] },

  build(ctx) {
    const { THREE } = ctx;
    ctx.box('metallplatte', { size: [METALL.x1 - METALL.x0, D, Z1 - Z0], from: [METALL.x0, Y, Z0], material: 'stahl_weiss', radius: 1, name: 'Edelstahlplatte (Werkfläche)' });
    const g = ctx.group('schneidmatte', { name: 'Gummi-/Schneidmatte', masse: `${MATTE.x1 - MATTE.x0} × ${D} × ${Z1 - Z0}`, material: 'pflanze' });
    const mat = new THREE.Mesh(new THREE.BoxGeometry(MATTE.x1 - MATTE.x0, D, Z1 - Z0), ctx.mat('pflanze'));
    mat.position.set((MATTE.x0 + MATTE.x1) / 2, Y + D / 2, (Z0 + Z1) / 2); mat.receiveShadow = true; mat.userData.partId = 'schneidmatte'; g.add(mat);
    const linie = ctx.mat('kunststoff_weiss');
    for (let x = MATTE.x0 + 40; x < MATTE.x1; x += 40) { const l = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.5, Z1 - Z0 - 20), linie); l.position.set(x, Y + D + 0.3, (Z0 + Z1) / 2); l.userData.partId = 'schneidmatte'; g.add(l); }
    for (let z = Z0 + 40; z < Z1; z += 40) { const l = new THREE.Mesh(new THREE.BoxGeometry(MATTE.x1 - MATTE.x0 - 20, 0.5, 1.5), linie); l.position.set((MATTE.x0 + MATTE.x1) / 2, Y + D + 0.3, z); l.userData.partId = 'schneidmatte'; g.add(l); }

    ctx.dim('mass-metall', { from: [METALL.x0, Y + 10, Z1 + 20], to: [METALL.x1, Y + 10, Z1 + 20], label: '500 mm' });
    ctx.dim('mass-metall-tiefe', { from: [METALL.x1 + 20, Y + 10, Z0], to: [METALL.x1 + 20, Y + 10, Z1], label: '390 mm' });
    ctx.dim('mass-matte', { from: [MATTE.x0, Y + 10, Z1 + 20], to: [MATTE.x1, Y + 10, Z1 + 20], label: '480 mm' });
    ctx.hinweis('Edelstahlplatte: Kleber, Hämmern, Chemie.', [400, Y + 5, 1600], { masse: ['mass-metall', 'mass-metall-tiefe'], details: ['500 × 390 × 3 mm, aufgelegt.', 'Zwischen rechter Säule und Müllröhre frei.'] });
    ctx.hinweis('Gummi-/Schneidmatte: Schneiden, Basteln.', [-110, Y + 5, 1600], { masse: ['mass-matte'], details: ['480 × 390 × 3 mm mit Raster.'] });
  },
};
