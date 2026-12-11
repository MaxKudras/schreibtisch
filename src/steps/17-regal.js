// Schritt 17 (Aufgabe 12) – Stäbe auf der festen Leiste mit Wandregal (3 Böden) + Deko + Pflanze.
// Spezifikation: docs/schritte/17-regal.md
const STAEBE = [-900, -450, 450, 900];
const BOEDEN = [350, 650, 950];
const ST = { z: 1025, r: 10, h: 1000 };
const BODEN = { x0: -950, x1: 950, z0: 780, z1: 1000, d: 18 };

export default {
  titel: 'Regal + Pflanzen',
  kurz: 'Stäbe auf der festen Leiste tragen ein Wandregal mit 3 Böden für Edelsteine, Edelmetalle, Wissenschaft und Pflanzen.',
  beschreibung: [
    'Auf der festen 5-cm-Leiste stehen 4 Stäbe; an ihnen hängt ein Regal mit 3 Böden, das nach hinten zur Wand ragt.',
    'Darauf: Edelsteine, Gold- und Silberbarren, Laborglas, Pflanzen.',
    'Eine Pflanze steht zusätzlich auf dem festen Stück hinten im Seitenteil.',
    'Das Regal fährt mit der Platte mit. Die Kabelklappe öffnet deshalb nur noch bis senkrecht (90°).',
  ],
  offeneFragen: [
    'Wie die Monitore stößt das Regal über ca. 150 cm Tischhöhe an die Decke.',
    'Breite 1,9 m, Tiefe 22 cm, 3 Böden angenommen.',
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

    const regal = gruppe('regal', { name: 'Wandregal (3 Böden)', masse: '1900 × 220, Böden 18', material: 'walnuss' });
    BOEDEN.forEach((y) => {
      add(regal, new THREE.BoxGeometry(BODEN.x1 - BODEN.x0, BODEN.d, BODEN.z1 - BODEN.z0), 'walnuss', 0, H + y, (BODEN.z0 + BODEN.z1) / 2);
      STAEBE.forEach((x) => add(regal, new THREE.BoxGeometry(30, 30, 50), 'stahl_schwarz', x, H + y - 20, 1005)); // Halter
    });

    const deko = gruppe('regal-deko', { name: 'Deko: Edelsteine, Edelmetalle, Wissenschaft, Pflanzen', material: 'diverse' });
    const auf = (i) => H + BOEDEN[i] + BODEN.d / 2;
    const zm = 890;
    // Boden 1: Edelsteine + Barren
    [-800, -650, -500].forEach((x, k) => add(deko, new THREE.IcosahedronGeometry(35 + k * 8, 0), 'edelstein', x, auf(0) + 40 + k * 8, zm));
    add(deko, new THREE.BoxGeometry(110, 30, 50), 'gold', 600, auf(0) + 15, zm);
    add(deko, new THREE.BoxGeometry(110, 30, 50), 'silber', 760, auf(0) + 15, zm);
    // Boden 2: Laborglas + Pflanze
    add(deko, new THREE.ConeGeometry(55, 140, 24, 1, true), 'glas', -700, auf(1) + 70, zm);
    add(deko, new THREE.CylinderGeometry(25, 25, 160, 16), 'glas', -560, auf(1) + 80, zm);
    add(deko, new THREE.CylinderGeometry(60, 45, 110, 20), 'ton', 700, auf(1) + 55, zm);
    add(deko, new THREE.SphereGeometry(110, 16, 12), 'pflanze', 700, auf(1) + 190, zm);
    // Boden 3: Pflanzen
    [-600, 0, 600].forEach((x) => {
      add(deko, new THREE.CylinderGeometry(50, 40, 90, 20), 'ton', x, auf(2) + 45, zm);
      add(deko, new THREE.ConeGeometry(70, 200, 12), 'pflanze', x, auf(2) + 190, zm);
    });

    const pfl = gruppe('pflanze-tisch', { name: 'Pflanze auf dem Seitenteil', material: 'ton + pflanze' });
    add(pfl, new THREE.CylinderGeometry(90, 70, 180, 24), 'ton', -700, H + 90, 2650);
    add(pfl, new THREE.SphereGeometry(170, 18, 14), 'pflanze', -700, H + 330, 2650);

    ctx.dim('mass-regal-hoehe', { from: [980, H, 1000], to: [980, H + ST.h, 1000], label: '1000 mm Stäbe' });
    ctx.dim('mass-regal-tiefe', { from: [960, H + BOEDEN[2] + 30, BODEN.z0], to: [960, H + BOEDEN[2] + 30, BODEN.z1], label: '220 tief' });
    ctx.hinweis('4 Stäbe auf der festen 5-cm-Leiste.', [450, H + 150, ST.z], { masse: ['mass-regal-hoehe'], details: ['Ø 20 mm, X ±450 / ±900.', 'Kabelklappe öffnet deshalb nur bis 90°.'] });
    ctx.hinweis('Wandregal mit 3 Böden – ragt nach hinten zur Wand.', [-200, H + BOEDEN[1], 800], { masse: ['mass-regal-tiefe'], details: ['1900 × 220 mm, auf H+350 / H+650 / H+950.', 'Stößt über ~150 cm Tischhöhe an die Decke.'] });
    ctx.hinweis('Edelsteine, Gold, Silber, Laborglas, Pflanzen.', [600, auf(0) + 60, zm], { details: ['Platzhalter-Deko.'] });
    ctx.hinweis('Pflanze auf dem Seitenteil.', [-700, H + 500, 2650], { details: ['Hinteres festes Stück, X −700, Z 2650.'] });
  },
};
