// Schritt 72 (Aufgabe 74) – Seiten-Turm links an der oberen Platte: unten kleine Schubladen + Box-Fächer, oben Regal mit
// Deko; fährt mit. Totenkopf, Getränke, Ladestation ziehen auf den Turm.
// Spezifikation: docs/schritte/72-seiten-turm.md
import { teil } from './_teile.js';

export const TURM = { x0: -1265, x1: -1015, z0: 1020, z1: 1780, unten: -660, oben: 670 };   // y relativ zu H
const W = 18;
const BOEDEN = [0, 330, 500, 670];                       // Oberkanten über der Platte
const SCHUB = ['Batterien + Ladegeräte', 'Kabel kurz (USB-C, Lightning)', 'Klebeband, Kabelbinder', 'Erste Hilfe, Tabletten', 'Kleinwerkzeug (Bits, Cutter)', 'Speicher (SD, USB-Sticks)'];
const BOXEN = ['Ladegeräte', 'Ersatz-Akkus', 'Adapter', 'Bastel-Kleinteile', 'Schrauben-Reserve', 'Sonstiges'];

export default {
  titel: 'Seiten-Turm links: Schubladen + Regal',
  kurz: 'Wo vorher das Laufband stand: ein Turm an der linken Kante der oberen Platte – unten 6 kleine Schubladen + 6 Boxen, oben ein Regal mit Deko. Fährt mit hoch und runter.',
  beschreibung: [
    'Turm 25 × 76 cm, hängt an 2 Stahlwinkeln unter der oberen Platte (links außen) – fährt mit, berührt nie die untere Platte (die endet bei X −900).',
    'Unten (unter der Platte, 62 cm): vorne 6 kleine Schubladen zu dir, hinten 6 Boxen zum Rausnehmen (von der Tischseite).',
    'Oben (über der Platte, 67 cm): Ebene 0 bündig mit der Platte: Ladestation, Totenkopf mit Brille, Getränke – direkt neben der Arbeitsfläche.',
    'Ebene 1–3: Deko vom alten Wandregal – Amethyst, Edelsteine, Gold/Silber, Laborglas, Mikroskop, Pflanzen.',
    'Regler/Antippen „Turm-Schubladen“ öffnet die Schubladen.',
  ],
  offeneFragen: [
    'Inhalt der Schubladen/Boxen angenommen – was willst du dort griffbereit haben?',
    'Tiefste Kante 66 cm unter der Platte: im Sitzen (75 cm) noch 9 cm über dem Boden.',
    'Breite 25 cm angenommen – im Zimmer links Platz?',
  ],
  parameter: {
    turm_schubladen: { label: 'Turm-Schubladen öffnen', min: 0, max: 300, start: 0, schritt: 10, einheit: 'cm', klick: ['turm-schublade-'] },
  },
  ansicht: { parameter: { tischhoehe: 1100, turm_schubladen: 200 } },
  kamera: { position: [0.1, 1.55, 3.1], ziel: [-1.14, 1.05, 1.4] },

  build(ctx) {
    const H = ctx.param('tischhoehe');
    const auf = ctx.param('turm_schubladen');
    const xm = (TURM.x0 + TURM.x1) / 2, xi = TURM.x0 + W, b = TURM.x1 - xi;
    const t = teil(ctx, 'seiten-turm', { name: 'Seiten-Turm (Korpus, Böden)', masse: '250 × 1330 × 760 mm', material: 'walnuss + schwarz' });
    const hoch = TURM.oben - TURM.unten;
    // Rückwand außen, Seiten vorne/hinten
    t.box(W, hoch, TURM.z1 - TURM.z0, 'lack_schwarz', TURM.x0 + W / 2, H + TURM.unten + hoch / 2, (TURM.z0 + TURM.z1) / 2);
    t.box(b + W, hoch, W, 'lack_schwarz', xm, H + TURM.unten + hoch / 2, TURM.z0 + W / 2);
    t.box(b + W, TURM.oben + 20, W, 'lack_schwarz', xm, H - 20 + (TURM.oben + 20) / 2, TURM.z1 - W / 2);
    // Böden oben
    BOEDEN.forEach((y) => t.box(b, W, TURM.z1 - TURM.z0 - 2 * W, 'walnuss', xi + b / 2, H + y - W / 2, (TURM.z0 + TURM.z1) / 2));
    t.box(b, W, TURM.z1 - TURM.z0 - W, 'lack_schwarz', xi + b / 2, H + TURM.unten + W / 2, (TURM.z0 + TURM.z1 - W) / 2);   // Boden unten
    // Befestigung: 2 Stahlwinkel unter der oberen Platte
    [1100, 1700].forEach((z) => t.box(70, 18, 40, 'stahl_schwarz', -985, H - 69, z));
    [1100, 1700].forEach((z) => t.box(40, 18, 40, 'stahl_schwarz', -1035, H - 69, z));
    // LED-Streifen unter den Böden 1–3
    BOEDEN.slice(1).forEach((y) => { t.box(b - 20, 3, 8, 'led_warm', xi + b / 2 + 80, H + y - W - 2, (TURM.z0 + TURM.z1) / 2); ctx.lichtfleck(t.g, [xi + b / 2, H + y - 170 + 2, (TURM.z0 + TURM.z1) / 2], b, 700, 0xffd9a0, 0.25); });

    // unten: Trennwand, hinten Box-Fächer, vorne Schubladen
    const ZT = 1410, yU = H + TURM.unten + W, yO = H - 20;
    t.box(b, yO - yU, W, 'lack_schwarz', xi + b / 2, (yU + yO) / 2, ZT);
    const fh = (yO - yU) / 3;
    for (let i = 1; i < 3; i++) t.box(b, W, ZT - TURM.z0 - W, 'lack_schwarz', xi + b / 2, yU + i * fh, (TURM.z0 + W + ZT) / 2);
    const bx = teil(ctx, 'turm-boxen', { name: 'Boxen im Seiten-Turm (6)', masse: 'je 210 × 170 × 175 mm', material: 'kunststoff' });
    BOXEN.forEach((n, i) => {
      const r = Math.floor(i / 2), z = TURM.z0 + W + 5 + (i % 2) * 185 + 86;
      const y = yU + r * fh + W / 2 + 4;
      bx.box(210, fh - 30, 172, i % 2 ? 'kunststoff_weiss' : 'filz_grau', xi + 115, y + (fh - 30) / 2, z);
      bx.box(1, 20, 80, 'papier', xi + 221, y + fh - 60, z);
    });
    const sh = (yO - yU) / SCHUB.length;
    SCHUB.forEach((n, i) => {
      const id = `turm-schublade-${i + 1}`;
      const s = teil(ctx, id, { name: `Turm-Schublade ${i + 1}: ${n}`, masse: `${Math.round(b - 6)} × ${Math.round(sh - 4)} × 340 mm`, material: 'walnuss' });
      const y0 = yO - (i + 1) * sh + 2, dz = auf * (0.7 + 0.05 * i);
      s.box(b - 6, sh - 4, W, 'walnuss', xi + b / 2, y0 + (sh - 4) / 2, TURM.z1 - W / 2 + dz);
      s.box(b - 30, 6, 320, 'lack_schwarz', xi + b / 2, y0 + 8, TURM.z1 - W - 160 + dz);
      [-1, 1].forEach((k) => s.box(8, sh - 30, 320, 'lack_schwarz', xi + b / 2 + k * (b / 2 - 15), y0 + (sh - 30) / 2 + 8, TURM.z1 - W - 160 + dz));
      s.box(80, 8, 10, 'alu', xi + b / 2, y0 + (sh - 4) / 2 + 10, TURM.z1 + 5 + dz);
      s.box(110, 14, 1, 'papier', xi + b / 2, y0 + (sh - 4) / 2 - 18, TURM.z1 + 0.6 + dz);
      if (auf > 50) [0, 1].forEach((k) => s.box(95, sh - 40, 140, k ? 'blau' : 'akzent_orange', xi + 60 + k * 110, y0 + 10 + (sh - 40) / 2, TURM.z1 - W - 90 + dz));
    });

    // Umzug auf Ebene 0 (Platte): Ladestation, Totenkopf, Getränke
    ctx.update('ladestation', (o) => { o.position.x += -1135 - (-510); o.position.z += 1120 - 1900; });
    ctx.update('totenkopf', (o) => { o.position.x += -1135 - (-905); o.position.z += 1320 - 1650; });
    ctx.update('getraenke-ecke', (o) => { o.rotation.y = Math.PI / 2; o.position.set(-1135 - 1902.5, o.position.y, 1590 - 785); });

    // Deko oben (vom alten Wandregal)
    const d = teil(ctx, 'turm-deko', { name: 'Deko: Edelsteine, Gold, Silber, Laborglas, Mikroskop, Pflanzen', material: 'diverse' });
    const y1 = H + BOEDEN[1], y2 = H + BOEDEN[2], y3 = H + BOEDEN[3], xc = xi + b / 2;
    d.geo(new ctx.THREE.SphereGeometry(60, 20, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), 'geode_stein', xc, y1 + 56, 1120, [0, 0, -0.5]);
    for (let i = 0; i < 7; i++) d.zyl(7, 40 + (i % 3) * 12, 'amethyst', xc + Math.cos(i) * 22, y1 + 30, 1120 + Math.sin(i) * 22, [Math.sin(i) * 0.3, 0, 0.3], 9, 6);
    [[1260, 'smaragd'], [1360, 'rubin']].forEach(([z, m]) => { d.zyl(26, 36, 'stahl_schwarz', xc, y1 + 18, z); d.geo(new ctx.THREE.OctahedronGeometry(28, 0), m, xc, y1 + 64, z, [0.4, 0.6, 0]); });
    [[1480, 0, 'gold'], [1560, 0, 'gold'], [1520, 26, 'gold'], [1650, 0, 'silber']].forEach(([z, dy, m]) => { const k = d.zyl(40, 26, m, xc, y1 + 13 + dy, z, [0, Math.PI / 4, 0], 52, 4); k.scale.set(0.6, 1, 1.25); });
    for (let i = 0; i < 6; i++) d.zyl(15, 3, i % 2 ? 'gold' : 'silber', xc + 60, y1 + 1.5 + i * 3.2, 1720);
    d.zyl(50, 40, 'fluessig_gruen', xc, y2 + 20, 1110, null, 55); d.zyl(18, 100, 'glas', xc, y2 + 90, 1110, null, 50);
    d.kugel(45, 'glas', xc, y2 + 46, 1250); d.zyl(40, 30, 'fluessig_blau', xc, y2 + 28, 1250);
    [1380, 1410, 1440, 1470].forEach((z, i) => { d.zyl(9, 120, 'glas', xc, y2 + 60, z); d.zyl(8, 30 + i * 15, ['fluessig_gruen', 'rubin', 'fluessig_blau', 'amethyst'][i], xc, y2 + 5 + (30 + i * 15) / 2, z); });
    d.box(60, 6, 140, 'walnuss', xc, y2 + 3, 1425);
    d.box(90, 14, 110, 'stahl_schwarz', xc, y2 + 7, 1620); d.box(22, 130, 30, 'stahl_weiss', xc, y2 + 75, 1585); d.zyl(13, 90, 'stahl_weiss', xc, y2 + 130, 1605, [-0.5, 0, 0]);
    // oben: 2 Pflanzen
    [[1180, 'blatt_dunkel'], [1620, 'blatt_hell']].forEach(([z, m], j) => {
      d.zyl(55, 110, 'ton', xc, y3 + 55, z, null, 43); d.zyl(51, 4, 'erde', xc, y3 + 106, z);
      for (let i = 0; i < 9; i++) { const k = d.geo(new ctx.THREE.ConeGeometry(14, 200 - (i % 3) * 40, 4), i % 2 ? m : 'blatt_dunkel', xc + Math.cos(i * 2.1) * 18, y3 + 190 - (i % 3) * 20, z + Math.sin(i * 2.1) * 14, [Math.sin(i) * 0.2, i, Math.cos(i) * 0.2]); k.scale.set(1, 1, 0.25 + j * 0.5); }
    });

    ctx.dim('mass-turm-hoehe', { from: [TURM.x0 - 20, H + TURM.unten, TURM.z1], to: [TURM.x0 - 20, H + TURM.oben, TURM.z1], label: `${hoch} mm (${-TURM.unten} unter / ${TURM.oben} über der Platte)` });
    ctx.dim('mass-turm-tiefe', { from: [TURM.x0, H + TURM.oben + 20, TURM.z0], to: [TURM.x0, H + TURM.oben + 20, TURM.z1], label: '760 mm' });
    ctx.dim('mass-turm-breite', { from: [TURM.x0, H + TURM.oben + 20, TURM.z1 + 20], to: [TURM.x1, H + TURM.oben + 20, TURM.z1 + 20], label: '250 mm' });
    ctx.hinweis('Seiten-Turm: fährt mit der oberen Platte.', [xm, H + TURM.oben + 60, (TURM.z0 + TURM.z1) / 2], {
      masse: ['mass-turm-hoehe', 'mass-turm-tiefe', 'mass-turm-breite'], details: ['Hängt an 2 Stahlwinkeln unter der Platte, links außen.', 'Tiefste Kante im Sitzen 9 cm über dem Boden.', 'Deko vom alten Wandregal jetzt sichtbar + erreichbar.'],
    });
    ctx.hinweis('6 Schubladen (zu dir) – antippen.', [xm, H - 300, TURM.z1 + 40 + auf * 0.7], { details: SCHUB.map((n, i) => `${i + 1}: ${n}`) });
    ctx.hinweis('6 Boxen hinten – von der Tischseite rausnehmen.', [TURM.x1 + 20, H - 300, 1220], { details: BOXEN.map((n, i) => `Box ${i + 1}: ${n}`) });
    ctx.hinweis('Ebene 0 (bündig): Ladestation, Totenkopf, Getränke.', [TURM.x1 + 20, H + 300, 1400], { details: ['Vorher auf der Platte/dem Seitenteil – macht dort Platz.'] });
  },
};
