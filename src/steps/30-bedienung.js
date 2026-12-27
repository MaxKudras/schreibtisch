// Schritt 30 – Bedienung: alles Bewegliche lässt sich im Modell antippen; Licht-Szenen (Aus/Arbeit/Gaming/Lesen/TV),
// Monitorlicht dimmbar, Leuchte frei verschiebbar. Kontrollzentrum + Stream Deck schalten das alles.
// Spezifikation: docs/schritte/30-bedienung.md
import { obenLage } from './13-monitore.js';
export const SZENEN = ['Alles aus', 'Arbeit', 'Gaming', 'Lesen', 'TV'];
// je Szene: [LED unten Material, LED unten Stärke, Farbe, Leuchte an?, Leuchte Stärke]
export const LICHT = [
  ['led_aus', 0, 0xffffff, false, 0],
  ['led_warm', 0.9, 0xffc98a, true, 2.5],
  ['led_gaming', 1.0, 0xa24dff, false, 0],
  ['led_warm', 0.45, 0xffc98a, true, 5],
  ['led_tv', 0.35, 0x3b5bff, false, 0],
];

export default {
  titel: 'Bedienung: antippen, Licht-Szenen',
  kurz: 'Alles, was sich bewegen lässt, geht per Antippen auf/zu; Kontrollzentrum und Stream Deck schalten Licht-Szenen, Tischhöhe und Klappen.',
  beschreibung: [
    'Antippen im Modell: Schubladen, Kabelklappe, Klappfächer, Zeichenbrett (+ Verlängerung), Drucker, Keil-Auszüge, Homelab-Tür, Airbrush-Kammer, Handschalter (Sitzen → Stehen → Max).',
    'Kontrollzentrum: 4 Szenen-Knöpfe (Gaming, Lesen, TV, Arbeit), roter Alles-Aus, Hebel = Tisch Sitzen/Max, Drehregler = Tischhöhe bzw. Monitorlicht, Kippschalter = Licht, Monitorlicht, Absaugung.',
    'Stream Deck: obere Reihe Sitzen/Stehen/Max + Szenen + Alles aus, zweite Reihe Klappen/Schubladen/Drucker/Homelab/Kammer.',
    'Licht-Szenen färben die LED-Leisten unten (warm, lila, blau) und schalten die Leuchte; das Monitorlicht ist dimmbar; die Leuchte lässt sich frei auf der Platte verschieben.',
  ],
  offeneFragen: [
    'Nicht jeder Knopf ist belegt (wie gewünscht nicht übertrieben) – Musik, Temperatur, Fingerabdruck, Schlüssel sind nur Deko.',
    'Szenen zeigen nur das Licht am Schreibtisch (Leseecke/Fernseher gibt es im Modell nicht).',
  ],
  parameter: {
    licht: { label: 'Licht-Szene', min: 0, max: 4, start: 1, schritt: 1, einheit: '', klick: ['schreibtischleuchte', 'led-unten-haupt', 'led-unten-seite'], klickWerte: [0, 1, 2, 3, 4],
      presets: SZENEN.map((label, wert) => ({ label, wert })) },
    monitorlicht: { label: 'Monitorlicht', min: 0, max: 100, start: 100, schritt: 10, einheit: '%', klick: ['monitorlicht', 'licht-drehregler'], klickWerte: [0, 50, 100],
      presets: [{ label: 'Aus', wert: 0 }, { label: 'Halb', wert: 50 }, { label: 'Voll', wert: 100 }] },
    lampe_x: { label: 'Leuchte verschieben (links ↔ rechts)', min: -950, max: 650, start: -570, schritt: 10, einheit: 'cm' },
    lampe_z: { label: 'Leuchte verschieben (hinten ↔ vorne)', min: 1100, max: 1700, start: 1230, schritt: 10, einheit: 'cm' },
  },
  ansicht: { parameter: { tischhoehe: 1100, licht: 2, monitorlicht: 100, schubladen: 0, drucker: 0, auszuege: 0, homelab_tuer: 0 } },
  kamera: { position: [0.9, 1.6, 3.3], ziel: [-0.2, 0.7, 1.6] },

  build(ctx) {
    const { THREE } = ctx;
    const H = ctx.param('tischhoehe');
    const LAGE = obenLage(H), MON_OBEN = LAGE.obenY - H, MZ = LAGE.obenZ - 1205;   // Monitorlicht folgt dem oberen Monitor (Korrektur 11.12.)
    const sz = ctx.param('licht'), [ledMat, ledI, farbe, lampeAn, lampeI] = LICHT[sz];
    const ml = ctx.param('monitorlicht');
    const add = (g, id, geo, mat, x, y, z, rot) => { const m = new THREE.Mesh(geo, ctx.mat(mat)); m.position.set(x, y, z); if (rot) m.rotation.set(...rot); m.castShadow = true; m.userData.partId = id; g.add(m); return m; };
    const punkt = (g, x, y, z, I, f, weite = 0) => { const l = new THREE.PointLight(f, I, weite, 2); l.position.set(x, y, z); g.add(l); };

    // LED-Leisten unten: Farbe je Szene + echtes Licht
    const tUnten = H - 20 - 60;
    // Lichtfleck auf der unteren Platte: je weiter weg, desto größer + schwächer (wie echtes Licht)
    const abst = Math.max(60, tUnten - 650), fleckK = Math.min(1, 260 / abst);
    ctx.replace('led-unten-haupt', () => {
      const g = ctx.group('led-unten-haupt', { name: `LED-Leiste unten (Hauptteil) – ${SZENEN[sz]}`, material: ledMat });
      add(g, 'led-unten-haupt', new THREE.BoxGeometry(1880, 6, 30), ledMat, 0, tUnten - 3, 1045);
      add(g, 'led-unten-haupt', new THREE.BoxGeometry(1890, 10, 4), 'alu', 0, tUnten - 1, 1028);      // Alu-Profil hinten
      [-550, 550].forEach((x) => punkt(g, x, tUnten - 30, 1200, ledI, farbe, (abst + 450) / 1000));   // Reichweite: nicht durch die untere Platte auf den Boden
      if (ledI > 0) {
        ctx.leistenGlow(g, [0, tUnten - 7, 1045], 1900, 110, 'x', farbe, 0.9);
        for (let x = -800; x <= 800; x += 400) ctx.glow(g, [x, tUnten - 12, 1050], 220, farbe, 0.5);
        ctx.lichtfleck(g, [0, 650, 1150 + Math.min(500, abst * 0.6)], 1900, 400 + abst * 1.2, farbe, 0.55 * fleckK * ledI);
      }
      return g;
    });
    ctx.replace('led-unten-seite', () => {
      const g = ctx.group('led-unten-seite', { name: `LED-Leiste unten (Seitenteil) – ${SZENEN[sz]}`, material: ledMat });
      add(g, 'led-unten-seite', new THREE.BoxGeometry(30, 6, 1380), ledMat, -955, tUnten - 3, 1770);
      add(g, 'led-unten-seite', new THREE.BoxGeometry(4, 10, 1390), 'alu', -972, tUnten - 1, 1770);
      punkt(g, -800, tUnten - 30, 2100, ledI * 0.8, farbe, (abst + 450) / 1000);
      if (ledI > 0) {
        ctx.leistenGlow(g, [-955, tUnten - 7, 1770], 1400, 110, 'z', farbe, 0.9);
        ctx.lichtfleck(g, [-700, 650, 2150], 520 + abst * 0.6, 900, farbe, 0.45 * fleckK * ledI);
      }
      return g;
    });
    // Leuchte: frei verschiebbar, an/aus je Szene
    const lx = ctx.param('lampe_x'), lz = ctx.param('lampe_z');
    ctx.replace('schreibtischleuchte', () => {
      const g = ctx.group('schreibtischleuchte', { name: `Schreibtischleuchte (${lampeAn ? 'an' : 'aus'}, frei verschiebbar)`, material: 'stahl_schwarz' });
      const id = 'schreibtischleuchte';
      add(g, id, new THREE.CylinderGeometry(75, 75, 12, 32), 'stahl_schwarz', lx, H + 6, lz);
      add(g, id, new THREE.CylinderGeometry(8, 8, 420, 12), 'stahl_schwarz', lx, H + 220, lz);
      add(g, id, new THREE.CylinderGeometry(7, 7, 380, 12), 'stahl_schwarz', lx + 150, H + 520, lz + 70, [0.4, 0, -1.1]);
      add(g, id, new THREE.BoxGeometry(220, 20, 60), 'stahl_schwarz', lx + 320, H + 590, lz + 140, [0.15, 0, -0.15]);
      add(g, id, new THREE.BoxGeometry(200, 3, 45), lampeAn ? 'led_warm' : 'led_aus', lx + 320, H + 578, lz + 140, [0.15, 0, -0.15]);
      const sp = new THREE.SpotLight(0xffd6a0, lampeI, 0, 0.7, 0.6, 2);
      sp.position.set(lx + 320, H + 570, lz + 140);
      const ziel = new THREE.Object3D(); ziel.position.set(lx + 320, H, lz + 220); g.add(ziel); sp.target = ziel; g.add(sp);
      if (lampeAn) {
        sp.castShadow = true; sp.shadow.mapSize.set(512, 512); sp.shadow.bias = -0.0008; sp.shadow.radius = 4;
        const k = lampeI / 5;
        ctx.glow(g, [lx + 320, H + 572, lz + 145], 260, 0xffd6a0, 0.6 + 0.4 * k);
        ctx.lichtkegel(g, [lx + 320, H + 574, lz + 140], [lx + 320, H + 2, lz + 225], 330, 0xffd6a0, 0.6 + 0.6 * k);
        ctx.lichtfleck(g, [lx + 320, H, lz + 225], 760, 760, 0xffd6a0, 0.35 + 0.35 * k);
      }
      return g;
    });
    // Monitorlicht dimmbar
    ctx.replace('monitorlicht', () => {
      const g = ctx.group('monitorlicht', { name: `Monitorlicht (${ml} %)`, masse: '500 × 25 × 40', material: 'alu' });
      add(g, 'monitorlicht', new THREE.BoxGeometry(500, 25, 40), 'alu', 0, H + MON_OBEN + 12, 1215 + MZ);
      const led = add(g, 'monitorlicht', new THREE.BoxGeometry(480, 3, 30), ml > 0 ? 'led_warm' : 'led_aus', 0, H + MON_OBEN + 1, 1225 + MZ);
      if (ml > 0) { led.material = led.material.clone(); led.material.emissiveIntensity = 0.3 + 1.2 * ml / 100; }
      const sp = new THREE.SpotLight(0xffe2b8, 2.5 * ml / 100, 0, 0.9, 0.7, 2);
      sp.position.set(0, H + MON_OBEN - 10, 1240 + MZ);
      const ziel = new THREE.Object3D(); ziel.position.set(0, H, 1650); g.add(ziel); sp.target = ziel; g.add(sp);
      if (ml > 0) {
        const k = ml / 100;
        ctx.leistenGlow(g, [0, H + MON_OBEN - 1, 1225 + MZ], 520, 60, 'x', 0xffe2b8, k);
        ctx.glow(g, [0, H + MON_OBEN - 4, 1228 + MZ], 300, 0xffe2b8, 0.35 * k);
        ctx.lichtfleck(g, [0, H + 30, 1560], 1100, 560, 0xffe2b8, 0.25 * k);
      }
      return g;
    });

    ctx.hinweis('Antippen: Schubladen, Klappen, Türen, Drucker, Kammer …', [700, 400, 1830], { details: ['Einmal tippen = auf, nochmal = zu (mit Bewegung).', 'Handschalter: Sitzen → Stehen → Max.', 'Unten erscheint kurz, was passiert ist.'] });
    ctx.hinweis('Kontrollzentrum: Szenen, Alles aus, Tisch, Licht.', [-520, H + 50, 1600], { details: ['Szenen: Gaming (lila, Tisch auf Sitzen), Lesen (Leuchte hell), TV (nur blaues Ambiente), Arbeit (warm + Monitorlicht).', 'Rot = alles aus. Hebel = Sitzen/Max. Drehregler = Tischhöhe / Monitorlicht.'] });
    ctx.hinweis('Stream Deck: Tasten belegt.', [0, H + 90, 1470], { details: ['Reihe 1: Sitzen, Stehen, Max, Gaming, Lesen, TV, Arbeit, Alles aus.', 'Reihe 2: Kabelklappe, Zeichenbrett, Klappfächer, Schubladen, Drucker, Keil-Auszüge, Homelab-Tür, Airbrush-Kammer.'] });
    ctx.hinweis(`Licht-Szene: ${SZENEN[sz]}.`, [0, tUnten - 20, 1100], { details: ['LED-Leisten unten färben sich je Szene; Leuchte an/aus.', 'Leuchte frei verschiebbar (Regler), Monitorlicht dimmbar.'] });
  },
};
