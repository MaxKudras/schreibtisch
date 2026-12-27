// Schritt 72 (Aufgabe 74) – Eck-Regal auf der Platte (hinten links) + Schubladen-Turm direkt darunter an der
// Unterseite der oberen Platte; beides fährt mit. Darunter ist alles frei geräumt (untere Platte ausgeschnitten,
// linker Schrank hinten gekürzt, Klapp-Schublade K1 entfällt).
// Korrektur 11.12. (Nutzer): Turm nicht mehr links außen (dort kommt später die Wand hin), Regal und Schubladen getrennt,
// viele kleine Schubladen genau unter dem Regal.
// Spezifikation: docs/schritte/72-seiten-turm.md
import { teil } from './_teile.js';
import { KONTUR_26 } from './26-skadis-gross.js';
import { baueUnterplatte, UNTERPLATTE } from './05-unterplatte-boxen.js';
import { SAEULEN_NEU } from './06-unterplatte-kuerzen.js';
import { OBEN as MUELL_OBEN, UNTEN as MUELL_UNTEN } from './12-muell.js';
import { korpus } from './20-schraenke.js';
import { KANTEN_UNTEN, schieneRundum } from './31-magnetschiene-rundum.js';
import { nummernSchild } from './_bildschirme.js';

export const REGAL = { x0: -1000, x1: -650, z0: 1150, z1: 1400, boeden: [300, 620, 880] };   // Böden: Oberkante über der Platte
export const TURM = { x0: -918, x1: -803, z0: 1150, z1: 1400, oben: -60, unten: -660 };       // y relativ zu H (Unterkante Blende abwärts)
const SCHNITT = { x0: -900, x1: -800, z0: 1150, z1: 1410 };                                    // Ausschnitt in der unteren Platte
const W = 18, POST = 20;
const SCHUB = ['Batterien (AA, AAA, Knopfzellen)', 'Ladekabel kurz (USB-C, Lightning)', 'Handcreme, Lippenpflege', 'Pflaster, Tabletten, Desinfektion',
  'Brillen-/Bildschirm-Putztücher', 'Ohrstöpsel, Ersatz-Ohrpolster', 'SD-Karten, USB-Sticks', 'Bits, Mini-Schraubendreher',
  'Klebeband, Kabelbinder, Klett', 'Post-its, Ersatzminen', 'Kaugummi, Pfefferminz', 'Sonstiges'];
const SCHUB_AUSZUG = 200;

