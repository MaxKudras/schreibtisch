// Schritt 16 (Aufgabe 11) – Licht: freie Leuchte, Monitorlicht + Drehregler, LED-Leisten für die untere Ebene.
// Spezifikation: docs/schritte/16-licht.md
import { obenLage } from './13-monitore.js';

export default {
  titel: 'Licht',
  kurz: 'Frei platzierbare Leuchte, Monitorlicht mit eigenem Drehregler, LED-Leisten, die die untere Ebene ausleuchten.',
  beschreibung: [
    'Eine Schreibtischleuchte mit Magnet-/Klemmfuß – frei auf der oberen Platte platzierbar (hier hinten links).',
    'Lichtleiste auf dem oberen Monitor; ein separater Drehregler stellt Helligkeit und Lichtfarbe ein.',
    'LED-Leisten unter der Traverse und unter dem Träger des Seitenteils leuchten auf die untere Platte (Bastelecke).',
    'Je höher die obere Platte fährt, desto größer die ausgeleuchtete Fläche – die Leisten sitzen über den Schlitzen, stoßen also nie an.',
  ],
  offeneFragen: [
    'Braucht die Bastelecke auch bei Sitzhöhe Licht (dann zusätzlich LEDs unter der unteren Platte)?',
    'Leuchtenmodell und Positionen angenommen.',
  ],
  ansicht: { parameter: { tischhoehe: 1300 } },
  kamera: { position: [2.3, 2.0, 4.4], ziel: [-0.15, 1.15, 1.5] },

  build(ctx) {
    const { THREE } = ctx;
    const H = ctx.param('tischhoehe');
    const LAGE = obenLage(H), MON_OBEN = LAGE.obenY - H, MZ = LAGE.obenZ - 1205;   // Monitorlicht folgt dem oberen Monitor (Korrektur 11.12.)

    // --- Schreibtischleuchte
    const lampe = ctx.group('schreibtischleuchte', { name: 'Schreibtischleuchte (frei platzierbar)', material: 'stahl_schwarz' });
    const add = (g, geo, mat, x, y, z, rot) => { const m = new THREE.Mesh(geo, ctx.mat(mat)); m.position.set(x, y, z); if (rot) m.rotation.set(...rot); m.castShadow = true; m.userData.partId = g.userData.partId; g.add(m); return m; };
    lampe.userData.partId = 'schreibtischleuchte';
    const lx = -850, lz = 1180;
    add(lampe, new THREE.CylinderGeometry(75, 75, 12, 32), 'stahl_schwarz', lx, H + 6, lz);
    add(lampe, new THREE.CylinderGeometry(8, 8, 420, 12), 'stahl_schwarz', lx, H + 220, lz);
    add(lampe, new THREE.CylinderGeometry(7, 7, 380, 12), 'stahl_schwarz', lx + 150, H + 520, lz + 70, [0.4, 0, -1.1]);
    add(lampe, new THREE.BoxGeometry(220, 20, 60), 'stahl_schwarz', lx + 320, H + 590, lz + 140, [0.15, 0, -0.15]);
    add(lampe, new THREE.BoxGeometry(200, 3, 45), 'led_warm', lx + 320, H + 578, lz + 140, [0.15, 0, -0.15]);

    // --- Monitorlicht + Drehregler
    const ml = ctx.group('monitorlicht', { name: 'Monitorlicht (Lichtleiste)', masse: '500 × 25 × 40', material: 'alu' });
    ml.userData.partId = 'monitorlicht';
    add(ml, new THREE.BoxGeometry(500, 25, 40), 'alu', 0, H + MON_OBEN + 12, 1215 + MZ);
    add(ml, new THREE.BoxGeometry(480, 3, 30), 'led_warm', 0, H + MON_OBEN + 1, 1225 + MZ);
    const dr = ctx.group('licht-drehregler', { name: 'Drehregler Monitorlicht (Helligkeit/Farbe)', masse: 'Ø 60', material: 'alu' });
    dr.userData.partId = 'licht-drehregler';
    add(dr, new THREE.CylinderGeometry(30, 32, 28, 40), 'alu', 420, H + 14, 1650);
    add(dr, new THREE.TorusGeometry(31, 2, 8, 40), 'led_warm', 420, H + 2, 1650, [Math.PI / 2, 0, 0]);

    // --- LED-Leisten für die untere Ebene (an der oberen Platte, über den Schlitzen)
    const tUnten = H - 20 - 60;  // Unterkante Traverse/Träger
    ctx.box('led-unten-haupt', { size: [1880, 6, 30], from: [-940, tUnten - 6, 1030], material: 'led_warm', name: 'LED-Leiste unten (Hauptteil)' });
    ctx.box('led-unten-seite', { size: [30, 6, 1380], from: [-970, tUnten - 6, 1080], material: 'led_warm', name: 'LED-Leiste unten (Seitenteil)' });

    // --- Maße + Markierungen
    ctx.dim('mass-led-hoehe', { from: [300, 650, 1050], to: [300, tUnten - 6, 1050], label: `${Math.round((tUnten - 656) / 10)} cm über der unteren Platte` });
    ctx.hinweis('Schreibtischleuchte – frei auf der Platte platzierbar.', [lx + 320, H + 620, lz + 140], { details: ['Magnet-/Klemmfuß Ø 150 (angenommen).'] });
    ctx.hinweis('Monitorlicht auf dem oberen Monitor.', [0, H + MON_OBEN + 40, 1215 + MZ], { details: ['Lichtleiste 500 mm, leuchtet auf die Platte.'] });
    ctx.hinweis('Separater Drehregler: Helligkeit + Lichtfarbe.', [420, H + 40, 1650], { details: ['Ø 60 mm, X 420, Z 1650.'] });
    ctx.hinweis('LED-Leisten leuchten die untere Ebene aus (Bastelecke).', [-600, tUnten - 10, 1050], { masse: ['mass-led-hoehe'], details: ['Unter der Traverse (Hauptteil) und unter dem Träger (Seitenteil).', 'Über den Schlitzen → bei jeder Höhe kollisionsfrei.'] });
  },
};
