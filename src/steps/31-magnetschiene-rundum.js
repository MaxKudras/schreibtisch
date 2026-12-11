// Schritt 31 – Magnetschiene (Wyrmwood-Stil) rundum an beiden Tischen + magnetische Module
// (Getränkehalter, Snackschale, Headset-Halter).
// Spezifikation: docs/schritte/31-magnetschiene-rundum.md
import { SICHTBAR } from './04-platte-zarge.js';
import { UNTERPLATTE } from './05-unterplatte-boxen.js';

const LIPPE = { h: 8, vor: 12 };
const STAHL = 3;
const KLAPPEN_MAIN = [['fach-1', -380, 120], ['fach-2', 140, 640], ['fach-3', 760, 960]];
const KLAPPE_SEITE = ['fach-4', -960, -440];
const BRETT = [2000, 2500];

// Drehung um Y, damit lokales +Z (= „nach außen“) auf die Außenseite der Kante zeigt.
const DREH = { '+z': 0, '+x': Math.PI / 2, '-x': -Math.PI / 2, '-z': Math.PI };

/** Lokale Gruppe an einer Kante: lokales x = entlang der Kante, y = absolute Höhe, z = nach außen (0 = Kantenfläche). */
function kantenGruppe(THREE, achse, flaeche, mitte, aussen) {
  const g = new THREE.Group();
  if (achse === 'x') g.position.set(mitte, 0, flaeche); else g.position.set(flaeche, 0, mitte);
  g.rotation.y = DREH[aussen];
  return g;
}

/** Kanten der unteren Platte (Kontur aus Schritt 26), an denen die Schiene läuft. */
export const KANTEN_UNTEN = [
  { achse: 'x', flaeche: 1800, von: -400, bis: 1012, aussen: '+z' },                      // vorne
  { achse: 'z', flaeche: 1000, von: 1138, bis: 1800, aussen: '+x' },                      // rechts
  { achse: 'x', flaeche: 1150, von: 450, bis: 1012, aussen: '-z' },                       // hinten rechts
  { achse: 'z', flaeche: 450, von: 1150, bis: 1200, aussen: '-x' },                       // Kerbe Kabel
  { achse: 'x', flaeche: 1200, von: 60, bis: 462, aussen: '-z' },
  { achse: 'x', flaeche: 1200, von: -462, bis: -60, aussen: '-z' },
  { achse: 'z', flaeche: -450, von: 1150, bis: 1200, aussen: '+x' },
  { achse: 'x', flaeche: 1150, von: -912, bis: -450, aussen: '-z' },                      // hinten links
  { achse: 'z', flaeche: -900, von: 1150, bis: 1400, aussen: '-x' },                      // links (bis Airbrush-Schlauch)
  { achse: 'x', flaeche: 1500, von: -912, bis: -850, aussen: '-z' },                      // Ausschnitt Seitenteil
  { achse: 'z', flaeche: -850, von: 1488, bis: 2412, aussen: '-x' },
  { achse: 'x', flaeche: 2400, von: -912, bis: -850, aussen: '+z' },
  { achse: 'z', flaeche: -900, von: 2400, bis: 2812, aussen: '-x' },
  { achse: 'x', flaeche: 2800, von: -900, bis: -388, aussen: '+z' },                      // Stirnseite
  { achse: 'z', flaeche: -400, von: 1812, bis: 2800, aussen: '+x' },                      // Innenkante
];

/**
 * Schienen-Abschnitte als EIN Teil. kanten: [{ achse: 'x'|'z', flaeche, von, bis, aussen: '+z'|'-z'|'+x'|'-x', nurOben }]
 * achse = Richtung, entlang der die Kante läuft. nurOben: nur Lippe oben + Stahlstreifen auf der Plattenkante (über Klappen).
 */
