// Schritt 84 (Aufgabe 90) – Bedienpult-Brücke: der hintere, steilere Aufsatz am Kontrollzentrum 2.0 mit allem, was beim Umbau
// gefehlt hat: 7 motorisierte Hebel (je Raum), Fingerabdruckleser, Schlüsselschalter, Regler Jalousie + Temperatur, 7 Modus-Tasten.
// Spezifikation: docs/schritte/84-pult-bruecke.md
import { teil } from './_teile.js';
import { lcdTaste } from './_tasten.js';
import { PULT2 } from './78-kontrollzentrum-2.js';

const RAEUME = [['Schreibtisch', 'hebel_schreibtisch'], ['Wohnzimmer', 'hebel_wohnzimmer'], ['TV', 'hebel_tv'], ['Bibliothek', 'hebel_bibliothek'],
  ['Leseecke', 'hebel_leseecke'], ['Pflanzen', 'hebel_pflanzen'], ['Schlafzimmer', 'hebel_schlafzimmer']];
const ALLE_AUS = Object.fromEntries(RAEUME.map(([, p]) => [p, 0]));
const MODI = [
  ['Fokus', '#5a6170', { hebel_schreibtisch: 1, hebel_wohnzimmer: 0, hebel_tv: 0 }],
  ['Abend', '#e8a33d', { hebel_schreibtisch: 1, hebel_wohnzimmer: 1, hebel_leseecke: 1 }],
  ['Schlaf', '#3b3f8f', { ...ALLE_AUS, hebel_schlafzimmer: 1 }],
  ['Arbeit', '#3a8dde', { hebel_schreibtisch: 1 }],
  ['Kreativ', '#d94fa0', { hebel_schreibtisch: 1, hebel_pflanzen: 1 }],
  ['Gaming', '#7b5cff', { hebel_schreibtisch: 1, hebel_wohnzimmer: 0 }],
  ['Abwesend', '#2fb36b', { ...ALLE_AUS }],
];
export const BRUECKE = { xm: PULT2.xm, zv: PULT2.zv - PULT2.t - 5, b: PULT2.b, t: 160, kipp: 25 };

const toggle = (label) => ({ label, min: 0, max: 1, start: 0, schritt: 1, einheit: '' });

