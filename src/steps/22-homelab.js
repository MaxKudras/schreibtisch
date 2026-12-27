// Schritt 22 (Aufgabe 17) – Homelab: 10"-Mini-Rack im kleinen Schrank unter dem Seitenteil, Glasfront, Akustikschaum.
// Spezifikation: docs/schritte/22-homelab.md
import { front } from './_fronten.js';
import { UNTERPLATTE } from './05-unterplatte-boxen.js';

const K = { x0: -1000, x1: -400, z0: 2400, z1: 2800, y1: UNTERPLATTE.BOX_H };
const W = 18, SCHAUM = 20;
// Rack links (zum Tischende, Z+), direkt hinter dem Glas. Korrektur 11.12.: Säule steht jetzt bei X −750 (in Linie mit dem
// linken Hauptbein), also hinten im Schrank – Rack und Schubladen rücken nach vorne an die Front.
const R = { x0: -690, x1: -430, z0: 2522, z1: 2780, y0: 48, he: 44.45, n: 9 };
const TRENN = 2500;                 // links davon (Z > 2500) Glas + Rack, rechts (Z < 2500) Schubladen
const SCH = { x0: -690, z0: K.z0 + W };  // Schubladen bis kurz vor die Säule (X −703)
export default {
  titel: 'Homelab hinter Glas',
  kurz: 'Im kleinen Schrank (40 cm Front) steht links ein 10"-Mini-Rack hinter Glas, rechts daneben schmale Schubladen; innen schallgedämmt.',
  beschreibung: [
    'Die Box unter dem Seitenteil (40 cm Front, 60 cm tief) wird zum Homelab-Schrank – die Front zeigt zur Person, die zum Seitenteil gedreht sitzt.',
    'Links (zum Tischende) ein Custom-10"-Mini-Rack (9 HE) hinter einer Glastür – man sieht die Geräte, hört sie aber kaum.',
    'Rechts daneben 4 Schubladen (8 cm breit, 29 cm tief) bis kurz vor die Säule.',
    'Die Säule steht hinten im Schrank (in Linie mit dem linken Hauptbein) – das Rack steht direkt hinter dem Glas. Innen 2 cm Akustikschaum, kleiner Lüfter hinten.',
  ],
  offeneFragen: [
    'Rackgröße (10", 9 HE) und Geräte angenommen – was ist wirklich drin?',
    'Seit der Korrektur 11.12. (Säule X −750) steht das Rack direkt hinter dem Glas; Schubladen 29 cm tief.',
    'Lüfter/Kanal ist eine Annahme gegen Hitzestau (Glas + Schaum).',
  ],
  parameter: {
    homelab_tuer: { label: 'Homelab-Glastür öffnen', min: 0, max: 100, start: 0, schritt: 5, einheit: '°', klick: ['homelab-glas', 'homelab-rack', 'homelab-geraete'],
      presets: [{ label: 'Zu', wert: 0 }, { label: 'Offen', wert: 100 }] },
  },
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
      return ctx.add('box-vorne', g, { name: 'Homelab-Schrank (schallgedämmt)', masse: '600 tief × 610 × 400 Front, innen 20 mm Schaum', material: 'kunststoff_schwarz' });
    });
    // Glastür nur vor dem Rack (Z TRENN…K.z1), Scharnier am Tischende
    const gz0 = TRENN, gzm = (gz0 + K.z1) / 2, gb = K.z1 - gz0;
    const tuer = ctx.group('homelab-glas', { name: 'Glastür Homelab', masse: `18 × ${h} × ${gb}`, material: 'glas' });
    m(tuer, 'homelab-glas', 8, h - 40, gb - 40, K.x1 - 9, 30 + h / 2, gzm, 'glas');
    [gz0 + 10, K.z1 - 10].forEach((z) => m(tuer, 'homelab-glas', 18, h, 20, K.x1 - 9, 30 + h / 2, z, 'stahl_schwarz'));
    [30 + 10, K.y1 - 10].forEach((y) => m(tuer, 'homelab-glas', 18, 20, gb - 40, K.x1 - 9, y, gzm, 'stahl_schwarz'));
    m(tuer, 'homelab-glas', 14, 120, 14, K.x1 + 7, 330, gz0 + 30, 'alu');
    // Scharnier am Tischende (X −400, Z 2800), öffnet nach außen zur Person
    const a = -THREE.MathUtils.degToRad(ctx.param('homelab_tuer'));
    tuer.rotation.y = a;
    tuer.position.set(K.x1 - (K.x1 * Math.cos(a) + K.z1 * Math.sin(a)), 0, K.z1 - (-K.x1 * Math.sin(a) + K.z1 * Math.cos(a)));
    // Schubladen rechts (Z K.z0+W … TRENN), Front an der Innenkante, Tiefe bis zur Säule
    const sb = TRENN - SCH.z0, sz = (SCH.z0 + TRENN) / 2, st = K.x1 - SCH.x0;
    [[460, 600], [320, 455], [170, 315], [40, 165]].forEach(([y0, y1], i) => {
      const id = `homelab-schublade-${i + 1}`;
      const g = new THREE.Group();
      m(g, id, 18, y1 - y0, sb - 4, K.x1 - 9, (y0 + y1) / 2, sz, 'kunststoff_schwarz');
      m(g, id, 14, 12, 40, K.x1 + 7, y1 - 25, sz, 'alu');
      m(g, id, st - 18, y1 - y0 - 30, sb - 20, SCH.x0 + (st - 18) / 2, (y0 + y1) / 2, sz, 'birke_multiplex');
      ctx.add(id, g, { name: `Schublade Homelab ${i + 1}`, masse: `Front ${sb - 4} × ${y1 - y0}, ${st} tief`, material: 'kunststoff_schwarz' });
    });
    m(ctx.group('homelab-trenn', { name: 'Trennwand Rack | Schubladen', material: 'kunststoff_schwarz' }), 'homelab-trenn', st - 18, h - W, W, SCH.x0 + (st - 18) / 2, 30 + W + (h - W) / 2, TRENN + W / 2 - 0.01, 'kunststoff_schwarz');
    // Rack
    const rh = R.he * R.n + 45, rzm = (R.z0 + R.z1) / 2, rxm = (R.x0 + R.x1) / 2;
    const rack = ctx.group('homelab-rack', { name: '10"-Mini-Rack 9 HE', masse: `${R.z1 - R.z0} breit × ${Math.round(rh)} hoch × ${R.x1 - R.x0} tief`, material: 'stahl_schwarz' });
    [[R.x0, R.z0], [R.x0, R.z1], [R.x1, R.z0], [R.x1, R.z1]].forEach(([x, z]) => m(rack, 'homelab-rack', 20, rh, 20, x + (x === R.x0 ? 10 : -10), R.y0 + rh / 2, z + (z === R.z0 ? 10 : -10), 'stahl_schwarz'));
    [R.y0 + 8, R.y0 + rh - 8].forEach((y) => m(rack, 'homelab-rack', R.x1 - R.x0, 16, R.z1 - R.z0, rxm, y, rzm, 'stahl_schwarz'));
    const geraete = ctx.group('homelab-geraete', { name: 'Homelab-Geräte (Platzhalter)', masse: 'Patchpanel 1 HE, Switch 1 HE, 2 Mini-PCs 2 HE, NAS 2 HE, USV 2 HE', material: 'diverse' });
    let y = R.y0 + rh - 16 - 3;
    const TYPEN = ['patch', 'switch', 'pc', 'pc', 'nas', 'usv'];
    [[1, 'alu'], [1, 'kunststoff_schwarz'], [1, 'stahl_weiss'], [1, 'stahl_weiss'], [2, 'kunststoff_schwarz'], [2, 'stahl_schwarz']].forEach(([n, mat], i) => {
      const hh = n * R.he - 3, bz = R.z1 - R.z0 - 44;
      m(geraete, 'homelab-geraete', R.x1 - R.x0 - 50, hh, bz, rxm - 5, y - hh / 2, rzm, mat);
      const fp = new THREE.Mesh(new THREE.PlaneGeometry(bz, hh), front(TYPEN[i], n));       // Gerätefront mit Ports/LEDs
      fp.rotation.y = Math.PI / 2; fp.position.set(R.x1 - 29.4, y - hh / 2, rzm); fp.userData.partId = 'homelab-geraete'; geraete.add(fp);
      y -= n * R.he;
    });
    ctx.glow(geraete, [R.x1 - 20, R.y0 + rh * 0.6, rzm], 360, 0x38ff7a, 0.12).userData.anim = { pulsieren: { hz: 0.7, min: 0.7 } };  // grüner Schimmer der Status-LEDs
    // Lüfter + Schalldämpfer hinten rechts (hinter der Säule, neben dem Rack)
    const l = ctx.group('homelab-luefter', { name: 'Lüfter + Schalldämpfer', masse: 'Ø 80, Dämpfer 80 × 100 × 50', material: 'kunststoff_schwarz' });
    const fan = new THREE.Mesh(new THREE.CylinderGeometry(40, 40, 25, 24), ctx.mat('kunststoff_schwarz'));
    fan.position.set(K.x0 + W + SCHAUM + 13, 520, 2470); fan.rotation.z = Math.PI / 2; fan.userData.partId = 'homelab-luefter'; l.add(fan);
    m(l, 'homelab-luefter', 80, 100, 50, K.x0 + W + SCHAUM + 25 + 40, 520, 2470, 'filz_grau');

    ctx.dim('mass-homelab-front', { from: [K.x1 + 20, K.y1 + 10, K.z0], to: [K.x1 + 20, K.y1 + 10, K.z1], label: 'Front 400 mm' });
    ctx.dim('mass-homelab-schubladen', { from: [K.x1 + 20, 20, SCH.z0], to: [K.x1 + 20, 20, TRENN], label: `${TRENN - SCH.z0} mm` });
    ctx.dim('mass-rack-hoehe', { from: [R.x1 + 15, R.y0, R.z0 - 15], to: [R.x1 + 15, R.y0 + rh, R.z0 - 15], label: `9 HE (${Math.round(rh)} mm)` });
    ctx.hinweis('Glastür links – Geräte sichtbar, aber leise.', [K.x1, 400, 2700], { masse: ['mass-homelab-front'], details: ['Box: 40 cm Front, 60 cm tief.', 'Front zur Person, die zum Seitenteil gedreht sitzt.', 'Innen 20 mm Akustikschaum.'] });
    ctx.hinweis('Schubladen rechts neben dem Rack.', [K.x1, 250, 2460], { masse: ['mass-homelab-schubladen'], details: ['4 Schubladen, 8 cm breit, 29 cm tief (bis kurz vor die Säule).', 'Z. B. USB-Sticks, SD-Karten, Kleinteile fürs Homelab.'] });
    ctx.hinweis('10"-Mini-Rack mit allen Geräten.', [rxm, R.y0 + rh, rzm], { masse: ['mass-rack-hoehe'], details: ['Patchpanel, Switch, 2 Mini-PCs, NAS, USV (Platzhalter).', 'Direkt hinter dem Glas; die Säule steht dahinter (X −750).'] });
    ctx.hinweis('Lüfter + Schalldämpfer (Annahme).', [K.x0 + 80, 520, 2470], { details: ['Gegen Hitzestau hinter Glas und Schaum.'] });
  },
};
