// Schritt 14 (Aufgabe 9) – Stream Deck XL auf der Hauptplatte. Spezifikation: docs/schritte/14-streamdeck.md
const SD = { b: 183, t: 114, d: 18, x: -520, z: 1500, neigung: 25 };

export default {
  titel: 'Stream Deck XL',
  kurz: 'Großes Stream Deck (32 programmierbare Tasten mit Anzeige) links vor dem Hauptmonitor.',
  beschreibung: [
    'Stream Deck XL: 32 Tasten (8 × 4), jede Taste ist ein kleines Display – frei programmierbar.',
    'Steht auf seinem Ständer schräg links vor dem Ultrawide, gut mit der linken Hand erreichbar.',
  ],
  offeneFragen: ['Modell XL und Lage links angenommen.'],
  ansicht: { parameter: { tischhoehe: 750 } },
  kamera: { position: [-0.25, 1.15, 2.05], ziel: [-0.5, 0.78, 1.5] },

  build(ctx) {
    const { THREE } = ctx;
    const H = ctx.param('tischhoehe');
    const g = ctx.group('streamdeck', { name: 'Stream Deck XL (32 Tasten)', masse: '183 × 114 mm', material: 'kunststoff_schwarz' });
    const kipp = new THREE.Group();
    kipp.position.set(SD.x, H + 30, SD.z);
    kipp.rotation.x = THREE.MathUtils.degToRad(SD.neigung); // Vorderkante tiefer → Tasten zeigen zur Person
    const add = (geo, mat, x, y, z, parent = kipp) => { const m = new THREE.Mesh(geo, ctx.mat(mat)); m.position.set(x, y, z); m.castShadow = true; m.userData.partId = 'streamdeck'; parent.add(m); };
    add(new THREE.BoxGeometry(SD.b, SD.d, SD.t), 'kunststoff_schwarz', 0, 0, 0);
    const farben = ['led_rgb', 'touch_glas', 'led_warm', 'touch_glas'];
    for (let r = 0; r < 4; r++) for (let c = 0; c < 8; c++) {
      add(new THREE.BoxGeometry(17, 3, 17), farben[(r + c) % 4], -SD.b / 2 + 14 + c * 22, SD.d / 2 + 1.5, -SD.t / 2 + 19 + r * 25);
    }
    g.add(kipp);
    // Ständer
    add(new THREE.BoxGeometry(120, 40, 60), 'kunststoff_schwarz', SD.x, H + 20, SD.z + 10, g);

    ctx.dim('mass-sd-breite', { from: [SD.x - SD.b / 2, H + 95, SD.z - 70], to: [SD.x + SD.b / 2, H + 95, SD.z - 70], label: '183 mm' });
    ctx.hinweis('Stream Deck XL – 32 programmierbare Tasten mit Anzeige.', [SD.x, H + 80, SD.z], { masse: ['mass-sd-breite'], details: ['8 × 4 Tasten, 183 × 114 mm, ~25° geneigt.', 'Mitte X −520, Z 1500 (angenommen).'] });
  },
};