export default {
  titel: 'Bedienpult: Hebel, Fingerabdruck, Schlüssel, Modi',
  kurz: 'Hinter dem Kontrollzentrum ein steilerer Aufsatz (26 × 16 cm): 7 motorisierte Licht-Hebel je Raum, Fingerabdruckleser, Schlüsselschalter, Regler für Jalousie und Temperatur, 7 Modus-Tasten.',
  beschreibung: [
    '7 Hebel = 7 Bereiche: Schreibtisch, Wohnzimmer, TV, Bibliothek, Leseecke, Pflanzen, Schlafzimmer. Hebel oben = Licht an. Die Hebel sind motorisiert: schaltet jemand per App oder Wandschalter, fahren sie von selbst mit (Zustand kommt aus Home Assistant zurück).',
    '7 Modus-Tasten: Fokus, Abend, Schlaf, Arbeit, Kreativ, Gaming, Abwesend – die aktive leuchtet; jede stellt mehrere Hebel auf einmal (Schlaf/Abwesend = alles aus bis auf Schlafzimmer).',
    'Fingerabdruckleser und Schlüsselschalter schalten die „Freigabe“ frei (geschützte Funktionen wie die Kipp-Schalter mit Schutzkappe); grüne LED = frei.',
    'Drehregler Jalousie (0–100 %) und Temperatur (16–26 °C) mit kleinem Display.',
    'Alles antippbar; die Werte stehen auch als Regler im Panel.',
  ],
  offeneFragen: [
    'Räume/Bereiche und was jeder Modus schaltet sind angenommen – deine Liste?',
    'Zweites Raum-Licht je Bereich (z. B. Wohnzimmer hat ~20 Lampen) läuft über die Gruppe – einzelne Lampen am Dashboard/Stream Deck.',
  ],
  parameter: {
    ...Object.fromEntries(RAEUME.map(([n, p]) => [p, toggle(`Licht ${n} (Hebel)`)])),
    modus: { label: 'Modus (0 = keiner, 1 Fokus … 7 Abwesend)', min: 0, max: 7, start: 0, schritt: 1, einheit: '' },
    freigabe: { label: 'Freigabe (Fingerabdruck/Schlüssel)', min: 0, max: 1, start: 0, schritt: 1, einheit: '' },
    jalousie: { label: 'Jalousie', min: 0, max: 100, start: 50, schritt: 10, einheit: '%' },
    temperatur: { label: 'Temperatur', min: 16, max: 26, start: 21, schritt: 1, einheit: '°C' },
  },
  ansicht: { parameter: { tischhoehe: 1100, hebel_schreibtisch: 1, hebel_leseecke: 1, modus: 2, freigabe: 1 } },
  kamera: { position: [-0.3, 1.45, 2.0], ziel: [-0.38, 1.13, 1.52] },

  build(ctx) {
    const { THREE } = ctx;
    const H = ctx.param('tischhoehe');
    const B = BRUECKE, k = THREE.MathUtils.degToRad(B.kipp);
    const vorneH = 22 + PULT2.t * Math.sin(THREE.MathUtils.degToRad(PULT2.kipp));   // = Rückkante des Pults
    const hintenH = vorneH + B.t * Math.sin(k);
    const modus = ctx.param('modus'), frei = ctx.param('freigabe') >= 0.5;

    const t = teil(ctx, 'pult-bruecke', { name: 'Pult-Brücke (Hebel, Fingerabdruck, Schlüssel, Modi)', masse: `${B.b} × ${B.t} mm, 25° geneigt`, material: 'alu eloxiert + walnuss' });
    [-1, 1].forEach((s) => t.box(10, hintenH, B.t, 'walnuss', B.xm + s * (B.b / 2 - 5), H + hintenH / 2, B.zv - B.t / 2));
    t.box(B.b - 20, hintenH, 8, 'lack_schwarz', B.xm, H + hintenH / 2, B.zv - B.t + 4);
    t.box(B.b - 20, vorneH, 8, 'lack_schwarz', B.xm, H + vorneH / 2, B.zv - 4);
    const top = new THREE.Group(); top.position.set(B.xm, H + vorneH, B.zv); top.rotation.x = k; t.g.add(top);
    const o = teil(ctx, 'pult-bruecke', null, top);
    o.box(B.b - 20, 3, B.t, 'alu_dunkel', 0, -1.5, -B.t / 2);

    // Reihe 1: 7 motorisierte Hebel (Bat-Handle) + LED
    RAEUME.forEach(([n, p], i) => {
      const x = -105 + i * 30, an = ctx.param(p) >= 0.5;
      o.box(10, 2, 26, 'kunststoff_schwarz', x, 0.5, -28);
      const hebel = new THREE.Group(); hebel.position.set(x, 2, -28); hebel.rotation.x = an ? -0.55 : 0.55; top.add(hebel);
      const h = teil(ctx, 'pult-bruecke', null, hebel);
      h.zyl(2.2, 22, 'alu', 0, 11, 0, null, 3, 12);
      h.kugel(4, an ? 'led_gruen' : 'kunststoff_weiss', 0, 23, 0);
      hebel.userData.aktion = { label: `Licht ${n} ${an ? 'aus' : 'an'} (Hebel, motorisiert)`, umschalten: p, werte: [0, 1] };
      o.box(8, 0.6, 3, an ? 'led_gruen' : 'led_aus', x, 0.4, -46);
    });
    // Fingerabdruckleser
    const fp = o.zyl(12, 3, 'kunststoff_schwarz', 105, 1.5, -30, null, 12, 24); fp.scale.z = 1.3;
    o.torus(12.5, 1.2, frei ? 'led_gruen' : 'led_blau', 105, 1.2, -30, [Math.PI / 2, 0, 0]);
    o.zyl(8, 1, 'touch_glas', 105, 3.2, -30).scale.z = 1.3;
    fp.userData.aktion = { label: 'Fingerabdruck erkannt – Freigabe an', setze: { freigabe: 1 } };

    // Reihe 2: 7 Modus-Tasten (beleuchtet, aktive hell)
    MODI.forEach(([n, f, setze], i) => {
      const x = -105 + i * 30, aktiv = modus === i + 1;
      o.box(24, aktiv ? 4 : 6, 20, 'kunststoff_schwarz', x, 2.5, -72);
      const p = new THREE.Mesh(new THREE.PlaneGeometry(22, 18), lcdTaste(n, aktiv ? f : '#2a2d33'));
      p.rotation.x = -Math.PI / 2; p.position.set(x, aktiv ? 4.7 : 6.2, -72); p.userData.partId = 'pult-bruecke';
      p.userData.aktion = { label: `Modus ${n}`, setze: { modus: i + 1, ...setze } };
      top.add(p);
    });
    // Schlüsselschalter
    o.zyl(10, 6, 'alu', 105, 3, -72, null, 11, 24);
    const schl = new THREE.Group(); schl.position.set(105, 6, -72); schl.rotation.y = frei ? Math.PI / 2 : 0; top.add(schl);
    const s = teil(ctx, 'pult-bruecke', null, schl);
    s.box(3, 18, 12, 'stahl_weiss', 0, 9, 0);
    s.zyl(7, 2, 'kunststoff_schwarz', 0, 20, 0, [0, 0, Math.PI / 2]);
    schl.userData.aktion = { label: `Schlüsselschalter: Freigabe ${frei ? 'aus' : 'an'}`, umschalten: 'freigabe', werte: [0, 1] };
    o.box(4, 1, 4, frei ? 'led_gruen' : 'rot', 105, 0.6, -90);

    // Reihe 3: Jalousie + Temperatur (Drehregler) + Display
    [['Jalousie', 'jalousie', 0, 100, [0, 50, 100], -85], ['Temperatur', 'temperatur', 16, 26, [18, 21, 24], -35]].forEach(([n, p, min, max, w, x]) => {
      const v = (ctx.param(p) - min) / (max - min);
      const kn = new THREE.Group(); kn.position.set(x, 0, -120); kn.rotation.y = -(v - 0.5) * 4.2; top.add(kn);
      const q = teil(ctx, 'pult-bruecke', null, kn);
      q.zyl(14, 14, 'alu_dunkel', 0, 7, 0, null, 15, 32);
      q.box(2, 1, 9, 'kunststoff_weiss', 0, 14.5, -7);
      kn.userData.aktion = { label: `${n}: ${ctx.param(p)}${p === 'jalousie' ? ' %' : ' °C'} → weiter`, umschalten: p, werte: w };
      o.torus(17, 1.3, p === 'jalousie' ? 'led_cyan' : 'led_orange', x, 0.8, -120, [Math.PI / 2, 0, 0]);
    });
    o.box(90, 4, 34, 'kunststoff_schwarz', 55, 2, -120);
    o.box(84, 0.6, 28, 'bildschirm_aus', 55, 4.3, -120);
    o.box(Math.max(4, 70 * ctx.param('jalousie') / 100), 0.4, 4, 'led_cyan', 20 + Math.max(4, 70 * ctx.param('jalousie') / 100) / 2, 4.7, -128);
    o.box(Math.max(4, 70 * (ctx.param('temperatur') - 16) / 10), 0.4, 4, 'led_orange', 20 + Math.max(4, 70 * (ctx.param('temperatur') - 16) / 10) / 2, 4.7, -116);

    ctx.dim('mass-bruecke-tiefe', { from: [B.xm - B.b / 2 - 15, H + hintenH + 20, B.zv - B.t], to: [B.xm - B.b / 2 - 15, H + hintenH + 20, B.zv], label: `${B.t} mm hinter dem Pult` });
    ctx.dim('mass-bruecke-hoehe', { from: [B.xm + B.b / 2 + 15, H, B.zv - B.t], to: [B.xm + B.b / 2 + 15, H + hintenH, B.zv - B.t], label: `hinten ${Math.round(hintenH)} mm hoch` });
    ctx.hinweis('7 Licht-Hebel je Raum (motorisiert, fahren mit der App mit) + Fingerabdruck.', [B.xm, H + hintenH + 40, B.zv - 30], {
      masse: ['mass-bruecke-tiefe', 'mass-bruecke-hoehe'],
      details: ['Hebel: ' + RAEUME.map((r) => r[0]).join(', ') + '.', 'Wird ein Licht per App/Wand geschaltet, fährt der Hebel selbst nach oben/unten.', 'Fingerabdruck → Freigabe für geschützte Funktionen.'],
    });
    ctx.hinweis('7 Modus-Tasten + Schlüsselschalter.', [B.xm + 40, H + hintenH + 20, B.zv - 80], {
      details: MODI.map(([n, , setze]) => `${n}: ${Object.entries(setze).filter(([, v]) => v).map(([p]) => RAEUME.find((r) => r[1] === p)[0]).join(', ') || 'alles aus'}`).concat(['Schlüssel: Freigabe an/aus (grüne LED).']),
    });
    ctx.hinweis('Jalousie + Temperatur (Drehregler, Anzeige im Display).', [B.xm - 60, H + hintenH + 10, B.zv - 130], {
      details: [`Jalousie ${ctx.param('jalousie')} %, Temperatur ${ctx.param('temperatur')} °C.`, 'Antippen = nächste Stufe; feiner per Regler im Panel.'],
    });
  },
};
