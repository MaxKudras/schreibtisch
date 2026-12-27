// Schritt 87 (Aufgabe 93) – Ablage + Kleinkram: Versteckkasten in der Platte, Schredder, Ladefach Powerbanks, Locher/Tacker,
// Taschentücher, Teebeutel, Teelichter, Zollstock + Duct Tape, Hanteln, Pinselhalter + Collegeblock-Halter.
// Spezifikation: docs/schritte/87-ablage-kleinkram.md
import { teil, punktlicht } from './_teile.js';
import { SCHENKEL } from './83-eck-regal-l.js';
import { REGAL } from './72-seiten-turm.js';

const VERSTECK = { x0: 760, x1: 860, z0: 1580, z1: 1705 };        // in der Platte zwischen Müll-Einwurf und Handschalter (flach, nur in der Plattenstärke)
const SCHREDDER = { x0: 975, x1: 1135, z0: 1230, z1: 1510, h: 380 }; // eigener Schredder mit Papierkorb auf dem Boden rechts neben dem Schrank (Korrektur 12.12.: auf dem Mülleimer kam die Müllröhre an)
const HANTEL = { x: 1060, z: 1630 };                               // Boden rechts neben dem Tisch, vor dem Luftreiniger
const SEITE = { z0: 1800, z1: 2000 };                               // fester 20-cm-Streifen des Seitenteils (am Haupttisch)

