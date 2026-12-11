// Schritt 14 (Aufgabe 9) – Stream Deck XL auf der Hauptplatte. Spezifikation: docs/schritte/14-streamdeck.md
export const SD = { b: 183, t: 114, d: 18, x: -520, z: 1500, neigung: 25 };

// Tasten mit Funktion (obere zwei Reihen) – der Viewer führt sie aus, sobald es die Regler gibt.
const TASTEN = [
  [{ label: 'Sitzen', setze: { tischhoehe: 750 } }, 'alu'], [{ label: 'Stehen', setze: { tischhoehe: 1100 } }, 'alu'], [{ label: 'Max', setze: { tischhoehe: 2000 } }, 'alu'],
  [{ label: 'Gaming', setze: { licht: 2, tischhoehe: 750 } }, 'led_rgb'], [{ label: 'Lesen', setze: { licht: 3 } }, 'led_warm'], [{ label: 'TV', setze: { licht: 4, monitorlicht: 0 } }, 'touch_glas'],
  [{ label: 'Arbeit', setze: { licht: 1, monitorlicht: 100 } }, 'led_warm'], [{ label: 'Alles aus', setze: { licht: 0, monitorlicht: 0, absaugung: 0 } }, 'kunststoff_weiss'],
  [{ label: 'Kabelklappe', umschalten: 'klappe' }, 'led_rgb'], [{ label: 'Zeichenbrett', umschalten: 'zeichenbrett' }, 'led_rgb'], [{ label: 'Klappfächer', umschalten: 'faecher' }, 'led_rgb'], [{ label: 'Schubladen', umschalten: 'schubladen' }, 'led_rgb'],
  [{ label: '3D-Drucker raus', umschalten: 'drucker' }, 'pflanze'], [{ label: 'Keil-Auszüge', umschalten: 'auszuege' }, 'led_rgb'], [{ label: 'Homelab-Tür', umschalten: 'homelab_tuer' }, 'led_rgb'], [{ label: 'Airbrush-Kammer', umschalten: 'kammer' }, 'ton'],
];

/** Stream Deck als Gruppe; pos = Mitte unten [x, y, z], dreh = Drehung um Y (Grad). */
export function baueStreamdeck(ctx, pos, dreh = 0) {
  const { THREE } = ctx;
  const g = new THREE.Group();
  g.position.set(...pos); g.rotation.y = THREE.MathUtils.degToRad(dreh);
  const kipp = new THREE.Group();
  kipp.position.set(0, 30, 0);
  kipp.rotation.x = THREE.MathUtils.degToRad(SD.neigung); // Vorderkante tiefer → Tasten zeigen zur Person
  const add = (geo, mat, x, y, z, parent = kipp, aktion) => { const m = new THREE.Mesh(geo, ctx.mat(mat)); m.position.set(x, y, z); m.castShadow = true; m.userData.partId = 'streamdeck'; if (aktion) m.userData.aktion = aktion; parent.add(m); };
  add(new THREE.BoxGeometry(SD.b, SD.d, SD.t), 'kunststoff_schwarz', 0, 0, 0);
  const farben = ['led_rgb', 'touch_glas', 'led_warm', 'touch_glas'];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 8; c++) {
    const t = TASTEN[r * 8 + c];
    add(new THREE.BoxGeometry(17, 3, 17), t ? t[1] : farben[(r + c) % 4], -SD.b / 2 + 14 + c * 22, SD.d / 2 + 1.5, -SD.t / 2 + 19 + r * 25, kipp, t ? { label: `Stream Deck: ${t[0].label}`, ...t[0] } : null);
  }
  g.add(kipp);
  add(new THREE.BoxGeometry(120, 40, 60), 'kunststoff_schwarz', 0, 20, 10, g);   // Ständer
  return g;
}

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
    const H = ctx.param('tischhoehe');
    ctx.add('streamdeck', baueStreamdeck(ctx, [SD.x, H, SD.z]), { name: 'Stream Deck XL (32 Tasten)', masse: '183 × 114 mm', material: 'kunststoff_schwarz' });

    ctx.dim('mass-sd-breite', { from: [SD.x - SD.b / 2, H + 95, SD.z - 70], to: [SD.x + SD.b / 2, H + 95, SD.z - 70], label: '183 mm' });
    ctx.hinweis('Stream Deck XL – 32 programmierbare Tasten mit Anzeige.', [SD.x, H + 80, SD.z], { masse: ['mass-sd-breite'], details: ['8 × 4 Tasten, 183 × 114 mm, ~25° geneigt.', 'Mitte X −520, Z 1500 (angenommen).'] });
  },
};
