// Schritt 33 (Aufgabe 30) – Klapp-Schubladen im Hohlraum der oberen Platte – überall, wo Platz ist (nicht unterm Zeichenbrett):
// lösen → fallen etwas runter → hängen 45° schräg → hochklappen = zu.
// Spezifikation: docs/schritte/33-klapp-schubladen.md (Korrektur 11.12.: überall statt nur Seitenteil)
import { SICHTBAR } from './04-platte-zarge.js';
import { nummernSchild } from './_bildschirme.js';

// [id, x0, x1, z0, z1, achse, boden]  achse 'z' = Scharnier hinten, Vorderkante fällt zu dir (Hauptplatte)
//                                       achse 'x' = Scharnier außen links, Innenkante fällt zu dir (Seitenteil)
// boden = höchster Punkt darunter (untere Platte 650 bzw. Airbrush-Kammer 690 …)
const SCHUBLADEN = [
  ['kippschublade-h1', -870, -790, 1160, 1550, 'z', 650],
  ['kippschublade-h2', -710, -385, 1160, 1550, 'z', 690],
  ['kippschublade-h3', -375, -50, 1160, 1550, 'z', 655],
  ['kippschublade-h4', 50, 355, 1160, 1550, 'z', 655],
  ['kippschublade-h5', 365, 660, 1160, 1550, 'z', 655],
  ['kippschublade-h6', 740, 940, 1160, 1435, 'z', 652],
  ['kippschublade-s1', -860, -785, 1810, 1990, 'x', 650],
  ['kippschublade-s2', -715, -425, 1810, 1990, 'x', 650],
];
const HOEHE = 33;                             // Schubladenhöhe (Hohlraum 40)
const FALL = 25;                              // erst gerade runterfallen …
const WINKEL = 45;                            // … dann bis 45° kippen
const LUFT = 5;

