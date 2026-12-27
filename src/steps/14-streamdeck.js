// Schritt 14 (Aufgabe 9) – Stream Deck XL auf der Hauptplatte. Spezifikation: docs/schritte/14-streamdeck.md
import { lcdTaste } from './_tasten.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
export const SD = { b: 183, t: 114, d: 18, x: -520, z: 1500, neigung: 25 };

// Tasten mit Funktion (obere zwei Reihen) – der Viewer führt sie aus, sobald es die Regler gibt.
const TASTEN = [
  [{ label: 'Sitzen', setze: { tischhoehe: 750 } }, 'alu'], [{ label: 'Stehen', setze: { tischhoehe: 1100 } }, 'alu'], [{ label: 'Max', setze: { tischhoehe: 2000 } }, 'alu'],
  [{ label: 'Gaming', setze: { licht: 2, tischhoehe: 750 } }, 'led_rgb'], [{ label: 'Lesen', setze: { licht: 3 } }, 'led_warm'], [{ label: 'TV', setze: { licht: 4, monitorlicht: 0 } }, 'touch_glas'],
  [{ label: 'Arbeit', setze: { licht: 1, monitorlicht: 100 } }, 'led_warm'], [{ label: 'Alles aus', setze: { licht: 0, monitorlicht: 0, absaugung: 0 } }, 'kunststoff_weiss'],
  [{ label: 'Kabelklappe', umschalten: 'klappe' }, 'led_rgb'], [{ label: 'Zeichenbrett', umschalten: 'zeichenbrett' }, 'led_rgb'], [{ label: 'Klappfächer', umschalten: 'faecher' }, 'led_rgb'], [{ label: 'Schubladen', umschalten: 'schubladen' }, 'led_rgb'],
  [{ label: '3D-Drucker raus', umschalten: 'drucker' }, 'pflanze'], [{ label: 'Keil-Auszüge', umschalten: 'auszuege' }, 'led_rgb'], [{ label: 'Homelab-Tür', umschalten: 'homelab_tuer' }, 'led_rgb'], [{ label: 'Airbrush-Kammer', umschalten: 'kammer' }, 'ton'],
];

// Bild auf jeder LCD-Taste: [Text, Hintergrund, Symbol] – erste 16 belegt (siehe TASTEN), Rest Deko (Streaming/Musik)
const BILDER = [
  ['75 cm', '#3a4a5e', 'hoch'], ['110 cm', '#3a4a5e', 'hoch'], ['200 cm', '#3a4a5e', 'hoch'], ['Gaming', '#7b3fe4', 'kreis'],
  ['Lesen', '#d9922e', 'kreis'], ['TV', '#2f4cff', 'kreis'], ['Arbeit', '#3a8f5a', 'kreis'], ['AUS', '#c62828', 'power'],
  ['Kabel', '#24506e', 'tuer'], ['Brett', '#24506e', 'tuer'], ['Fächer', '#24506e', 'tuer'], ['Schub', '#24506e', 'tuer'],
  ['Drucker', '#2e6b3a', 'tuer'], ['Auszug', '#24506e', 'tuer'], ['Homelab', '#24506e', 'tuer'], ['Kammer', '#8a4a2a', 'tuer'],
  ['MIC', '#2a2d36', 'punkt'], ['CAM', '#2a2d36', 'punkt'], ['REC', '#7a1f2b', 'punkt'], ['OBS', '#2a2d36', ''], ['Szene', '#2a2d36', ''], ['Clip', '#2a2d36', ''], ['Chat', '#3b3f8f', ''], ['Timer', '#2a2d36', ''],
  ['Play', '#1d5a3a', ''], ['Next', '#1d5a3a', ''], ['Vol +', '#1d5a3a', ''], ['Vol −', '#1d5a3a', ''], ['Discord', '#4752c4', ''], ['Shot', '#2a2d36', ''], ['Mail', '#2a2d36', ''], ['Lock', '#2a2d36', ''],
];

/** Stream Deck als Gruppe; pos = Mitte unten [x, y, z], dreh = Drehung um Y (Grad). */
export function baueStreamdeck(ctx, pos, dreh = 0) {
  const { THREE } = ctx;
  const g = new THREE.Group();
  g.position.set(...pos); g.rotation.y = THREE.MathUtils.degToRad(dreh);
  const kipp = new THREE.Group();
  kipp.position.set(0, 30, 0);
  kipp.rotation.x = THREE.MathUtils.degToRad(SD.neigung); // Vorderkante tiefer → Tasten zeigen zur Person
  const add = (geo, mat, x, y, z, parent = kipp, aktion) => { const m = new THREE.Mesh(geo, typeof mat === 'string' ? ctx.mat(mat) : mat); m.position.set(x, y, z); m.castShadow = true; m.userData.partId = 'streamdeck'; if (aktion) m.userData.aktion = aktion; parent.add(m); return m; };
  add(new RoundedBoxGeometry(SD.b, SD.d, SD.t, 2, 6), 'kunststoff_schwarz', 0, 0, 0);
  add(new THREE.BoxGeometry(SD.b - 8, 1, SD.t - 8), 'stahl_schwarz', 0, SD.d / 2 + 0.2, 0);        // Frontrahmen
  const taste = new RoundedBoxGeometry(17, 3, 17, 1, 1.5);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 8; c++) {
    const i = r * 8 + c, t = TASTEN[i], [txt, bg, sym] = BILDER[i];
    const x = -SD.b / 2 + 14 + c * 22, z = -SD.t / 2 + 19 + r * 25;
    add(taste, 'kunststoff_schwarz', x, SD.d / 2 + 1.5, z, kipp, t ? { ...t[0], label: `Stream Deck: ${t[0].label}` } : null);
    const lcd = add(new THREE.PlaneGeometry(15, 15), lcdTaste(txt, bg, '#ffffff', sym), x, SD.d / 2 + 3.3, z, kipp, t ? { ...t[0], label: `Stream Deck: ${t[0].label}` } : null);
    lcd.rotation.x = -Math.PI / 2;
  }
  g.add(kipp);
  add(new RoundedBoxGeometry(120, 30, 50, 2, 6), 'kunststoff_schwarz', 0, 15, -25, g);  // Ständer (unter der hinteren Hälfte)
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
