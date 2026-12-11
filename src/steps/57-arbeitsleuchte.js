// Schritt 57 (Aufgabe 54) – Bewegliche Arbeitsleuchte: Arm drehen, Kopf neigen – Licht genau auf einen Punkt.
// Spezifikation: docs/schritte/57-arbeitsleuchte.md
import { teil, spot } from './_teile.js';
import { LICHT } from './30-bedienung.js';

const A1 = 380, A2 = 340;                     // Armlängen

export default {
  titel: 'Bewegliche Arbeitsleuchte',
  kurz: 'Die Leuchte bekommt einen Gelenkarm: drehen, ausfahren, Kopf neigen – das Licht lässt sich genau auf einen Punkt richten.',
  beschreibung: [
    'Zwei-Gelenk-Arm (38 + 34 cm) auf dem verschiebbaren Fuß: Arm drehen (360°), Reichweite (nah/weit), Kopf neigen.',
    'Der Lichtkegel folgt: der Zielpunkt auf der Platte ist markiert und mit Maß angegeben.',
    'Fuß weiterhin frei verschiebbar (Regler „Leuchte verschieben“), an/aus über die Licht-Szene.',
  ],
  offeneFragen: ['Für Nahsicht (Löten, Malen) zusätzlich eine Lupenleuchte?'],
  parameter: {
    lampe_dreh: { label: 'Leuchte: Arm drehen', min: -180, max: 180, start: 35, schritt: 5, einheit: '°' },
    lampe_weite: { label: 'Leuchte: Reichweite', min: 20, max: 100, start: 70, schritt: 5, einheit: '%' },
    lampe_neig: { label: 'Leuchte: Kopf neigen', min: 0, max: 80, start: 25, schritt: 5, einheit: '°' },
  },
  ansicht: { parameter: { tischhoehe: 1100, licht: 3, lampe_dreh: 35, lampe_weite: 70, lampe_neig: 25 } },
  kamera: { position: [-0.1, 1.95, 2.4], ziel: [-0.6, 1.2, 1.4] },

  build(ctx) {
    const { THREE } = ctx;
    const H = ctx.param('tischhoehe');
    const [, , , an, staerke] = LICHT[Math.round(ctx.param('licht'))];
    const lx = ctx.param('lampe_x'), lz = ctx.param('lampe_z');
    const dreh = THREE.MathUtils.degToRad(ctx.param('lampe_dreh'));
    const w = ctx.param('lampe_weite') / 100;
    const neig = THREE.MathUtils.degToRad(ctx.param('lampe_neig'));
    // Richtung in der Ebene: 0° = zur Person (+Z), positiv = nach rechts
    const dir = new THREE.Vector3(Math.sin(dreh), 0, Math.cos(dreh));
    const schulter = new THREE.Vector3(lx, H + 420, lz);
    // Arm 1 steigt, Arm 2 geht nach vorn/unten – Reichweite über den Ellbogenwinkel
    const e1 = 0.35 + 0.6 * w;                  // Neigung Arm 1 (0 = senkrecht)
    const ell = schulter.clone().add(dir.clone().multiplyScalar(A1 * Math.sin(e1))).add(new THREE.Vector3(0, A1 * Math.cos(e1), 0));
    const e2 = 0.9 + 0.5 * w;
    const kopfP = ell.clone().add(dir.clone().multiplyScalar(A2 * Math.sin(e2))).add(new THREE.Vector3(0, A2 * Math.cos(e2), 0));
    // Lichtrichtung: nach vorn geneigt (neig 0 = senkrecht nach unten, 80 = fast waagrecht)
    const lichtDir = dir.clone().multiplyScalar(Math.sin(neig)).add(new THREE.Vector3(0, -Math.cos(neig), 0)).normalize();
    const tz = (H - kopfP.y) / lichtDir.y;      // Schnitt mit der Platte
    const ziel = kopfP.clone().add(lichtDir.clone().multiplyScalar(Math.max(50, tz)));

    ctx.replace('schreibtischleuchte', () => {
      const t = teil(ctx, 'schreibtischleuchte', { name: `Arbeitsleuchte mit Gelenkarm (${an ? 'an' : 'aus'})`, masse: `Arm ${A1} + ${A2} mm, Fuß Ø 150`, material: 'stahl_schwarz' });
      t.zyl(75, 12, 'stahl_schwarz', lx, H + 6, lz);
      t.zyl(8, 420, 'stahl_schwarz', lx, H + 220, lz);
      t.zyl(12, 26, 'alu', schulter.x, schulter.y, schulter.z, [0, 0, Math.PI / 2]);
      t.kabel(schulter.toArray(), ell.toArray(), 7, 'stahl_schwarz');
      t.zyl(11, 24, 'alu', ell.x, ell.y, ell.z, [0, 0, Math.PI / 2]);
      t.kabel(ell.toArray(), kopfP.toArray(), 6, 'stahl_schwarz');
      // Kopf: Scheibe senkrecht zur Lichtrichtung
      const kopf = new THREE.Group(); kopf.position.copy(kopfP);
      kopf.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), lichtDir); t.g.add(kopf);
      const k = teil(ctx, 'schreibtischleuchte', null, kopf);
      k.zyl(70, 22, 'stahl_schwarz', 0, 0, 0);
      k.zyl(60, 2, an ? 'led_warm' : 'led_aus', 0, -11.5, 0);
      if (an) {
        const sp = spot(ctx, t.g, 0xffd6a0, staerke, kopfP.toArray(), ziel.toArray(), 0.6, 2.2, true);
        sp.position.copy(kopfP.clone().add(lichtDir.clone().multiplyScalar(14)));
        const kk = staerke / 5;
        ctx.glow(t.g, kopfP.clone().add(lichtDir.clone().multiplyScalar(14)).toArray(), 240, 0xffd6a0, 0.5 + 0.4 * kk);
        ctx.lichtkegel(t.g, kopfP.toArray(), ziel.toArray(), 300, 0xffd6a0, 0.5 + 0.5 * kk);
        ctx.lichtfleck(t.g, [ziel.x, H + 1, ziel.z], 650, 650, 0xffd6a0, 0.3 + 0.3 * kk);
      }
      return t.g;
    });
    ctx.dim('mass-leuchte-ziel', { from: [lx, H + 2, lz], to: [ziel.x, H + 2, ziel.z], label: `Lichtpunkt ${Math.round(Math.hypot(ziel.x - lx, ziel.z - lz) / 10)} cm vom Fuß` });
    ctx.hinweis('Arbeitsleuchte: drehen, ausfahren, Kopf neigen.', [kopfP.x, kopfP.y + 80, kopfP.z], {
      masse: ['mass-leuchte-ziel'], details: ['Regler: Arm drehen, Reichweite, Kopf neigen + Fuß verschieben.', `Lichtpunkt jetzt bei X ${Math.round(ziel.x)}, Z ${Math.round(ziel.z)}.`],
    });
  },
};
