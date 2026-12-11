// Schritt 8 (Aufgabe 3) – Kabelweg: Kanal oben → flexible Wirbelsäule (fährt mit) → Hauptorganisierer unter der unteren Platte.
// Spezifikation: docs/schritte/08-kabelweg.md
import { PLATTE } from './04-platte-zarge.js';
import { UNTERPLATTE } from './05-unterplatte-boxen.js';

const KANAL_H = 38;                                  // aus Schritt 7
const SPINE = { x0: -40, x1: 40, z0: 1100, z1: 1160, segment: 40 };
const WANNE = { x0: -400, x1: 400, y0: 460, z0: 1210, z1: 1450 }; // ganz unter der Platte → hinten bleibt der Freiraum frei (SKÅDIS)
const WANNE_OBEN = UNTERPLATTE.BOX_H - 10;           // 600: hängt unter der unteren Platte
const WAND = 4;

export default {
  titel: 'Kabelweg nach unten',
  kurz: 'Vom Kanal unter der Klappe läuft eine flexible Kabel-Wirbelsäule nach unten in den Hauptorganisierer unter der unteren Platte.',
  beschreibung: [
    'Oben sammelt der Kabelkanal unter der Klappe (Schritt 7) die Kabel – das ist der Organisierer der oberen Platte.',
    'Eine flexible Kabel-Wirbelsäule fährt mit der Platte mit und läuft durch den 20-cm-Freiraum zwischen den Boxen nach unten.',
    'Unter der unteren Platte hängt der Hauptorganisierer: eine Kabelwanne mit den Steckdosenleisten, in der auch die Überlänge der Wirbelsäule liegt.',
    'So hängen an der oberen Platte kaum Kabel – alles Dicke (Netzteile, Leisten) ist unten.',
  ],
  offeneFragen: [
    'Kabelführung als Wirbelsäule mit Kabelspeicher in der Wanne angenommen (bei 71,5 cm nur ~6 cm sichtbar, bei 200 cm ~1,3 m).',
    'Größe und Lage der Wanne (80 × 40 cm, 14 cm hoch) angenommen.',
    'Seitenteil vorerst ohne eigene Führung (weniger Kabel) – bei Bedarf über den Schlitz links.',
  ],
  ansicht: { parameter: { tischhoehe: 1100, klappe: 0 } },
  kamera: { position: [1.35, 1.1, 0.25], ziel: [0, 0.75, 1.2] },

  build(ctx) {
    const { THREE } = ctx;
    const H = ctx.param('tischhoehe');
    const oben = H - PLATTE - KANAL_H;                // Unterkante Kabelkanal
    const unten = 520;                                // Wirbelsäule endet seitlich an der Wanne (Anschluss hinten)

    // --- Wirbelsäule: Glieder mit kleinen Lücken, Länge folgt der Tischhöhe
    const spine = ctx.group('kabelspine', { name: 'Kabel-Wirbelsäule (fährt mit)', masse: `80 × 60, sichtbar ${Math.round(oben - unten)} mm`, material: 'kunststoff_schwarz' });
    const L = oben - unten;
    const n = Math.max(1, Math.round(L / SPINE.segment));
    const seg = L / n;
    for (let i = 0; i < n; i++) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(SPINE.x1 - SPINE.x0, seg * 0.82, SPINE.z1 - SPINE.z0), ctx.mat('kunststoff_schwarz'));
      m.position.set((SPINE.x0 + SPINE.x1) / 2, unten + seg * (i + 0.5), (SPINE.z0 + SPINE.z1) / 2);
      m.castShadow = true;
      m.userData.partId = 'kabelspine';
      spine.add(m);
    }

    // Anschluss: kurzer Kanal von der Wirbelsäule waagerecht in die Rückwand der Wanne
    spine.add((() => { const m = new THREE.Mesh(new THREE.BoxGeometry(80, 60, WANNE.z0 - SPINE.z1 + 4), ctx.mat('kunststoff_schwarz')); m.position.set(0, unten - 10, (SPINE.z1 + WANNE.z0) / 2); m.userData.partId = 'kabelspine'; return m; })());

    // --- Hauptorganisierer: offene Wanne unter der unteren Platte
    const wanne = ctx.group('hauptorganisierer', { name: 'Hauptorganisierer (Kabelwanne)', masse: '800 × 140 × 400', material: 'stahl_schwarz' });
    const w = (x0, x1, y0, y1, z0, z1) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), ctx.mat('stahl_schwarz'));
      m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
      m.castShadow = m.receiveShadow = true;
      m.userData.partId = 'hauptorganisierer';
      wanne.add(m);
    };
    const { x0, x1, y0, z0, z1 } = WANNE;
    w(x0, x1, y0, y0 + WAND, z0, z1);                   // Boden
    w(x0, x1, y0, WANNE_OBEN, z0, z0 + WAND);           // hinten
    w(x0, x1, y0, WANNE_OBEN, z1 - WAND, z1);           // vorne
    w(x0, x0 + WAND, y0, WANNE_OBEN, z0, z1);           // links
    w(x1 - WAND, x1, y0, WANNE_OBEN, z0, z1);           // rechts

    // --- Steckdosenleisten in der Wanne
    ctx.box('steckdosenleiste-1', { size: [600, 40, 60], from: [-300, y0 + WAND, 1260], material: 'kunststoff_weiss', radius: 4, name: 'Steckdosenleiste 1' });
    ctx.box('steckdosenleiste-2', { size: [600, 40, 60], from: [-300, y0 + WAND, 1350], material: 'kunststoff_weiss', radius: 4, name: 'Steckdosenleiste 2' });

    // --- Maße
    ctx.dim('mass-spine-laenge', { from: [80, unten, 1130], to: [80, oben, 1130], label: `Wirbelsäule ${Math.round(L / 10)} cm` });
    ctx.dim('mass-wanne-breit', { from: [x0, y0 - 30, z1], to: [x1, y0 - 30, z1], label: '800 mm' });
    ctx.dim('mass-wanne-tief', { from: [x1 + 30, y0, z0], to: [x1 + 30, y0, z1], label: '240 mm' });

    // --- Markierungen
    ctx.hinweis('Organisierer oben = Kabelkanal unter der Klappe (Schritt 7).', [-300, oben, 1110], { details: ['Hier kommen die Kabel der Geräte auf der Platte an.'] });
    ctx.hinweis('Flexible Kabel-Wirbelsäule – fährt mit der Platte mit.', [0, (oben + unten) / 2, 1160], { masse: ['mass-spine-laenge'], details: ['80 × 60 mm, X −40…40, Z 1100…1160 im Freiraum zwischen den Boxen.', 'Unten waagerechter Anschluss in die Rückwand der Wanne; Überlänge liegt in der Wanne.'] });
    ctx.hinweis('Hauptorganisierer unter der unteren Platte (Kabelwanne).', [-350, y0 + 70, 1450], { masse: ['mass-wanne-breit', 'mass-wanne-tief'], details: ['X −400…400, Z 1210…1450, Y 460…600 – ganz unter der Platte, hinten bleibt der Freiraum frei.'] });
    ctx.hinweis('Steckdosenleisten – hier kommen alle Stecker zusammen.', [250, y0 + 40, 1300], { details: ['2 Leisten à 60 cm (angenommen).'] });
  },
};
