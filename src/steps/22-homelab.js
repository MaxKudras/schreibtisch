// Schritt 22 (Aufgabe 17) – Homelab: 10"-Mini-Rack im kleinen Schrank unter dem Seitenteil, Glasfront, Akustikschaum.
// Spezifikation: docs/schritte/22-homelab.md
import { UNTERPLATTE } from './05-unterplatte-boxen.js';

const K = { x0: -1000, x1: -400, z0: 2300, z1: 2800, y1: UNTERPLATTE.BOX_H };
const W = 18, SCHAUM = 20;
const R = { x0: -690, x1: -430, z0: 2360, z1: 2640, y0: 48, he: 44.45, n: 9 };

export default {
  titel: 'Homelab hinter Glas',
  kurz: 'Im kleinen Schrank unter dem Seitenteil steht ein 10"-Mini-Rack hinter einer Glastür, innen schallgedämmt.',
  beschreibung: [
    'Die Box unter dem Seitenteil wird zum Homelab-Schrank – die Front zeigt zur Person, die zum Seitenteil gedreht sitzt.',
    'Darin ein Custom-10"-Mini-Rack (9 HE) mit Patchpanel, Switch, Mini-PCs, NAS und USV.',
    'Vorne eine Glastür: man sieht die Geräte, hört sie aber kaum. Innen 2 cm Akustikschaum.',
    'Ein leiser Lüfter oben hinten bläst warme Luft durch einen gedämpften Kanal raus.',
  ],
  offeneFragen: [
    'Rackgröße (10", 9 HE) und Geräte angenommen – was ist wirklich drin?',
    'Lüfter/Kanal ist eine Annahme gegen Hitzestau (Glas + Schaum).',
  ],
  ansicht: { parameter: { tischhoehe: 1100 } },
  kamera: { position: [0.4, 1.0, 3.0], ziel: [-0.65, 0.3, 2.55] },

  build(ctx) {
    const { THREE } = ctx;
    const m = (g, id, sx, sy, sz, cx, cy, cz, mat) => {
      const k = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), ctx.mat(mat)); k.position.set(cx, cy, cz);
      k.castShadow = k.receiveShadow = true; k.userData.partId = id; g.add(k); return k;
    };
    const zm = (K.z0 + K.z1) / 2, xm = (K.x0 + K.x1) / 2, h = K.y1 - 30;
    // Korpus (oben schließt die untere Platte ab), Boden über dem Fuß
    ctx.replace('box-vorne', () => {
      const g = new THREE.Group();
      m(g, 'box-vorne', W, K.y1, K.z1 - K.z0, K.x0 + W / 2, K.y1 / 2, zm, 'kunststoff_schwarz');                 // Rückwand Außenkante
      [K.z0 + W / 2, K.z1 - W / 2].forEach((z) => m(g, 'box-vorne', K.x1 - K.x0 - W, K.y1, W, xm + W / 2, K.y1 / 2, z, 'kunststoff_schwarz'));
      m(g, 'box-vorne', K.x1 - K.x0 - W - 18, W, K.z1 - K.z0 - 2 * W, xm + W / 2 - 9, 30 + W / 2, zm, 'kunststoff_schwarz'); // Boden
      // Akustikschaum
      m(g, 'box-vorne', SCHAUM, h - W, K.z1 - K.z0 - 2 * W, K.x0 + W + SCHAUM / 2, 30 + W + (h - W) / 2, zm, 'filz_grau');
      [K.z0 + W + SCHAUM / 2, K.z1 - W - SCHAUM / 2].forEach((z) => m(g, 'box-vorne', K.x1 - K.x0 - 2 * W - SCHAUM - 18, h - W, SCHAUM, (K.x0 + W + SCHAUM + K.x1 - 18) / 2, 30 + W + (h - W) / 2, z, 'filz_grau'));
      m(g, 'box-vorne', K.x1 - K.x0 - 2 * W - 18, SCHAUM, K.z1 - K.z0 - 2 * W, (K.x0 + W + K.x1 - 18) / 2, K.y1 - SCHAUM / 2, zm, 'filz_grau');
      return ctx.add('box-vorne', g, { name: 'Homelab-Schrank (schallgedämmt)', masse: '600 × 610 × 500, innen 20 mm Schaum', material: 'kunststoff_schwarz' });
    });
    // Glastür
    const tuer = ctx.group('homelab-glas', { name: 'Glastür Homelab', masse: `18 × ${h} × ${K.z1 - K.z0}`, material: 'glas' });
    m(tuer, 'homelab-glas', 8, h - 40, K.z1 - K.z0 - 40, K.x1 - 9, 30 + h / 2, zm, 'glas');
    [[K.z0 + 10, 20], [K.z1 - 10, 20]].forEach(([z, b]) => m(tuer, 'homelab-glas', 18, h, b, K.x1 - 9, 30 + h / 2, z, 'stahl_schwarz'));
    [30 + 10, K.y1 - 10].forEach((y) => m(tuer, 'homelab-glas', 18, 20, K.z1 - K.z0 - 40, K.x1 - 9, y, zm, 'stahl_schwarz'));
    m(tuer, 'homelab-glas', 14, 120, 14, K.x1 + 7, 330, K.z1 - 50, 'alu');
    // Rack
    const rh = R.he * R.n + 45, rzm = (R.z0 + R.z1) / 2, rxm = (R.x0 + R.x1) / 2;
    const rack = ctx.group('homelab-rack', { name: '10"-Mini-Rack 9 HE', masse: `${R.z1 - R.z0} breit × ${Math.round(rh)} hoch × ${R.x1 - R.x0} tief`, material: 'stahl_schwarz' });
    [[R.x0, R.z0], [R.x0, R.z1], [R.x1, R.z0], [R.x1, R.z1]].forEach(([x, z]) => m(rack, 'homelab-rack', 20, rh, 20, x + (x === R.x0 ? 10 : -10), R.y0 + rh / 2, z + (z === R.z0 ? 10 : -10), 'stahl_schwarz'));
    [R.y0 + 8, R.y0 + rh - 8].forEach((y) => m(rack, 'homelab-rack', R.x1 - R.x0, 16, R.z1 - R.z0, rxm, y, rzm, 'stahl_schwarz'));
    // Geräte (von oben): [HE, Material, Name]
    const geraete = ctx.group('homelab-geraete', { name: 'Homelab-Geräte (Platzhalter)', masse: 'Patchpanel 1 HE, Switch 1 HE, 2 Mini-PCs 2 HE, NAS 2 HE, USV 2 HE', material: 'diverse' });
    let y = R.y0 + rh - 16 - 3;
    [[1, 'alu'], [1, 'kunststoff_schwarz'], [1, 'stahl_weiss'], [1, 'stahl_weiss'], [2, 'kunststoff_schwarz'], [2, 'stahl_schwarz']].forEach(([n, mat], i) => {
      const hh = n * R.he - 3;
      m(geraete, 'homelab-geraete', R.x1 - R.x0 - 50, hh, R.z1 - R.z0 - 44, rxm - 5, y - hh / 2, rzm, mat);
      for (let k = 0; k < (i < 2 ? 8 : 3); k++) m(geraete, 'homelab-geraete', 3, 5, 5, R.x1 - 28, y - hh / 2, R.z0 + 40 + k * 25, i === 0 ? 'led_warm' : 'led_rgb');
      y -= n * R.he;
    });
    // Lüfter + Kanal oben hinten
    const l = ctx.group('homelab-luefter', { name: 'Lüfter + gedämpfter Abluftkanal', masse: 'Ø 120, Kanal 140 × 140', material: 'kunststoff_schwarz' });
    const fan = new THREE.Mesh(new THREE.CylinderGeometry(60, 60, 25, 24), ctx.mat('kunststoff_schwarz'));
    fan.position.set(K.x0 + W + SCHAUM + 13, 520, 2720); fan.rotation.z = Math.PI / 2; fan.userData.partId = 'homelab-luefter'; l.add(fan);
    m(l, 'homelab-luefter', 140, 140, 60, K.x0 + W + SCHAUM + 95, 520, 2750, 'filz_grau');

    ctx.dim('mass-homelab-front', { from: [K.x1 + 20, K.y1 + 10, K.z0], to: [K.x1 + 20, K.y1 + 10, K.z1], label: 'Front 500 mm' });
    ctx.dim('mass-rack-hoehe', { from: [R.x1 + 15, R.y0, R.z0 - 15], to: [R.x1 + 15, R.y0 + rh, R.z0 - 15], label: `9 HE (${Math.round(rh)} mm)` });
    ctx.hinweis('Glastür – Geräte sichtbar, aber leise.', [K.x1, 400, 2400], { masse: ['mass-homelab-front'], details: ['Front zur Person, die zum Seitenteil gedreht sitzt.', 'Innen 20 mm Akustikschaum.'] });
    ctx.hinweis('10"-Mini-Rack mit allen Geräten.', [rxm, R.y0 + rh, rzm], { masse: ['mass-rack-hoehe'], details: ['Patchpanel, Switch, 2 Mini-PCs, NAS, USV (Platzhalter).', 'Steht neben der Säule, über dem Fuß.'] });
    ctx.hinweis('Lüfter + gedämpfter Abluftkanal (Annahme).', [K.x0 + 100, 520, 2750], { details: ['Gegen Hitzestau hinter Glas und Schaum.'] });
  },
};
