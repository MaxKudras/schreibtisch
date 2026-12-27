// Schritt 79 (Aufgabe 83) – Handyhalterung als Monitor-Verlängerung, Wireless-Laden in der Halterung.
// Spezifikation: docs/schritte/79-handy-tutorial.md
import { teil } from './_teile.js';
import { UW } from './13-monitore.js';
import { REGAL } from './72-seiten-turm.js';
import { tutorial } from './_bildschirme.js';

// Handy-Mitte (X/Z) links neben dem Ultrawide, Höhe = Mitte des Ultrawide; dreht zu dir (Auge X 0, Z 2150)
export const HANDY = { x: -600, z: 1460, b: 150, h: 72, d: 8 };
const POSTEN = { x: REGAL.x1 - 10, z: REGAL.z1 - 10 };   // vorderer rechter Regal-Pfosten (20 × 20)

export default {
  titel: 'Handy als 4. Bildschirm',
  kurz: 'Handyhalterung links neben dem Ultrawide in Monitorhöhe – Tutorials laufen wie auf einem Zusatz-Monitor, lädt kabellos in der Halterung.',
  beschreibung: [
    'Der Arm sitzt am vorderen rechten Pfosten des Eck-Regals und hält das Handy direkt links neben dem Ultrawide – gleiche Höhe wie die Monitor-Mitte, zu dir gedreht.',
    'So liegt ein Video-Tutorial in derselben Blickzone wie die Monitore: Kopf nicht senken, nur die Augen bewegen.',
    'Der MagSafe/Qi2-Ladepuck ist IN der Halterung (Ring-LED zeigt „lädt“). Die separate Ladefläche (Schritt 60) entfällt.',
    'Antippen dreht das Handy hochkant ↔ quer (Regler „Handy hochkant / quer“). Höhe folgt automatisch dem Monitor-Regler.',
  ],
  offeneFragen: [
    'Links neben dem Ultrawide angenommen (rechts steht der Hochkant-Monitor). Lieber zwischen Ultrawide und Hochkant-Monitor?',
    'Wenn das Mikrofon vor dir steht, verdeckt es das Handy teilweise – beim Tutorial Mikro wegschwenken (antippen).',
    'Arm am Regal-Pfosten angenommen (fährt mit der Platte mit, keine Klemme auf der Platte nötig).',
  ],
  ansicht: { parameter: { tischhoehe: 1100, handy: 90, mikrofon: 0 } },
  kamera: { position: [0.1, 1.55, 2.3], ziel: [-0.5, 1.38, 1.42] },

  build(ctx) {
    const { THREE } = ctx;
    const H = ctx.param('tischhoehe');
    const quer = ctx.param('handy') >= 45;
    const yM = H + UW.unten + UW.h / 2;
    const dreh = Math.atan2(0 - HANDY.x, 2150 - HANDY.z);

    // alte Lösungen weg: Ständer rechts vorne + separate Ladefläche
    if (ctx.has('ladeflaeche')) ctx.remove('ladeflaeche');
    ['mass-qi', 'mass-handy'].forEach((m) => { try { ctx.removeDim(m); } catch (e) { /* schon weg */ } });

    ctx.replace('handyhalterung', () => {
      const t = teil(ctx, 'handyhalterung', { name: `Handyhalterung am Regal (${quer ? 'quer' : 'hochkant'}, lädt kabellos)`, masse: 'Arm ≈ 120 mm, Puck Ø 56', material: 'alu + stahl_schwarz' });
      // Klemme am Pfosten + Kugelgelenk-Arm zum Kopf
      t.box(34, 40, 34, 'stahl_schwarz', POSTEN.x, yM, POSTEN.z);
      t.zyl(4, 10, 'alu', POSTEN.x + 18, yM, POSTEN.z, [0, 0, Math.PI / 2]);
      const kopfPos = [HANDY.x - Math.sin(dreh) * 22, yM, HANDY.z - Math.cos(dreh) * 22];
      t.kabel([POSTEN.x + 15, yM, POSTEN.z + 10], kopfPos, 7, 'alu');
      t.kugel(11, 'stahl_schwarz', ...kopfPos);
      // Kopf: dreht zu dir, darin Ladepuck mit Ring-LED, darauf das Handy
      const kopf = new THREE.Group(); kopf.position.set(HANDY.x, yM, HANDY.z); kopf.rotation.y = dreh; t.g.add(kopf);
      const k = teil(ctx, 'handyhalterung', null, kopf);
      k.zyl(28, 10, 'stahl_weiss', 0, 0, -14, [Math.PI / 2, 0, 0]);
      k.torus(25, 1.5, 'led_cyan', 0, 0, -19.5);
      const d = new THREE.Group(); d.rotation.z = quer ? Math.PI / 2 : 0; kopf.add(d);
      const h = teil(ctx, 'handyhalterung', null, d);
      h.box(HANDY.h, HANDY.b, HANDY.d, 'kunststoff_schwarz', 0, 0, -5);
      // Bild: quer = Tutorial (aufrecht), hochkant = normaler Bildschirm
      const s = quer
        ? new THREE.Mesh(new THREE.PlaneGeometry(HANDY.b - 8, HANDY.h - 6), tutorial())
        : new THREE.Mesh(new THREE.PlaneGeometry(HANDY.h - 6, HANDY.b - 8), ctx.mat('bildschirm_an'));
      if (quer) s.rotation.z = -Math.PI / 2;
      s.position.set(0, 0, -0.9); s.userData.partId = 'handyhalterung'; d.add(s);
      // Ladekabel am Pfosten nach unten in die Wanne
      t.kabel([POSTEN.x, yM - 20, POSTEN.z - 12], [POSTEN.x, H + 2, POSTEN.z - 12], 2, 'kunststoff_schwarz');
      ctx.glow(kopf, [0, 0, 10], 180, 0x7fc8ff, 0.22);
      return t.g;
    });

    ctx.dim('mass-handy-hoehe', { from: [HANDY.x - 110, H, HANDY.z], to: [HANDY.x - 110, yM, HANDY.z], label: `Mitte ${Math.round(yM - H)} mm = Mitte Ultrawide` });
    ctx.dim('mass-handy-abstand', { from: [HANDY.x + 80, yM - 60, HANDY.z], to: [-UW.b / 2, yM - 60, HANDY.z], label: 'neben dem Ultrawide' });
    ctx.hinweis('Handy als 4. Bildschirm: Tutorial in Monitorhöhe, lädt in der Halterung (antippen: quer/hochkant).', [HANDY.x, yM + 110, HANDY.z], {
      masse: ['mass-handy-hoehe', 'mass-handy-abstand'],
      details: [
        `Mitte X ${HANDY.x}, Z ${HANDY.z}, ${Math.round(THREE.MathUtils.radToDeg(dreh))}° zu dir gedreht.`,
        'Arm am vorderen rechten Pfosten des Eck-Regals – fährt mit der Platte mit.',
        'Ladepuck (MagSafe/Qi2) im Kopf, Ring-LED = lädt. Ladefläche aus Schritt 60 entfernt.',
      ],
    });
  },
};