export default {
  titel: 'Klapp-Schubladen unter der oberen Platte',
  kurz: '8 flache Klapp-Schubladen im Hohlraum der oberen Platte (Hauptplatte + Seitenteil): lösen, etwas runterfallen, 45° hängen.',
  beschreibung: [
    'Überall im 4-cm-Hohlraum der oberen Platte, wo Platz ist: 6 Schubladen unter der Hauptplatte, 2 unter dem festen Stück des Seitenteils.',
    'Nicht unter dem Zeichenbrett, nicht bei den Klappfächern vorne, nicht an Konsolen, Trägern, Kabelkanal, Kabel-Säule und Müll-Röhre.',
    'Drücken (Push-to-open): die Schublade fällt 2,5 cm gerade nach unten und kippt dann bis 45° – die Öffnung zeigt zu dir.',
    'Hauptplatte: Scharnier hinten, die Vorderkante fällt zu dir. Seitenteil: Scharnier außen, die Innenkante fällt zu dir.',
    'Ist der Tisch zu niedrig, liegt die Schublade auf dem auf, was darunter ist (untere Platte, Airbrush-Kammer) – bei keiner Höhe Kollision.',
  ],
  offeneFragen: [
    '„Hohlraum“ = der 4-cm-Hohlraum hinter der Blende → Schubladen nur 3,3 cm hoch (Stifte, Kabel, Werkzeug, Kleinkram).',
    'Hauptplatte: Schubladen 39 cm tief hinter den Klappfächern; voll 45° erst ab ca. 1 m Tischhöhe, darunter weniger.',
    'Teilung angenommen (Breiten 8–33 cm) – richtet sich nach Konsolen, Kabel-Säule und Müll-Röhre.',
  ],
  parameter: {
    kippschubladen: { label: 'Klapp-Schubladen', min: 0, max: 100, start: 0, schritt: 5, einheit: '%', klick: ['kippschublade-'],
      klickWerte: [0, 100], presets: [{ label: 'Zu', wert: 0 }, { label: 'Offen (45°)', wert: 100 }] },
  },
  ansicht: { parameter: { tischhoehe: 1300, kippschubladen: 100, zeichenbrett: 0, faecher: 0 } },
  kamera: { position: [0.55, 0.85, 3.0], ziel: [-0.2, 1.05, 1.45] },

  build(ctx) {
    const { THREE } = ctx;
    const H = ctx.param('tischhoehe');
    const p = ctx.param('kippschubladen') / 100;
    const U = H - SICHTBAR;                     // Unterkante Blende
    const yOben = U + 3 + HOEHE;                // Oberkante Schublade (geschlossen)

    const mesh = (parent, id, sx, sy, sz, x, y, z, mat) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), ctx.mat(mat));
      m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; m.userData.partId = id;
      parent.add(m); return m;
    };

    let minWinkel = WINKEL;
    SCHUBLADEN.forEach(([id, x0, x1, z0, z1, achse, unter], i) => {
      const boden = unter + LUFT;
      const fall = Math.max(0, Math.min(FALL * Math.min(1, p / 0.25), U + 3 - boden));
      const ziel = THREE.MathUtils.degToRad(WINKEL * Math.max(0, (p - 0.25) / 0.75));
      const L = achse === 'z' ? z1 - z0 : x1 - x0;          // Länge in Kipprichtung
      const B = achse === 'z' ? x1 - x0 : z1 - z0;          // Breite (Scharnierlänge)
      const tief = (a) => yOben - fall - L * Math.sin(a) - HOEHE * Math.cos(a);
      let a = ziel;
      if (tief(a) < boden) {
        let lo = 0, hi = a;
        for (let k = 0; k < 30; k++) { const m = (lo + hi) / 2; if (tief(m) >= boden) lo = m; else hi = m; }
        a = lo;
      }
      if (p > 0.25) minWinkel = Math.min(minWinkel, Math.round(THREE.MathUtils.radToDeg(a)));

      const g = ctx.group(id, { name: `Klapp-Schublade K${i + 1} (${achse === 'z' ? 'Hauptplatte' : 'Seitenteil'})`, masse: `${x1 - x0} × ${HOEHE} × ${z1 - z0} mm, kippt bis 45°`, material: 'walnuss + birke' });
      // Gelenk: lokal läuft die Schublade entlang +u (Kipprichtung), Breite entlang w
      const gelenk = new THREE.Group();
      if (achse === 'z') {
        gelenk.position.set((x0 + x1) / 2, yOben - fall, z0);
        gelenk.rotation.set(0, -Math.PI / 2, -a, 'YXZ');     // lokal +X → Welt +Z, dann um die Scharnierachse kippen
      } else {
        gelenk.position.set(x0, yOben - fall, (z0 + z1) / 2);
        gelenk.rotation.z = -a;
      }
      g.add(gelenk);
      // lokal: Länge entlang +X (0…L), Breite entlang Z (−B/2…B/2), Höhe nach unten
      mesh(gelenk, id, L, 4, B, L / 2, -HOEHE + 2, 0, 'walnuss');                   // Boden (sichtbar von unten)
      mesh(gelenk, id, 6, HOEHE - 4, B, 3, -HOEHE / 2 + 2, 0, 'birke_multiplex');   // Rückwand (Scharnierseite)
      mesh(gelenk, id, 8, HOEHE - 4, B, L - 4, -HOEHE / 2 + 2, 0, 'walnuss');       // Vorderkante (zu dir)
      for (const s of [-1, 1]) mesh(gelenk, id, L, HOEHE - 4, 6, L / 2, -HOEHE / 2 + 2, s * (B / 2 - 3), 'birke_multiplex');
      mesh(gelenk, id, L - 20, 1, Math.max(4, B - 20), L / 2, -HOEHE + 4.5, 0, 'filz_grau');
      const scharnier = new THREE.Mesh(new THREE.CylinderGeometry(3, 3, Math.max(10, B - 20), 12), ctx.mat('alu'));
      scharnier.rotation.x = Math.PI / 2; scharnier.userData.partId = id;
      gelenk.add(scharnier);
      // Nummer K1…K8 (Korrektur 11.12.): unten auf dem Boden (von unten lesbar) + an der Vorderkante
      const nrU = new THREE.Mesh(new THREE.PlaneGeometry(54, 40), nummernSchild(`K${i + 1}`, '#7fd3ff'));
      nrU.rotation.set(Math.PI / 2, 0, achse === 'z' ? Math.PI / 2 : 0); nrU.position.set(L - 50, -HOEHE - 0.8, 0); nrU.userData.partId = id; gelenk.add(nrU);
      const nrV = new THREE.Mesh(new THREE.PlaneGeometry(32, 24), nummernSchild(`K${i + 1}`, '#7fd3ff'));
      nrV.rotation.y = Math.PI / 2; nrV.position.set(L + 0.8, -HOEHE / 2 + 2, 0); nrV.userData.partId = id; gelenk.add(nrV);
      // fest an der Platte: Push-Verriegelung an der Fallkante
      const v = new THREE.Vector3(L - 14, 3, 0).applyEuler(new THREE.Euler(0, gelenk.rotation.y, 0, 'YXZ')).add(new THREE.Vector3(gelenk.position.x, U + 36, gelenk.position.z));
      mesh(g, id, 18, 6, 18, v.x, U + 37, v.z, 'kunststoff_schwarz');
    });

    // --- Maße + Markierungen
    const yM = U - 15;
    ctx.dim('mass-kippschub-tiefe', { from: [200, yM, 1160], to: [200, yM, 1550], label: '39 tief' });
    ctx.dim('mass-kippschub-breite', { from: [50, yM, 1570], to: [355, yM, 1570], label: '30,5 breit' });
    ctx.dim('mass-kippschub-seite', { from: [-715, yM, 2010], to: [-425, yM, 2010], label: '29 breit' });
    ctx.dim('mass-kippschub-hoehe', { from: [-30, U + 3, 1555], to: [-30, U + 36, 1555], label: '33 hoch' });
    ctx.hinweis('6 Klapp-Schubladen unter der Hauptplatte (hinter den Klappfächern).', [200, U - 40, 1500], {
      masse: ['mass-kippschub-tiefe', 'mass-kippschub-breite', 'mass-kippschub-hoehe'],
      details: ['Z 1160…1550, je 3,3 cm hoch, Filzboden.', 'Lücken: Konsolen (X ±750), Kabel-Säule (X 0), Müll-Röhre (X 850).', 'Scharnier hinten, Vorderkante fällt zu dir.'],
    });
    ctx.hinweis('2 Klapp-Schubladen unter dem Seitenteil.', [-570, U - 40, 1900], {
      masse: ['mass-kippschub-seite'], details: ['Z 1810…1990; Träger Bein ↔ Bein läuft dazwischen (X −750).', 'Nicht unter dem Zeichenbrett.'],
    });
    ctx.hinweis('Drücken → fällt 2,5 cm runter → hängt 45° schräg. Hochklappen = zu.', [-200, U - 200, 1700], {
      details: [p > 0.25 ? `Bei dieser Tischhöhe kippen sie mindestens ${minWinkel}° (begrenzt durch das, was darunter ist).` : 'Antippen öffnet alle.', 'Volle 45° ab ca. 1 m Tischhöhe (Hauptplatte), ab ca. 89 cm (Seitenteil).'],
    });
  },
};
