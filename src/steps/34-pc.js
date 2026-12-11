// Schritt 34 (Aufgabe 31) – normaler PC (Midi-Tower) unten auf dem Boden, hinten rechts im Beinraum.
// Spezifikation: docs/schritte/34-pc.md

const P = { x0: 230, x1: 440, z0: 1160, z1: 1610, h: 450, fuss: 10 };

export default {
  titel: 'PC auf dem Boden',
  kurz: 'Ein normaler Midi-Tower steht unten hinten rechts im Beinraum – direkt neben Steckdosen und Kabel-Säule.',
  beschreibung: [
    'Nicht auf der oberen Platte: der PC steht auf dem Boden unter der unteren Platte.',
    'Hinten rechts im Beinraum ist Platz (darüber Hauptorganisierer und Keil-Auszug, 8 mm Luft).',
    'Front mit Ein-Knopf und USB zeigt zu dir, die Glasseite zum Beinraum.',
    'Kürzeste Kabelwege: Strom zu den Steckdosenleisten, Monitorkabel durch die Kabel-Säule nach oben.',
    'Unter dem Seitenteil ging es nicht: dort fahren Drucker und linke Schubladen hinein.',
  ],
  offeneFragen: [
    'Gehäusegröße angenommen (Midi-Tower 21 × 45 × 45 cm). Hast du schon ein Gehäuse?',
    'Lage hinten rechts im Beinraum angenommen – nimmt rechts etwas Fußraum.',
    'Monitorkabel bei 2 m Tischhöhe ca. 2,5 m lang – 3-m-Kabel einplanen.',
  ],
  ansicht: { parameter: { tischhoehe: 1100 } },
  kamera: { position: [-0.35, 0.55, 2.35], ziel: [0.3, 0.3, 1.4] },

  build(ctx) {
    const { THREE } = ctx;
    const id = 'pc';
    const g = ctx.group(id, { name: 'PC (Midi-Tower)', masse: `${P.x1 - P.x0} × ${P.h} × ${P.z1 - P.z0} mm`, material: 'stahl_schwarz + glas' });
    const m = (geo, mat, x, y, z, rot) => {
      const k = new THREE.Mesh(geo, ctx.mat(mat)); k.position.set(x, y, z); if (rot) k.rotation.set(...rot);
      k.castShadow = k.receiveShadow = true; k.userData.partId = id; g.add(k); return k;
    };
    const B = (sx, sy, sz) => new THREE.BoxGeometry(sx, sy, sz);
    const xm = (P.x0 + P.x1) / 2, zm = (P.z0 + P.z1) / 2, y0 = P.fuss, y1 = P.fuss + P.h, ym = (y0 + y1) / 2;
    const b = P.x1 - P.x0, t = P.z1 - P.z0;

    // Füße
    for (const x of [P.x0 + 25, P.x1 - 25]) for (const z of [P.z0 + 40, P.z1 - 40]) m(new THREE.CylinderGeometry(12, 14, P.fuss, 16), 'gummi', x, P.fuss / 2, z);
    // Gehäuse: Boden, Deckel (Mesh), rechte Seite, Rückseite, Front
    m(B(b, 6, t), 'stahl_schwarz', xm, y0 + 3, zm);
    m(B(b, 6, t), 'stahl_schwarz', xm, y1 - 3, zm);
    m(B(b - 30, 1, t - 40), 'kunststoff_schwarz', xm, y1 + 0.5, zm);                 // Deckel-Lochgitter
    m(B(4, P.h, t), 'stahl_schwarz', P.x1 - 2, ym, zm);                              // rechte Seite (zum Schrank)
    m(B(b, P.h, 4), 'stahl_schwarz', xm, ym, P.z0 + 2);                              // Rückseite (Anschlüsse)
    m(B(b, P.h, 14), 'kunststoff_schwarz', xm, ym, P.z1 - 7);                        // Front
    m(B(b - 30, P.h - 70, 1), 'filz_dunkel', xm, ym - 10, P.z1 + 0.5);              // Front-Mesh
    m(B(4, P.h - 12, t - 12), 'glas', P.x0 + 2, ym, zm);                             // Glasseite zum Beinraum
    // Front-I/O oben: Ein-Knopf, 2 × USB
    m(new THREE.CylinderGeometry(7, 7, 3, 20), 'alu', xm - 50, y1 - 22, P.z1 + 1.5, [Math.PI / 2, 0, 0]);
    m(new THREE.TorusGeometry(7.5, 1, 8, 24), 'led_rgb', xm - 50, y1 - 22, P.z1 + 2);
    for (const dx of [10, 35]) m(B(14, 6, 2), 'stahl_schwarz', xm + dx, y1 - 22, P.z1 + 1);
    // Innenleben (durch die Glasseite sichtbar)
    m(B(4, 300, 300), 'birke_multiplex', P.x1 - 8, y0 + 280, zm - 40).material = ctx.mat('kunststoff_schwarz'); // Mainboard-Träger
    m(B(3, 280, 250), 'stahl_schwarz', P.x1 - 12, y0 + 285, zm - 40);               // Mainboard
    m(B(55, 60, 60), 'alu', P.x1 - 45, y0 + 340, zm - 30);                          // CPU-Kühler
    m(B(130, 60, 300), 'kunststoff_schwarz', P.x1 - 75, y0 + 210, zm - 10);         // Grafikkarte
    m(B(120, 4, 280), 'led_rgb', P.x1 - 75, y0 + 179, zm - 10);                     // GPU-Lichtleiste
    m(B(16, 120, 8), 'tastenkappe_grau', P.x1 - 50, y0 + 330, zm + 70);             // RAM
    m(B(b - 12, 90, 160), 'stahl_schwarz', xm, y0 + 50, P.z0 + 100);                // Netzteil-Abdeckung
    // Lüfter vorne (3 × RGB-Ring) + Glow
    for (const dy of [-140, 0, 140]) {
      m(new THREE.TorusGeometry(52, 4, 8, 32), 'led_rgb', xm, ym + 40 + dy, P.z1 - 20);
      ctx.glow(g, [xm - 20, ym + 40 + dy, P.z1 - 40], 220, 0x6fb0ff, 0.25);
    }
    ctx.glow(g, [P.x0 - 10, ym, zm], 520, 0x8a6bff, 0.18).userData.anim = { pulsieren: { hz: 0.25, min: 0.75 } };

    // Kabel: Strom + Monitor nach hinten zum Hauptorganisierer / zur Kabel-Säule
    const kabel = (von, nach, r) => {
      const v = new THREE.Vector3(...von), n = new THREE.Vector3(...nach);
      const k = m(new THREE.CylinderGeometry(r, r, v.distanceTo(n), 8), 'kunststoff_schwarz', (v.x + n.x) / 2, (v.y + n.y) / 2, (v.z + n.z) / 2);
      k.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), n.clone().sub(v).normalize());
    };
    kabel([xm + 40, y0 + 60, P.z0], [xm + 40, 480, P.z0 - 6], 4);                  // Strom hoch zur Leiste
    kabel([xm + 40, 480, P.z0 - 6], [200, 480, 1290], 4);
    kabel([xm - 30, y0 + 220, P.z0], [xm - 30, 430, P.z0 - 10], 3.5);              // Monitorkabel
    kabel([xm - 30, 430, P.z0 - 10], [40, 520, 1150], 3.5);

    // --- Maße + Markierungen
    ctx.dim('mass-pc-hoehe', { from: [P.x0 - 30, 0, P.z1 + 20], to: [P.x0 - 30, y1, P.z1 + 20], label: '46 cm' });
    ctx.dim('mass-pc-luft', { from: [P.x0 + 30, y1, 1300], to: [P.x0 + 30, 468, 1300], label: '8 Luft' });
    ctx.dim('mass-pc-breite', { from: [P.x0, y1 + 15, P.z1 + 20], to: [P.x1, y1 + 15, P.z1 + 20], label: '21 cm' });
    ctx.dim('mass-pc-tiefe', { from: [P.x1 + 5, y1 + 15, P.z0], to: [P.x1 + 5, y1 + 15, P.z1], label: '45 cm' });
    ctx.hinweis('PC (Midi-Tower) auf dem Boden – hinten rechts im Beinraum.', [xm, y1 + 30, zm + 120], {
      masse: ['mass-pc-hoehe', 'mass-pc-breite', 'mass-pc-tiefe', 'mass-pc-luft'],
      details: ['X 230…440, Z 1160…1610.', 'Darüber Hauptorganisierer (8 mm Luft) und Keil-Auszug.', 'Front + Ein-Knopf zu dir, Glasseite zum Beinraum.'],
    });
    ctx.hinweis('Kurze Kabelwege: Strom zur Steckdosenleiste, Monitorkabel durch die Kabel-Säule hoch.', [120, 470, 1200], {
      details: ['Monitorkabel bei 2 m Tischhöhe ca. 2,5 m → 3-m-Kabel.', 'Unter dem Seitenteil ging nicht: Drucker + Schubladen fahren dort rein.'],
    });
  },
};
