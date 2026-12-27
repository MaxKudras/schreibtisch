// Schritt 76 (Aufgabe 78) – 2 flache Monitore für den unteren Arbeitsplatz an der SKÅDIS-Wand hinten (fahren mit):
// links direkte Konsole (z. B. Router per Serienkabel), rechts Meeting/PC. Die Lochwand wird dafür neu sortiert.
// Spezifikation: docs/schritte/76-monitore-unten.md
import { teil } from './_teile.js';
import { SICHTBAR } from './04-platte-zarge.js';
import { konsole, meeting } from './_bildschirme.js';

// Monitore relativ zur Oberkante der Lochwand (oben = H − 60); 2 × 15,6″ USB-C, Gehäuse 357 × 224 × 9 mm
export const MON_U = { b: 357, h: 224, d: 9, fuge: 6, x0: -250, oben: -15, z: 1010 };

export default {
  titel: '2 Monitore unten (an der Lochwand)',
  kurz: 'Zwei flache 15,6″-Monitore oben in der Mitte der SKÅDIS-Wand: links direkte Konsole (Router/Server), rechts Meeting bzw. PC. Fahren mit der Platte mit.',
  beschreibung: [
    '2 × 15,6″ (357 × 224 × 9 mm, USB-C) an einer Alu-Schiene, die in die Lochwand eingehängt ist – direkt nebeneinander (6 mm Fuge).',
    'Links: direkte Verbindung zum Gerät, an dem du arbeitest (z. B. Router per Konsolenkabel/USB-Seriell-Adapter oder ein Mini-PC). Rechts: dein PC über den KVM – Meeting, Doku, Browser.',
    'Die Tischhöhe stellt die Monitorhöhe ein: bei ca. 1,30 m sind sie für dich an der unteren Platte genau auf Augenhöhe, und die Lochwand ist ganz frei.',
    'Kein Kollisionsrisiko: die Monitore sind nur 1,3 cm dick und hängen im 15-cm-Schlitz hinter der unteren Platte (wie die Lochwand selbst).',
    'Lochwand neu sortiert: Stiftebecher nach links unten, beide Tastaturen hintereinander auf einen Doppelhaken unter die Monitore, Mäuse/Klett/Kabelbinder/ESP-Kästen eine Reihe tiefer.',
    'Die Kamera unten (Schritt 75) liefert das Bild der Werkfläche ins Meeting – siehe rechter Monitor.',
  ],
  offeneFragen: [
    'Größe 15,6″ angenommen: größer geht nur, wenn Werkzeug/Tastaturen von der Lochwand runter müssen (siehe Plan in der Info).',
    'Linker Monitor als direkter Anschluss angenommen (USB-C/HDMI-Umschalter am Monitor). Soll stattdessen ein kleiner Konsolen-PC (Raspberry Pi) fest dran?',
    'Monitore in der Mitte, leicht nach rechts versetzt (Paar-Mitte X 110), weil links die Schrauben-Kästen hängen.',
  ],
  ansicht: { parameter: { tischhoehe: 1300, kamera_unten: 1 } },
  kamera: { position: [0.05, 1.05, 2.35], ziel: [0.1, 1.05, 1.0] },

  build(ctx) {
    const { THREE } = ctx;
    const H = ctx.param('tischhoehe');
    const oben = H - SICHTBAR, Z = 1005;

    // ---------- Lochwand neu sortieren (Teile bleiben dieselben, sie hängen nur woanders)
    const verschiebe = (id, filter, f) => ctx.update(id, (o) => {
      const treffer = [];
      o.traverse((c) => { if (c.isMesh && filter(c.position.x, c.position.y - oben, c)) treffer.push(c); });
      treffer.forEach(f);
    });
    const istHaken = (c) => c.geometry.type === 'CylinderGeometry' && c.geometry.parameters.radiusTop === 3;
    // Mäuse eine Reihe tiefer
    verschiebe('skadis-werkzeug', (x, y) => x >= 190 && x <= 310 && y <= -360 && y >= -450, (c) => { c.position.y -= 35; });
    // Klett, Kabelbinder, ESP-Kästen eine Reihe tiefer
    verschiebe('skadis-ergaenzung', (x, y) => x >= 340 && x <= 640 && y <= -340, (c) => { c.position.y -= 35; });
    // Stiftebecher (mit Ablage) nach links unten
    verschiebe('skadis-werkzeug', (x, y) => x >= -230 && x <= -170 && y >= -210 && y <= -100, (c) => { c.position.x -= 645; c.position.y -= 360; });
    // Tastaturen: hintereinander auf einem Doppelhaken unter den rechten Monitor
    verschiebe('skadis-werkzeug', (x, y) => x >= 200 && x <= 460 && y >= -130 && y <= -40, (c) => { c.position.x -= 60; c.position.y -= 195; });
    verschiebe('skadis-werkzeug', (x, y) => x >= 200 && x <= 460 && y >= -290 && y <= -200, (c) => {
      c.position.x -= 60; c.position.y -= 55;
      if (istHaken(c)) { c.scale.y = 2.4; c.position.z += 21; } else c.position.z += 30;
    });

    // ---------- Monitore
    const t = teil(ctx, 'monitore-unten', { name: '2 Monitore unten (15,6″, an der Lochwand)', masse: `je ${MON_U.b} × ${MON_U.h} × ${MON_U.d} mm`, material: 'bildschirm + alu' });
    const yM = oben + MON_U.oben - MON_U.h / 2, breit = 2 * MON_U.b + MON_U.fuge;
    // Schiene (2 Stück) mit SKÅDIS-Haken, über die Lücke in der Mitte
    [-60, -165].forEach((dy) => {
      t.box(breit - 40, 20, 4, 'alu', MON_U.x0 + breit / 2, oben + dy, Z + 2);
      [MON_U.x0 + 60, MON_U.x0 + breit - 60].forEach((x) => t.zyl(3, 8, 'alu', x, oben + dy + 8, Z + 1, [Math.PI / 2, 0, 0]));
    });
    const bilder = [konsole('router', 1024, 640, 'Router  · Konsole (seriell, 115200)', '#4fd18b', [
      'router# show interfaces status', 'Port  Name     Status   Vlan  Speed', 'gi0/1 Uplink   connected trunk 1G', 'gi0/2 Homelab  connected 20    1G',
      'gi0/3 IoT      connected 30    1G', 'gi0/4 Gast     notconnect 40', '!router# conf t', '!router(config)# interface gi0/4', '!router(config-if)# switchport access vlan 40',
    ]), meeting()];
    [0, 1].forEach((i) => {
      const x = MON_U.x0 + MON_U.b / 2 + i * (MON_U.b + MON_U.fuge);
      t.box(MON_U.b, MON_U.h, MON_U.d, 'kunststoff_schwarz', x, yM, MON_U.z + MON_U.d / 2);
      const s = new THREE.Mesh(new THREE.PlaneGeometry(MON_U.b - 10, MON_U.h - 18), bilder[i]);
      s.position.set(x, yM + 3, MON_U.z + MON_U.d + 0.6); s.userData.partId = 'monitore-unten'; t.g.add(s);
      t.box(MON_U.b - 120, 4, 4, 'alu', x, yM - MON_U.h / 2 + 4, MON_U.z + MON_U.d + 1);
    });
    t.kabel([MON_U.x0 + MON_U.b - 20, yM, MON_U.z - 2], [MON_U.x0 + MON_U.b - 20, oben + 40, Z + 30], 2.5);
    t.kabel([MON_U.x0 + breit - 30, yM, MON_U.z - 2], [MON_U.x0 + breit - 30, oben + 40, Z + 30], 2.5);

    // ---------- Maße + Markierungen
    ctx.dim('mass-mon-unten-breite', { from: [MON_U.x0, yM + MON_U.h / 2 + 12, MON_U.z + 20], to: [MON_U.x0 + breit, yM + MON_U.h / 2 + 12, MON_U.z + 20], label: `2 × 15,6″ · ${breit} mm` });
    ctx.dim('mass-mon-unten-hoehe', { from: [MON_U.x0 + breit + 25, 650, MON_U.z + 20], to: [MON_U.x0 + breit + 25, yM - MON_U.h / 2, MON_U.z + 20], label: `Unterkante ${Math.round(yM - MON_U.h / 2 - 650)} mm über der unteren Platte` });
    ctx.hinweis('Links: direkte Konsole (Router/Server).', [MON_U.x0 + MON_U.b / 2, yM, MON_U.z + 40], {
      masse: ['mass-mon-unten-breite', 'mass-mon-unten-hoehe'],
      details: ['Direkt am Gerät, an dem du unten arbeitest: Konsolenkabel → USB-Seriell-Adapter → Monitor-Eingang (bzw. Mini-PC).', 'Unabhängig vom PC – läuft auch, wenn der PC im Meeting voll ist.', 'Ideal bei ca. 1,25–1,35 m Tischhöhe (Augenhöhe an der unteren Platte).'],
    });
    ctx.hinweis('Rechts: Meeting / PC (über den KVM).', [MON_U.x0 + MON_U.b * 1.5 + MON_U.fuge, yM, MON_U.z + 40], {
      details: ['Videokonferenz mit dem Bild der Kamera unten (Werkfläche von oben).', 'Tastatur + Maus: die Tastaturen hängen direkt darunter – abnehmen und loslegen.'],
    });
    ctx.hinweis('Lochwand neu sortiert.', [500, oben - 330, Z + 80], {
      details: ['Tastaturen: beide hintereinander auf einem Doppelhaken unter dem rechten Monitor.', 'Mäuse, Klett, Kabelbinder, ESP-Kästen: eine Reihe (3,5 cm) tiefer.', 'Stiftebecher: links unten neben dem Hammer.', 'Werkzeug, Koffer, Schrauben-Kästen, Headsets: unverändert.'],
    });
  },
};