export function schieneRundum(ctx, id, name, y0, y1, kanten) {
  const { THREE } = ctx;
  const lang = kanten.reduce((a, k) => a + k.bis - k.von, 0);
  const g = ctx.group(id, { name, masse: `${lang} lang gesamt, ${y1 - y0} hoch, Lippen ${LIPPE.h} × ${LIPPE.vor}`, material: 'walnuss (Lippen) + Stahl' });
  const box = (p, sx, sy, sz, x, y, z, mat) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), ctx.mat(mat));
    m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; m.userData.partId = id; p.add(m);
  };
  for (const k of kanten) {
    const l = k.bis - k.von;
    const kg = kantenGruppe(THREE, k.achse, k.flaeche, (k.von + k.bis) / 2, k.aussen);
    box(kg, l, LIPPE.h, LIPPE.vor, 0, y1 - LIPPE.h / 2, LIPPE.vor / 2, 'walnuss');              // Lippe oben
    if (k.nurOben) {
      box(kg, l, 12, STAHL, 0, y1 - LIPPE.h - 6, STAHL / 2, 'stahl_schwarz');                // Stahl auf der Plattenkante
    } else {
      box(kg, l, y1 - y0 - 2 * LIPPE.h, STAHL, 0, (y0 + y1) / 2, STAHL / 2, 'stahl_schwarz'); // Stahlschiene
      box(kg, l, LIPPE.h, LIPPE.vor, 0, y0 + LIPPE.h / 2, LIPPE.vor / 2, 'walnuss');         // Lippe unten
    }
    g.add(kg);
  }
  g.userData.laenge = lang;
  return g;
}

/** Stahl + untere Lippe auf einer Klappe (dreht mit der Klappe mit). */
function schieneAufKlappe(ctx, fachId) {
  const { THREE } = ctx;
  ctx.update(fachId, (obj) => {
    const gelenk = obj.children.find((c) => c.userData.gelenk) ?? obj.children.find((c) => c.isGroup);
    const klappe = gelenk.children[0];
    const b = klappe.geometry.parameters.width;
    const zh = klappe.geometry.parameters.height + 1;                      // 40 mm Klappenhöhe
    const add = (sx, sy, sz, y, z, mat) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), ctx.mat(mat));
      m.position.set(0, y, z); m.castShadow = m.receiveShadow = true; m.userData.partId = fachId; gelenk.add(m);
    };
    add(b, zh - LIPPE.h, STAHL, LIPPE.h + (zh - LIPPE.h) / 2, STAHL / 2, 'stahl_schwarz');
    add(b, LIPPE.h, LIPPE.vor, LIPPE.h / 2, LIPPE.vor / 2, 'walnuss');
    const nr = gelenk.children.find((c) => c.userData.nummer);              // Nummer F1…F4 auf die Stahlschiene
    if (nr) { nr.position.set(0, LIPPE.h + (zh - LIPPE.h) / 2, STAHL + 0.8); nr.scale.setScalar(Math.min(1, (zh - LIPPE.h - 2) / 27)); }
  });
}

/** Rückplatte eines Moduls: Walnuss mit Magnet, steckt zwischen den Lippen. */
function rueckplatte(ctx, g, id, breite, y0, y1) {
  const { THREE } = ctx;
  const h = y1 - y0 - 2 * LIPPE.h - 2;
  const m = new THREE.Mesh(new THREE.BoxGeometry(breite, h, 10), ctx.mat('walnuss'));
  m.position.set(0, (y0 + y1) / 2, STAHL + 5); m.castShadow = m.receiveShadow = true; m.userData.partId = id; g.add(m);
  return STAHL + 10;                                                       // Außenfläche der Rückplatte
}

function mesh(ctx, g, id, geo, mat, x, y, z, rot) {
  const m = new ctx.THREE.Mesh(geo, ctx.mat(mat));
  m.position.set(x, y, z); if (rot) m.rotation.set(...rot);
  m.castShadow = m.receiveShadow = true; m.userData.partId = id; g.add(m); return m;
}

