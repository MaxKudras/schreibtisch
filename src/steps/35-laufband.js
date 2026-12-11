// Schritt 35 (Aufgabe 32) – Laufband (Walking Pad): ausgelegt vor dem Tisch oder hochkant verstaut.
// Spezifikation: docs/schritte/35-laufband.md

const L = 1400, B = 550, H = 130;
const AUSGELEGT = { x: 85, z: 1830 };
const VERSTAUT = { x: 1015, z: 2300 };   // Korrektur 11.12.: rechts neben dem Tisch (links kam man schlecht dran)

export default {
  titel: 'Laufband unter dem Schreibtisch',
  kurz: 'Ein flaches Walking Pad vor dem Tisch – zum Gehen beim Stehen, hochkant rechts neben dem Tisch verstaut beim Sitzen.',
  beschreibung: [
    'Walking Pad 140 × 55 × 13 cm, Motorhaube mit Anzeige zum Tisch, Rollen vorne.',
    'Ausgelegt liegt es mittig vor der Tastatur (zwischen Tastatur und Maus), direkt vor der Tischkante.',
    'Es weicht dem Drucker-Auszug (links) und den Schubladen (rechts) aus.',
    'Zum Sitzen: auf den Rollen rechts neben den Tisch schieben und hochkant hinstellen (Korrektur 11.12.: links kam man schlecht dran – dort ist jetzt der Seiten-Turm).',
  ],
  offeneFragen: [
    'Größe eines typischen Walking Pads angenommen (140 × 55 × 13 cm). Hast du ein Modell im Blick?',
    'Verstauen hochkant rechts neben dem Tisch (vor dem Luftreiniger) angenommen – ist dort im Zimmer Platz?',
  ],
  parameter: {
    laufband: { label: 'Laufband', min: 0, max: 100, start: 0, schritt: 100, einheit: '%', klick: ['laufband'],
      klickWerte: [0, 100], presets: [{ label: 'Verstaut', wert: 0 }, { label: 'Ausgelegt', wert: 100 }] },
  },
  ansicht: { parameter: { tischhoehe: 1100, laufband: 100 } },
  kamera: { position: [1.1, 1.3, 3.9], ziel: [0.0, 0.35, 2.3] },

  build(ctx) {
    const { THREE } = ctx;
    const id = 'laufband';
    const aus = ctx.param('laufband') >= 50;
    const g = ctx.group(id, { name: 'Laufband (Walking Pad)', masse: `${L} × ${H} × ${B} mm`, material: 'kunststoff_schwarz + gummi' });
    const inner = new THREE.Group();
    g.add(inner);
    const m = (geo, mat, x, y, z, rot) => {
      const k = new THREE.Mesh(geo, ctx.mat(mat)); k.position.set(x, y, z); if (rot) k.rotation.set(...rot);
      k.castShadow = k.receiveShadow = true; k.userData.partId = id; inner.add(k); return k;
    };
    const Bx = (sx, sy, sz) => new THREE.BoxGeometry(sx, sy, sz);
    // lokal: Breite X (−B/2…B/2), Höhe Y (0…H), Länge Z (0 = Motorhaube … L)
    const haube = 220;
    m(Bx(B, 70, L - haube), 'kunststoff_schwarz', 0, 45, haube + (L - haube) / 2);        // Rahmen
    m(Bx(B - 90, 8, L - haube - 60), 'gummi', 0, 84, haube + (L - haube) / 2 - 10);         // Laufgurt
    for (let z = haube + 60; z < L - 60; z += 80) m(Bx(B - 92, 0.6, 3), 'kunststoff_schwarz', 0, 88.4, z); // Gurt-Rillen
    for (const s of [-1, 1]) m(Bx(42, 12, L - haube), 'alu', s * (B / 2 - 21), 86, haube + (L - haube) / 2); // Seitenleisten
    m(new THREE.CylinderGeometry(40, 40, B - 20, 24), 'kunststoff_schwarz', 0, 50, L - 40, [0, 0, Math.PI / 2]); // Endrolle
    const hb = m(Bx(B, H - 15, haube), 'kunststoff_schwarz', 0, (H - 15) / 2 + 10, haube / 2); // Motorhaube
    hb.material = ctx.mat('lack_schwarz');
    m(Bx(110, 2, 50), 'bildschirm_an', 0, H + 4, haube / 2 + 40);                            // Anzeige
    ctx.glow(inner, [0, H + 10, haube / 2 + 40], 140, 0x6fb0ff, 0.25);
    for (const s of [-1, 1]) m(new THREE.CylinderGeometry(22, 22, 24, 20), 'gummi', s * (B / 2 - 40), 22, 26, [0, 0, Math.PI / 2]); // Rollen
    for (const s of [-1, 1]) m(Bx(40, 10, 40), 'gummi', s * (B / 2 - 40), 5, L - 60);      // Füße hinten

    if (aus) {
      inner.position.set(AUSGELEGT.x, 0, AUSGELEGT.z);
    } else {
      // hochkant: Länge → Y, Höhe → +X (Gurt zum Tisch), Breite → Z
      const mx = new THREE.Matrix4().makeBasis(new THREE.Vector3(0, 0, 1), new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0));
      inner.quaternion.setFromRotationMatrix(mx);
      inner.position.set(VERSTAUT.x, 0, VERSTAUT.z);
    }

    // --- Maße + Markierungen
    if (aus) {
      const x0 = AUSGELEGT.x - B / 2, x1 = AUSGELEGT.x + B / 2, z0 = AUSGELEGT.z, z1 = z0 + L;
      ctx.dim('mass-laufband-laenge', { from: [x1 + 40, 10, z0], to: [x1 + 40, 10, z1], label: '140 cm' });
      ctx.dim('mass-laufband-breite', { from: [x0, 10, z1 + 40], to: [x1, 10, z1 + 40], label: '55 cm' });
      ctx.dim('mass-laufband-abstand', { from: [AUSGELEGT.x, H + 20, 1770], to: [AUSGELEGT.x, H + 20, z0 + 300], label: 'Tastatur ↔ Bauch ≈ 45 cm' });
      ctx.hinweis('Laufband ausgelegt – mittig vor Tastatur und Maus.', [AUSGELEGT.x, H + 40, z0 + 700], {
        masse: ['mass-laufband-laenge', 'mass-laufband-breite', 'mass-laufband-abstand'],
        details: ['X −190…360, Z 1830…3230, 13 cm hoch.', 'Links fährt der Drucker bis X −200 raus, rechts die Schubladen ab X 455 – beides frei.', 'Antippen: verstauen.'],
      });
    } else {
      ctx.dim('mass-laufband-hoch', { from: [1180, 0, VERSTAUT.z - B / 2], to: [1180, L, VERSTAUT.z - B / 2], label: '140 cm hoch' });
      ctx.hinweis('Laufband verstaut: hochkant rechts neben dem Tisch.', [VERSTAUT.x + 70, 900, VERSTAUT.z], {
        masse: ['mass-laufband-hoch'], details: ['X 1015…1145, Z 2025…2575 – frei zugänglich, vorne rechts.', 'Auf den Rollen hinschieben, aufstellen.', 'Antippen: auslegen.'],
      });
    }
  },
};
