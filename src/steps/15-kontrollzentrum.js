import { lcdTaste } from './_tasten.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
// Schritt 15 (Aufgabe 10) – Smart-Home-Kontrollzentrum auf dem festen Stück des Seitenteils.
// Spezifikation: docs/schritte/15-kontrollzentrum.md
export const P = { x0: -980, x1: -420, z0: 1820, z1: 1980 };

/**
 * Kontrollzentrum als Gruppe in lokalen Koordinaten (x nach rechts, z zur Person, y nach oben, Ursprung = hintere linke
 * Ecke der Oberfläche). pos = [x, y, z] der Ecke, dreh = Drehung um Y in Grad. Knöpfe tragen userData.aktion
 * (wird vom Viewer ausgeführt, sobald die Regler dazu existieren – siehe Schritt „Bedienung“).
 */
export function bauePult(ctx, pos, dreh = 0, aufbau = false) {
  const { THREE } = ctx;
  const g = new THREE.Group();
  g.position.set(...pos); g.rotation.y = THREE.MathUtils.degToRad(dreh);
  const add = (geo, mat, x, y, z, rot, aktion) => {
    const m = new THREE.Mesh(geo, typeof mat === 'string' ? ctx.mat(mat) : mat); m.position.set(x, y, z); if (rot) m.rotation.set(...rot);
    m.castShadow = true; m.userData.partId = 'kontrollzentrum'; if (aktion) m.userData.aktion = aktion; g.add(m); return m;
  };
  const B = (sx, sy, sz) => new THREE.BoxGeometry(sx, sy, sz);
  const Z = (r, h) => new THREE.CylinderGeometry(r, r, h, 24);
  const W = P.x1 - P.x0, T = P.z1 - P.z0, z = (abs) => abs - P.z0;
  const y = aufbau ? 15 : 0;                    // aufgesetzt (15 mm Pult) oder bündig eingelassen
  if (aufbau) add(new RoundedBoxGeometry(W, 15, T, 2, 5), 'stahl_schwarz', W / 2, 7.5, T / 2);
  else add(B(W, 4, T), 'stahl_schwarz', W / 2, -1, T / 2);
  add(B(W - 12, 0.8, T - 12), 'alu', W / 2, y + 0.4, T / 2);                       // gebürstete Deckplatte

  let x = 30;
  const schieber = [['Licht', 'monitorlicht'], ['Musik'], ['Temperatur'], ['Lüftung', 'absaugung']];
  schieber.forEach(([label, param], i) => {
    add(B(8, 2, 110), 'kunststoff_schwarz', x, y + 2, z(1900));
    add(B(22, 14, 14), i % 2 ? 'led_warm' : 'alu', x, y + 8, z(1870 + i * 18), null, param ? { label: `Schieber ${label}`, umschalten: param } : null);
    x += 34;
  });
  x += 10;
  const schalter = [['Licht an/aus', 'licht', [0, 1]], ['Monitorlicht an/aus', 'monitorlicht', [0, 100]], ['Absaugung an/aus', 'absaugung'], ['LED unten', 'licht', [4, 1]]];
  schalter.forEach(([label, param, werte]) => {
    add(B(18, 6, 30), 'kunststoff_schwarz', x, y + 3, z(1900));
    add(B(6, 18, 6), 'alu', x, y + 12, z(1895), [THREE.MathUtils.degToRad(20), 0, 0], { label: `Schalter ${label}`, umschalten: param, werte });
    x += 28;
  });
  x += 10;
  for (let i = 0; i < 2; i++) {
    add(Z(16, 18), 'stahl_schwarz', x + 10, y + 9, z(1865), null, { label: i ? 'Drehregler Monitorlicht' : 'Drehregler Tischhöhe', umschalten: i ? 'monitorlicht' : 'tischhoehe', werte: i ? [0, 50, 100] : [750, 1100, 2000] });
    add(B(2.5, 1, 12), 'led_warm', x + 10, y + 18.6, z(1865) - 6);                   // Markierung
    add(Z(16, 18), 'stahl_schwarz', x + 10, y + 9, z(1912));
    add(B(2.5, 1, 12), 'led_rgb', x + 10, y + 18.6, z(1912) - 6);
    x += 40;
  }
  // Hebel: Tisch hoch/runter
  add(B(20, 6, 60), 'kunststoff_schwarz', x, y + 3, z(1900));
  add(Z(4, 60), 'alu', x, y + 28, z(1890), [THREE.MathUtils.degToRad(-20), 0, 0], { label: 'Hebel Tisch Sitzen/Max', umschalten: 'tischhoehe', werte: [750, 2000] });
  add(new THREE.SphereGeometry(10, 16, 12), 'kunststoff_schwarz', x, y + 56, z(1880), null, { label: 'Hebel Tisch Sitzen/Max', umschalten: 'tischhoehe', werte: [750, 2000] });
  x += 40;
  add(Z(14, 3), 'touch_glas', x, y + 2, z(1870));
  add(Z(12, 10), 'alu', x, y + 5, z(1935));
  add(B(3, 3, 12), 'kunststoff_schwarz', x, y + 11, z(1935));
  x += 50;
  const rot = new THREE.MeshStandardMaterial({ color: 0xd62828, roughness: 0.4, emissive: 0x400000 });
  add(Z(30, 10), 'stahl_schwarz', x, y + 5, z(1900));
  add(Z(24, 18), rot, x, y + 14, z(1900), null, { label: 'ALLES AUS', setze: { licht: 0, monitorlicht: 0, absaugung: 0 } });
  const szenen = [['#7b3fe4', 'Gaming', { licht: 2, tischhoehe: 750 }], ['#d9922e', 'Lesen', { licht: 3 }], ['#2f4cff', 'TV', { licht: 4, monitorlicht: 0 }], ['#3a8f5a', 'Arbeit', { licht: 1, monitorlicht: 100 }]];
  szenen.forEach(([farbe, label, setze], i) => {
    add(B(50, 4, 26), 'kunststoff_schwarz', 330 + i * 52, y + 2, z(1962));
    add(B(46, 8, 22), lcdTaste(label, farbe), 330 + i * 52, y + 4, z(1962), null, { label: `Szene ${label}`, setze });
  });
  return { gruppe: g, rechts: x };
}