function ring(THREE, rInnen, rAussen, h) {
  return new THREE.LatheGeometry([
    new THREE.Vector2(rInnen, 0), new THREE.Vector2(rAussen, 0), new THREE.Vector2(rAussen, h),
    new THREE.Vector2(rInnen, h), new THREE.Vector2(rInnen, 0),
  ], 40);
}

/** Getränkehalter: Ring + Boden, optional mit Tasse (oben) oder Dose (unten). */
function getraenkehalter(ctx, id, name, kante, y0, y1, inhalt) {
  const { THREE } = ctx;
  const g = kantenGruppe(THREE, kante.achse, kante.flaeche, kante.mitte, kante.aussen);
  const w = rueckplatte(ctx, g, id, 90, y0, y1);
  const R = 46, zm = w + 4 + R;
  mesh(ctx, g, id, new THREE.CylinderGeometry(R, R, 6, 40), 'walnuss', 0, y0 + 3, zm);           // Boden
  mesh(ctx, g, id, ring(THREE, R - 7, R, 16), 'walnuss', 0, y1 - 16, zm);                        // Ring oben
  for (const s of [-1, 1]) mesh(ctx, g, id, new THREE.BoxGeometry(10, y1 - y0, 14), 'walnuss', s * 32, (y0 + y1) / 2, w + 3);  // Seitenwangen
  mesh(ctx, g, id, new THREE.BoxGeometry(8, y1 - y0 - 6, 8), 'walnuss', 0, (y0 + y1) / 2 + 3, zm + R - 4);                    // Steg vorne
  if (inhalt === 'tasse') {
    mesh(ctx, g, id, new THREE.CylinderGeometry(39, 36, 95, 36), 'keramik', 0, y0 + 6 + 47.5, zm);
    mesh(ctx, g, id, new THREE.CylinderGeometry(35, 35, 2, 32), 'kaffee', 0, y0 + 6 + 85, zm);
    mesh(ctx, g, id, new THREE.TorusGeometry(20, 5, 10, 24, Math.PI), 'keramik', 40, y0 + 6 + 50, zm, [0, 0, -Math.PI / 2]);
  } else if (inhalt === 'dose') {
    mesh(ctx, g, id, new THREE.CylinderGeometry(33, 33, 115, 32), 'rot', 0, y0 + 6 + 57.5, zm);
    mesh(ctx, g, id, new THREE.CylinderGeometry(28, 33, 6, 32), 'alu', 0, y0 + 6 + 118, zm);
  }
  return ctx.add(id, g, { name, masse: `Ring Ø ${2 * R}, ${y1 - y0} hoch, steht ${Math.round(zm + R)} vor`, material: 'walnuss' });
}

/** Snackschale: Holzschale mit Filzboden + Snacks. */
function snackschale(ctx, id, name, kante, y0, y1, tiefe) {
  const { THREE } = ctx;
  const g = kantenGruppe(THREE, kante.achse, kante.flaeche, kante.mitte, kante.aussen);
  const w = rueckplatte(ctx, g, id, 160, y0, y1);
  const L = 160, T = 90, yb = y1 - tiefe;
  mesh(ctx, g, id, new THREE.BoxGeometry(L, 6, T), 'walnuss', 0, yb + 3, w + T / 2);
  mesh(ctx, g, id, new THREE.BoxGeometry(L, tiefe, 8), 'walnuss', 0, yb + tiefe / 2, w + T - 4);
  for (const s of [-1, 1]) mesh(ctx, g, id, new THREE.BoxGeometry(8, tiefe, T), 'walnuss', s * (L / 2 - 4), yb + tiefe / 2, w + T / 2);
  mesh(ctx, g, id, new THREE.BoxGeometry(L - 16, 2, T - 10), 'filz_grau', 0, yb + 7, w + T / 2 - 2);
  const nuss = new THREE.SphereGeometry(9, 10, 8);
  for (let i = 0; i < 26; i++) {
    const x = -62 + ((i * 37) % 124), z = w + 14 + ((i * 53) % 64), y = yb + 16 + (i % 3) * 7;
    mesh(ctx, g, id, nuss, i % 4 === 0 ? 'ton' : 'snack', x, y, z, [i, i * 2, 0]).scale.set(1, 0.7, 1.3);
  }
  return ctx.add(id, g, { name, masse: `${L} × ${T}, ${tiefe} tief`, material: 'walnuss + filz' });
}

