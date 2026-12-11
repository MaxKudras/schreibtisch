// Schritt 33 (Aufgabe 30) – Klapp-Schubladen im Hohlraum der oberen Seitenplatte:
// lösen → fallen etwas runter → hängen 45° schräg → hochklappen = zu.
// Spezifikation: docs/schritte/33-klapp-schubladen.md
import { SICHTBAR } from './04-platte-zarge.js';

const Z0 = 1810, Z1 = 1990;                   // festes 20-cm-Stück an der Hauptplatte (vor dem Zeichenbrett)
const SCHUBLADEN = [                          // [id, x0 (Scharnier), x1 (fällt runter)]
  ['schublade-1', -870, -650],
  ['schublade-2', -645, -425],
];
const HOEHE = 33;                             // Schubladenhöhe (Hohlraum 40)
const FALL = 25;                              // erst gerade runterfallen …
const WINKEL = 45;                            // … dann bis 45° kippen
const UNTERPLATTE_OBEN = 650;
const LUFT = 5;

export default {
  titel: 'Klapp-Schubladen unter dem Seitenteil',
  kurz: 'Zwei flache Schubladen im Hohlraum der oberen Seitenplatte: lösen, sie fallen etwas runter und hängen 45° schräg.',
  beschreibung: [
    'Im 4-cm-Hohlraum unter dem festen Stück der oberen Seitenplatte (an der Hauptplatte) liegen 2 flache Schubladen.',
    'Drücken (Push-to-open): die Schublade fällt 2,5 cm gerade nach unten und kippt dann um das Scharnier außen bis 45°.',
    'Die Öffnung zeigt zu dir; zum Schließen einfach hochklappen, bis sie einrastet.',
    'Nicht unter dem Zeichenbrett, nicht beim Klappfach an der Stirnseite, nicht an der Magnetschiene mit dem Snack-Modul.',
    'Ist der Tisch zu niedrig, liegt sie auf der unteren Platte auf – voll 45° ab ca. 89 cm Tischhöhe.',
  ],
  offeneFragen: [
    '„Hohlraum“ als den 4-cm-Hohlraum hinter der Blende gedeutet (wie bei den Klappfächern) → nur 3,3 cm hohe Schubladen.',
    'Frei ist nur das feste 20-cm-Stück an der Hauptplatte → 2 Schubladen à 22 × 18 cm. Lieber eine große (45 × 18 cm)?',
    'Scharnier außen, Innenkante fällt runter (Öffnung zu dir) – angenommen. Die äußere ist gut erreichbar, wenn die innere zu ist.',
    'Mechanik (Push-to-open + Fangband bei 45°) angenommen.',
  ],
  parameter: {
    schubladen: { label: 'Klapp-Schubladen', min: 0, max: 100, start: 0, schritt: 5, einheit: '%', klick: ['schublade-'],
      klickWerte: [0, 100], presets: [{ label: 'Zu', wert: 0 }, { label: 'Offen (45°)', wert: 100 }] },
  },
  ansicht: { parameter: { tischhoehe: 1100, schubladen: 100, zeichenbrett: 0, faecher: 0 } },
  kamera: { position: [0.15, 0.78, 2.75], ziel: [-0.64, 0.97, 1.9] },

  build(ctx) {
    const { THREE } = ctx;
    const H = ctx.param('tischhoehe');
    const p = ctx.param('schubladen') / 100;
    const U = H - SICHTBAR;                     // Unterkante Blende
    const yOben = U + 3 + HOEHE;                // Oberkante Schublade (geschlossen)
    const boden = UNTERPLATTE_OBEN + LUFT;

    // Bewegung: erst fallen, dann kippen – begrenzt durch die untere Platte
    const fall = Math.max(0, Math.min(FALL * Math.min(1, p / 0.25), U + 3 - boden));
    const ziel = THREE.MathUtils.degToRad(WINKEL * Math.max(0, (p - 0.25) / 0.75));

    const mesh = (parent, id, sx, sy, sz, x, y, z, mat) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), ctx.mat(mat));
      m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; m.userData.partId = id;
      parent.add(m); return m;
    };

    let winkelInfo = 0;
    SCHUBLADEN.forEach(([id, x0, x1], i) => {
      const L = x1 - x0, T = Z1 - Z0, zm = (Z0 + Z1) / 2;
      // tiefster Punkt (Innenkante unten) bei Winkel a
      const tief = (a) => yOben - fall - L * Math.sin(a) - HOEHE * Math.cos(a);
      let a = ziel;
      if (tief(a) < boden) {                    // liegt auf der unteren Platte auf
        let lo = 0, hi = a;
        for (let k = 0; k < 30; k++) { const m = (lo + hi) / 2; if (tief(m) >= boden) lo = m; else hi = m; }
        a = lo;
      }
      winkelInfo = Math.round(THREE.MathUtils.radToDeg(a));

      const g = ctx.group(id, { name: `Klapp-Schublade ${i + 1}`, masse: `${L} × ${HOEHE} × ${T} mm, kippt bis 45°`, material: 'walnuss + birke' });

      // fest an der Platte: Scharnierleiste, Push-Verriegelung
      mesh(g, id, 14, 6, T - 20, x0 + 7, U + 37, zm, 'alu');
      mesh(g, id, 18, 8, 24, x1 - 14, U + 36, zm, 'kunststoff_schwarz');

      // beweglich: Gelenk an der Oberkante außen
      const gelenk = new THREE.Group();
      gelenk.position.set(x0, yOben - fall, 0);
      gelenk.rotation.z = -a;
      g.add(gelenk);
      mesh(gelenk, id, L, 4, T, L / 2, -HOEHE + 2, zm, 'walnuss');                  // Boden (sichtbar von unten)
      mesh(gelenk, id, 6, HOEHE - 4, T, 3, -HOEHE / 2 + 2, zm, 'birke_multiplex');   // Rückwand (Scharnierseite)
      mesh(gelenk, id, 8, HOEHE - 4, T, L - 4, -HOEHE / 2 + 2, zm, 'walnuss');       // Vorderkante (zu dir)
      for (const s of [-1, 1]) mesh(gelenk, id, L, HOEHE - 4, 6, L / 2, -HOEHE / 2 + 2, zm + s * (T / 2 - 3), 'birke_multiplex');
      mesh(gelenk, id, L - 20, 1, T - 20, L / 2, -HOEHE + 4.5, zm, 'filz_grau');      // Filzeinlage
      const scharnier = new THREE.Mesh(new THREE.CylinderGeometry(3, 3, T - 20, 12), ctx.mat('alu'));
      scharnier.rotation.x = Math.PI / 2; scharnier.position.set(0, 0, zm); scharnier.userData.partId = id;
      gelenk.add(scharnier);

      // Fangbänder: von der Platte zur oberen Innenecke der Schublade (stoppen bei 45°)
      const ecke = new THREE.Vector3(x0 + L * Math.cos(a), yOben - fall - L * Math.sin(a), 0);
      for (const s of [-1, 1]) {
        const z = zm + s * (T / 2 - 12);
        const von = new THREE.Vector3(x1 - 6, U + 38, z), nach = new THREE.Vector3(ecke.x - 6 * Math.cos(a), ecke.y + 6 * Math.sin(a), z);
        const len = Math.max(2, von.distanceTo(nach));
        const band = mesh(g, id, 1.5, len, 12, (von.x + nach.x) / 2, (von.y + nach.y) / 2, z, 'filz_grau');
        band.rotation.z = Math.atan2(nach.x - von.x, -(nach.y - von.y));
      }
    });

    // --- Maße + Markierungen
    const yM = U - 15;
    ctx.dim('mass-kippschub-breite', { from: [-645, yM, Z1 + 20], to: [-425, yM, Z1 + 20], label: '220 breit' });
    ctx.dim('mass-kippschub-tiefe', { from: [-380, U + 20, Z0], to: [-380, U + 20, Z1], label: '180 tief' });
    ctx.dim('mass-kippschub-hoehe', { from: [-415, U + 3, Z0 - 20], to: [-415, U + 36, Z0 - 20], label: '33 hoch' });
    ctx.dim('mass-kippschub-bereich', { from: [-870, H + 30, Z1 + 5], to: [-425, H + 30, Z1 + 5], label: 'frei: 445 (2 Schubladen)' });
    ctx.hinweis('2 Klapp-Schubladen im Hohlraum unter dem festen Stück der Seitenplatte.', [-650, U - 10, 1900], {
      masse: ['mass-kippschub-breite', 'mass-kippschub-tiefe', 'mass-kippschub-hoehe', 'mass-kippschub-bereich'],
      details: ['X −870…−650 und −645…−425, Z 1810…1990.', 'Nicht unter Zeichenbrett (Z 2000…2500), Klappfach 4 und Snack-Modul.', 'Je 22 × 18 cm, 3,3 cm hoch, Filzboden.'],
    });
    ctx.hinweis('Drücken → fällt 2,5 cm runter → hängt 45° schräg. Hochklappen = zu.', [-460, U - 140, 1900], {
      details: [`Aktuell: ${winkelInfo}° (bei der aktuellen Tischhöhe).`, 'Scharnier außen, Öffnung zeigt zu dir.', 'Volle 45° ab ca. 89 cm Tischhöhe; darunter liegt sie auf der unteren Platte auf.'],
    });
  },
};
