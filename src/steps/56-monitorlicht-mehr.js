// Schritt 56 (Aufgabe 53) – Mehr Monitorlicht: Lichtleiste auch auf dem hochkant-Monitor + Bias-Licht hinter den Monitoren.
// Spezifikation: docs/schritte/56-monitorlicht-mehr.md
import { teil, spot } from './_teile.js';
import { UW, OBEN, VERT } from './13-monitore.js';

export default {
  titel: 'Mehr Monitorlicht',
  kurz: 'Zweite Monitor-Lichtleiste auf dem hochkant-Monitor + Bias-Licht hinter allen Monitoren – hängt am Monitorlicht-Regler.',
  beschreibung: [
    'Lichtleiste (35 cm) auf dem hochkant-Monitor rechts: leuchtet Organizer, Maus und Handy-Bereich aus.',
    'Bias-Licht: LED-Streifen auf der Rückseite von Ultrawide und großem Monitor leuchten weich nach hinten – schont die Augen im Dunkeln.',
    'Beides gedimmt mit dem vorhandenen Regler „Monitorlicht“ (und dem Drehregler auf dem Tisch).',
  ],
  offeneFragen: ['Bias-Licht warmweiß angenommen – oder in der Ambiente-Farbe?'],
  ansicht: { parameter: { tischhoehe: 1100, monitorlicht: 100 } },
  kamera: { position: [0.4, 1.9, 3.0], ziel: [0.2, 1.45, 1.4] },

  build(ctx) {
    const { THREE } = ctx;
    const H = ctx.param('tischhoehe');
    const k = ctx.param('monitorlicht') / 100;
    const t = teil(ctx, 'monitorlicht-2', { name: `Monitorlicht hochkant + Bias-Licht (${Math.round(k * 100)} %)`, masse: 'Leiste 350 × 25 × 40', material: 'alu + LED' });
    // Leiste auf dem hochkant-Monitor (gedreht wie der Monitor)
    const kopf = new THREE.Group(); kopf.position.set(VERT.x, H + VERT.unten + VERT.h, VERT.z); kopf.rotation.y = THREE.MathUtils.degToRad(VERT.dreh); t.g.add(kopf);
    const l = teil(ctx, 'monitorlicht-2', null, kopf);
    l.box(330, 22, 40, 'alu', 0, 12, 30);
    l.box(310, 3, 28, k > 0 ? 'led_warm' : 'led_aus', 0, 0.5, 40);
    l.box(40, 30, 30, 'stahl_schwarz', 0, 5, -5);
    if (k > 0) {
      const v = new THREE.Vector3(0, -2, 45).applyEuler(kopf.rotation).add(kopf.position);
      spot(ctx, t.g, 0xffe2b8, 2.2 * k, v.toArray(), [620, H, 1650], 0.85, 1.6);
      ctx.glow(t.g, v.toArray(), 240, 0xffe2b8, 0.3 * k);
      ctx.lichtfleck(t.g, [620, H + 25, 1600], 600, 500, 0xffe2b8, 0.22 * k);
    }
    // Bias-Licht hinter Ultrawide + großem Monitor
    const yUW = H + UW.unten + UW.h / 2, yO = H + UW.unten + UW.h + OBEN.abstand + OBEN.h / 2;
    [[UW.b - 120, yUW, UW.z - 70], [OBEN.b - 80, yO, UW.z - 30]].forEach(([b, y, z]) => {
      t.box(b, 4, 4, k > 0 ? 'led_warm' : 'led_aus', 0, y, z);
      if (k > 0) ctx.glow(t.g, [0, y, z - 40], b * 1.1, 0xffd6a0, 0.28 * k);
    });
    ctx.hinweis('Zweite Lichtleiste auf dem hochkant-Monitor.', [VERT.x, H + VERT.unten + VERT.h + 60, VERT.z], { details: ['35 cm, leuchtet Organizer + Maus aus.', 'Gedimmt mit dem Monitorlicht-Regler.'] });
    ctx.hinweis('Bias-Licht hinter den Monitoren.', [0, yO + 250, UW.z - 60], { details: ['LED-Streifen hinten an Ultrawide + großem Monitor, warmweiß.'] });
  },
};