/** Headset-Halter: Arm + Haken, Headset hängt daran. */
function headsetHalter(ctx, id, name, kante, y0, y1) {
  const { THREE } = ctx;
  const g = kantenGruppe(THREE, kante.achse, kante.flaeche, kante.mitte, kante.aussen);
  const w = rueckplatte(ctx, g, id, 60, y0, y1);
  const yArm = y1 - 22;
  mesh(ctx, g, id, new THREE.BoxGeometry(30, 16, 80), 'walnuss', 0, yArm, w + 40);                       // Arm
  mesh(ctx, g, id, new THREE.BoxGeometry(60, 10, 10), 'walnuss', 0, yArm + 13, w + 75);                  // Endkante (gegen Abrutschen)
  mesh(ctx, g, id, new THREE.BoxGeometry(56, 3, 66), 'filz_grau', 0, yArm + 9.5, w + 38);                 // Filzauflage
  // Headset: Bügel liegt auf dem Arm, Muscheln hängen links/rechts runter
  const zH = w + 45, yB = yArm + 11;
  mesh(ctx, g, id, new THREE.TorusGeometry(88, 9, 10, 32, Math.PI), 'kunststoff_schwarz', 0, yB - 88, zH);
  mesh(ctx, g, id, new THREE.TorusGeometry(80, 6, 8, 32, Math.PI), 'filz_grau', 0, yB - 88, zH);
  for (const s of [-1, 1]) {
    mesh(ctx, g, id, new THREE.BoxGeometry(10, 70, 14), 'alu', s * 88, yB - 88 - 30, zH);                  // Gabel
    mesh(ctx, g, id, new THREE.CylinderGeometry(46, 46, 28, 32), 'kunststoff_schwarz', s * 82, yB - 88 - 85, zH, [0, 0, Math.PI / 2]);
    mesh(ctx, g, id, new THREE.CylinderGeometry(40, 40, 14, 28), 'filz_grau', s * 64, yB - 88 - 85, zH, [0, 0, Math.PI / 2]);
    mesh(ctx, g, id, new THREE.CylinderGeometry(22, 22, 2, 24), 'led_rgb', s * 97, yB - 88 - 85, zH, [0, 0, Math.PI / 2]);
  }
  return ctx.add(id, g, { name, masse: 'Arm 80 lang, Headset hängt ca. 22 cm', material: 'walnuss + filz' });
}

