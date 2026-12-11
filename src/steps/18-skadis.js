// Schritt 18 (Aufgabe 13) – SKÅDIS-Lochwand hängt an der Hinterkante der oberen Platte und fährt mit.
// Spezifikation: docs/schritte/18-skadis.md
import { SICHTBAR } from './04-platte-zarge.js';

const PL = { h: 560, d: 5, z0: 1000 };
const PLATTEN = [['skadis-links', -440, -60], ['skadis-rechts', 60, 440]];

export default {
  titel: 'SKÅDIS-Lochwand (fährt mit)',
  kurz: 'Zwei Lochplatten hängen hinten an der oberen Platte – beim Hochfahren tauchen sie über der unteren Platte auf.',
  beschreibung: [
    'Hinten an der oberen Hauptplatte hängen zwei SKÅDIS-Lochplatten nach unten (links und rechts der Kabel-Wirbelsäule).',
    'Im Sitzen verschwinden sie hinter der unteren Platte, beim Hochfahren sind sie komplett frei.',
    'Dran hängen Werkzeug (Hammer, Schraubendreher), Tastatur, Maus, Headset.',
    'Die Kabelwanne aus Schritt 8 ist dafür ganz unter die Platte gerückt.',
  ],
  offeneFragen: [
    'Größe 2 × 38 × 56 cm angenommen.',
    'Was dranhängt, darf höchstens ~9 cm abstehen – sonst stößt es beim Runterfahren an die untere Platte.',
  ],
  ansicht: { parameter: { tischhoehe: 1500 } },
  kamera: { position: [0.9, 1.25, 2.6], ziel: [0, 0.95, 1.0] },

  build(ctx) {
    const { THREE } = ctx;
    const H = ctx.param('tischhoehe');
    const oben = H - SICHTBAR, unten = oben - PL.h;
    const lochMat = ctx.mat('kunststoff_weiss');
    for (const [id, x0, x1] of PLATTEN) {
      const g = ctx.group(id, { name: `SKÅDIS-Lochplatte ${id.endsWith('links') ? 'links' : 'rechts'}`, masse: `${x1 - x0} × ${PL.h} × ${PL.d}`, material: 'kunststoff_weiss' });
      const m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, PL.h, PL.d), lochMat);
      m.position.set((x0 + x1) / 2, (oben + unten) / 2, PL.z0 + PL.d / 2); m.castShadow = m.receiveShadow = true; m.userData.partId = id;
      g.add(m);
      // Lochraster (angedeutet)
      const loch = new THREE.BoxGeometry(5, 15, 1);
      for (let y = unten + 30; y < oben - 20; y += 40) for (let x = x0 + 20; x < x1 - 10; x += 40) {
        const l = new THREE.Mesh(loch, ctx.mat('kunststoff_schwarz')); l.position.set(x, y, PL.z0 + PL.d + 0.5); l.userData.partId = id; g.add(l);
      }
    }
    // Werkzeug & Co. (max. 90 mm tief)
    const w = ctx.group('skadis-werkzeug', { name: 'Werkzeug, Tastatur, Maus, Headset', material: 'diverse' });
    const add = (geo, mat, x, y, z, rot) => { const m = new THREE.Mesh(geo, ctx.mat(mat)); m.position.set(x, y, z); if (rot) m.rotation.set(...rot); m.castShadow = true; m.userData.partId = 'skadis-werkzeug'; w.add(m); };
    const z = PL.z0 + PL.d;
    add(new THREE.BoxGeometry(30, 300, 25), 'walnuss', -380, oben - 200, z + 20);                 // Hammerstiel
    add(new THREE.BoxGeometry(110, 35, 35), 'stahl_schwarz', -380, oben - 50, z + 25);           // Hammerkopf
    [-300, -270, -240, -210].forEach((x) => add(new THREE.CylinderGeometry(9, 9, 200, 10), 'kunststoff_schwarz', x, oben - 160, z + 20)); // Schraubendreher
    add(new THREE.BoxGeometry(300, 120, 25), 'kunststoff_schwarz', -250, unten + 120, z + 20, [0, 0, 0]); // Tastatur hochkant
    add(new THREE.TorusGeometry(80, 14, 10, 24, Math.PI), 'kunststoff_schwarz', 250, oben - 140, z + 45); // Headset-Bügel
    add(new THREE.BoxGeometry(40, 70, 50), 'kunststoff_schwarz', 170, oben - 220, z + 45);
    add(new THREE.BoxGeometry(40, 70, 50), 'kunststoff_schwarz', 330, oben - 220, z + 45);
    add(new THREE.BoxGeometry(65, 110, 40), 'kunststoff_weiss', 250, unten + 140, z + 25);        // Maus

    ctx.dim('mass-skadis-hoehe', { from: [470, unten, 1000], to: [470, oben, 1000], label: '560 mm' });
    ctx.dim('mass-skadis-tiefe', { from: [400, unten - 20, 1000], to: [400, unten - 20, 1095], label: 'max. 9 cm abstehen' });
    ctx.hinweis('SKÅDIS links – Werkzeug.', [-250, oben - 100, 1050], { masse: ['mass-skadis-hoehe'], details: ['380 × 560 mm, hängt an der Hinterkante der oberen Platte.', 'Hammer, Schraubendreher, Tastatur.'] });
    ctx.hinweis('SKÅDIS rechts – Headset, Maus.', [250, oben - 300, 1050], { masse: ['mass-skadis-tiefe'], details: ['Höchstens ~9 cm tief, sonst stößt es beim Runterfahren an die untere Platte.'] });
    ctx.hinweis('In der Mitte bleibt die Kabel-Wirbelsäule frei.', [0, unten + 100, 1130], { details: ['Kabelwanne aus Schritt 8 dafür ganz unter die Platte gerückt.'] });
  },
};