export default {
  titel: 'Eck-Regal + Schubladen-Turm (fährt mit)',
  kurz: 'Hinten links auf der Platte ein offenes Regal (Ladestation, Totenkopf, Getränke, Deko); genau darunter an der Unterseite ein Turm mit 12 kleinen Schubladen. Beides fährt mit.',
  beschreibung: [
    'Regal 35 × 25 cm auf der Platte hinten links (vorher stand dort das Laufband; links außen kommt später die Wand hin).',
    'Ebene 0 (Platte): Ladestation + linker Lautsprecher. Ebene 1 (30 cm): Getränke-Tablett. Ebene 2 (62 cm): Totenkopf mit Brille, Edelsteine, Laborglas. Oben (88 cm): Geode, Pflanze, Mikroskop, Gold/Silber.',
    'Darunter an der Unterseite der Platte: Schubladen-Turm 11,5 × 25 cm, 60 cm hoch, 12 kleine Schubladen (je 5 cm) zu dir hin – antippen öffnet sie.',
    'Damit er mitfahren kann, ist darunter alles frei: untere Platte dort 10 × 26 cm ausgeschnitten, linker Schrank hinten auf die Schubladen-Tiefe gekürzt (Bein läuft jetzt frei dahinter), Klapp-Schublade K1 entfällt.',
    'Schwenkleuchte steht jetzt rechts neben dem Regal (X −570, Z 1230) – weiter hinten links in der Ecke.',
  ],
  offeneFragen: [
    'Der Turm ist nur 11,5 cm breit: rechts davon steht das linke Tischbein (X −797), links die Lochwand-Seite/Whiteboard. Breiter geht nur, wenn das Bein woanders hin kommt.',
    'Inhalt der 12 Schubladen angenommen (Handcreme, Batterien, Putztücher …) – was soll rein?',
    'Regal 35 × 25 cm, 88 cm hoch angenommen. Bei Tischhöhe 200 cm stößt die Deko an die Decke (wie die Monitore).',
    'Unterste Schublade in Höhe der unteren Platte (65 cm) lässt sich nur halb öffnen (Airbrush-Kammer davor).',
  ],
  parameter: {
    turm_schubladen: { label: 'Turm-Schubladen öffnen', min: 0, max: SCHUB_AUSZUG, start: 0, schritt: 10, einheit: 'cm', klick: ['turm-schublade-'] },
  },
  ansicht: { parameter: { tischhoehe: 1300, turm_schubladen: SCHUB_AUSZUG, lampe_x: -570, lampe_z: 1230 } },
  kamera: { position: [-0.05, 1.6, 3.0], ziel: [-0.88, 1.1, 1.3] },

  build(ctx) {
    const { THREE } = ctx;
    const H = ctx.param('tischhoehe');
    const auf = ctx.param('turm_schubladen');

    // ---------- Platz schaffen unter dem Turm
    const kontur = [[SCHNITT.x1, SCHNITT.z0], ...KONTUR_26.slice(1, -1), [-900, 1500], [-900, SCHNITT.z1], [SCHNITT.x1, SCHNITT.z1]];
    ctx.replace('unterplatte', () => baueUnterplatte(ctx, kontur, 'Schlitz hinten 150 mm, Ausschnitt Seitenteil 900 mm, Ausschnitt Schubladen-Turm 100 × 260 mm, 2 Müll-Löcher', SAEULEN_NEU, [
      { x: MUELL_OBEN.x, z: MUELL_OBEN.z, r: 57 }, { x: MUELL_UNTEN.x, z: MUELL_UNTEN.z, r: MUELL_UNTEN.r },
    ]));
    const kanten = KANTEN_UNTEN.filter((k) => !(k.achse === 'z' && k.flaeche === -900 && k.von === 1150))
      .map((k) => (k.achse === 'x' && k.flaeche === 1150 && k.von === -912 ? { ...k, von: SCHNITT.x1 } : k))
      // Korrektur 12.12.: hinten links Lücke für die Kabel-Wirbelsäule (X −760…−680), sonst lief sie durch die Schiene
      .reduce((l, k) => (k.achse === 'x' && k.flaeche === 1150 && k.von === SCHNITT.x1 ? l.concat([{ ...k, bis: -765 }, { ...k, von: -675 }]) : l.concat([k])), []);
    ctx.replace('magnetschiene-unten', () => schieneRundum(ctx, 'magnetschiene-unten', 'Magnetschiene untere Platte (rundum)', UNTERPLATTE.OBERKANTE - UNTERPLATTE.DICKE, UNTERPLATTE.OBERKANTE, kanten));
    ctx.replace('schrank-links', () => korpus(ctx, 'schrank-links', 'Schrank links (hinten gekürzt: Platz für Schubladen-Turm + Bein)', -850, -600, 0, UNTERPLATTE.BOX_H, 1420, 1800));
    ctx.update('schranklicht', (o) => o.traverse((c) => { if (c.isMesh && c.position.x < 0 && Math.abs(c.position.z - 1175) < 1) c.position.z = 1440; }));
    ctx.remove('kippschublade-h1');

    // ---------- Eck-Regal auf der Platte
    const R = REGAL, rb = R.x1 - R.x0, rt = R.z1 - R.z0, rxm = (R.x0 + R.x1) / 2, rzm = (R.z0 + R.z1) / 2;
    const top = R.boeden[R.boeden.length - 1];
    const r = teil(ctx, 'eck-regal', { name: 'Eck-Regal (Walnuss + Stahl)', masse: `${rb} × ${top} × ${rt} mm`, material: 'walnuss + stahl_schwarz' });
    [[R.x0, R.z0], [R.x1, R.z0], [R.x0, R.z1], [R.x1, R.z1]].forEach(([x, z]) => r.box(POST, top, POST, 'stahl_schwarz', x + (x === R.x0 ? POST / 2 : -POST / 2), H + top / 2, z + (z === R.z0 ? POST / 2 : -POST / 2)));
    R.boeden.forEach((y) => r.box(rb, W, rt, 'walnuss', rxm, H + y - W / 2, rzm));
    r.box(rb - 2 * POST, 160, 4, 'stahl_schwarz', rxm, H + R.boeden[1] - W - 80, R.z0 + 2);                           // Rückblech Ebene 1
    R.boeden.forEach((y) => { r.box(rb - 60, 3, 8, 'led_warm', rxm, H + y - W - 2, R.z0 + 30); ctx.lichtfleck(r.g, [rxm, H + y - 300 + 2, rzm], rb, rt + 40, 0xffd9a0, 0.22); });

    // Umzug: Ladestation auf Ebene 0 (neben dem linken Lautsprecher), Getränke auf Ebene 1, Totenkopf auf Ebene 2 (Positionen der Originale aus Schritt 40/42/54)
    ctx.update('ladestation', (o) => { o.position.x += -898 - (-510); o.position.z += 1275 - 1900; });
    ctx.update('totenkopf', (o) => { o.position.x += -915 - (-905); o.position.y += R.boeden[1]; o.position.z += 1290 - 1650; });
    ctx.update('getraenke-ecke', (o) => { o.position.x += rxm - (-785); o.position.y += R.boeden[0]; o.position.z += 1275 - 1902.5; });

    // Deko (vom alten Wandregal)
    const d = teil(ctx, 'eck-regal-deko', { name: 'Deko: Edelsteine, Gold, Silber, Laborglas, Mikroskop, Pflanzen', material: 'diverse' });
    const y2 = H + R.boeden[1], y4 = H + top;
    // Ebene 2: Totenkopf (s. o.), 2 Edelsteine, grüner Kolben, Laborglas-Ständer
    [[-810, 'smaragd'], [-760, 'rubin']].forEach(([x, m]) => { d.zyl(20, 36, 'stahl_schwarz', x, y2 + 18, 1195); d.geo(new THREE.OctahedronGeometry(22, 0), m, x, y2 + 58, 1195, [0.4, 0.6, 0]); });
    d.zyl(50, 40, 'fluessig_gruen', -705, y2 + 20, 1250, null, 55); d.zyl(18, 100, 'glas', -705, y2 + 90, 1250, null, 50);
    d.box(130, 6, 40, 'walnuss', -765, y2 + 3, 1350);
    [-810, -780, -750, -720].forEach((x, i) => { d.zyl(9, 120, 'glas', x, y2 + 66, 1350); d.zyl(8, 30 + i * 15, ['fluessig_gruen', 'rubin', 'fluessig_blau', 'amethyst'][i], x, y2 + 11 + (30 + i * 15) / 2, 1350); });
    // oben: Geode mit Amethyst, Pflanze, Mikroskop, Gold-/Silberbarren
    d.geo(new THREE.SphereGeometry(60, 20, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), 'geode_stein', -935, y4 + 72, 1250, [0, 0, -0.5]);   // Korrektur 12.12.: 16 mm höher, stand im Boden
    for (let i = 0; i < 7; i++) d.zyl(7, 40 + (i % 3) * 12, 'amethyst', -935 + Math.cos(i) * 22, y4 + 46, 1250 + Math.sin(i) * 22, [Math.sin(i) * 0.3, 0, 0.3], 9, 6);
    d.box(90, 14, 110, 'stahl_schwarz', -730, y4 + 7, 1250); d.box(22, 130, 30, 'stahl_weiss', -730, y4 + 75, 1215); d.zyl(13, 90, 'stahl_weiss', -730, y4 + 130, 1235, [-0.5, 0, 0]);
    [[-830, 0, 'gold'], [-780, 0, 'gold'], [-805, 26, 'gold'], [-890, 0, 'silber']].forEach(([x, dy, m]) => { const k = d.zyl(40, 26, m, x, y4 + 13 + dy, 1355, [0, Math.PI / 4, 0], 52, 4); k.scale.set(0.9, 1, 0.55); });
    d.zyl(44, 95, 'ton', -835, y4 + 47.5, 1235, null, 36); d.zyl(40, 4, 'erde', -835, y4 + 91, 1235);
    for (let i = 0; i < 9; i++) { const k = d.geo(new THREE.ConeGeometry(13, 180 - (i % 3) * 40, 4), i % 2 ? 'blatt_hell' : 'blatt_dunkel', -835 + Math.cos(i * 2.1) * 16, y4 + 170 - (i % 3) * 20, 1235 + Math.sin(i * 2.1) * 12, [Math.sin(i) * 0.2, i, Math.cos(i) * 0.2]); k.scale.set(1, 1, 0.75); }

    // ---------- Schubladen-Turm an der Unterseite der Platte
    const T = TURM, tb = T.x1 - T.x0, tt = T.z1 - T.z0, txm = (T.x0 + T.x1) / 2, yO = H + T.oben, yU = H + T.unten;
    const k = teil(ctx, 'schubladen-turm', { name: 'Schubladen-Turm (hängt unter der Platte)', masse: `${tb} × ${yO - yU} × ${tt} mm, 12 Schubladen`, material: 'lack_schwarz' });
    k.box(tb, W, tt, 'lack_schwarz', txm, yO - W / 2, (T.z0 + T.z1) / 2);
    k.box(tb, W, tt, 'lack_schwarz', txm, yU + W / 2, (T.z0 + T.z1) / 2);
    [T.x0 + 6, T.x1 - 6].forEach((x) => k.box(12, yO - yU, tt, 'lack_schwarz', x, (yO + yU) / 2, (T.z0 + T.z1) / 2));
    k.box(tb, yO - yU, 8, 'lack_schwarz', txm, (yO + yU) / 2, T.z0 + 4);
    [T.z0 + 40, T.z1 - 40].forEach((z) => k.box(tb - 20, 12, 40, 'stahl_schwarz', txm, yO + 6 - W, z));                   // Befestigung an der Platte
    const sh = (yO - yU - 2 * W) / SCHUB.length;
    SCHUB.forEach((n, i) => {
      const id = `turm-schublade-${i + 1}`;
      const s = teil(ctx, id, { name: `Turm-Schublade T${i + 1}: ${n}`, masse: `${tb - 26} × ${Math.round(sh - 3)} × ${tt - 20} mm`, material: 'walnuss' });
      const y0 = yO - W - (i + 1) * sh + 1.5, ym = y0 + (sh - 3) / 2;
      // Korrektur 12.12.: Schubladen, die gerade auf/unter Höhe der unteren Platte hängen, können nicht ausfahren (Platte/Schrank davor)
      const frei = y0 >= UNTERPLATTE.OBERKANTE + 2, dz = frei ? auf * (0.55 + 0.04 * (i % 3)) : 0;
      s.box(tb - 26, sh - 3, 10, 'walnuss', txm, ym, T.z1 - 5 + dz);
      s.box(tb - 34, 4, tt - 30, 'birke_multiplex', txm, y0 + 3, T.z1 - 10 - (tt - 30) / 2 + dz);
      [-1, 1].forEach((q) => s.box(4, sh - 12, tt - 30, 'birke_multiplex', txm + q * ((tb - 34) / 2 - 2), y0 + (sh - 12) / 2 + 3, T.z1 - 10 - (tt - 30) / 2 + dz));
      s.box(40, 5, 8, 'alu', txm + 20, ym, T.z1 + 4 + dz);
      const nr = new ctx.THREE.Mesh(new ctx.THREE.PlaneGeometry(30, 22), nummernSchild(`T${i + 1}`, '#9be08a'));
      nr.position.set(txm - 28, ym, T.z1 + 0.6 + dz); nr.userData.partId = id; s.g.add(nr);
      if (auf > 40) s.box(tb - 44, sh - 22, 80, ['akzent_orange', 'blau', 'rot', 'kunststoff_weiss'][i % 4], txm, y0 + 5 + (sh - 22) / 2, T.z1 - 70 + dz);
    });

    // ---------- Maße + Markierungen
    ctx.dim('mass-regal-hoehe', { from: [R.x0 - 15, H, R.z1], to: [R.x0 - 15, H + top, R.z1], label: `${top} mm über der Platte` });
    ctx.dim('mass-regal-breite', { from: [R.x0, H + top + 15, R.z1 + 10], to: [R.x1, H + top + 15, R.z1 + 10], label: `${rb} mm` });
    ctx.dim('mass-regal-tiefe', { from: [R.x1 + 15, H + top + 15, R.z0], to: [R.x1 + 15, H + top + 15, R.z1], label: `${rt} mm` });
    ctx.dim('mass-turm-hoehe', { from: [T.x1 + 10, yU, T.z1 + 10], to: [T.x1 + 10, yO, T.z1 + 10], label: `${yO - yU} mm unter der Platte` });
    ctx.dim('mass-turm-breite', { from: [T.x0, yU - 15, T.z1 + 10], to: [T.x1, yU - 15, T.z1 + 10], label: `${tb} mm` });
    ctx.dim('mass-turm-boden', { from: [T.x0 - 10, 0, T.z1], to: [T.x0 - 10, yU, T.z1], label: `${Math.round(yU)} mm frei bis zum Boden` });
    ctx.hinweis('Eck-Regal hinten links – fährt mit.', [rxm, H + top + 60, rzm], {
      masse: ['mass-regal-hoehe', 'mass-regal-breite', 'mass-regal-tiefe'],
      details: ['Ebene 0: Ladestation + linker Lautsprecher · Ebene 1: Getränke · Ebene 2: Totenkopf, Edelsteine, Laborglas · oben: Geode, Pflanze, Mikroskop, Gold/Silber.', 'Offen (nur Eck-Stützen) – von vorne und rechts erreichbar, LED unter jedem Boden.'],
    });
    ctx.hinweis('Schubladen-Turm genau darunter: 12 kleine Schubladen T1–T12 (antippen).', [txm, (yO + yU) / 2, T.z1 + 40 + auf * 0.6], {
      masse: ['mass-turm-hoehe', 'mass-turm-breite', 'mass-turm-boden'], details: SCHUB.map((n, i) => `T${i + 1}: ${n}`).concat(['Schubladen, die gerade unter der Oberkante der unteren Platte hängen, gehen nicht auf – erst die Platte hochfahren.']),
    });
    ctx.hinweis('Darunter frei geräumt: untere Platte ausgeschnitten, Schrank links hinten gekürzt.', [-850, UNTERPLATTE.OBERKANTE + 10, 1280], {
      details: [`Ausschnitt X ${SCHNITT.x0}…${SCHNITT.x1}, Z ${SCHNITT.z0}…${SCHNITT.z1}.`, 'Schrank links jetzt Z 1420…1800 (so tief wie die Schubladen) – das linke Bein steht frei dahinter.', 'Klapp-Schublade K1 entfällt (der Turm hängt darunter).'],
    });
  },
};