export default {
  titel: 'Magnetschiene rundum + Module',
  kurz: 'Wyrmwood-Schiene jetzt um den ganzen Rand beider Tische – mit Getränkehalter, Snackschale und Headset-Halter.',
  beschreibung: [
    'Obere Platte: Schiene läuft rundum (vorne, rechts, hinten, links, Stirnseite und Innenkante Seitenteil).',
    'Über den Klappfächern: Lippe oben + Stahlstreifen bleiben fest an der Plattenkante, der Rest der Schiene sitzt auf der Klappe und klappt mit.',
    'Untere Platte: rundum an allen freien Kanten (Schlitz hinten, Ausschnitt Seitenteil eingeschlossen).',
    'Module hängen magnetisch zwischen den Lippen und lassen sich überall umsetzen.',
    'Oben: Getränkehalter vorne rechts (neben der Maus), Headset-Halter an der rechten Stirnseite, Snackschale an der Innenkante (linke Hand).',
    'Unten: Getränkehalter rechts, Snackschale an der Innenkante Seitenteil.',
  ],
  offeneFragen: [
    'Module, Lage und Größen angenommen (Ring Ø 92, Schale 16 × 9 cm, Headset-Arm 8 cm).',
    'Unten an der Innenkante beim Kabelstrang (Mitte hinten, X −60…60) und am Airbrush-Schlauch (links, Z 1400…1500) bleibt die Schiene offen.',
    'Getränk im oberen Halter ragt über die Tischfläche – beim ganz tief gefahrenen Tisch (75 cm) und offenem Klappfach 2 kein Konflikt, da Halter zwischen den Klappen sitzt.',
  ],
  ansicht: { parameter: { tischhoehe: 1100, faecher: 0, zeichenbrett: 0 } },
  kamera: { position: [2.15, 1.55, 3.55], ziel: [0.25, 0.85, 1.75] },

  build(ctx) {
    const H = ctx.param('tischhoehe');
    const y0 = H - SICHTBAR, y1 = H;
    const Y = UNTERPLATTE.OBERKANTE, Yu = Y - UNTERPLATTE.DICKE;

    // ---------- obere Platte: rundum
    const kO = [];
    // vorne Hauptplatte (Z 1800): feste Stücke zwischen den Klappen, über den Klappen nur oben
    let x = -400;
    for (const [, a, b] of KLAPPEN_MAIN) { kO.push({ achse: 'x', flaeche: 1800, von: x, bis: a, aussen: '+z' }); kO.push({ achse: 'x', flaeche: 1800, von: a, bis: b, aussen: '+z', nurOben: true }); x = b; }
    kO.push({ achse: 'x', flaeche: 1800, von: x, bis: 1012, aussen: '+z' });
    kO.push({ achse: 'z', flaeche: 1000, von: 988, bis: 1800, aussen: '+x' });                 // rechts
    kO.push({ achse: 'x', flaeche: 1000, von: -1012, bis: 1012, aussen: '-z' });               // hinten
    kO.push({ achse: 'z', flaeche: -1000, von: 1000, bis: 2812, aussen: '-x' });               // links außen
    const [, s0, s1] = KLAPPE_SEITE;                                                           // Stirnseite Seitenteil
    kO.push({ achse: 'x', flaeche: 2800, von: -1000, bis: s0, aussen: '+z' });
    kO.push({ achse: 'x', flaeche: 2800, von: s0, bis: s1, aussen: '+z', nurOben: true });
    kO.push({ achse: 'x', flaeche: 2800, von: s1, bis: -388, aussen: '+z' });
    kO.push({ achse: 'z', flaeche: -400, von: 1812, bis: BRETT[0], aussen: '+x' });            // Innenkante (ohne Zeichenbrett)
    kO.push({ achse: 'z', flaeche: -400, von: BRETT[1], bis: 2800, aussen: '+x' });
    ctx.replace('magnetschiene-oben', () => schieneRundum(ctx, 'magnetschiene-oben', 'Magnetschiene obere Platte (rundum)', y0, y1, kO));
    for (const [id] of KLAPPEN_MAIN) schieneAufKlappe(ctx, id);
    schieneAufKlappe(ctx, KLAPPE_SEITE[0]);

    // ---------- untere Platte: rundum (Kontur aus Schritt 26)
    const kU = KANTEN_UNTEN;
    ctx.replace('magnetschiene-unten', () => schieneRundum(ctx, 'magnetschiene-unten', 'Magnetschiene untere Platte (rundum)', Yu, Y, kU));
    const lo = Math.round(ctx.get('magnetschiene-oben').userData.laenge / 10), lu = Math.round(ctx.get('magnetschiene-unten').userData.laenge / 10);

    // ---------- Module
    getraenkehalter(ctx, 'modul-getraenk-oben', 'Getränkehalter oben (mit Tasse)', { achse: 'x', flaeche: 1800, mitte: 700, aussen: '+z' }, y0, y1, 'tasse');
    headsetHalter(ctx, 'modul-headset', 'Headset-Halter (rechte Stirnseite)', { achse: 'z', flaeche: 1000, mitte: 1450, aussen: '+x' }, y0, y1);
    snackschale(ctx, 'modul-snacks-oben', 'Snackschale oben (Innenkante)', { achse: 'z', flaeche: -400, mitte: 1905, aussen: '+x' }, y0, y1, 45);
    getraenkehalter(ctx, 'modul-getraenk-unten', 'Getränkehalter unten (mit Dose)', { achse: 'z', flaeche: 1000, mitte: 1700, aussen: '+x' }, Yu, Y, 'dose');
    snackschale(ctx, 'modul-snacks-unten', 'Snackschale unten (Innenkante Seitenteil)', { achse: 'z', flaeche: -400, mitte: 2650, aussen: '+x' }, Yu, Y, Y - Yu - 2);

    // ---------- Maße + Markierungen
    ctx.dim('mass-schiene-rund-hoehe', { from: [1030, y0, 1800], to: [1030, y1, 1800], label: '60 mm' });
    ctx.dim('mass-getraenk', { from: [654, y1 + 20, 1870], to: [746, y1 + 20, 1870], label: 'Ø 92' });
    ctx.dim('mass-headset-arm', { from: [1013, y1 + 25, 1450], to: [1093, y1 + 25, 1450], label: '80' });
    ctx.dim('mass-snacks', { from: [-340, y1 + 20, 1825], to: [-340, y1 + 20, 1985], label: '160' });
    ctx.dim('mass-schiene-unten-hoehe', { from: [1030, Yu, 1250], to: [1030, Y, 1250], label: '40 mm' });

    ctx.hinweis(`Schiene oben jetzt rundum (${lo} cm).`, [-1006, y1 - 30, 1400], { masse: ['mass-schiene-rund-hoehe'], details: ['Vorne, rechts, hinten, links, Stirnseite, Innenkante.', 'Holzlippen 8 × 12 mm oben + unten.', 'Nur am Zeichenbrett offen (klappt hoch).'] });
    ctx.hinweis('Über den Klappfächern klappt die Schiene mit.', [-130, y0 + 10, 1812], { details: ['Oben fest: Lippe + Stahlstreifen auf der 2-cm-Plattenkante.', 'Auf der Klappe: Stahl + untere Lippe – Module dort vor dem Öffnen abnehmen.'] });
    ctx.hinweis('Getränkehalter (Tasse) vorne rechts.', [700, y1 + 60, 1870], { masse: ['mass-getraenk'], details: ['Neben der Maus, zwischen Klappfach 2 und 3.', 'Boden + Ring Walnuss, hängt magnetisch.'] });
    ctx.hinweis('Headset-Halter an der rechten Seite.', [1060, y1 - 60, 1450], { masse: ['mass-headset-arm'], details: ['Arm 8 cm mit Filzauflage + Endkante.', 'Headset hängt außen – stößt bei keiner Höhe an die untere Platte.'] });
    ctx.hinweis('Snackschale an der Innenkante (linke Hand).', [-330, y1 + 10, 1905], { masse: ['mass-snacks'], details: ['16 × 9 cm, 4,5 cm tief, Filzboden.', 'Direkt vor dem Zeichenbrett.'] });
    ctx.hinweis(`Schiene unten rundum (${lu} cm) + Module.`, [1006, Y - 20, 1250], { masse: ['mass-schiene-unten-hoehe'], details: ['Auch Schlitz hinten + Ausschnitt Seitenteil.', 'Getränkehalter (Dose) rechts, Snackschale Innenkante Seitenteil.', 'Offen: Kabelstrang hinten Mitte, Airbrush-Schlauch links.'] });
  },
};
