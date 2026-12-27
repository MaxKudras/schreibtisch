// Schritt 19 (Aufgabe 14) – Künstlerecke: Whiteboard + SKÅDIS hängen unter dem Seitenteil (fahren mit).
// Spezifikation: docs/schritte/19-kuenstlerecke.md
import { PLATTE } from './04-platte-zarge.js';

const X0 = -975, D = 5, HOEHE = 560;
const WB = [1810, 2110], SK = [2120, 2290];

export default {
  titel: 'Künstlerecke: Whiteboard + SKÅDIS',
  kurz: 'Magnetisches Whiteboard und SKÅDIS hängen unter dem Seitenteil im Ausschnitt zwischen den Boxen und fahren mit.',
  beschreibung: [
    'Unter dem Seitenteil (an der linken Außenkante) hängt ein magnetisches Whiteboard mit Stiften – zum Planen.',
    'Daneben ein schmales SKÅDIS für Pinsel (Künstlerecke).',
    'Beides hängt am Träger der oberen Platte und fährt durch den 15-cm-Ausschnitt zwischen den Boxen (Schritt 6) – im Sitzen versenkt, beim Hochfahren frei.',
  ],
  offeneFragen: [
    'Lage im 15-cm-Ausschnitt zwischen den Boxen angenommen.',
    'Aufteilung 30 cm Whiteboard + 17 cm SKÅDIS angenommen; was dranhängt, max. 11 cm tief.',
  ],
  ansicht: { parameter: { tischhoehe: 1500 } },
  kamera: { position: [0.3, 1.25, 2.3], ziel: [-0.95, 0.95, 2.05] },

  build(ctx) {
    const { THREE } = ctx;
    const H = ctx.param('tischhoehe');
    const oben = H - PLATTE - 60, unten = oben - HOEHE, ym = (oben + unten) / 2;
    const mesh = (g, id, geo, mat, x, y, z, rot) => {
      const m = new THREE.Mesh(geo, ctx.mat(mat)); m.position.set(x, y, z); if (rot) m.rotation.set(...rot);
      m.castShadow = m.receiveShadow = true; m.userData.partId = id; g.add(m); return m;
    };

    const wb = ctx.group('whiteboard-seite', { name: 'Magnetisches Whiteboard (fährt mit)', masse: `300 × ${HOEHE} × ${D}`, material: 'kunststoff_weiss' });
    mesh(wb, 'whiteboard-seite', new THREE.BoxGeometry(D, HOEHE, WB[1] - WB[0]), 'kunststoff_weiss', X0 + D / 2, ym, (WB[0] + WB[1]) / 2);
    mesh(wb, 'whiteboard-seite', new THREE.BoxGeometry(D + 2, HOEHE + 10, 6), 'alu', X0 + D / 2, ym, WB[0] - 3);
    mesh(wb, 'whiteboard-seite', new THREE.BoxGeometry(D + 2, HOEHE + 10, 6), 'alu', X0 + D / 2, ym, WB[1] + 3);
    // „Skizze“ auf dem Whiteboard
    mesh(wb, 'whiteboard-seite', new THREE.BoxGeometry(1, 3, 180), 'kunststoff_schwarz', X0 + D + 0.5, oben - 120, 1950);
    mesh(wb, 'whiteboard-seite', new THREE.BoxGeometry(1, 120, 3), 'kunststoff_schwarz', X0 + D + 0.5, oben - 190, 1870);

    const sk = ctx.group('skadis-seite', { name: 'SKÅDIS Künstlerecke', masse: `170 × ${HOEHE} × ${D}`, material: 'kunststoff_weiss' });
    mesh(sk, 'skadis-seite', new THREE.BoxGeometry(D, HOEHE, SK[1] - SK[0]), 'kunststoff_weiss', X0 + D / 2, ym, (SK[0] + SK[1]) / 2);
    const loch = new THREE.BoxGeometry(1, 15, 5);
    for (let y = unten + 30; y < oben - 20; y += 40) for (let z = SK[0] + 25; z < SK[1] - 10; z += 40) mesh(sk, 'skadis-seite', loch, 'kunststoff_schwarz', X0 + D + 0.5, y, z);

    const zu = ctx.group('kuenstler-zubehoer', { name: 'Stifte, Pinsel, Magnete', material: 'diverse' });
    const xv = X0 + D;
    mesh(zu, 'kuenstler-zubehoer', new THREE.BoxGeometry(50, 10, 280), 'alu', xv + 25, unten + 60, (WB[0] + WB[1]) / 2);            // Stiftablage
    [['led_rgb', 1880], ['kunststoff_schwarz', 1930], ['pflanze', 1980], ['led_warm', 2030]].forEach(([m, z]) =>
      mesh(zu, 'kuenstler-zubehoer', new THREE.CylinderGeometry(8, 8, 120, 10), m, xv + 20, unten + 75, z, [Math.PI / 2, 0, 0]));
    [[1880, 'gold'], [2000, 'led_rgb'], [2060, 'pflanze']].forEach(([z, m]) =>
      mesh(zu, 'kuenstler-zubehoer', new THREE.CylinderGeometry(12, 12, 8, 14), m, xv + 4, oben - 60, z, [0, 0, Math.PI / 2])); // Magnete
    mesh(zu, 'kuenstler-zubehoer', new THREE.CylinderGeometry(40, 35, 110, 16), 'ton', xv + 50, oben - 260, 2205);                // Pinselbecher
    [-20, 0, 20].forEach((dz, i) => mesh(zu, 'kuenstler-zubehoer', new THREE.CylinderGeometry(4, 3, 200, 8), 'walnuss', xv + 50, oben - 170 + i * 10, 2205 + dz, [dz / 200, 0, 0]));

    ctx.dim('mass-whiteboard', { from: [xv + 10, oben + 10, WB[0]], to: [xv + 10, oben + 10, WB[1]], label: '300 mm' });
    ctx.dim('mass-whiteboard-hoehe', { from: [xv + 10, unten, WB[0] - 20], to: [xv + 10, oben, WB[0] - 20], label: `${HOEHE} mm` });
    ctx.dim('mass-skadis-seite', { from: [xv + 10, oben + 10, SK[0]], to: [xv + 10, oben + 10, SK[1]], label: '170 mm' });
    ctx.dim('mass-ausschnitt-tiefe', { from: [-1000, 655, 2200], to: [-850, 655, 2200], label: 'Ausschnitt 150 mm' });
    ctx.hinweis('Magnetisches Whiteboard mit Stiften.', [xv + 20, ym, 1960], { masse: ['mass-whiteboard', 'mass-whiteboard-hoehe'], details: ['300 × 560 mm, hängt am Träger des Seitenteils und fährt mit.', 'Stiftablage unten, Magnete oben.'] });
    ctx.hinweis('SKÅDIS für Pinsel.', [xv + 20, ym - 100, 2205], { masse: ['mass-skadis-seite'], details: ['170 mm breit, gleiche Höhe wie das Whiteboard.'] });
    ctx.hinweis('Fährt durch den Ausschnitt zwischen den Boxen.', [-925, 660, 2050], { masse: ['mass-ausschnitt-tiefe'], details: ['Ausschnitt aus Schritt 6 (150 mm). Zubehör max. ~11 cm tief.', 'Im Sitzen versenkt, beim Hochfahren frei.'] });
  },
};
