// Schritt 12 (Aufgabe 7) – Müll: Einwurf oben → Teleskop-Röhre → durch die untere Platte → Eimer in der rechten Box;
// zweiter Einwurf in der unteren Platte. Spezifikation: docs/schritte/12-muell.md
import { PLATTE } from './04-platte-zarge.js';
import { baueUnterplatte, UNTERPLATTE } from './05-unterplatte-boxen.js';
import { SAEULEN_NEU, UNTERPLATTE_KONTUR, UNTERPLATTE_NOTIZ } from './06-unterplatte-kuerzen.js';

export const OBEN = { x: 850, z: 1500, r: 55 };
export const UNTEN = { x: 850, z: 1280, r: 50 };
const EIMER = { x0: 770, x1: 940, y0: 30, y1: 410, z0: 1220, z1: 1600 };

export default {
  titel: 'Müll-Einwurf mit Röhre',
  kurz: 'Loch in der oberen Platte → Röhre, die bei jeder Höhe passt → durch die untere Platte → Eimer; zweites Loch unten.',
  beschreibung: [
    'Oben rechts ein Einwurf für trockenen Müll (Papier, Plastik).',
    'Eine Teleskop-Röhre verbindet ihn mit dem Eimer – sie fährt mit der Platte mit, auch im Stehen fällt der Müll richtig.',
    'Die Röhre geht durch die untere Platte in einen Eimer in der rechten Box.',
    'Die untere Platte hat einen eigenen Einwurf daneben; eine Rutsche führt in denselben Eimer.',
  ],
  offeneFragen: [
    'Lage rechts (über der rechten Box, vor dem Seitenmonitor) und Eimer in der Box (~20 l) angenommen – woanders?',
    'Die Box braucht vorne eine Tür/einen Auszug für den Eimer – kommt mit Aufgabe 15.',
  ],
  ansicht: { parameter: { tischhoehe: 1100 } },
  kamera: { position: [1.75, 1.35, 2.55], ziel: [0.8, 0.75, 1.35] },

  build(ctx) {
    const { THREE } = ctx;
    const H = ctx.param('tischhoehe');
    const Y = UNTERPLATTE.OBERKANTE;
    const zyl = (id, r, y0, y1, x, z, mat, offen = true) => {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, y1 - y0, 32, 1, offen), ctx.mat(mat));
      m.material = m.material.clone(); m.material.side = THREE.DoubleSide;
      m.position.set(x, (y0 + y1) / 2, z); m.castShadow = true; m.userData.partId = id;
      return m;
    };
    const ring = (id, r, y, x, z) => {
      const g = new THREE.Group();
      const m = new THREE.Mesh(new THREE.RingGeometry(r - 10, r + 6, 40), ctx.mat('alu'));
      m.rotation.x = -Math.PI / 2; m.position.set(x, y + 1, z); m.userData.partId = id;
      const loch = new THREE.Mesh(new THREE.CircleGeometry(r - 10, 40), ctx.mat('kunststoff_schwarz'));
      loch.rotation.x = -Math.PI / 2; loch.position.set(x, y - 4, z); loch.userData.partId = id;
      g.add(m, loch);
      return g;
    };

    // --- Einwurf oben (Ring bündig in der Platte)
    ctx.add('muell-einwurf-oben', ring('muell-einwurf-oben', OBEN.r, H, OBEN.x, OBEN.z), { name: 'Müll-Einwurf oben Ø 110', material: 'alu' });

    // --- Röhre: Teleskop zwischen den Platten (wie die Säulen) + feste Röhre durch die untere Platte bis in den Eimer
    const roehre = ctx.group('muellroehre', { name: 'Müllröhre (teleskopisch)', masse: `Ø 100/90/80, Länge ${Math.round(H - PLATTE - Y)} mm + fest ${Y - EIMER.y1} mm`, material: 'kunststoff_schwarz' });
    const L = H - PLATTE - Y;
    [[50, 0, 0.42], [45, 0.28, 0.72], [40, 0.58, 1]].forEach(([r, a, b]) => {
      roehre.add(zyl('muellroehre', r, Y + a * L, Y + b * L, OBEN.x, OBEN.z, 'kunststoff_schwarz'));
    });
    roehre.add(zyl('muellroehre', 55, EIMER.y1 - 20, Y, OBEN.x, OBEN.z, 'kunststoff_schwarz'));

    // --- Untere Platte: Loch für die Röhre + eigener Einwurf
    ctx.replace('unterplatte', () => baueUnterplatte(ctx, UNTERPLATTE_KONTUR, `${UNTERPLATTE_NOTIZ}, 2 Müll-Löcher`, SAEULEN_NEU, [
      { x: OBEN.x, z: OBEN.z, r: 57 }, { x: UNTEN.x, z: UNTEN.z, r: UNTEN.r },
    ]));
    const einwurf = ring('muell-einwurf-unten', UNTEN.r, Y, UNTEN.x, UNTEN.z);
    // Rutsche schräg vom unteren Einwurf in den Eimer
    const von = new THREE.Vector3(UNTEN.x, Y - 40, UNTEN.z), bis = new THREE.Vector3(UNTEN.x, EIMER.y1 - 10, UNTEN.z + 60);
    const rutsche = new THREE.Mesh(new THREE.CylinderGeometry(45, 45, von.distanceTo(bis), 24, 1, true), ctx.mat('kunststoff_schwarz'));
    rutsche.position.copy(von.clone().add(bis).multiplyScalar(0.5));
    rutsche.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), von.clone().sub(bis).normalize());
    rutsche.userData.partId = 'muell-einwurf-unten';
    einwurf.add(rutsche);
    ctx.add('muell-einwurf-unten', einwurf, { name: 'Müll-Einwurf unten Ø 100 + Rutsche', material: 'alu' });

    // --- Eimer in der rechten Box
    ctx.box('muelleimer', { size: [EIMER.x1 - EIMER.x0, EIMER.y1 - EIMER.y0, EIMER.z1 - EIMER.z0], from: [EIMER.x0, EIMER.y0, EIMER.z0], material: 'kunststoff_weiss', radius: 8, name: 'Mülleimer (~20 l, in der rechten Box)' });

    // --- Maße + Markierungen
    ctx.dim('mass-roehre', { from: [OBEN.x + 90, Y, OBEN.z], to: [OBEN.x + 90, H - PLATTE, OBEN.z], label: `Röhre ${Math.round(L / 10)} cm` });
    ctx.dim('mass-einwurf-abstand', { from: [OBEN.x, Y + 10, OBEN.z], to: [UNTEN.x, Y + 10, UNTEN.z], label: '200 mm' });
    ctx.hinweis('Müll-Einwurf in der oberen Platte.', [OBEN.x, H, OBEN.z], { details: ['Ø 110 mm, X 850, Z 1500 (rechts, vor dem Seitenmonitor; Lage angenommen).'] });
    ctx.hinweis('Teleskop-Röhre – passt bei jeder Tischhöhe.', [OBEN.x - 50, (Y + H) / 2, OBEN.z], { masse: ['mass-roehre'], details: ['3 Stufen wie die Säulen, steckt bei 71,5 cm fast ganz in der festen Röhre.'] });
    ctx.hinweis('Eigener Einwurf in der unteren Platte (Rutsche in denselben Eimer).', [UNTEN.x, Y, UNTEN.z], { masse: ['mass-einwurf-abstand'], details: ['Ø 100 mm, X 850, Z 1280.'] });
    ctx.hinweis('Mülleimer (~20 l) in der rechten Box.', [EIMER.x0, 300, EIMER.z1], { details: ['170 × 380 × 380 mm – Box bekommt vorne eine Tür (Aufgabe 15).'] });
  },
};
