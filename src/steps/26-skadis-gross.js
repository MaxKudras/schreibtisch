// Schritt 26 – SKÅDIS größer: breiter + so lang wie möglich, Schlitz in der unteren Platte tiefer, Schränke hinten
// gekürzt; am Seitenteil Whiteboard + SKÅDIS breiter (Ausschnitt länger, Eck-Schrank schmaler).
// Spezifikation: docs/schritte/26-skadis-gross.md
import { SICHTBAR, PLATTE } from './04-platte-zarge.js';
import { baueUnterplatte, UNTERPLATTE } from './05-unterplatte-boxen.js';
import { SAEULEN_NEU } from './06-unterplatte-kuerzen.js';
import { OBEN as MUELL_OBEN, UNTEN as MUELL_UNTEN } from './12-muell.js';
import { korpus, schublade, FRONTEN } from './20-schraenke.js';
import { tastaturBild, whiteboardBild } from './_tasten.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const L = 600;                                   // Länge der Platten (max., sonst stoßen sie im Sitzen auf den Boden/Fuß)
const D = 5;
const SCHLITZ = 1150;                            // Schlitz hinten jetzt 15 cm (Z 1000…1150)
const SCHRANK_HINTEN = 1150;                     // Schränke beginnen erst hinter dem Schlitz
const HAUPT = [['skadis-links', -880, -50], ['skadis-rechts', 50, 880]];
const SEITE = { x0: -975, wb: [1510, 2010], sk: [2020, 2390] };
const AUSSCHNITT = { x: -850, z0: 1500, z1: 2400 };   // Seitenteil: Ausschnitt an der Außenkante

export const KONTUR_26 = [
  [-900, SCHLITZ], [-450, SCHLITZ], [-450, 1200], [450, 1200], [450, SCHLITZ], [1000, SCHLITZ], [1000, 1800],
  [-400, 1800], [-400, 2800], [-900, 2800], [-900, AUSSCHNITT.z1], [AUSSCHNITT.x, AUSSCHNITT.z1],
  [AUSSCHNITT.x, AUSSCHNITT.z0], [-900, AUSSCHNITT.z0],
];

