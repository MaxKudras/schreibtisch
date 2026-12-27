// Schritt 8 (Aufgabe 3) – Kabelweg: Kanal oben → flexible Wirbelsäule (fährt mit) → Hauptorganisierer unter der unteren Platte.
// Spezifikation: docs/schritte/08-kabelweg.md
import { PLATTE } from './04-platte-zarge.js';
import { UNTERPLATTE } from './05-unterplatte-boxen.js';

const KANAL_H = 38;                                  // aus Schritt 7
// Korrektur 11.12.: Wirbelsäule nicht mehr in der Mitte, sondern direkt hinter dem linken Bein (Bein X −797…−703, Z 1275…).
// Z 1090…1150 liegt im Schlitz der unteren Platte; davor bleibt Platz für SKÅDIS-Werkzeug (steht max. bis Z 1065 ab).
const SPINE = { x0: -760, x1: -680, z0: 1090, z1: 1150, segment: 40 };
const DUCT = { z0: 1128, z1: 1150, x1: -340 };   // flacher Kanal unten zur Wanne (hinter dem Werkzeugkoffer vorbei)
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

    // Anschluss: flacher Kanal von der Wirbelsäule waagerecht nach rechts, dann nach vorne in die linke Seite der Wanne
    const kanal = (x0, x1, y0, y1, z0, z1) => { const m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), ctx.mat('kunststoff_schwarz')); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); m.castShadow = true; m.userData.partId = 'kabelspine'; spine.add(m); };
    kanal(SPINE.x0, DUCT.x1, unten - 40, unten + 20, DUCT.z0, DUCT.z1);
    kanal(DUCT.x1 - 60, DUCT.x1, unten - 40, unten + 20, DUCT.z1, WANNE.z0 + 4);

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
    ctx.dim('mass-spine-laenge', { from: [SPINE.x1 + 30, unten, 1120], to: [SPINE.x1 + 30, oben, 1120], label: `Wirbelsäule ${Math.round(L / 10)} cm` });
    ctx.dim('mass-wanne-breit', { from: [x0, y0 - 30, z1], to: [x1, y0 - 30, z1], label: '800 mm' });
    ctx.dim('mass-wanne-tief', { from: [x1 + 30, y0, z0], to: [x1 + 30, y0, z1], label: '240 mm' });

    // --- Markierungen
    ctx.hinweis('Organisierer oben = Kabelkanal unter der Klappe (Schritt 7).', [-300, oben, 1110], { details: ['Hier kommen die Kabel der Geräte auf der Platte an.'] });
    ctx.hinweis('Flexible Kabel-Wirbelsäule hinter dem linken Bein – fährt mit.', [(SPINE.x0 + SPINE.x1) / 2, (oben + unten) / 2, SPINE.z1], { masse: ['mass-spine-laenge'], details: ['80 × 60 mm, X −760…−680, Z 1090…1150 – direkt hinter dem linken Bein, von vorne kaum zu sehen (Korrektur 11.12., vorher Mitte).', 'Oben am linken Ende des Kabelkanals, unten flacher Kanal (22 mm) hinter dem SKÅDIS-Werkzeug zur Wanne.', 'Die Mitte der Lochwand ist jetzt frei.'] });
    ctx.hinweis('Hauptorganisierer unter der unteren Platte (Kabelwanne).', [-350, y0 + 70, 1450], { masse: ['mass-wanne-breit', 'mass-wanne-tief'], details: ['X −400…400, Z 1210…1450, Y 460…600 – ganz unter der Platte, hinten bleibt der Freiraum frei.'] });
    ctx.hinweis('Steckdosenleisten – hier kommen alle Stecker zusammen.', [250, y0 + 40, 1300], { details: ['2 Leisten à 60 cm (angenommen).'] });
  },
};
