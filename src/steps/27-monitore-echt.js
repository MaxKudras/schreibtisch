// Schritt 27 – Alle genannten Monitore richtig eingezeichnet (statt rosa Platzhalter): großer Monitor oben,
// schmaler Leisten-Monitor unter dem Ultrawide, Seitenmonitor hochkant – mit Rahmen, Bildschirm und Inhalt.
// Spezifikation: docs/schritte/27-monitore-echt.md
import { UW, OBEN, LEISTE, VERT } from './13-monitore.js';

export default {
  titel: 'Alle Monitore eingezeichnet',
  kurz: 'Statt rosa Platzhalter jetzt echte Monitore: 32″ oben, Leisten-Monitor unter dem Ultrawide, 27″ hochkant rechts – mit Bildinhalt.',
  beschreibung: [
    'Hauptmonitor bleibt der Samsung Odyssey 49″ Ultrawide (jetzt mit Fuß-/Rückseite und Bild).',
    'Oben: großer 32″-4K-Monitor (16:9, kein Ultrawide) – z. B. für Dashboard/Dokumente.',
    'Unter dem Ultrawide: schmaler Leisten-Monitor (70 × 13 cm) für Musik, Discord, Einstellungen, Dokumente.',
    'Rechts: 27″ hochkant, zur Person gedreht – für Chats, Code, lange Seiten.',
  ],
  offeneFragen: [
    'Modelle angenommen: oben 32″ 4K (z. B. OLED), Leiste ~28″ Bar-Display (Größe wie vorher), rechts 27″ hochkant.',
    'Decke: mit dem oberen Monitor geht der Tisch nur bis ca. 154 cm – darüber stößt er an die Decke.',
  ],
  ansicht: { parameter: { tischhoehe: 750, klappe: 0 } },
  kamera: { position: [0.25, 1.5, 3.0], ziel: [0.1, 1.2, 1.3] },

  build(ctx) {
    const { THREE } = ctx;
    const H = ctx.param('tischhoehe');
    /** Monitor als Gruppe um seine Mitte: Rahmen, Bildschirm, Inhalt (farbige Fenster). */
    const monitor = (id, name, b, h, mitte, rot, inhalt) => {
      const g = new THREE.Group();
      g.position.set(...mitte); g.rotation.set(...rot.map((d) => THREE.MathUtils.degToRad(d)));
      const m = (geo, mat, x, y, z) => { const k = new THREE.Mesh(geo, ctx.mat(mat)); k.position.set(x, y, z); k.castShadow = true; k.userData.partId = id; g.add(k); };
      m(new THREE.BoxGeometry(b, h, 22), 'kunststoff_schwarz', 0, 0, -6);                // Gehäuse
      m(new THREE.BoxGeometry(b - 14, h - 14, 2), 'bildschirm', 0, 0, 6);                // Panel
      m(new THREE.BoxGeometry(b * 0.3, h * 0.3, 30), 'kunststoff_schwarz', 0, 0, -30);  // VESA-Rücken
      inhalt.forEach(([x, y, w, hh, mat]) => m(new THREE.BoxGeometry(w * (b - 30), hh * (h - 30), 1), mat, (x - 0.5) * (b - 30) + w * (b - 30) / 2, (0.5 - y) * (h - 30) - hh * (h - 30) / 2, 7.5));
      return ctx.add(id, g, { name, masse: `${b} × ${h}`, material: 'bildschirm' });
    };
    const obenY = H + UW.unten + UW.h + OBEN.abstand;
    ctx.replace('monitor-oben', () => monitor('monitor-oben', 'Großer Monitor oben (32″ 4K, angenommen)', OBEN.b, OBEN.h + 20, [0, obenY + (OBEN.h + 20) / 2, UW.z + 5], [0, 0, 0], [
      [0.02, 0.04, 0.3, 0.42, 'led_rgb'], [0.35, 0.04, 0.63, 0.2, 'touch_glas'], [0.35, 0.28, 0.3, 0.18, 'led_warm'], [0.68, 0.28, 0.3, 0.18, 'touch_glas'], [0.02, 0.52, 0.96, 0.42, 'bildschirm_an'],
    ]));
    ctx.replace('monitor-leiste', () => monitor('monitor-leiste', 'Leisten-Monitor (Musik, Discord, Dokumente)', LEISTE.b, LEISTE.h, [0, H + LEISTE.unten + LEISTE.h / 2, UW.z + 60], [-12, 0, 0], [
      [0.02, 0.1, 0.22, 0.8, 'pflanze'], [0.26, 0.1, 0.24, 0.8, 'led_rgb'], [0.52, 0.1, 0.2, 0.8, 'touch_glas'], [0.74, 0.1, 0.24, 0.8, 'led_warm'],
    ]));
    ctx.replace('monitor-vertikal', () => monitor('monitor-vertikal', 'Seitenmonitor 27″ hochkant', VERT.b, VERT.h, [VERT.x, H + UW.unten + VERT.h / 2, VERT.z], [0, VERT.dreh, 0], [
      [0.04, 0.03, 0.92, 0.08, 'led_rgb'], [0.04, 0.14, 0.92, 0.38, 'touch_glas'], [0.04, 0.56, 0.92, 0.4, 'bildschirm_an'],
    ]));
    // Ultrawide: Bild (leuchtende Fläche, gekrümmt wie das Panel)
    ctx.update('monitor-ultrawide', (obj) => {
      const halb = Math.asin(UW.b / 2 / UW.R) * 0.95;
      const geo = new THREE.CylinderGeometry(UW.R - 2, UW.R - 2, UW.h - 24, 64, 1, true, Math.PI - halb, 2 * halb);
      const mat = ctx.mat('bildschirm_an').clone(); mat.side = THREE.DoubleSide;
      const bild = new THREE.Mesh(geo, mat); bild.position.set(0, H + UW.unten + UW.h / 2, UW.z + UW.R); bild.userData.partId = 'monitor-ultrawide';
      obj.add(bild);
    });

    ctx.dim('mass-mon-oben', { from: [-OBEN.b / 2, obenY + OBEN.h + 40, UW.z], to: [OBEN.b / 2, obenY + OBEN.h + 40, UW.z], label: '32″ · 712 mm' });
    ctx.dim('mass-mon-leiste', { from: [-LEISTE.b / 2, H + 10, UW.z + 120], to: [LEISTE.b / 2, H + 10, UW.z + 120], label: '700 × 130 mm' });
    ctx.hinweis('Großer Monitor oben: 32″ 4K (16:9).', [0, obenY + OBEN.h / 2, UW.z + 40], { masse: ['mass-mon-oben'], details: ['Modell angenommen (kein Ultrawide, groß, schön).', 'Mit ihm geht der Tisch nur bis ca. 154 cm (Decke).'] });
    ctx.hinweis('Leisten-Monitor unter dem Ultrawide.', [0, H + LEISTE.unten + LEISTE.h, UW.z + 90], { masse: ['mass-mon-leiste'], details: ['Musik, Discord, Einstellungen, Dokumente.'] });
    ctx.hinweis('Seitenmonitor 27″ hochkant.', [VERT.x, H + UW.unten + VERT.h / 2, VERT.z + 40], { details: ['340 × 600 mm, 25° zur Person gedreht.'] });
    ctx.hinweis('Hauptmonitor Samsung Odyssey 49″ Ultrawide.', [0, H + UW.unten + UW.h / 2, UW.z + 40], { details: ['1195 × 362 mm, 1800R gekrümmt.'] });
  },
};