export default {
  titel: 'SKÅDIS größer (voll sichtbar ab ~1,33 m)',
  kurz: 'Die Lochwände sind jetzt fast so breit wie der Tisch und so lang wie möglich; dafür mehr aus Platte und Schränken ausgeschnitten.',
  beschreibung: [
    'Hinten: 2 SKÅDIS je 83 × 60 cm (vorher 38 × 56) – Werkzeug, Werkzeugkoffer, Keyboards, Mäuse, Headsets, Schreibzeug.',
    'Dafür ist der Schlitz in der unteren Platte jetzt 15 cm tief (vorher 10) und beide Schränke hinten 15 cm kürzer.',
    'Seitenteil: Whiteboard 50 cm + SKÅDIS 37 cm breit (vorher 30 + 17), 60 cm lang. Ausschnitt an der Außenkante jetzt 90 cm lang, Eck-Schrank 10 cm schmaler.',
    'PLA-Trockenbox rückt 15 cm nach vorne (sonst stößt die Lochwand im Sitzen dagegen).',
    'Länger als 60 cm geht nicht: im Sitzen (75 cm) würde die Wand sonst auf dem Boden/Fuß aufsetzen.',
  ],
  offeneFragen: [
    'Wunsch „erst bei 1,50 m komplett sichtbar“ hieße 79 cm lang – stößt im Sitzen auf den Boden. Jetzt 60 cm → komplett sichtbar ab ca. 1,33 m (bei 1,50 m sicher). Alternative: zweiteilige Teleskop-Lochwand.',
    'Eck-Schrank dadurch nur noch 25 cm breit (Schubladen 24 cm).',
  ],
  ansicht: { parameter: { tischhoehe: 1500, schubladen: 0, auszuege: 0, drucker: 0 } },
  kamera: { position: [0.35, 1.3, 3.1], ziel: [-0.2, 0.95, 1.1] },

  build(ctx) {
    const { THREE } = ctx;
    const H = ctx.param('tischhoehe');
    const s = ctx.param('schubladen');
    const m = (g, id, geo, mat, x, y, z, rot) => {
      const k = new THREE.Mesh(geo, ctx.mat(mat)); k.position.set(x, y, z); if (rot) k.rotation.set(...rot);
      k.castShadow = k.receiveShadow = true; k.userData.partId = id; g.add(k); return k;
    };
    const lochplatte = (g, id, x0, x1, z, oben, quer) => {         // quer: Platte steht entlang Z (Seitenteil)
      const b = x1 - x0, unten = oben - L;
      if (quer) m(g, id, new THREE.BoxGeometry(D, L, b), 'kunststoff_weiss', z + D / 2, (oben + unten) / 2, (x0 + x1) / 2);
      else m(g, id, new THREE.BoxGeometry(b, L, D), 'kunststoff_weiss', (x0 + x1) / 2, (oben + unten) / 2, z + D / 2);
      const loch = quer ? new THREE.BoxGeometry(1, 15, 5) : new THREE.BoxGeometry(5, 15, 1);
      for (let y = unten + 30; y < oben - 20; y += 40) for (let a = x0 + 20; a < x1 - 10; a += 40) {
        if (quer) m(g, id, loch, 'kunststoff_schwarz', z + D + 0.5, y, a); else m(g, id, loch, 'kunststoff_schwarz', a, y, z + D + 0.5);
      }
    };

    // --- Untere Platte: Schlitz 15 cm, Ausschnitt Seitenteil länger
    ctx.replace('unterplatte', () => baueUnterplatte(ctx, KONTUR_26, 'Schlitz hinten 150 mm, Ausschnitt Seitenteil 900 mm, 2 Müll-Löcher', SAEULEN_NEU, [
      { x: MUELL_OBEN.x, z: MUELL_OBEN.z, r: 57 }, { x: MUELL_UNTEN.x, z: MUELL_UNTEN.z, r: MUELL_UNTEN.r },
    ]));
    // --- Schränke hinten kürzer, Eck-Schrank schmaler
    ctx.replace('schrank-links', () => korpus(ctx, 'schrank-links', 'Schrank links (schmaler, hinten gekürzt)', AUSSCHNITT.x, -600, 0, UNTERPLATTE.BOX_H, SCHRANK_HINTEN, 1800));
    ctx.replace('schrank-rechts', () => korpus(ctx, 'schrank-rechts', 'Schrank rechts (hinten gekürzt)', 450, 950, 0, UNTERPLATTE.BOX_H, SCHRANK_HINTEN, 1800, { zwischen: [757] }));
    FRONTEN.forEach(([y0, y1], i) => ctx.replace(`schublade-l${i + 1}`, () => schublade(ctx, `schublade-l${i + 1}`, `Schublade links ${i + 1}${i === 0 ? ' (Custom-Fächer)' : ''}`, AUSSCHNITT.x + 3, -603, y0, y1, 1800, 380, s * (i === 0 ? 1 : 0.6 + 0.1 * i), i === 0 ? 2 : 0)));
    // --- PLA-Trockenbox nach vorne
    ctx.replace('pla-trockenbox', () => {
      const g = new THREE.Group();
      const B = { x0: -590, x1: -230, y1: 250, z0: 1150, z1: 1390 };
      m(g, 'pla-trockenbox', new THREE.BoxGeometry(B.x1 - B.x0, B.y1, B.z1 - B.z0), 'glas', (B.x0 + B.x1) / 2, B.y1 / 2, (B.z0 + B.z1) / 2);
      ['pflanze', 'led_rgb', 'kunststoff_weiss', 'ton'].forEach((mat, i) => m(g, 'pla-trockenbox', new THREE.CylinderGeometry(100, 100, 70, 28), mat, B.x0 + 45 + i * 90, 120, (B.z0 + B.z1) / 2, [0, 0, Math.PI / 2]));
      return ctx.add('pla-trockenbox', g, { name: 'PLA-Trockenbox (4 Rollen)', masse: '360 × 250 × 240', material: 'glas' });
    });

    // --- SKÅDIS hinten
    const oben = H - SICHTBAR;
    for (const [id, x0, x1] of HAUPT) {
      ctx.replace(id, () => { const g = new THREE.Group(); lochplatte(g, id, x0, x1, 1000, oben); return ctx.add(id, g, { name: `SKÅDIS ${id.endsWith('links') ? 'links' : 'rechts'} (groß)`, masse: `${x1 - x0} × ${L} × ${D}`, material: 'kunststoff_weiss' }); });
    }
    ctx.replace('skadis-werkzeug', () => {
      const g = new THREE.Group(), id = 'skadis-werkzeug', z = 1000 + D;
      const B = (a, b, c) => new THREE.BoxGeometry(a, b, c), C = (r, h) => new THREE.CylinderGeometry(r, r, h, 12);
      const R = (a, b, c, r = 4) => new RoundedBoxGeometry(a, b, c, 2, r);
      const haken = (x, y, l = 40) => m(g, id, new THREE.CylinderGeometry(3, 3, l, 8), 'alu', x, y, z + l / 2, [Math.PI / 2, 0, 0]);   // SKÅDIS-Haken
      // links: Werkzeug – Hammer (Stiel + Kopf mit Klaue)
      haken(-820, oben - 70);
      m(g, id, C(13, 300), 'walnuss', -820, oben - 230, z + 30);
      m(g, id, R(120, 30, 30, 5), 'stahl_schwarz', -820, oben - 62, z + 30);
      m(g, id, B(30, 22, 26), 'alu', -775, oben - 62, z + 30);                                                     // Schlagfläche
      m(g, id, B(40, 12, 22), 'stahl_schwarz', -880, oben - 52, z + 30, [0, 0, 0.35]);                             // Klaue
      // Schraubendreher in Halteleiste – Korrektur 12.12.: 45 mm tiefer, Griffe stießen in den Träger
      m(g, id, R(200, 14, 40, 3), 'alu', -700, oben - 135, z + 20);
      ['rot', 'blau', 'akzent_orange', 'rot', 'blau', 'akzent_orange'].forEach((mat, i) => {
        const x = -780 + i * 32, l = 90 + (i % 3) * 30;
        m(g, id, C(12, 95), mat, x, oben - 135 + 55, z + 25);
        m(g, id, C(13, 12), 'kunststoff_schwarz', x, oben - 135 + 105, z + 25);
        m(g, id, new THREE.CylinderGeometry(3, 3, l, 8), 'alu', x, oben - 142 - l / 2, z + 25);
      });
      // Zange: zwei Griffe (rot), Gelenk, Backen
      haken(-590, oben - 80);
      m(g, id, B(16, 150, 14), 'rot', -603, oben - 190, z + 24, [0, 0, -0.1]);
      m(g, id, B(16, 150, 14), 'rot', -577, oben - 190, z + 24, [0, 0, 0.1]);
      m(g, id, C(9, 18), 'alu', -590, oben - 105, z + 24, [Math.PI / 2, 0, 0]);
      m(g, id, B(14, 55, 12), 'stahl_schwarz', -594, oben - 75, z + 24, [0, 0, 0.06]);
      m(g, id, B(14, 55, 12), 'stahl_schwarz', -586, oben - 75, z + 24, [0, 0, -0.06]);
      // Ablage + Werkzeugkoffer (mit Griff + Schnallen) – Korrektur 12.12.: 45 mm tiefer, Griff stieß in den Träger
      m(g, id, R(400, 14, 120, 3), 'alu', -400, unten(oben) - 45 + 160, z + 60);
      [-560, -240].forEach((x) => m(g, id, B(14, 60, 110), 'alu', x, unten(oben) - 45 + 130, z + 55));
      m(g, id, R(380, 150, 110, 10), 'rot', -400, unten(oben) - 45 + 242, z + 60);
      m(g, id, B(382, 6, 112), 'kunststoff_schwarz', -400, unten(oben) - 45 + 262, z + 60);
      [-520, -280].forEach((x) => m(g, id, R(26, 30, 6, 2), 'alu', x, unten(oben) - 45 + 262, z + 117));
      m(g, id, new THREE.TorusGeometry(50, 8, 10, 24, Math.PI), 'kunststoff_schwarz', -400, unten(oben) - 45 + 317, z + 60);
      // Schreibzeug: Becher mit Stiften + Notizblock mit Linien
      m(g, id, R(90, 14, 60, 3), 'alu', -200, oben - 200, z + 30);
      m(g, id, new THREE.CylinderGeometry(38, 38, 100, 20, 1, true), 'stahl_schwarz', -200, oben - 143, z + 45);
      ['blau', 'rot', 'kunststoff_schwarz', 'postit_gelb'].forEach((mat, i) => m(g, id, new THREE.CylinderGeometry(4.5, 4.5, 145, 8), mat, -218 + i * 12, oben - 115, z + 40 + (i % 2) * 10, [0, 0, (i - 1.5) * 0.08]));
      haken(-150, unten(oben) + 255, 25);
      m(g, id, B(150, 210, 12), 'postit_gelb', -150, unten(oben) + 140, z + 12);
      m(g, id, B(150, 12, 14), 'kunststoff_schwarz', -150, unten(oben) + 244, z + 12);
      for (let i = 0; i < 8; i++) m(g, id, B(120, 1.5, 1), 'blau', -150, unten(oben) + 210 - i * 22, z + 18.6);
      // rechts: IT – 2 Keyboards (Draufsicht als Bild), Mäuse, Headsets, Kabelbox
      [0, 1].forEach((i) => {
        haken(220, oben - 52 - i * 160, 30); haken(440, oben - 52 - i * 160, 30);
        m(g, id, R(440, 130, 25, 4), i ? 'kunststoff_schwarz' : 'alu', 330, oben - 120 - i * 160, z + 22);
        const bild = new THREE.Mesh(new THREE.PlaneGeometry(430, 122), tastaturBild(i === 0));
        bild.position.set(330, oben - 120 - i * 160, z + 35); bild.userData.partId = id; g.add(bild);
      });
      [[200, 'kunststoff_schwarz'], [300, 'kunststoff_weiss']].forEach(([x, mat]) => {
        haken(x, unten(oben) + 232, 25);
        const k = m(g, id, new THREE.SphereGeometry(32, 20, 14), mat, x, unten(oben) + 160, z + 28); k.scale.set(1, 1.8, 0.6);
        m(g, id, C(5, 6), 'tastenkappe_grau', x, unten(oben) + 200, z + 46, [0, 0, Math.PI / 2]);
      });
      [650, 790].forEach((x, i) => {
        haken(x, oben - 60, 45);
        m(g, id, new THREE.TorusGeometry(80, 12, 10, 28, Math.PI), 'kunststoff_schwarz', x, oben - 145, z + 45);
        m(g, id, new THREE.TorusGeometry(72, 6, 8, 28, Math.PI), 'filz_grau', x, oben - 145, z + 45);
        [-1, 1].forEach((sx) => {
          m(g, id, C(44, 26), 'kunststoff_schwarz', x + sx * 76, oben - 215, z + 45, [0, 0, Math.PI / 2]);
          m(g, id, C(38, 12), 'filz_grau', x + sx * 59, oben - 215, z + 45, [0, 0, Math.PI / 2]);
          m(g, id, C(20, 2), i ? 'led_gaming' : 'led_rgb', x + sx * 90, oben - 215, z + 45, [0, 0, Math.PI / 2]);
        });
      });
      m(g, id, R(160, 60, 60, 6), 'alu', 720, unten(oben) + 120, z + 35);
      haken(720, unten(oben) + 230, 40);
      m(g, id, new THREE.TorusGeometry(45, 5, 8, 24), 'kunststoff_schwarz', 720, unten(oben) + 190, z + 38);
      m(g, id, new THREE.TorusGeometry(38, 5, 8, 24), 'kunststoff_schwarz', 720, unten(oben) + 192, z + 44);
      return ctx.add(id, g, { name: 'Werkzeug, Koffer, Keyboards, Mäuse, Headsets, Schreibzeug', material: 'diverse' });
      function unten(o) { return o - L; }
    });

    // --- Seitenteil: Whiteboard + SKÅDIS breiter
    const so = H - PLATTE - 60, su = so - L, sm = (so + su) / 2, xv = SEITE.x0 + D;
    ctx.replace('whiteboard-seite', () => {
      const g = new THREE.Group(), id = 'whiteboard-seite', [a, b] = SEITE.wb;
      m(g, id, new THREE.BoxGeometry(D, L, b - a), 'kunststoff_weiss', SEITE.x0 + D / 2, sm, (a + b) / 2);
      [a - 3, b + 3].forEach((z) => m(g, id, new THREE.BoxGeometry(D + 2, L + 10, 6), 'alu', SEITE.x0 + D / 2, sm, z));
      const bild = new THREE.Mesh(new THREE.PlaneGeometry(b - a - 4, L - 6), whiteboardBild());
      bild.rotation.y = Math.PI / 2; bild.position.set(xv + 0.6, sm, (a + b) / 2); bild.userData.partId = id; g.add(bild);
      m(g, id, new THREE.BoxGeometry(30, 12, b - a - 60), 'alu', xv + 15, su + 20, (a + b) / 2);        // Stiftablage
      return ctx.add(id, g, { name: 'Magnetisches Whiteboard (groß)', masse: `${b - a} × ${L} × ${D}`, material: 'kunststoff_weiss' });
    });
    ctx.replace('skadis-seite', () => { const g = new THREE.Group(); lochplatte(g, 'skadis-seite', SEITE.sk[0], SEITE.sk[1], SEITE.x0, so, true); return ctx.add('skadis-seite', g, { name: 'SKÅDIS Künstlerecke (breiter)', masse: `${SEITE.sk[1] - SEITE.sk[0]} × ${L} × ${D}`, material: 'kunststoff_weiss' }); });
    ctx.replace('kuenstler-zubehoer', () => {
      const g = new THREE.Group(), id = 'kuenstler-zubehoer';
      m(g, id, new THREE.BoxGeometry(50, 10, 440), 'alu', xv + 25, su + 60, 1760);
      ['led_rgb', 'kunststoff_schwarz', 'pflanze', 'led_warm', 'ton', 'gold'].forEach((mat, i) => m(g, id, new THREE.CylinderGeometry(8, 8, 120, 10), mat, xv + 20, su + 75, 1580 + i * 50, [Math.PI / 2, 0, 0]));
      [[1560, 'gold'], [1820, 'led_rgb'], [1950, 'pflanze']].forEach(([z, mat]) => m(g, id, new THREE.CylinderGeometry(12, 12, 8, 14), mat, xv + 4, so - 60, z, [0, 0, Math.PI / 2]));
      [2120, 2280].forEach((z, j) => {
        m(g, id, new THREE.CylinderGeometry(40, 35, 110, 16), 'ton', xv + 50, so - 260 - j * 150, z);
        [-20, 0, 20].forEach((dz, i) => {
          const y = so - 170 - j * 150 + i * 10, rx = dz / 200;
          m(g, id, new THREE.CylinderGeometry(4, 3, 200, 8), i === 1 ? 'rot' : 'walnuss', xv + 50, y, z + dz, [rx, 0, 0]);
          m(g, id, new THREE.CylinderGeometry(4.6, 4.2, 28, 8), 'alu', xv + 50, y + 110, z + dz + rx * 110, [rx, 0, 0]);           // Zwinge
          m(g, id, new THREE.ConeGeometry(5, 26, 8), j ? 'kunststoff_schwarz' : 'snack', xv + 50, y + 136, z + dz + rx * 136, [rx, 0, 0]); // Haare
        });
      });
      m(g, id, new THREE.BoxGeometry(70, 200, 300), 'kunststoff_schwarz', xv + 40, su + 160, 2200);   // Farbkasten
      return ctx.add(id, g, { name: 'Stifte, Magnete, Pinsel, Farbkasten', material: 'diverse' });
    });

    // --- Maße + Markierungen
    const Y = UNTERPLATTE.OBERKANTE;
    ctx.dim('mass-skadis-gross-breite', { from: [50, oben + 15, 1000], to: [880, oben + 15, 1000], label: '830 mm' });
    ctx.dim('mass-skadis-gross-hoehe', { from: [910, oben - L, 1000], to: [910, oben, 1000], label: `${L} mm` });
    ctx.dim('mass-skadis-frei', { from: [930, Y, 1000], to: [930, oben - L, 1000], label: `${Math.max(0, oben - L - Y)} mm über der unteren Platte` });
    ctx.dim('mass-schlitz-150', { from: [700, Y + 8, 1000], to: [700, Y + 8, SCHLITZ], label: '150 mm Schlitz' });
    ctx.dim('mass-seite-wb', { from: [xv + 10, so + 10, SEITE.wb[0]], to: [xv + 10, so + 10, SEITE.wb[1]], label: '500 mm' });
    ctx.dim('mass-seite-sk', { from: [xv + 10, so + 10, SEITE.sk[0]], to: [xv + 10, so + 10, SEITE.sk[1]], label: '370 mm' });
    ctx.dim('mass-ausschnitt-900', { from: [-1000, Y + 8, AUSSCHNITT.z0], to: [-1000, Y + 8, AUSSCHNITT.z1], label: 'Ausschnitt 900 mm' });
    ctx.hinweis('SKÅDIS hinten: 2 × 83 × 60 cm.', [-450, oben - 300, 1060], { masse: ['mass-skadis-gross-breite', 'mass-skadis-gross-hoehe', 'mass-skadis-frei'], details: ['Komplett über der unteren Platte ab ca. 1,33 m Tischhöhe (bei 1,50 m: 17 cm Luft).', 'Länger geht nicht: im Sitzen würde die Wand auf dem Boden aufsetzen.', 'Links Werkzeug + Werkzeugkoffer, Mitte Schreibzeug, rechts Keyboards, Mäuse, Headsets.'] });
    ctx.hinweis('Schlitz hinten 15 cm, Schränke hinten 15 cm kürzer.', [700, Y, 1075], { masse: ['mass-schlitz-150'], details: ['Platz für Dinge, die bis 14 cm von der Lochwand abstehen.', 'PLA-Trockenbox dafür 15 cm nach vorne.'] });
    ctx.hinweis('Seitenteil: Whiteboard 50 cm + SKÅDIS 37 cm.', [xv + 20, sm, 1950], { masse: ['mass-seite-wb', 'mass-seite-sk', 'mass-ausschnitt-900'], details: ['Ausschnitt an der Außenkante jetzt Z 1500…2400 (90 cm).', 'Eck-Schrank dafür 10 cm schmaler (X −850…−600).'] });
  },
};
