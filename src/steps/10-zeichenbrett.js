// Schritt 10 (Aufgabe 5) – Seitenteil oben: 20 cm fest, 50 cm hochklappbares Zeichenbrett (+10 cm Verlängerung), Rest fest.
// Spezifikation: docs/schritte/10-zeichenbrett.md
import { PLATTE, SICHTBAR, baueZarge } from './04-platte-zarge.js';
import { schiene } from './09-magnetschiene.js';

const BRETT = { z0: 2000, z1: 2500 };
const KANTE = -400;     // Innenkante = Scharnier
const AUSSEN = -1000;
const VERL = 100;

export default {
  titel: 'Zeichenbrett im Seitenteil',
  kurz: 'Seitenteil oben: 20 cm fest, dann 50 cm zum Hochklappen (Zeichnen/Moodboard) mit 10 cm Verlängerung, Rest fest.',
  beschreibung: [
    'Die ersten 20 cm des Seitenteils (an der Hauptplatte) bleiben fest.',
    'Die nächsten 50 cm sind ein Brett, das du hochklappst – zum Zeichnen, Illustrieren, Planen, als Moodboard.',
    'Unten am Brett ist eine 10-cm-Verlängerung: ausgeklappt wird das Brett 70 statt 60 cm hoch, eingeklappt liegt sie unter dem Brett.',
    'Die restlichen 30 cm sind wieder fest.',
    'Regler „Zeichenbrett“ und „Verlängerung“ zum Ausprobieren.',
  ],
  offeneFragen: [
    'Scharnier an der Innenkante (zu dir), die Außenkante hebt sich – wie ein Zeichentisch. Richtig?',
    'Eingeklappt liegt die Verlängerung unter dem Brett; die Blende ist dort an der Innenkante offen – ok?',
    'Die Magnetschiene oben gibt es dadurch nur noch an den festen Stücken.',
  ],
  parameter: {
    zeichenbrett: { label: 'Zeichenbrett hochklappen', min: 0, max: 75, start: 0, schritt: 5, einheit: '°', klick: ['zeichenbrett'], klickWerte: [0, 60],
      presets: [{ label: 'Flach', wert: 0 }, { label: 'Zeichnen', wert: 60 }] },
    verlaengerung: { label: 'Verlängerung ausklappen', min: 0, max: 180, start: 0, schritt: 5, einheit: '°', klick: ['zeichenbrett-verlaengerung'],
      presets: [{ label: 'Eingeklappt', wert: 0 }, { label: 'Ausgeklappt', wert: 180 }] },
  },
  ansicht: { parameter: { tischhoehe: 750, zeichenbrett: 60, verlaengerung: 180 } },
  kamera: { position: [0.9, 1.45, 3.4], ziel: [-0.6, 0.95, 2.25] },

  build(ctx) {
    const { THREE } = ctx;
    const H = ctx.param('tischhoehe');
    const a = THREE.MathUtils.degToRad(ctx.param('zeichenbrett'));
    const v = THREE.MathUtils.degToRad(ctx.param('verlaengerung'));
    const unten = H - PLATTE;
    const holz = ctx.mat('walnuss');
    const mesh = (id, sx, sy, sz, x, y, z) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), holz);
      m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; m.userData.partId = id;
      return m;
    };

    // --- Seitenteil: nur noch die festen Stücke
    ctx.replace('platte-seite', () => {
      const g = ctx.group('platte-seite', { name: 'Seitenteil Walnuss (feste Stücke)', masse: '600 × 200 + 600 × 300', material: 'walnuss' });
      g.add(mesh('platte-seite', 600, PLATTE, 200, -700, unten + PLATTE / 2, 1900));
      g.add(mesh('platte-seite', 600, PLATTE, 300, -700, unten + PLATTE / 2, 2650));
      return g;
    });

    // --- Zeichenbrett: Scharnier oben an der Innenkante, Außenkante hebt sich
    const brett = ctx.group('zeichenbrett', { name: 'Zeichenbrett (hochklappbar)', masse: `600 × 500, ${ctx.param('zeichenbrett')}°`, material: 'walnuss' });
    const gelenk = new THREE.Group();
    gelenk.position.set(KANTE, H, (BRETT.z0 + BRETT.z1) / 2);
    gelenk.rotation.z = -a;
    const breite = BRETT.z1 - BRETT.z0 - 4;
    gelenk.add(mesh('zeichenbrett', KANTE - AUSSEN - 2, PLATTE, breite, (AUSSEN - KANTE) / 2, -PLATTE / 2, 0));
    brett.add(gelenk);

    // --- Verlängerung: Scharnier an der unteren Innenkante des Bretts.
    //     180° = in einer Ebene mit dem Brett (ausgeklappt), 0° = unter das Brett geklappt (liegt im Hohlraum)
    const verl = ctx.group('zeichenbrett-verlaengerung', { name: 'Verlängerung 10 cm', masse: `100 × 500, ${ctx.param('verlaengerung')}°`, material: 'walnuss' });
    const gelenk2 = new THREE.Group();
    gelenk2.position.set(KANTE - PLATTE * Math.sin(a), H - PLATTE * Math.cos(a), gelenk.position.z);
    gelenk2.rotation.z = -a - Math.PI + v;
    // Endet vor der Konsole der vorderen Säule (Z 2470), damit sie eingeklappt nicht anstößt
    const vz0 = BRETT.z0 + 2, vz1 = 2465;
    gelenk2.add(mesh('zeichenbrett-verlaengerung', VERL, PLATTE, vz1 - vz0, VERL / 2 + 2, PLATTE / 2, (vz0 + vz1) / 2 - gelenk.position.z));
    verl.add(gelenk2);

    // --- Blende an der Innenkante unter dem Brett offen (Platz für die eingeklappte Verlängerung)
    ctx.replace('zarge', () => baueZarge(ctx, H, 2800, { innenLuecke: [BRETT.z0, BRETT.z1] }));

    // --- Magnetschiene oben nur noch an den festen Stücken
    ctx.replace('magnetschiene-oben', () => schiene(ctx, 'magnetschiene-oben', 'Magnetschiene obere Platte', H - SICHTBAR, H, [[1820, BRETT.z0], [BRETT.z1, 2780]]));

    // --- Maße
    ctx.dim('mass-fest-vorn', { from: [AUSSEN - 30, H + 30, 1800], to: [AUSSEN - 30, H + 30, BRETT.z0], label: '200 fest' });
    ctx.dim('mass-brett', { from: [AUSSEN - 30, H + 30, BRETT.z0], to: [AUSSEN - 30, H + 30, BRETT.z1], label: '500 Brett' });
    ctx.dim('mass-fest-hinten', { from: [AUSSEN - 30, H + 30, BRETT.z1], to: [AUSSEN - 30, H + 30, 2800], label: '300 fest' });
    ctx.dim('mass-brett-hoehe', { from: [KANTE + 60, H, BRETT.z1 + 30], to: [KANTE + 60, H + 600 * Math.sin(a), BRETT.z1 + 30], label: 'Brett 600 (+100)' });

    // --- Markierungen
    const spitze = [KANTE - 600 * Math.cos(a), H + 600 * Math.sin(a), (BRETT.z0 + BRETT.z1) / 2];
    ctx.hinweis('Erste 20 cm bleiben fest.', [-700, H, 1900], { masse: ['mass-fest-vorn'], details: ['Z 1800…2000.'] });
    ctx.hinweis('50 cm Zeichenbrett – hochklappbar (Zeichnen, Moodboard).', spitze, { masse: ['mass-brett', 'mass-brett-hoehe'], details: ['600 × 500 mm, Scharnier an der Innenkante.', 'Regler „Zeichenbrett“ 0–75°.'] });
    ctx.hinweis('10 cm Verlängerung: ausgeklappt 70 statt 60 cm.', [KANTE + 40, H - 40, BRETT.z0 + 50], { details: ['Eingeklappt liegt sie unter dem Brett (Blende dort offen).', 'Sie ist 46 statt 50 cm breit, damit sie nicht an die Konsole der vorderen Säule stößt.', 'Regler „Verlängerung“.'] });
    ctx.hinweis('Restliche 30 cm fest.', [-700, H, 2650], { masse: ['mass-fest-hinten'], details: ['Z 2500…2800.'] });
  },
};
