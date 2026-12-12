// Schritt 47 (Aufgabe 44) – Mikrofon an einem Schwenkarm, Schraub-Fuß vorne links.
// Spezifikation: docs/schritte/47-mikrofon.md
import { teil } from './_teile.js';

const KLEMME = { x: -965, z: 1420 };
const POS = { an: [-220, 360, 1800], weg: [-880, 560, 1450] };   // Mikrofon relativ zu H

export default {
  titel: 'Mikrofon am Schwenkarm',
  kurz: 'Podcast-Mikrofon mit Spinne und Popschutz am Schwenkarm – vor dir zum Sprechen, weggeschwenkt nach links oben.',
  beschreibung: [
    'Schwenkarm mit Schraub-Fuß vorne links auf der Platte (vor der Leuchte, hinter dem Totenkopf).',
    'Im Einsatz hängt das Mikro ca. 40 cm vor deinem Mund, links von der Tastatur; weggeschwenkt steht es links oben.',
    'Fährt mit der Platte mit → passt im Sitzen und Stehen. Kabel läuft im Arm.',
  ],
  offeneFragen: ['Lage des Fußes + Mikrofonart (dynamisch, XLR/USB) angenommen.'],
  parameter: {
    mikrofon: { label: 'Mikrofon', min: 0, max: 100, start: 100, schritt: 10, einheit: '%', klick: ['mikrofon'], klickWerte: [100, 0],
      presets: [{ label: 'Weggeschwenkt', wert: 0 }, { label: 'Vor dir', wert: 100 }] },
  },
  ansicht: { parameter: { tischhoehe: 1100, mikrofon: 100 } },
  kamera: { position: [0.35, 1.65, 2.6], ziel: [-0.45, 1.3, 1.65] },

  build(ctx) {
    const { THREE } = ctx;
    const H = ctx.param('tischhoehe');
    const k = ctx.param('mikrofon') / 100;
    const t = teil(ctx, 'mikrofon', { name: 'Mikrofon + Schwenkarm', masse: 'Arm 2 × 400 mm', material: 'stahl_schwarz' });
    const lerp = (a, b) => a + (b - a) * k;
    const mic = new THREE.Vector3(lerp(POS.weg[0], POS.an[0]), H + lerp(POS.weg[1], POS.an[1]), lerp(POS.weg[2], POS.an[2]));
    // Fuß + Säule
    t.box(50, 20, 60, 'stahl_schwarz', KLEMME.x, H + 10, KLEMME.z);
    t.box(60, 4, 70, 'stahl_schwarz', KLEMME.x, H + 2, KLEMME.z);                  // Schraub-Fuß (Korrektur 12.12.: keine Klemmbacke unter der Platte – dort sitzen Träger/Konsole)
    const sockel = new THREE.Vector3(KLEMME.x, H + 140, KLEMME.z);
    t.kabel([KLEMME.x, H + 20, KLEMME.z], sockel.toArray(), 12, 'stahl_schwarz');
    // Zwei-Gelenk-Arm: Ellbogen über der Verbindungslinie
    const L1 = 400, L2 = 400;
    const ziel = mic.clone().add(new THREE.Vector3(0, 70, 0));
    const d = Math.min(L1 + L2 - 1, sockel.distanceTo(ziel));
    const mitte = sockel.clone().lerp(ziel, 0.5);
    const hoch = Math.sqrt(Math.max(0, L1 * L1 - (d / 2) * (d / 2)));
    const ellbogen = mitte.add(new THREE.Vector3(0, hoch, 0));
    t.kabel(sockel.toArray(), ellbogen.toArray(), 10, 'stahl_schwarz');
    t.kabel(ellbogen.toArray(), ziel.toArray(), 9, 'stahl_schwarz');
    t.zyl(14, 24, 'alu', ellbogen.x, ellbogen.y, ellbogen.z, [0, 0, Math.PI / 2]);
    t.kabel(ziel.toArray(), mic.clone().add(new THREE.Vector3(0, 30, 0)).toArray(), 5, 'stahl_schwarz');
    // Spinne + Mikrofon + Popschutz
    t.torus(42, 3, 'stahl_schwarz', mic.x, mic.y + 10, mic.z, [Math.PI / 2, 0, 0]);
    t.zyl(26, 150, 'kunststoff_schwarz', mic.x, mic.y - 20, mic.z);
    t.zyl(28, 50, 'stahl_schwarz', mic.x, mic.y + 30, mic.z);
    t.kugel(27, 'filz_dunkel', mic.x, mic.y + 58, mic.z, [1, 0.6, 1]);
    t.torus(55, 3, 'stahl_schwarz', mic.x, mic.y + 40, mic.z + 70);
    t.geo(new THREE.CircleGeometry(54, 24), 'glas', mic.x, mic.y + 40, mic.z + 70);
    t.kabel([mic.x, mic.y + 40, mic.z + 15], [mic.x, mic.y + 40, mic.z + 66], 2, 'stahl_schwarz');
    ctx.dim('mass-mikro-mund', { from: [mic.x, mic.y + 40, mic.z + 70], to: [0, H + 450, 2150], label: k > 0.5 ? '≈ 40 cm zum Mund' : 'weggeschwenkt' });
    ctx.hinweis(k > 0.5 ? 'Mikrofon vor dir (antippen: wegschwenken).' : 'Mikrofon weggeschwenkt (antippen: holen).', [mic.x, mic.y + 120, mic.z], {
      masse: ['mass-mikro-mund'], details: ['Schraub-Fuß vorne links (X −965, Z 1420).', 'Arm 2 × 40 cm, fährt mit der Platte mit.', 'Popschutz + Spinne gegen Tippgeräusche.'],
    });
  },
};
