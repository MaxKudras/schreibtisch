// Schritt 17 (Aufgabe 12) – Stäbe auf der festen Leiste mit Wandregal (4 Böden) + Deko + Pflanze.
// Spezifikation: docs/schritte/17-regal.md
const STAEBE = [-900, -450, 450, 900];
export const BOEDEN = [170, 430, 690, 950];   // Korrektur 11.12.: 4 Böden, Abstand 26 statt 30 cm
const ST = { z: 1025, r: 10, h: 1000 };
const BODEN = { x0: -950, x1: 950, z0: 780, z1: 1000, d: 18 };

export default {
  titel: 'Regal + Pflanzen',
  kurz: 'Stäbe auf der festen Leiste tragen ein Wandregal mit 4 Böden für Edelsteine, Edelmetalle, Wissenschaft und Pflanzen.',
  beschreibung: [
    'Auf der festen 5-cm-Leiste stehen 4 Stäbe; an ihnen hängt ein Regal mit 4 Böden (Abstand 26 cm), das nach hinten zur Wand ragt.',
    'Darauf: Edelsteine, Gold- und Silberbarren, Laborglas, Pflanzen; unterster (neuer) Boden: Fachbücher + Schachteln.',
    'Eine Pflanze steht zusätzlich auf dem festen Stück hinten im Seitenteil.',
    'Das Regal fährt mit der Platte mit. Die Kabelklappe öffnet deshalb nur noch bis senkrecht (90°).',
  ],
  offeneFragen: [
    'Wie die Monitore stößt das Regal über ca. 150 cm Tischhöhe an die Decke.',
    'Breite 1,9 m, Tiefe 22 cm angenommen. 11.12.: 4 Böden, Abstand 26 cm (vorher 3 × 30 cm). Inhalt des neuen Bodens (Bücher) angenommen.',
  ],
  ansicht: { parameter: { tischhoehe: 750 } },
  kamera: { position: [2.3, 2.2, 3.3], ziel: [0, 1.3, 1.0] },

  build(ctx) {
    const { THREE } = ctx;
    const H = ctx.param('tischhoehe');
    const add = (g, geo, mat, x, y, z, rot) => {
      const m = new THREE.Mesh(geo, ctx.mat(mat)); m.position.set(x, y, z); if (rot) m.rotation.set(...rot);
      m.castShadow = m.receiveShadow = true; m.userData.partId = g.userData.partId; g.add(m); return m;
    };
    const gruppe = (id, meta) => { const g = ctx.group(id, meta); g.userData.partId = id; return g; };

    const staebe = gruppe('regal-staebe', { name: 'Regalstäbe (auf der festen Leiste)', masse: 'Ø 20 × 1000, 4 Stück', material: 'stahl_schwarz' });
    STAEBE.forEach((x) => add(staebe, new THREE.CylinderGeometry(ST.r, ST.r, ST.h, 16), 'stahl_schwarz', x, H + ST.h / 2, ST.z));

    const regal = gruppe('regal', { name: 'Wandregal (4 Böden)', masse: '1900 × 220, Böden 18', material: 'walnuss' });
    BOEDEN.forEach((y) => {
      add(regal, new THREE.BoxGeometry(BODEN.x1 - BODEN.x0, BODEN.d, BODEN.z1 - BODEN.z0), 'walnuss', 0, H + y, (BODEN.z0 + BODEN.z1) / 2);
      STAEBE.forEach((x) => add(regal, new THREE.BoxGeometry(30, 30, 50), 'stahl_schwarz', x, H + y - 20, 1005)); // Halter
    });

    const deko = gruppe('regal-deko', { name: 'Deko: Edelsteine, Edelmetalle, Wissenschaft, Pflanzen', material: 'diverse' });
    const auf = (i) => H + BOEDEN[i] + BODEN.d / 2;
    const zm = 890;
    const topf = (g, x, y, z, r, h) => {                      // Topf mit Rand + Erde
      add(g, new THREE.CylinderGeometry(r, r * 0.78, h, 24), 'ton', x, y + h / 2, z);
      add(g, new THREE.CylinderGeometry(r + 5, r + 5, 12, 24), 'ton', x, y + h - 6, z);
      add(g, new THREE.CylinderGeometry(r - 4, r - 4, 4, 20), 'erde', x, y + h - 8, z);
      return y + h - 8;
    };
    const blatt = (g, x, y, z, l, b, ry, rx, mat) => {        // flaches, spitzes Blatt
      const k = add(g, new THREE.SphereGeometry(1, 10, 6), mat, x, y, z, [rx, ry, 0]);
      k.scale.set(b, 1.2, l); k.position.x += Math.sin(ry) * l * Math.cos(rx); k.position.z += Math.cos(ry) * l * Math.cos(rx); k.position.y -= Math.sin(rx) * l;
    };
    // Boden 1: Amethyst-Druse, Edelsteine auf Sockeln, Gold- und Silberbarren, Münzen
    add(deko, new THREE.SphereGeometry(70, 20, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), 'geode_stein', -800, auf(1) + 66, zm, [0.35, 0, 0]);   // Druse (offen, Kristalle innen)
    for (let i = 0; i < 9; i++) {
      const a = i * 0.7, r = 15 + (i % 3) * 14, l = 40 + (i % 4) * 14;
      const k = add(deko, new THREE.CylinderGeometry(7, 9, l, 6), 'amethyst', -800 + Math.cos(a) * r * 0.8, auf(1) + 30 + l * 0.35, zm + Math.sin(a) * r * 0.5, [0.35 + Math.sin(a) * 0.3, 0, Math.cos(a) * 0.35]);
      const spitze = new THREE.Mesh(new THREE.ConeGeometry(7, 12, 6), ctx.mat('amethyst')); spitze.position.y = l / 2 + 6; spitze.userData.partId = 'regal-deko'; k.add(spitze);
    }
    [[-640, 'smaragd', new THREE.OctahedronGeometry(34, 0)], [-520, 'rubin', new THREE.IcosahedronGeometry(30, 0)]].forEach(([x, mat, geo]) => {
      add(deko, new THREE.CylinderGeometry(30, 36, 40, 24), 'stahl_schwarz', x, auf(1) + 20, zm);
      add(deko, geo, mat, x, auf(1) + 40 + 34, zm, [0.4, 0.6, 0]);
    });
    const barren = new THREE.CylinderGeometry(40, 52, 26, 4, 1);
    [[560, 0, 'gold'], [670, 0, 'gold'], [615, 26, 'gold'], [780, 0, 'silber']].forEach(([x, dy, mat]) => {
      const k = add(deko, barren, mat, x, auf(1) + 13 + dy, zm, [0, Math.PI / 4, 0]); k.scale.set(1.25, 1, 0.6);
    });
    for (let i = 0; i < 8; i++) add(deko, new THREE.CylinderGeometry(16, 16, 3, 24), i % 2 ? 'gold' : 'silber', 470, auf(1) + 1.5 + i * 3.2, zm + 40);
    // Boden 2: Erlenmeyer + Rundkolben mit leuchtender Flüssigkeit, Reagenzgläser, Mikroskop, Pflanze
    const erlen = [[0, 0.1], [55, 0], [55, 10], [18, 120], [18, 150], [22, 152]].map(([r, y]) => new THREE.Vector2(r || 0.1, y));
    add(deko, new THREE.LatheGeometry(erlen, 28), 'glas', -720, auf(2), zm);
    add(deko, new THREE.CylinderGeometry(50, 54, 40, 28), 'fluessig_gruen', -720, auf(2) + 24, zm);
    add(deko, new THREE.SphereGeometry(48, 24, 16), 'glas', -590, auf(2) + 50, zm);
    add(deko, new THREE.SphereGeometry(42, 24, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), 'fluessig_blau', -590, auf(2) + 48, zm);
    add(deko, new THREE.CylinderGeometry(12, 12, 80, 14, 1, true), 'glas', -590, auf(2) + 130, zm);
    add(deko, new THREE.BoxGeometry(150, 10, 50), 'walnuss', -450, auf(2) + 60, zm); add(deko, new THREE.BoxGeometry(150, 10, 50), 'walnuss', -450, auf(2) + 5, zm);
    [-500, -470, -440, -410].forEach((x, i) => {
      add(deko, new THREE.CylinderGeometry(9, 9, 120, 12, 1, true), 'glas', x, auf(2) + 60, zm);
      add(deko, new THREE.CylinderGeometry(8, 8, 30 + i * 12, 12), ['fluessig_gruen', 'rubin', 'fluessig_blau', 'amethyst'][i], x, auf(2) + 5 + (30 + i * 12) / 2, zm);
    });
    // Mikroskop
    add(deko, new THREE.BoxGeometry(90, 14, 110), 'stahl_schwarz', 520, auf(2) + 7, zm);
    add(deko, new THREE.BoxGeometry(22, 150, 30), 'stahl_weiss', 520, auf(2) + 80, zm - 35, [0.15, 0, 0]);
    add(deko, new THREE.CylinderGeometry(14, 14, 110, 16), 'stahl_weiss', 520, auf(2) + 150, zm - 5, [-0.5, 0, 0]);
    add(deko, new THREE.CylinderGeometry(9, 9, 40, 12), 'stahl_schwarz', 520, auf(2) + 205, zm - 30, [-0.5, 0, 0]);
    add(deko, new THREE.BoxGeometry(70, 6, 60), 'stahl_schwarz', 520, auf(2) + 75, zm + 5);
    // Pflanze (Busch)
    const yb = topf(deko, 720, auf(2), zm, 55, 100);
    for (let i = 0; i < 16; i++) blatt(deko, 720, yb + 20 + (i % 4) * 12, zm, 55 + (i % 3) * 10, 18, i * 2.4, -0.45 - (i % 3) * 0.2, i % 2 ? 'blatt_hell' : 'blatt_dunkel');
    // Boden 3: Bogenhanf (Blätter senkrecht), Efeutute (rankt über die Kante), Kaktus
    let y3 = topf(deko, -600, auf(3), zm, 45, 90);
    for (let i = 0; i < 9; i++) { const k = add(deko, new THREE.ConeGeometry(14, 220 - (i % 3) * 40, 4), i % 2 ? 'blatt_dunkel' : 'blatt_hell', -600 + Math.cos(i * 2.1) * 18, y3 + 100 - (i % 3) * 20, zm + Math.sin(i * 2.1) * 14, [Math.sin(i) * 0.12, i, Math.cos(i) * 0.12]); k.scale.set(1, 1, 0.25); }
    y3 = topf(deko, 0, auf(3), zm, 50, 80);
    for (let i = 0; i < 26; i++) {
      // Korrektur 12.12.: Ranke erst nach vorne über die Kante, dann runter (vorher hing sie durch den Boden) – rechts neben der Monitor-Stange
      const t = i / 25, x = 95 + Math.sin(i * 1.3) * 30 * (1 - t * 0.3), z = zm + 40 + Math.min(1, t * 4) * (1030 - zm - 40), y = y3 + 20 - t * 230;
      const k = add(deko, new THREE.SphereGeometry(16, 8, 6), i % 3 ? 'blatt_hell' : 'blatt_dunkel', t < 0.25 ? x * t * 4 : x, Math.max(auf(2) + 120, y), z, [0, i * 0.5, 0]); k.scale.set(1, 0.35, 1.4);
    }
    y3 = topf(deko, 600, auf(3), zm, 45, 80);
    add(deko, new THREE.CapsuleGeometry(28, 120, 6, 12), 'blatt_dunkel', 600, y3 + 85, zm);
    add(deko, new THREE.CapsuleGeometry(16, 50, 6, 10), 'blatt_dunkel', 640, y3 + 110, zm, [0, 0, -0.9]);
    add(deko, new THREE.SphereGeometry(10, 10, 8), 'rubin', 600, y3 + 172, zm);
    // Neuer unterster Boden (Korrektur 11.12.): Fachbücher, Laborjournale, Schachteln
    const buecher = ['rot', 'blau', 'stahl_schwarz', 'akzent_orange', 'pflanze', 'blau', 'papier', 'rot', 'stahl_schwarz', 'gold', 'blau', 'ton'];
    buecher.forEach((mat, i) => {
      const hb = 190 + (i * 37) % 50, db = 22 + (i * 13) % 18;
      add(deko, new THREE.BoxGeometry(db, hb, 150 + (i % 3) * 12), mat, -260 + i * 34, auf(0) + hb / 2, zm - 10, [0, 0, i === 11 ? -0.25 : 0]);
    });
    add(deko, new THREE.BoxGeometry(60, 150, 140), 'walnuss', 175, auf(0) + 75, zm);                // Buchstütze
    [[380, 'kunststoff_weiss'], [520, 'lack_schwarz']].forEach(([x, mat]) => add(deko, new THREE.BoxGeometry(120, 110, 170), mat, x, auf(0) + 55, zm));
    // Regal-Beleuchtung: kleine Spots unter jedem Boden beleuchten die Sammlung darunter
    BOEDEN.slice(1).forEach((yy) => [-650, 0, 650].forEach((x) => {
      add(deko, new THREE.CylinderGeometry(14, 14, 4, 16), 'led_warm', x, H + yy - BODEN.d / 2 - 2, zm);
      ctx.glow(deko, [x, H + yy - BODEN.d / 2 - 8, zm], 110, 0xffd9a0, 0.5);
      ctx.lichtkegel(deko, [x, H + yy - BODEN.d / 2 - 6, zm], [x, H + yy - 260 + BODEN.d, zm], 120, 0xffd9a0, 0.5);
    }));

    const pfl = gruppe('pflanze-tisch', { name: 'Pflanze auf dem Seitenteil', material: 'ton + pflanze' });
    const yp = topf(pfl, -700, H, 2650, 90, 180);
    for (let i = 0; i < 11; i++) {                            // Monstera: große Blätter an Stielen
      const a = i * 2.3, l = 200 + (i % 3) * 50, st = 0.5 + (i % 4) * 0.15;
      const x = -700 + Math.sin(a) * l * 0.55, z = 2650 + Math.cos(a) * l * 0.45, y = yp + l * 0.9 - (i % 2) * 40;
      add(pfl, new THREE.CylinderGeometry(4, 5, l, 6), 'blatt_dunkel', (x - 700) / 2, (y + yp) / 2, (z + 2650) / 2, [Math.cos(a) * st, 0, -Math.sin(a) * st]);
      const k = add(pfl, new THREE.CircleGeometry(85 - (i % 3) * 12, 18, 0, Math.PI * 1.85), i % 2 ? 'blatt_dunkel' : 'blatt_hell', x, y, z, [-1.2 + (i % 3) * 0.2, a, 0]);
      k.scale.set(0.8, 1, 1);
    }
    ctx.dim('mass-regal-hoehe', { from: [980, H, 1000], to: [980, H + ST.h, 1000], label: '1000 mm Stäbe' });
    ctx.dim('mass-regal-tiefe', { from: [960, H + BOEDEN[2] + 30, BODEN.z0], to: [960, H + BOEDEN[2] + 30, BODEN.z1], label: '220 tief' });
    ctx.hinweis('4 Stäbe auf der festen 5-cm-Leiste.', [450, H + 150, ST.z], { masse: ['mass-regal-hoehe'], details: ['Ø 20 mm, X ±450 / ±900.', 'Kabelklappe öffnet deshalb nur bis 90°.'] });
    ctx.hinweis('Wandregal mit 4 Böden – Abstand 26 cm, ragt nach hinten zur Wand.', [-200, H + BOEDEN[1], 800], { masse: ['mass-regal-tiefe', 'mass-regal-abstand'], details: ['1900 × 220 mm, auf H+170 / H+430 / H+690 / H+950.', 'Korrektur 11.12.: Abstand 26 statt 30 cm, ein Boden mehr (unten: Fachbücher).', 'Stößt über ~150 cm Tischhöhe an die Decke.'] });
    ctx.dim('mass-regal-abstand', { from: [940, H + BOEDEN[1], 790], to: [940, H + BOEDEN[2], 790], label: '260 mm' });
    ctx.hinweis('Edelsteine, Gold, Silber, Laborglas, Pflanzen.', [600, auf(1) + 60, zm], { details: ['Platzhalter-Deko.'] });
    ctx.hinweis('Pflanze auf dem Seitenteil.', [-700, H + 500, 2650], { details: ['Hinteres festes Stück, X −700, Z 2650.'] });
  },
};
