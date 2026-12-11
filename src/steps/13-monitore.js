// Schritt 13 (Aufgabe 8) – Monitore: Samsung 49″ Ultrawide, großer Monitor darüber, vertikaler Seitenmonitor,
// schmaler Leisten-Monitor darunter; Stange an der festen Leiste. Spezifikation: docs/schritte/13-monitore.md

const DECKE = 2500;
// Korrektur 11.12. (2): Monitore enger + tiefer: Leiste 45° gekippt, Ultrawide direkt darüber (170 → 118),
// oberer Monitor 10° nach vorne geneigt mit 12 mm Fuge, Seitenmonitor 15 mm neben dem Ultrawide, Webcam an den rechten Rand.
export const UW = { b: 1195, h: 362, R: 1800, z: 1200, unten: 118 };     // Samsung Odyssey 49″ (Gehäuse), 1800R
export const OBEN = { b: 948, h: 400, abstand: 12, kipp: 10 };            // 40″ 21:9; kipp = nach vorne geneigt (°)
export const LEISTE = { b: 700, h: 130, mitte: 64, kipp: 45, z: 1265 };   // mitte = Höhe der Mitte über der Platte; kipp = nach hinten (°)
export const VERT = { b: 340, h: 600, x: 768, z: 1375, dreh: -25, unten: 118 };
// Korrektur 11.12. (3): Nutzer stellt Höhen + Seitenmonitor selbst ein (Regler, 1-mm-Schritte). Die Werte oben sind nur
// Startwerte – build() überschreibt sie mit den Reglern, alle späteren Schritte lesen dieselben Objekte.

/** Lage des oberen Monitors (Gehäuse 420 hoch, kippt um die Unterkante nach vorne). */
export function obenLage(H) {
  const k = OBEN.kipp * Math.PI / 180, hh = OBEN.h + 20;
  const unten = H + UW.unten + UW.h + OBEN.abstand, z0 = UW.z + 5;
  return { unten, kipp: k, y: unten + hh / 2 * Math.cos(k), z: z0 + hh / 2 * Math.sin(k), obenY: unten + hh * Math.cos(k), obenZ: z0 + hh * Math.sin(k) };
}
const STANGE = { x: 0, z0: 1005, z1: 1045, b: 50, h: 1000 };