export default {
  titel: 'Ablage + Kleinkram',
  kurz: 'Versteckkasten in der Platte, Schredder auf dem Mülleimer, Ladefach für Powerbanks, Locher/Tacker, Taschentücher, Teebeutel, Teelichter, Zollstock + Duct Tape, Hanteln, Pinsel- und Collegeblock-Halter.',
  beschreibung: [
    'Versteckkasten: bündiger Walnuss-Deckel (10 × 12,5 cm) rechts vorne in der Platte – sieht aus wie Tischfläche, 2 Grifflöcher, darunter eine flache Mulde (12 mm) für USB-Sticks, Karte, Notfall-Schlüssel. Antippen hebt ihn heraus.',
    'Schredder mit eigenem Papierkorb steht rechts neben dem Schrank auf dem Boden (auf dem Mülleimer kommt die Müllröhre an – Korrektur 12.12.).',
    'Eck-Regal-Schenkel, Ebene 0: geschlossenes Ladefach mit 4 Powerbanks (Klappe zur Seite), Locher, Tacker, Taschentuch-Box.',
    'Ebene 1: Teedose mit Teebeuteln (neben dem Steinzeit-Topf). Ebene 2: 3 Teelichter im Glas auf Metallschale – mit Abstand zu Papier und Pflanzen.',
    'Zollstock + Duct Tape am SKÅDIS rechts. 2 Kurzhanteln (2 × 3 kg) im Ständer rechts neben dem Tisch.',
    'Seitenteil, fester Streifen am Haupttisch: Pinselhalter (8 Pinsel) und schräger Halter für Collegeblöcke/Skizzen.',
  ],
  offeneFragen: [
    'Collegeblock-Halter in den 20-cm-Streifen (der äußere Streifen ist mit Kabeldurchlässen und Pflanze belegt) – ok?',
    'Teelichter: echte Flamme oder LED-Teelichter (sicherer neben Papier/Lösungsmitteln)? Echt angenommen, mit Metallschale.',
    'Hantelgewicht 3 kg angenommen.',
  ],
  parameter: {
    versteck: { label: 'Versteckkasten öffnen', min: 0, max: 1, start: 0, schritt: 1, einheit: '', klick: ['versteckkasten'] },
    ladefach: { label: 'Ladefach öffnen', min: 0, max: 90, start: 0, schritt: 10, einheit: '°', klick: ['ladefach-powerbank'], klickWerte: [0, 90] },
    teelichter: { label: 'Teelichter', min: 0, max: 1, start: 0, schritt: 1, einheit: '', klick: ['teelichter'] },
  },
  ansicht: { parameter: { tischhoehe: 1100, versteck: 1, ladefach: 90, teelichter: 1, mikrofon: 0 } },
  kamera: { position: [0.35, 1.95, 2.95], ziel: [-0.6, 1.2, 1.6] },

  build(ctx) {
    const { THREE } = ctx;
    const H = ctx.param('tischhoehe');
    const S = SCHENKEL, sxm = (S.x0 + S.x1) / 2;

    // ---------- Versteckkasten
    const auf = ctx.param('versteck') >= 0.5, hub = auf ? 70 : 0;
    const v = teil(ctx, 'versteckkasten', { name: `Versteckkasten in der Platte (${auf ? 'offen' : 'zu'})`, masse: '100 × 125 mm, 12 mm tief (in der Plattenstärke)', material: 'walnuss' });
    const vxm = (VERSTECK.x0 + VERSTECK.x1) / 2, vzm = (VERSTECK.z0 + VERSTECK.z1) / 2, vb = VERSTECK.x1 - VERSTECK.x0, vt = VERSTECK.z1 - VERSTECK.z0;
    [[vb + 4, 0.6, 2, 0, -vt / 2], [vb + 4, 0.6, 2, 0, vt / 2], [2, 0.6, vt, -vb / 2, 0], [2, 0.6, vt, vb / 2, 0]].forEach(([a, b, c, dx, dz]) => v.box(a, b, c, 'lack_schwarz', vxm + dx, H + 0.4, vzm + dz));   // Fuge
    v.box(vb - 2, 7, vt - 2, 'walnuss', vxm, H - 3.5 + hub, vzm);                                   // Deckel 7 mm
    [-25, 25].forEach((dx) => v.zyl(7, 1, 'lack_schwarz', vxm + dx, H + 0.6 + hub, vzm));
    v.box(vb - 6, 12, vt - 6, 'filz_dunkel', vxm, H - 14 + hub, vzm);                                // flache Mulde 12 mm in der Plattenstärke
    [[-30, 'akzent_orange'], [-10, 'blau'], [10, 'rot']].forEach(([dx, m]) => v.box(14, 4, 40, m, vxm + dx, H - 6 + hub, vzm - 20));
    v.box(54, 1, 86, 'gold', vxm + 25, H - 7.5 + hub, vzm + 15);                                     // Karte/Notfall-Schlüssel

    // ---------- Schredder auf dem Mülleimer
    const sr = teil(ctx, 'schredder', { name: 'Aktenvernichter (auf dem Mülleimer, Papierfach)', masse: '160 × 380 × 280 mm', material: 'kunststoff_schwarz' });
    const sxr = (SCHREDDER.x0 + SCHREDDER.x1) / 2, szr = (SCHREDDER.z0 + SCHREDDER.z1) / 2;
    const sb = SCHREDDER.x1 - SCHREDDER.x0, st = SCHREDDER.z1 - SCHREDDER.z0, sh = SCHREDDER.h;
    sr.box(sb, sh - 110, st, 'kunststoff_schwarz', sxr, (sh - 110) / 2 + 5, szr);                     // Papierkorb
    sr.box(sb - 30, sh - 160, 2, 'glas', sxr, (sh - 110) / 2 + 5, SCHREDDER.z1 + 1);                  // Sichtfenster vorne
    sr.box(sb + 4, 110, st + 4, 'lack_schwarz', sxr, sh - 55, szr);                                   // Schneidwerk-Kopf
    sr.box(4, 1, st - 60, 'kunststoff_schwarz', sxr, sh + 0.6, szr);                                  // Schlitz
    sr.box(8, 2, 8, 'led_gruen', sxr, sh + 1, SCHREDDER.z1 - 15);
    [[SCHREDDER.x0 + 15, SCHREDDER.z0 + 15], [SCHREDDER.x1 - 15, SCHREDDER.z0 + 15], [SCHREDDER.x0 + 15, SCHREDDER.z1 - 15], [SCHREDDER.x1 - 15, SCHREDDER.z1 - 15]].forEach(([x, z]) => sr.zyl(10, 5, 'kunststoff_schwarz', x, 2.5, z));

    // ---------- Eck-Regal-Schenkel Ebene 0: Ladefach + Locher/Tacker + Taschentücher
    const w = ctx.param('ladefach') * Math.PI / 180;
    const lf = teil(ctx, 'ladefach-powerbank', { name: `Ladefach Powerbanks (${w > 0 ? 'offen' : 'zu'})`, masse: '170 × 120 × 140 mm', material: 'walnuss' });
    const lz0 = S.z0 + 20, lz1 = S.z0 + 160, lzm = (lz0 + lz1) / 2;
    lf.box(170, 6, 140, 'walnuss', S.x0 + 100, H + 3, lzm);
    lf.box(170, 6, 140, 'walnuss', S.x0 + 100, H + 117, lzm);
    lf.box(6, 120, 140, 'walnuss', S.x0 + 182, H + 60, lzm);
    [lz0 + 3, lz1 - 3].forEach((z) => lf.box(170, 120, 6, 'walnuss', S.x0 + 100, H + 60, z));
    for (let i = 0; i < 4; i++) {
      lf.box(30, 90, 70, i % 2 ? 'kunststoff_weiss' : 'lack_schwarz', S.x0 + 45 + i * 34, H + 51, lzm);
      for (let j = 0; j < 4; j++) lf.box(4, 2, 1, j < 3 - (i % 3) ? 'led_blau' : 'led_aus', S.x0 + 39 + i * 34 + j * 5, H + 80, lzm + 36);
    }
    const klappe = new THREE.Group(); klappe.position.set(S.x0 + 15, H + 6, lzm); klappe.rotation.z = w;   // Klappe nach links außen (rechts steht der Mikrofon-Fuß) lf.g.add(klappe);
    teil(ctx, 'ladefach-powerbank', null, klappe).box(6, 108, 134, 'walnuss', 0, 54, 0);
    const kl = teil(ctx, 'buero-kleinkram', { name: 'Locher, Tacker, Taschentücher', material: 'diverse' });
    kl.box(100, 55, 60, 'lack_schwarz', sxm, H + 27.5, S.z0 + 205); kl.box(80, 8, 45, 'alu', sxm, H + 59, S.z0 + 205);
    kl.box(140, 32, 32, 'rot', sxm, H + 16, S.z0 + 265); kl.box(130, 8, 26, 'alu', sxm, H + 36, S.z0 + 265);
    kl.box(120, 70, 75, 'kunststoff_weiss', sxm, H + 35, S.z1 - 55); kl.kugel(22, 'papier', sxm, H + 72, S.z1 - 55, [1.4, 0.6, 1]);

    // ---------- Teedose (Ebene 1) + Teelichter (Ebene 2)
    const y1 = H + REGAL.boeden[0], y2 = H + REGAL.boeden[1];
    const td = teil(ctx, 'teedose', { name: 'Teedose mit Teebeuteln', masse: '140 × 90 × 60 mm', material: 'walnuss + glas' });
    td.box(140, 70, 60, 'walnuss', sxm, y1 + 35, S.z0 + 185);
    td.box(136, 3, 56, 'glas', sxm, y1 + 71.5, S.z0 + 185);
    for (let i = 0; i < 5; i++) td.box(22, 50, 6, ['postit_gelb', 'akzent_orange', 'blatt_hell', 'rot', 'papier'][i], sxm - 48 + i * 24, y1 + 40, S.z0 + 185);
    const brennt = ctx.param('teelichter') >= 0.5;
    const tl = teil(ctx, 'teelichter', { name: `3 Teelichter im Glas (${brennt ? 'an' : 'aus'})`, masse: 'Schale 160 × 55 mm', material: 'alu + glas' });
    const tz = S.z0 + 198;
    tl.box(160, 6, 55, 'alu', sxm, y2 + 3, tz);
    [-50, 0, 50].forEach((dx) => {
      tl.zyl(21, 45, 'glas', sxm + dx, y2 + 28.5, tz, null, 19, 20);
      tl.zyl(18, 14, 'kunststoff_weiss', sxm + dx, y2 + 13, tz);
      if (brennt) { tl.kugel(4, 'led_warm', sxm + dx, y2 + 26, tz, [1, 2, 1]); ctx.glow(tl.g, [sxm + dx, y2 + 30, tz], 90, 0xffb050, 0.35); }
    });
    if (brennt) punktlicht(ctx, tl.g, 0xffa040, 0.25, [sxm, y2 + 40, tz], 0.6);

    // ---------- Zollstock + Duct Tape am SKÅDIS rechts (Unterseite der oberen Platte, hängt)
    const zt = teil(ctx, 'zollstock-tape', { name: 'Zollstock + Duct Tape (SKÅDIS)', material: 'diverse' });
    const ySk = H - 520;
    zt.box(8, 30, 30, 'stahl_schwarz', 540, ySk + 210, 1018); zt.torus(48, 22, 'stahl_weiss', 540, ySk + 160, 1036, [0, 0, 0]);   // Duct Tape am Haken
    zt.zyl(26, 48, 'kunststoff_schwarz', 540, ySk + 160, 1036, [Math.PI / 2, 0, 0]);
    zt.box(8, 20, 30, 'stahl_schwarz', 796, ySk + 225, 1018); zt.box(18, 180, 30, 'gelb', 796, ySk + 125, 1034);                  // Zollstock

    // ---------- Hanteln (Boden rechts)
    const ha = teil(ctx, 'hanteln', { name: '2 Kurzhanteln (je 3 kg) im Ständer', masse: '120 × 180 × 140 mm', material: 'stahl + gummi' });
    ha.box(120, 10, 150, 'stahl_schwarz', HANTEL.x, 5, HANTEL.z);
    [-1, 1].forEach((s) => ha.box(10, 170, 20, 'stahl_schwarz', HANTEL.x + s * 50, 95, HANTEL.z));
    [70, 150].forEach((y) => { ha.zyl(10, 110, 'alu', HANTEL.x, y, HANTEL.z, [0, 0, Math.PI / 2]); [-1, 1].forEach((s) => ha.zyl(35, 26, 'gummi', HANTEL.x + s * 40, y, HANTEL.z, [0, 0, Math.PI / 2], 35, 6)); });

    // ---------- Seitenteil: Pinselhalter + Collegeblock-Halter
    const ph = teil(ctx, 'pinsel-college', { name: 'Pinselhalter + Collegeblock-Halter (Seitenteil)', material: 'walnuss' });
    ph.box(90, 60, 60, 'walnuss', -480, H + 30, 1900);
    for (let i = 0; i < 8; i++) { const x = -510 + (i % 4) * 20, z = 1885 + Math.floor(i / 4) * 30; ph.zyl(3, 180, 'birke_multiplex', x, H + 120, z, [0.06 * (i % 3 - 1), 0, 0.05 * (i % 2 ? 1 : -1)]); ph.zyl(4, 22, i % 2 ? 'kunststoff_schwarz' : 'alu', x, H + 222, z, null, 1, 8); }
    ph.box(240, 10, 140, 'walnuss', -720, H + 5, 1905);
    ph.box(240, 40, 12, 'walnuss', -720, H + 20, 1965);
    const lehne = new THREE.Group(); lehne.position.set(-720, H + 10, 1850); lehne.rotation.x = 0.35;   // lehnt nach vorne-außen (zur Mal-Ecke), frei vom Eck-Regal ph.g.add(lehne);
    const le = teil(ctx, 'pinsel-college', null, lehne);
    le.box(240, 260, 10, 'walnuss', 0, 130, 0);
    [0, 12, 24].forEach((dz, i) => le.box(210, 297 - i * 10, 8, i === 0 ? 'papier' : i === 1 ? 'postit_blau' : 'postit_gelb', 0, 155 - i * 5, 10 + dz));

    // ---------- Markierungen
    ctx.hinweis('Versteckkasten in der Platte (antippen: herausheben).', [vxm, H + 110, vzm], { details: ['Deckel bündig, sieht aus wie Tischfläche; 2 Grifflöcher.', 'Flache Mulde 12 mm (darunter läuft die Klappfach-Konsole): USB-Sticks, Karte, Schlüssel.'] });
    ctx.hinweis('Schredder mit Papierkorb rechts neben dem Schrank.', [sxr, SCHREDDER.h + 120, szr], { details: ['Eigener Korb nur für Papier (Restmüll bleibt im Mülleimer mit der Röhre).', 'Steht auf dem Boden zwischen Schrank und Hanteln, vom Sitzplatz rechts erreichbar.'] });
    ctx.hinweis('Ladefach Powerbanks + Locher, Tacker, Taschentücher (Schenkel, Ebene 0).', [S.x1 + 30, H + 140, S.z0 + 150], { details: ['4 Powerbanks laden versteckt hinter der Klappe (antippen).', 'Daneben Locher, Tacker, Taschentuch-Box.'] });
    ctx.hinweis('Teedose (Ebene 1) + 3 Teelichter (Ebene 2, antippen).', [S.x1 + 30, y2 + 60, tz], { details: ['Teelichter auf Metallschale, Glas rundum, Abstand zu Papier/Pflanzen.'] });
    ctx.hinweis('Zollstock + Duct Tape am SKÅDIS rechts.', [700, ySk + 260, 1060], { details: ['Hängen unter der oberen Platte, fahren mit.'] });
    ctx.hinweis('2 Kurzhanteln rechts neben dem Tisch.', [HANTEL.x, 260, HANTEL.z], { details: ['Für kurze Übungen beim Sitzen/Stehen.'] });
    ctx.hinweis('Pinselhalter + Collegeblock-Halter (fester Streifen am Haupttisch).', [-700, H + 300, 1900], { details: ['Pinsel nah an der Mal-Ecke, Blöcke/Skizzen schräg zur Inspiration.'] });
  },
};
