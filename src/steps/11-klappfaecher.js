// Schritt 11 (Aufgabe 6) – Klappfächer: Blende vorne klappt runter, dahinter flache Fächer im Hohlraum.
// Spezifikation: docs/schritte/11-klappfaecher.md
import { PLATTE, SICHTBAR, ZARGE_STAERKE, baueZarge } from './04-platte-zarge.js';

const TIEFE = 220;
const FACH_H = 30;
// [id, x0, x1, Vorderkante Z]
const FAECHER = [
  ['fach-1', -380, 120, 1800],
  ['fach-2', 140, 640, 1800],
  ['fach-3', 760, 960, 1800],
  ['fach-4', -960, -440, 2800],
];

export default {
  titel: 'Klappfächer in der oberen Platte',
  kurz: 'Die Blende vorne klappt an 4 Stellen nach unten – dahinter flache Fächer im Hohlraum für Kleinkram.',
  beschreibung: [
    'Im 4-cm-Hohlraum der oberen Platte liegen flache Fächer (3 cm hoch, 22 cm tief).',
    'Die Blende davor ist die Klappe: Scharnier unten, sie klappt nach vorne/unten auf.',
    'Hauptplatte: 3 Fächer (die Konsole rechts bleibt frei). Seitenteil: 1 Fach an der Stirnseite.',
    'Nicht im Bereich des Zeichenbretts.',
  ],
  offeneFragen: [
    'Beim Seitenteil „vorne“ als Stirnseite gedeutet (an der Innenkante sitzt die Magnetschiene). Richtig?',
    'Anzahl und Breite der Fächer angenommen; nur 3 cm nutzbare Höhe (Hohlraum 4 cm) – reicht für Stifte, USB-Sticks, Notizblöcke.',
  ],
  parameter: {
    faecher: { label: 'Klappfächer öffnen', min: 0, max: 90, start: 0, schritt: 5, einheit: '°', klick: ['fach-'],
      presets: [{ label: 'Zu', wert: 0 }, { label: 'Offen', wert: 90 }] },
  },
  ansicht: { parameter: { tischhoehe: 1100, faecher: 90, zeichenbrett: 0 } },
  kamera: { position: [0.9, 1.75, 3.4], ziel: [-0.15, 1.0, 2.1] },

  build(ctx) {
    const { THREE } = ctx;
    const H = ctx.param('tischhoehe');
    const a = THREE.MathUtils.degToRad(ctx.param('faecher'));
    const unterZarge = H - SICHTBAR;
    const st = ZARGE_STAERKE;
    const zh = SICHTBAR - PLATTE;

    // --- Blende mit Lücken für die Klappen
    ctx.replace('zarge', () => baueZarge(ctx, H, 2800, {
      innenLuecke: [2000, 2500],
      hauptVorneLuecken: FAECHER.filter((f) => f[3] === 1800).map((f) => [f[1], f[2]]),
      seiteVorneLuecken: FAECHER.filter((f) => f[3] === 2800).map((f) => [f[1], f[2]]),
    }));

    FAECHER.forEach(([id, x0, x1, zv], i) => {
      const g = ctx.group(id, { name: `Klappfach ${i + 1}`, masse: `${x1 - x0} breit, ${TIEFE} tief, ${FACH_H} hoch`, material: 'walnuss + birke' });
      const mesh = (sx, sy, sz, x, y, z, mat, parent = g) => {
        const m = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), ctx.mat(mat));
        m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; m.userData.partId = id;
        parent.add(m);
      };
      // Fach (Schale) hinter der Klappe
      const zHinten = zv - st - TIEFE, zVorn = zv - st, yb = unterZarge + 3;
      const xm = (x0 + x1) / 2, b = x1 - x0 - 6;
      mesh(b, 4, TIEFE, xm, yb + 2, (zHinten + zVorn) / 2, 'birke_multiplex');           // Boden
      mesh(b, FACH_H, 6, xm, yb + FACH_H / 2, zHinten + 3, 'birke_multiplex');           // Rückwand
      mesh(6, FACH_H, TIEFE, x0 + 6, yb + FACH_H / 2, (zHinten + zVorn) / 2, 'birke_multiplex');
      mesh(6, FACH_H, TIEFE, x1 - 6, yb + FACH_H / 2, (zHinten + zVorn) / 2, 'birke_multiplex');
      // Klappe = Stück Blende, Scharnier an der Unterkante außen, klappt nach vorne/unten
      const gelenk = new THREE.Group();
      gelenk.position.set(xm, unterZarge, zv);
      gelenk.rotation.x = a;
      mesh(x1 - x0 - 2, zh - 1, st, 0, zh / 2, -st / 2, 'walnuss', gelenk);
      g.add(gelenk);
    });

    // --- Maße + Markierungen
    ctx.dim('mass-fach-tiefe', { from: [-130, H + 30, 1800 - st - TIEFE], to: [-130, H + 30, 1800 - st], label: '220 tief' });
    ctx.dim('mass-fach-breite', { from: [-380, unterZarge - 30, 1830], to: [120, unterZarge - 30, 1830], label: '500 mm' });
    ctx.dim('mass-fach-hoehe', { from: [-400, unterZarge, 1850], to: [-400, unterZarge + zh, 1850], label: 'Hohlraum 40' });
    ctx.hinweis('Klappfächer Hauptplatte (3 Stück) – Blende klappt nach unten.', [-130, unterZarge, 1830], { masse: ['mass-fach-breite', 'mass-fach-hoehe'], details: ['Fächer X −380…120, 140…640, 760…960.', 'Die Konsole rechts (X 670…730) bleibt frei.'] });
    ctx.hinweis('Flaches Fach im Hohlraum (3 cm hoch, 22 cm tief).', [390, H - 20, 1650], { masse: ['mass-fach-tiefe'], details: ['Für Stifte, USB-Sticks, Notizblöcke.'] });
    ctx.hinweis('Klappfach Seitenteil an der Stirnseite.', [-700, unterZarge, 2830], { details: ['X −960…−440, Z 2560…2780.', 'Nicht im Bereich des Zeichenbretts.'] });
  },
};
