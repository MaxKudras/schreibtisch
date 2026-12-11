// Schritt 15 (Aufgabe 10) – Smart-Home-Kontrollzentrum auf dem festen Stück des Seitenteils.
// Spezifikation: docs/schritte/15-kontrollzentrum.md
const P = { x0: -980, x1: -420, z0: 1820, z1: 1980 };

export default {
  titel: 'Kontrollzentrum Smart Home',
  kurz: 'Pult mit Schiebern, Schaltern, Drehreglern, Hebel, Fingerabdruck, Schlüssel, Alles-Aus-Knopf und Szenen-Knöpfen.',
  beschreibung: [
    'Auf dem festen 20-cm-Stück des Seitenteils (an der Ecke, links neben dir) sitzt das Kontrollzentrum.',
    '4 Schieber (Licht, Musik, Temperatur, Lüftung), 4 Kippschalter, 2 Drehregler, 1 Hebel.',
    'Fingerabdruck-Sensor und Schlüsselschalter, großer roter Alles-Aus-Knopf.',
    'Szenen-Knöpfe: Gaming, Lesen, TV, Arbeit – sie schalten Licht, Musik, Lüftung passend um.',
  ],
  offeneFragen: [
    'Lage auf dem festen Stück des Seitenteils und Größe (56 × 16 cm) angenommen.',
    'Auswahl/Anzahl der Bedienelemente angenommen – was genau brauchst du?',
  ],
  ansicht: { parameter: { tischhoehe: 750, zeichenbrett: 0 } },
  kamera: { position: [-0.35, 1.25, 2.35], ziel: [-0.7, 0.75, 1.9] },

  build(ctx) {
    const { THREE } = ctx;
    const H = ctx.param('tischhoehe');
    const g = ctx.group('kontrollzentrum', { name: 'Kontrollzentrum Smart Home', masse: '560 × 160 mm', material: 'alu + kunststoff' });
    const add = (geo, mat, x, y, z, rot) => {
      const m = new THREE.Mesh(geo, ctx.mat(mat)); m.position.set(x, y, z); if (rot) m.rotation.set(...rot);
      m.castShadow = true; m.userData.partId = 'kontrollzentrum'; g.add(m); return m;
    };
    const B = (sx, sy, sz) => new THREE.BoxGeometry(sx, sy, sz);
    const Z = (r, h) => new THREE.CylinderGeometry(r, r, h, 24);
    const y = H;                                 // bündig eingelassen
    add(B(P.x1 - P.x0, 4, P.z1 - P.z0), 'stahl_schwarz', (P.x0 + P.x1) / 2, y - 1, (P.z0 + P.z1) / 2);

    let x = P.x0 + 30;
    // 4 Schieber (Schlitz + Knopf)
    for (let i = 0; i < 4; i++) {
      add(B(8, 2, 110), 'kunststoff_schwarz', x, y + 2, 1900);
      add(B(22, 14, 14), i % 2 ? 'led_warm' : 'alu', x, y + 8, 1870 + i * 18);
      x += 34;
    }
    x += 10;
    // 4 Kippschalter
    for (let i = 0; i < 4; i++) {
      add(B(18, 6, 30), 'kunststoff_schwarz', x, y + 3, 1900);
      add(B(6, 18, 6), 'alu', x, y + 12, 1895, [THREE.MathUtils.degToRad(20), 0, 0]);
      x += 28;
    }
    x += 10;
    // 2 Drehregler
    for (let i = 0; i < 2; i++) { add(Z(16, 18), 'alu', x + 10, y + 9, 1865); add(Z(16, 18), 'alu', x + 10, y + 9, 1912); x += 40; }
    // Hebel
    add(B(20, 6, 60), 'kunststoff_schwarz', x, y + 3, 1900);
    add(Z(4, 60), 'alu', x, y + 28, 1890, [THREE.MathUtils.degToRad(-20), 0, 0]);
    add(new THREE.SphereGeometry(10, 16, 12), 'kunststoff_schwarz', x, y + 56, 1880);
    x += 40;
    // Fingerabdruck + Schlüssel
    add(Z(14, 3), 'touch_glas', x, y + 2, 1870);
    add(Z(12, 10), 'alu', x, y + 5, 1935);
    add(B(3, 3, 12), 'kunststoff_schwarz', x, y + 11, 1935);
    x += 50;
    // großer roter Alles-Aus-Knopf
    const rot = new THREE.MeshStandardMaterial({ color: 0xd62828, roughness: 0.4, emissive: 0x400000 });
    add(Z(30, 10), 'stahl_schwarz', x, y + 5, 1900);
    add(Z(24, 18), rot, x, y + 14, 1900);
    // 4 Szenen-Knöpfe in einer Reihe vorn
    const szenen = ['led_rgb', 'led_warm', 'touch_glas', 'led_rgb'];
    szenen.forEach((m, i) => add(B(46, 8, 22), m, P.x0 + 330 + i * 52, y + 4, 1962));

    ctx.dim('mass-pult', { from: [P.x0, y + 40, P.z0 - 10], to: [P.x1, y + 40, P.z0 - 10], label: '560 mm' });
    ctx.hinweis('Kontrollzentrum Smart Home auf dem festen Stück des Seitenteils.', [(P.x0 + P.x1) / 2, y + 30, P.z0], { masse: ['mass-pult'], details: ['560 × 160 mm, X −980…−420, Z 1820…1980.'] });
    ctx.hinweis('Schieber (Licht, Musik, Temperatur, Lüftung) + Kippschalter.', [P.x0 + 90, y + 20, 1900], { details: ['4 Schieber, 4 Kippschalter.'] });
    ctx.hinweis('Großer roter Alles-Aus-Knopf.', [x, y + 30, 1900], { details: ['Daneben Fingerabdruck-Sensor und Schlüsselschalter.'] });
    ctx.hinweis('Szenen-Knöpfe: Gaming, Lesen, TV, Arbeit.', [P.x0 + 410, y + 15, 1960], { details: ['Schalten Licht, Musik, Lüftung passend um.'] });
  },
};
