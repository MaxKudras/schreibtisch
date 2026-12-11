// Schritt 27 – Alle genannten Monitore richtig eingezeichnet (statt rosa Platzhalter): großer Monitor oben,
// schmaler Leisten-Monitor unter dem Ultrawide, Seitenmonitor hochkant – mit Rahmen, Bildschirm und Inhalt.
// Spezifikation: docs/schritte/27-monitore-echt.md
import { UW, OBEN, LEISTE, VERT } from './13-monitore.js';
import { spiel, dashboard, leiste, code } from './_bildschirme.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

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
      const m = (geo, mat, x, y, z) => { const k = new THREE.Mesh(geo, typeof mat === 'string' ? ctx.mat(mat) : mat); k.position.set(x, y, z); k.castShadow = true; k.userData.partId = id; g.add(k); return k; };
      m(new RoundedBoxGeometry(b, h, 22, 2, 5), 'kunststoff_schwarz', 0, 0, -6);         // Gehäuse
      m(new THREE.BoxGeometry(b - 10, h - 10, 2), 'bildschirm', 0, 0, 5.2);              // Panel (Rand 5 mm)
      m(new RoundedBoxGeometry(b * 0.32, h * 0.32, 30, 2, 8), 'kunststoff_schwarz', 0, 0, -30); // VESA-Rücken
      m(new THREE.BoxGeometry(b * 0.5, 3, 4), 'alu', 0, -h / 2 + 2, 4);                 // Kinnleiste
      m(new THREE.BoxGeometry(b - 14, h - 14, 0.6), inhalt, 0, 0, 6.5);                  // Bild
      ctx.glow(g, [0, 0, -40], Math.max(b, h) * 1.3, 0x5a7bff, 0.12);                   // schwacher Schein an der Wand dahinter
      return ctx.add(id, g, { name, masse: `${b} × ${h}`, material: 'bildschirm' });
    };
    const obenY = H + UW.unten + UW.h + OBEN.abstand;
    ctx.replace('monitor-oben', () => monitor('monitor-oben', 'Großer Monitor oben (32″ 4K, angenommen)', OBEN.b, OBEN.h + 20, [0, obenY + (OBEN.h + 20) / 2, UW.z + 5], [0, 0, 0], dashboard()));
    ctx.replace('monitor-leiste', () => monitor('monitor-leiste', 'Leisten-Monitor (Musik, Discord, Dokumente)', LEISTE.b, LEISTE.h, [0, H + LEISTE.unten + LEISTE.h / 2, UW.z + 60], [-12, 0, 0], leiste()));
    ctx.replace('monitor-vertikal', () => monitor('monitor-vertikal', 'Seitenmonitor 27″ hochkant', VERT.b, VERT.h, [VERT.x, H + UW.unten + VERT.h / 2, VERT.z], [0, VERT.dreh, 0], code()));
    // Ultrawide: Bild (leuchtende Fläche, gekrümmt wie das Panel)
    ctx.update('monitor-ultrawide', (obj) => {
      const halb = Math.asin(UW.b / 2 / UW.R) * 0.95;
      const geo = new THREE.CylinderGeometry(UW.R - 2, UW.R - 2, UW.h - 24, 64, 1, true, Math.PI - halb, 2 * halb);
      const mat = spiel(true); mat.side = THREE.DoubleSide;
      const yM = H + UW.unten + UW.h / 2;
      const bild = new THREE.Mesh(geo, mat); bild.position.set(0, yM, UW.z + UW.R); bild.userData.partId = 'monitor-ultrawide';
      obj.add(bild);
      // Der Bildschirm leuchtet in den Raum: schwaches, kühles Licht nach vorne + Schein dahinter (Ambilight)
      const sp = new THREE.SpotLight(0xff9a70, 0.9, 1.6, 1.0, 0.9, 2);
      sp.position.set(0, yM, UW.z + 60); const ziel = new THREE.Object3D(); ziel.position.set(0, H, UW.z + 700); obj.add(ziel); sp.target = ziel; obj.add(sp);
      ctx.glow(obj, [0, yM, UW.z - 60], 1700, 0xa24dff, 0.22);
      ctx.lichtfleck(obj, [0, H + 1, UW.z + 330], 1300, 420, 0xff8a60, 0.12);
    });

    ctx.dim('mass-mon-oben', { from: [-OBEN.b / 2, obenY + OBEN.h + 40, UW.z], to: [OBEN.b / 2, obenY + OBEN.h + 40, UW.z], label: '32″ · 712 mm' });
    ctx.dim('mass-mon-leiste', { from: [-LEISTE.b / 2, H + 10, UW.z + 120], to: [LEISTE.b / 2, H + 10, UW.z + 120], label: '700 × 130 mm' });
    ctx.hinweis('Großer Monitor oben: 32″ 4K (16:9).', [0, obenY + OBEN.h / 2, UW.z + 40], { masse: ['mass-mon-oben'], details: ['Modell angenommen (kein Ultrawide, groß, schön).', 'Mit ihm geht der Tisch nur bis ca. 154 cm (Decke).'] });
    ctx.hinweis('Leisten-Monitor unter dem Ultrawide.', [0, H + LEISTE.unten + LEISTE.h, UW.z + 90], { masse: ['mass-mon-leiste'], details: ['Musik, Discord, Einstellungen, Dokumente.'] });
    ctx.hinweis('Seitenmonitor 27″ hochkant.', [VERT.x, H + UW.unten + VERT.h / 2, VERT.z + 40], { details: ['340 × 600 mm, 25° zur Person gedreht.'] });
    ctx.hinweis('Hauptmonitor Samsung Odyssey 49″ Ultrawide.', [0, H + UW.unten + UW.h / 2, UW.z + 40], { details: ['1195 × 362 mm, 1800R gekrümmt.'] });
  },
};
