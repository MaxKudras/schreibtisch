// Schritt 32 – Schreibtisch-Organizer auf der oberen Platte: Kugelschreiber, Notizblöcke, Post-its, USB-Sticks.
// Spezifikation: docs/schritte/32-organizer.md

const O = { x0: 470, x1: 720, z0: 1440, z1: 1700 };   // Tablett auf der Hauptplatte (rechts neben der Maus)

export default {
  titel: 'Schreibtisch-Organizer',
  kurz: 'Walnuss-Tablett rechts neben der Maus: Stiftebecher, Notizblöcke, Post-its und USB-Sticks griffbereit.',
  beschreibung: [
    'Die obere Fläche bleibt auch normaler Schreibtisch: ein flaches Walnuss-Tablett (25 × 26 cm) mit allem Schreibkram.',
    'Nur das Nötigste: Stiftebecher mit 3 Kugelschreibern, 1 Bleistift, 1 Marker; Notizblock A6, Post-it-Würfel, Lineal + Radierer, Halter mit 6 USB-Sticks. Vorrat im Schrank links.',
    'Liegt zwischen Maus, Lichtregler, Müll-Einwurf und Handschalter – nichts davon wird verdeckt.',
  ],
  offeneFragen: [
    'Lage + Größe angenommen (rechts, weil dort Platz ist; links stehen Kontrollzentrum + Leuchte).',
    'Weitere Vorräte (Notizblöcke, USB-Sticks) liegen laut Ordnungsplan in Klappfach 2 direkt darunter.',
  ],
  ansicht: { parameter: { tischhoehe: 1100 } },
  kamera: { position: [1.15, 1.55, 2.25], ziel: [0.58, 1.1, 1.57] },

  build(ctx) {
    const { THREE } = ctx;
    const H = ctx.param('tischhoehe');
    const m = (g, id, geo, mat, x, y, z, rot) => {
      const k = new THREE.Mesh(geo, ctx.mat(mat)); k.position.set(x, y, z); if (rot) k.rotation.set(...rot);
      k.castShadow = k.receiveShadow = true; k.userData.partId = id; g.add(k); return k;
    };
    const teil = (id, name, masse, material, fn) => { const g = new THREE.Group(); fn(g); return ctx.add(id, g, { name, masse, material }); };

    // --- Tablett
    teil('organizer-tablett', 'Organizer-Tablett', `${O.x1 - O.x0} × ${O.z1 - O.z0} × 18`, 'walnuss + filz', (g) => {
      const id = 'organizer-tablett', b = O.x1 - O.x0, t = O.z1 - O.z0, xm = (O.x0 + O.x1) / 2, zm = (O.z0 + O.z1) / 2;
      m(g, id, new THREE.BoxGeometry(b, 6, t), 'walnuss', xm, H + 3, zm);
      m(g, id, new THREE.BoxGeometry(b - 16, 1, t - 16), 'filz_grau', xm, H + 6.5, zm);
      for (const s of [-1, 1]) {
        m(g, id, new THREE.BoxGeometry(b, 18, 8), 'walnuss', xm, H + 9, zm + s * (t / 2 - 4));
        m(g, id, new THREE.BoxGeometry(8, 18, t - 16), 'walnuss', xm + s * (b / 2 - 4), H + 9, zm);
      }
      m(g, id, new THREE.BoxGeometry(6, 14, t - 16), 'walnuss', 650, H + 7, zm);         // Trennsteg
    });
    const yb = H + 7;                                                                    // Oberkante Filz

    // --- Stiftebecher
    teil('stiftebecher', 'Stiftebecher: 3 Kugelschreiber, Bleistift, Textmarker', 'Ø 76, 100 hoch', 'walnuss', (g) => {
      const id = 'stiftebecher', x = 520, z = 1490;
      m(g, id, new THREE.CylinderGeometry(38, 38, 100, 32, 1, true), 'walnuss', x, yb + 50, z);
      m(g, id, new THREE.CylinderGeometry(38, 38, 6, 32), 'walnuss', x, yb + 3, z);
      m(g, id, new THREE.TorusGeometry(36, 2.5, 6, 32), 'alu', x, yb + 100, z, [Math.PI / 2, 0, 0]);
      // Nur das Nötigste auf dem Tisch (Korrektur 11.12.): 3 Kugelschreiber, 1 Bleistift, 1 Textmarker – Vorrat im Schrank links
      const farben = ['kunststoff_schwarz', 'blau', 'rot', 'akzent_orange', 'postit_gelb'];
      farben.forEach((f, i) => {
        const a = i * 0.9, r = 18 + (i % 2) * 8, px = x + Math.cos(a) * r, pz = z + Math.sin(a) * r;
        const stift = m(g, id, new THREE.CylinderGeometry(4.5, 4.5, 140, 10), f, px, yb + 70, pz, [Math.sin(a) * 0.12, 0, -Math.cos(a) * 0.12]);
        const kappe = new THREE.Mesh(new THREE.CylinderGeometry(5, 5, 22, 10), ctx.mat(f === 'alu' ? 'kunststoff_schwarz' : 'alu'));
        kappe.position.y = 70; kappe.userData.partId = id; stift.add(kappe);
      });
    });

    // --- Lineal (15 cm) + Radiergummi (Korrektur 11.12.)
    teil('lineal-radierer', 'Lineal 15 cm + Radiergummi', '150 × 25 / 40 × 20', 'alu', (g) => {
      const id = 'lineal-radierer';
      m(g, id, new THREE.BoxGeometry(150, 2, 24), 'alu', 560, yb + 1, 1678);
      for (let i = 0; i <= 15; i++) m(g, id, new THREE.BoxGeometry(0.8, 0.4, i % 5 ? 4 : 8), 'kunststoff_schwarz', 487 + i * 9.6, yb + 2.2, 1668 + (i % 5 ? 2 : 4));
      m(g, id, new THREE.BoxGeometry(40, 12, 20), 'kunststoff_weiss', 600, yb + 6, 1480);
      m(g, id, new THREE.BoxGeometry(26, 12.4, 20.4), 'blau', 607, yb + 6, 1480);
    });

    // --- Notizblöcke
    teil('notizbloecke', 'Notizblöcke A6 (2 Stück) + Stift', '148 × 105, je 12 dick', 'papier', (g) => {
      const id = 'notizbloecke', x = 556, z = 1600;
      m(g, id, new THREE.BoxGeometry(148, 12, 105), 'papier', x, yb + 6, z);
      m(g, id, new THREE.BoxGeometry(148, 2, 105), 'kunststoff_schwarz', x, yb + 1, z);            // Rückpappe
      m(g, id, new THREE.BoxGeometry(148, 10, 105), 'papier', x + 2, yb + 17, z - 2, [0, 0.05, 0]);
      m(g, id, new THREE.BoxGeometry(6, 13, 105), 'kunststoff_schwarz', x - 74, yb + 17, z - 2, [0, 0.05, 0]); // Bindung
      for (let i = 0; i < 5; i++) m(g, id, new THREE.BoxGeometry(110, 0.6, 1.2), 'blau', x + 4, yb + 22.4, z - 35 + i * 16, [0, 0.05, 0]);  // Linien/Schrift
      m(g, id, new THREE.CylinderGeometry(4.5, 4.5, 140, 10), 'kunststoff_schwarz', x, yb + 27, z + 30, [0, 0.3, Math.PI / 2]);
    });

    // --- Post-its
    teil('post-its', 'Post-it-Würfel (3 Farben)', '76 × 76', 'papier', (g) => {
      const id = 'post-its', x = 683, z = 1500;
      ['postit_gelb', 'postit_pink', 'postit_blau', 'postit_gelb', 'postit_pink'].forEach((f, i) => m(g, id, new THREE.BoxGeometry(56, 8, 76), f, x, yb + 4 + i * 8, z, [0, (i % 2) * 0.04, 0]));
      m(g, id, new THREE.BoxGeometry(56, 0.6, 30), 'postit_gelb', x, yb + 40.5, z + 38 + 10, [-0.5, 0, 0]);   // abstehendes Blatt
    });

    // --- USB-Sticks
    teil('usb-sticks', 'USB-Stick-Halter (6 Sticks)', '50 × 30 × 120', 'walnuss', (g) => {
      const id = 'usb-sticks', x = 683, z = 1660;
      m(g, id, new THREE.BoxGeometry(50, 22, 80), 'walnuss', x, yb + 11, z - 20);
      ['rot', 'blau', 'kunststoff_schwarz', 'alu', 'gold', 'postit_blau'].forEach((f, i) => {
        const sx = x - 12 + (i % 2) * 24, sz = z - 45 + Math.floor(i / 2) * 25;
        m(g, id, new THREE.BoxGeometry(16, 40, 7), f, sx, yb + 22 + 20, sz);
        m(g, id, new THREE.BoxGeometry(12, 6, 4.5), 'alu', sx, yb + 22 + 43, sz);
      });
    });

    ctx.dim('mass-organizer-b', { from: [O.x0, H + 40, O.z1 + 15], to: [O.x1, H + 40, O.z1 + 15], label: '250' });
    ctx.dim('mass-organizer-t', { from: [O.x1 + 15, H + 40, O.z0], to: [O.x1 + 15, H + 40, O.z1], label: '260' });
    ctx.hinweis('Organizer-Tablett rechts neben der Maus.', [O.x1, H + 30, O.z1], { masse: ['mass-organizer-b', 'mass-organizer-t'], details: ['Walnuss mit Filzboden, 18 mm Rand.', 'Vorräte in Klappfach 2 direkt darunter.'] });
    ctx.hinweis('Nur das Nötigste: 3 Kugelschreiber, Bleistift, Textmarker.', [520, H + 160, 1490], { details: ['Becher Ø 76.', 'Grundsatz: auf dem Tisch nur, was du regelmäßig brauchst.', 'Vorrat (10–20 Stifte, Minen, Marker) liegt im Schrank links, Schublade 1.'] });
    ctx.hinweis('Lineal 15 cm + Radiergummi.', [560, H + 30, 1678], { details: ['Langes Lineal + Geodreieck im Schrank links.'] });
    ctx.hinweis('Notizblöcke A6.', [556, H + 40, 1620], { details: ['2 Blöcke + Stift obenauf.'] });
    ctx.hinweis('Post-its + USB-Sticks.', [688, H + 75, 1560], { details: ['Post-it-Würfel in 3 Farben.', 'Halter mit 6 USB-Sticks.'] });
  },
};