export default {
  titel: 'Monitore',
  kurz: 'Samsung 49″ Ultrawide als Hauptmonitor, großer Monitor darüber, vertikaler Seitenmonitor, schmale Leiste darunter.',
  beschreibung: [
    'Hauptmonitor: Samsung Odyssey 49″ Ultrawide (gekrümmt), mittig.',
    'Darüber ein zweiter großer Monitor (Modell noch offen → rosa Platzhalter).',
    'Rechts ein Seitenmonitor hochkant (Platzhalter).',
    'Unter dem Ultrawide ein schmaler, langer Monitor für Musik, Discord, Einstellungen, Dokumente (Platzhalter).',
    'Alles hängt an einer Monitorstange auf der festen 5-cm-Leiste hinten und fährt mit der Platte mit.',
  ],
  offeneFragen: [
    'Konflikt: Mit allen Monitoren passt der Tisch nur bis ca. 154 cm – darüber stoßen sie an die Decke (bei 200 cm wäre die Oberkante bei 2,96 m). Max-Höhe begrenzen, Monitore beim Hochfahren absenken, oder oberen Monitor an die Wand?',
    'Halterung als Stange an der festen Leiste angenommen (Arme/Stange?).',
    'Oberer, vertikaler und Leisten-Monitor: Modelle offen (Platzhalter). Vertikaler Monitor rechts angenommen.',
  ],
  parameter: {
    mon_uw: { label: 'Ultrawide: Unterkante über Platte', min: 60, max: 400, start: 118, schritt: 1, einheit: 'mm' },
    mon_oben: { label: 'Oberer Monitor: Abstand über dem Ultrawide', min: 0, max: 300, start: 12, schritt: 1, einheit: 'mm' },
    mon_leiste: { label: 'Leiste: Mitte über Platte', min: 56, max: 300, start: 64, schritt: 1, einheit: 'mm' },
    mon_vert: { label: 'Seitenmonitor: Unterkante über Platte', min: 0, max: 400, start: 118, schritt: 1, einheit: 'mm' },
    mon_vert_x: { label: 'Seitenmonitor: seitlich (kleiner = näher am Odyssey)', min: 700, max: 950, start: 768, schritt: 1, einheit: 'mm' },
  },
  ansicht: { parameter: { tischhoehe: 750, klappe: 0 } },
  kamera: { position: [0.35, 1.45, 3.35], ziel: [0.1, 1.15, 1.3] },

  build(ctx) {
    const { THREE } = ctx;
    const H = ctx.param('tischhoehe');
    UW.unten = ctx.param('mon_uw'); OBEN.abstand = ctx.param('mon_oben'); LEISTE.mitte = ctx.param('mon_leiste');
    VERT.unten = ctx.param('mon_vert'); VERT.x = ctx.param('mon_vert_x');
    const schwarz = ctx.mat('kunststoff_schwarz');
    const mesh = (id, geo, mat, x, y, z) => {
      const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; m.userData.partId = id; return m;
    };

    // --- Stange auf der festen Leiste
    ctx.box('monitor-stange', { size: [STANGE.b, STANGE.h, STANGE.z1 - STANGE.z0], from: [STANGE.x - STANGE.b / 2, H, STANGE.z0], material: 'alu', name: 'Monitorstange (feste Leiste)' });

    // --- Ultrawide: gekrümmtes Panel (Kreisbogen um eine senkrechte Achse vor dem Monitor)
    const uwY = H + UW.unten + UW.h / 2;
    const halb = Math.asin(UW.b / 2 / UW.R);
    const achseZ = UW.z + UW.R;
    const uw = ctx.group('monitor-ultrawide', { name: 'Samsung Odyssey 49″ Ultrawide (1800R)', masse: `${UW.b} × ${UW.h}`, material: 'bildschirm' });
    const bogen = (r, mat) => {
      const geo = new THREE.CylinderGeometry(r, r, UW.h, 64, 1, true, Math.PI - halb, 2 * halb);
      const m = mat.clone(); m.side = THREE.DoubleSide;
      return mesh('monitor-ultrawide', geo, m, 0, uwY, achseZ);
    };
    uw.add(bogen(UW.R, ctx.mat('bildschirm')), bogen(UW.R + 25, schwarz));

    // --- Großer Monitor darüber (Platzhalter)
    const lage = obenLage(H), obenY = lage.unten;
    ctx.box('monitor-oben', { size: [OBEN.b, OBEN.h, 30], center: [0, lage.y, lage.z - 15], rotation: [OBEN.kipp, 0, 0], material: 'platzhalter', name: 'Zweiter großer Monitor (Modell offen)' });

    // --- Leisten-Monitor darunter (Platzhalter), leicht nach hinten geneigt
    ctx.box('monitor-leiste', { size: [LEISTE.b, LEISTE.h, 25], center: [0, H + LEISTE.mitte, LEISTE.z], rotation: [-LEISTE.kipp, 0, 0], material: 'platzhalter', name: 'Schmaler Leisten-Monitor (Modell offen)' });

    // --- Vertikaler Seitenmonitor rechts (Platzhalter), zur Person gedreht
    ctx.box('monitor-vertikal', { size: [VERT.b, VERT.h, 25], center: [VERT.x, H + VERT.unten + VERT.h / 2, VERT.z], rotation: [0, VERT.dreh, 0], material: 'platzhalter', name: 'Seitenmonitor hochkant (Modell offen)' });

    // --- Arme von der Stange zu den Monitoren
    const arme = ctx.group('monitor-arme', { name: 'Monitorarme', material: 'alu' });
    const arm = (x1, y, z1) => {
      const a = new THREE.Vector3(STANGE.x, y, (STANGE.z0 + STANGE.z1) / 2), b = new THREE.Vector3(x1, y, z1);
      const m = mesh('monitor-arme', new THREE.BoxGeometry(30, 30, a.distanceTo(b)), ctx.mat('alu'), (a.x + b.x) / 2, y, (a.z + b.z) / 2);
      m.lookAt(b.x, y, b.z);
      arme.add(m);
    };
    arm(0, uwY, UW.z - 20);
    arm(0, obenY + OBEN.h / 2, UW.z - 12);
    arm(VERT.x - 60, H + VERT.unten + VERT.h / 2, VERT.z - 40);

    // --- Maße
    const oberkante = Math.round(lage.obenY);
    ctx.dim('mass-uw-breite', { from: [-UW.b / 2, uwY + UW.h / 2 + 15, UW.z + 110], to: [UW.b / 2, uwY + UW.h / 2 + 15, UW.z + 110], label: '49″ · 1195 mm' });
    ctx.dim('mass-monitor-oberkante', { from: [-OBEN.b / 2 - 40, H, UW.z], to: [-OBEN.b / 2 - 40, oberkante, UW.z], label: `${oberkante - H} über Platte` });
    ctx.dim('mass-decke-luft', { from: [OBEN.b / 2 + 40, oberkante, UW.z], to: [OBEN.b / 2 + 40, DECKE, UW.z], label: `${DECKE - oberkante} bis Decke (max. Tisch ≈ ${Math.floor((DECKE - (oberkante - H)) / 10)} cm)` });

    // --- Markierungen
    ctx.hinweis('Hauptmonitor: Samsung Odyssey 49″ Ultrawide (gekrümmt).', [0, uwY, UW.z + 30], { masse: ['mass-uw-breite'], details: ['1195 × 362 mm Gehäuse, 1800R.', `Unterkante ${UW.unten} mm über der Platte.`] });
    ctx.hinweis('Zweiter großer Monitor darüber (Modell offen).', [0, obenY + OBEN.h / 2, UW.z + 30], { masse: ['mass-monitor-oberkante', 'mass-decke-luft'], details: ['Platzhalter 40″ 21:9 (948 × 400) – Korrektur 11.12., vorher 32″.', 'Über ~154 cm Tischhöhe stößt er an die Decke!'] });
    const randVert = VERT.x - VERT.b / 2 * Math.cos(-VERT.dreh * Math.PI / 180) - UW.b / 2;
    ctx.hinweis('Seitenmonitor hochkant (Platzhalter).', [VERT.x, H + VERT.unten + VERT.h / 2, VERT.z + 30], { details: ['Platzhalter 27″ hochkant (340 × 600), rechts, zur Person gedreht.'] });
    ctx.hinweis('Monitor-Regler: Höhen + Seitenmonitor selbst einstellen (1 mm).', [-UW.b / 2 - 60, H + UW.unten + UW.h / 2, UW.z + 60], { details: [
      `Ultrawide Unterkante: ${UW.unten} mm über der Platte`, `Oberer Monitor: ${OBEN.abstand} mm über dem Ultrawide`,
      `Leiste (Mitte): ${LEISTE.mitte} mm über der Platte`, `Seitenmonitor Unterkante: ${VERT.unten} mm`,
      `Seitenmonitor X ${VERT.x} mm → ca. ${Math.round(randVert)} mm Abstand zur Odyssey-Kante (vorne gemessen)`,
      'Regler unter „Weitere Regler“ – sag mir einfach die Zahlen, dann trage ich sie fest ein.'] });
    ctx.hinweis('Schmaler Leisten-Monitor für Musik, Discord, Dokumente.', [0, H + LEISTE.mitte, LEISTE.z + 40], { details: ['Platzhalter 700 × 130 mm, 45° nach hinten gekippt (Korrektur 11.12.).'] });
    ctx.hinweis('Monitorstange auf der festen Leiste – fährt mit.', [0, H + STANGE.h - 50, STANGE.z1], { details: ['Stange 50 × 40 mm, 1 m hoch (angenommen).'] });
  },
};
