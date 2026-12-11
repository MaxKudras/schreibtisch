// Schritt 49 (Aufgabe 46) – Kameralicht (Key Light) an einer Stange rechts am Tisch.
// Spezifikation: docs/schritte/49-kameralicht.md
import { teil, spot } from './_teile.js';

const STANGE = { x: 975, z: 1460 };

export default {
  titel: 'Kameralicht',
  kurz: 'LED-Flächenlicht (Key Light) an einer Stange rechts – leuchtet dein Gesicht für die Webcam weich aus.',
  beschreibung: [
    'Stange mit Klemme an der rechten Kante, Flächenlicht 35 × 25 cm rechts außen in Kopfhöhe, schräg auf dich gerichtet.',
    'Dimmbar 0–100 %, Farbtemperatur neutral (4500 K). Fährt mit der Platte mit → passt im Sitzen und Stehen.',
  ],
  offeneFragen: ['Ein Licht rechts angenommen (Key Light). Zweites Licht links als Aufhellung?'],
  parameter: {
    kameralicht: { label: 'Kameralicht', min: 0, max: 100, start: 0, schritt: 10, einheit: '%', klick: ['kameralicht'], klickWerte: [0, 100] },
  },
  ansicht: { parameter: { tischhoehe: 1100, kameralicht: 100 } },
  kamera: { position: [-0.3, 1.75, 2.9], ziel: [0.6, 1.5, 1.7] },

  build(ctx) {
    const { THREE } = ctx;
    const H = ctx.param('tischhoehe');
    const p = ctx.param('kameralicht') / 100;
    const t = teil(ctx, 'kameralicht', { name: `Kameralicht (${Math.round(p * 100)} %)`, masse: 'Panel 350 × 250, Stange 700', material: 'alu' });
    t.box(40, 20, 60, 'stahl_schwarz', STANGE.x, H + 10, STANGE.z);
    t.box(40, 80, 10, 'stahl_schwarz', STANGE.x, H - 20, STANGE.z - 35);
    t.zyl(9, 700, 'alu', STANGE.x, H + 360, STANGE.z);
    const panel = new THREE.Vector3(1080, H + 620, 1560);
    t.kabel([STANGE.x, H + 620, STANGE.z], [panel.x - 10, panel.y, panel.z - 20], 7, 'alu');
    const gesicht = new THREE.Vector3(0, H + 480, 2150);
    const kopf = new THREE.Group(); kopf.position.copy(panel); t.g.add(kopf);
    // +Z des Panels zeigt auf das Gesicht (Gierwinkel + Neigung, ohne Rollen)
    const r = gesicht.clone().sub(panel);
    kopf.rotation.set(-Math.atan2(r.y, Math.hypot(r.x, r.z)), Math.atan2(r.x, r.z), 0, 'YXZ');
    const k = teil(ctx, 'kameralicht', null, kopf);
    k.box(350, 250, 30, 'stahl_schwarz', 0, 0, 0);
    k.box(330, 230, 2, p > 0 ? 'led_tageslicht' : 'led_aus', 0, 0, 16);
    if (p > 0) {
      const g = t.g;
      ctx.glow(kopf, [0, 0, 40], 600, 0xf4f0e8, 0.35 * p);
      spot(ctx, g, 0xfff3e6, 6 * p, panel.toArray(), [0, H + 300, 2150], 0.55, 3.2);
      ctx.lichtkegel(g, panel.toArray(), [100, H + 380, 2100], 420, 0xfff3e6, 0.25 * p);
    }
    ctx.dim('mass-kameralicht', { from: [STANGE.x + 40, H, STANGE.z], to: [STANGE.x + 40, H + 620, STANGE.z], label: '62 cm über der Platte' });
    ctx.hinweis('Kameralicht rechts – antippen: an/aus (dimmbar).', [panel.x, panel.y + 180, panel.z], {
      masse: ['mass-kameralicht'], details: ['Klemme an der rechten Kante (X 975, Z 1460).', 'Panel 35 × 25 cm, neutralweiß, zielt auf dein Gesicht.'],
    });
  },
};
