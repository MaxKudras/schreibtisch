// Schritt 51 (Aufgabe 48) – Mehr Pflanzen und Deko: große Bodenpflanze, Hängepflanze, Mooswand, Lavalampe.
// Spezifikation: docs/schritte/51-pflanzen-deko.md
import { BOEDEN } from './17-regal.js';
import { teil } from './_teile.js';

export default {
  titel: 'Pflanzen und Deko',
  kurz: 'Große Strelitzie neben dem Tisch, Efeutute hängt vom Regal, Mooswand-Bild und eine Lavalampe am Seitenteil.',
  beschreibung: [
    'Strelitzie (≈ 1,6 m) im Betontopf rechts neben dem Tisch.',
    'Efeutute im Hängetopf unter dem linken Regalende – Ranken fallen hinter der Platte herunter.',
    'Mooswand-Bild (60 × 50 cm, Islandmoos, keine Pflege) an der Wand rechts.',
    'Lavalampe hinten am Seitenteil (neben der Tischpflanze), warmes Glühen.',
  ],
  offeneFragen: ['Pflanzenarten und Plätze angenommen – hast du Lieblingspflanzen? Echte oder künstliche?'],
  ansicht: { parameter: { tischhoehe: 1100, laufband: 0 } },
  kamera: { position: [0.3, 2.0, 4.6], ziel: [0.2, 1.2, 1.2] },

  build(ctx) {
    const { THREE } = ctx;
    const H = ctx.param('tischhoehe');
    const blatt = (t, x, y, z, l, b, ry, neig, mat) => {   // Blatt als flache Ellipse, ry = Richtung, neig = Neigung nach unten
      const k = t.kugel(1, mat, x, y, z, [b, 2, l]);
      k.rotation.set(neig, ry, 0, 'YXZ');
      k.position.x += Math.sin(ry) * l * Math.cos(neig); k.position.z += Math.cos(ry) * l * Math.cos(neig); k.position.y -= Math.sin(neig) * l;
      return k;
    };

    // --- Strelitzie rechts neben dem Tisch
    const s = teil(ctx, 'pflanze-boden', { name: 'Strelitzie (Bodenpflanze)', masse: 'Topf Ø 340, Höhe ≈ 1600', material: 'Beton + Pflanze' });
    const P = { x: 1500, z: 1250 };
    s.zyl(170, 380, 'keramik', P.x, 190, P.z, null, 140, 32);
    s.zyl(160, 8, 'erde', P.x, 372, P.z);
    for (let i = 0; i < 9; i++) {
      const a = i * 2.4, h = 700 + (i % 4) * 180, neig = 0.25 + (i % 3) * 0.12;
      const top = [P.x + Math.sin(a) * 90, 380 + h, P.z + Math.cos(a) * 90];
      s.kabel([P.x + Math.sin(a) * 20, 380, P.z + Math.cos(a) * 20], top, 7, 'blatt_dunkel');
      blatt(s, top[0], top[1], top[2], 230, 70, a, -0.9 + neig, i % 2 ? 'blatt_dunkel' : 'blatt_hell');
    }

    // --- Efeutute hängt unter dem linken Regalende
    const e = teil(ctx, 'pflanze-haengend', { name: 'Efeutute (Hängepflanze)', masse: 'Topf Ø 140, Ranken bis 70 cm', material: 'Pflanze' });
    const E = { x: -900, y: H + BOEDEN[0] - 160, z: 880 };
    [-1, 1].forEach((a) => [-1, 1].forEach((b) => e.kabel([E.x + a * 55, E.y + 70, E.z + b * 55], [E.x, H + BOEDEN[0] - 9, E.z], 1, 'stahl_schwarz')));
    e.zyl(70, 90, 'kunststoff_weiss', E.x, E.y + 25, E.z, null, 55, 24);
    for (let r = 0; r < 7; r++) {
      const a = r * 0.9, x = E.x + Math.cos(a) * 60, z = E.z + Math.sin(a) * 50, laenge = 300 + (r % 3) * 180;
      e.kabel([x, E.y + 50, z], [x + Math.cos(a) * 40, E.y - laenge, z + Math.sin(a) * 30], 2.5, 'blatt_dunkel');
      for (let k = 0; k < laenge; k += 70) blatt(e, x + Math.cos(a) * 40 * (k / laenge), E.y + 40 - k, z + Math.sin(a) * 30 * (k / laenge), 32, 22, a + k * 0.02, 0.7, k % 140 ? 'blatt_hell' : 'blatt_dunkel');
    }

    // --- Mooswand-Bild an der Wand rechts
    const m = teil(ctx, 'mooswand', { name: 'Mooswand-Bild (Islandmoos)', masse: '600 × 500 mm', material: 'Moos + Walnuss' });
    const M = { x: 1450, y: 1650 };
    m.box(600, 500, 40, 'walnuss', M.x, M.y, 32);
    for (let i = 0; i < 70; i++) {
      const x = M.x - 260 + ((i * 37) % 520), y = M.y - 210 + ((i * 53) % 420);
      m.kugel(24 + (i % 5) * 6, i % 7 ? 'moos' : 'blatt_hell', x, y, 50, [1, 1, 0.45]);
    }

    // --- Lavalampe hinten am Seitenteil
    const l = teil(ctx, 'lavalampe', { name: 'Lavalampe', masse: 'Ø 110 × 420 mm', material: 'Glas + Wachs' });
    const L = { x: -490, z: 2650 };
    l.zyl(52, 120, 'alu', L.x, H + 60, L.z, null, 40, 32);
    l.zyl(48, 230, 'fluessig_blau', L.x, H + 235, L.z, null, 38, 32);
    l.zyl(22, 60, 'alu', L.x, H + 380, L.z, null, 40, 32);
    [[0, 150, 26], [12, 230, 18], [-10, 290, 14], [6, 190, 10]].forEach(([dx, dy, r]) => l.kugel(r, 'lava', L.x + dx, H + dy, L.z, [1, 1.3, 1]));
    ctx.glow(l.g, [L.x, H + 230, L.z], 420, 0xff5a2a, 0.35).userData.anim = { pulsieren: { hz: 0.15, min: 0.6 } };

    ctx.dim('mass-strelitzie', { from: [P.x + 300, 0, P.z], to: [P.x + 300, 1600, P.z], label: '≈ 1,6 m' });
    ctx.hinweis('Strelitzie neben dem Tisch.', [P.x, 1750, P.z], { masse: ['mass-strelitzie'], details: ['Topf Ø 34 cm, rechts neben dem Tisch.'] });
    ctx.hinweis('Efeutute hängt unter dem Regal.', [E.x, E.y + 120, E.z + 80], { details: ['Hängetopf am linken Regalende, Ranken hinter der Platte.'] });
    ctx.hinweis('Mooswand-Bild (keine Pflege nötig).', [M.x, M.y + 300, 60], { details: ['60 × 50 cm, Wand rechts.'] });
    ctx.hinweis('Lavalampe am Seitenteil.', [L.x, H + 450, L.z], { details: ['Hinten am Seitenteil, neben der Tischpflanze.'] });
  },
};