export default {
  titel: 'Kontrollzentrum Smart Home',
  kurz: 'Pult mit Schiebern, Schaltern, Drehreglern, Hebel, Fingerabdruck, Schlüssel, Alles-Aus-Knopf und Szenen-Knöpfen.',
  beschreibung: [
    'Auf dem festen 20-cm-Stück des Seitenteils (an der Ecke, links neben dir) sitzt das Kontrollzentrum.',
    '4 Schieber (Licht, Musik, Temperatur, Lüftung), 4 Kippschalter, 2 Drehregler, 1 Hebel.',
    'Fingerabdruck-Sensor und Schlüsselschalter, großer roter Alles-Aus-Knopf.',
    'Szenen-Knöpfe: Gaming, Lesen, TV, Arbeit – sie schalten Licht, Musik, Lüftung passend um.',
  ],
  offeneFragen: [
    'Lage auf dem festen Stück des Seitenteils und Größe (56 × 16 cm) angenommen.',
    'Auswahl/Anzahl der Bedienelemente angenommen – was genau brauchst du?',
  ],
  ansicht: { parameter: { tischhoehe: 750, zeichenbrett: 0 } },
  kamera: { position: [-0.35, 1.25, 2.35], ziel: [-0.7, 0.75, 1.9] },

  build(ctx) {
    const H = ctx.param('tischhoehe');
    const { gruppe, rechts } = bauePult(ctx, [P.x0, H, P.z0]);
    ctx.add('kontrollzentrum', gruppe, { name: 'Kontrollzentrum Smart Home', masse: '560 × 160 mm', material: 'alu + kunststoff' });
    const y = H, x = P.x0 + rechts;

    ctx.dim('mass-pult', { from: [P.x0, y + 40, P.z0 - 10], to: [P.x1, y + 40, P.z0 - 10], label: '560 mm' });
    ctx.hinweis('Kontrollzentrum Smart Home auf dem festen Stück des Seitenteils.', [(P.x0 + P.x1) / 2, y + 30, P.z0], { masse: ['mass-pult'], details: ['560 × 160 mm, X −980…−420, Z 1820…1980.'] });
    ctx.hinweis('Schieber (Licht, Musik, Temperatur, Lüftung) + Kippschalter.', [P.x0 + 90, y + 20, 1900], { details: ['4 Schieber, 4 Kippschalter.'] });
    ctx.hinweis('Großer roter Alles-Aus-Knopf.', [x, y + 30, 1900], { details: ['Daneben Fingerabdruck-Sensor und Schlüsselschalter.'] });
    ctx.hinweis('Szenen-Knöpfe: Gaming, Lesen, TV, Arbeit.', [P.x0 + 410, y + 15, 1960], { details: ['Schalten Licht, Musik, Lüftung passend um.'] });
  },
};
