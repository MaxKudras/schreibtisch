// Schritt 4 – Obere Platte 20 mm, außen 60 mm durch Zarge; Traverse hinten.
// Spezifikation: docs/schritte/04-platte-zarge.md
import { saeule, SAEULEN } from './_gestell.js';

export const PLATTE = 20;      // echte Plattenstärke
export const SICHTBAR = 60;    // von außen sichtbare Dicke (Platte + Zarge)
export const ZARGE_STAERKE = 20;
const KONSOLE = 30;            // Konsolen/Träger im Hohlraum
const TRAVERSE = { y: 60, z: 50, zVon: 1020 }; // hängt SICHTBAR−PLATTE−TRAVERSE.y = −20 mm unter die Zarge
const FUSS = 30;

/** Umlaufende Blende (Zarge) entlang der L-Außenkontur; seiteEnde = Z der Vorderkante des Seitenteils;
 *  innenLuecke = [z0, z1]: dort fehlt die Blende an der Innenkante des Seitenteils;
 *  hauptVorneLuecken / seiteVorneLuecken = [[x0, x1], …]: Lücken in der Vorderkante (z. B. für Klappfächer). */
export function baueZarge(ctx, H, seiteEnde, { innenLuecke = null, hauptVorneLuecken = [], seiteVorneLuecken = [] } = {}) {
  const { THREE } = ctx;
  const st = ZARGE_STAERKE;
  const h = SICHTBAR - PLATTE;
  const unterZarge = H - SICHTBAR;
  const zarge = ctx.group('zarge', { name: 'Blende (Zarge) 40 mm', masse: `${h} hoch, ${st} stark`, material: 'walnuss' });
  const seg = (x0, x1, z0, z1) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, h, z1 - z0), ctx.mat('walnuss'));
    m.position.set((x0 + x1) / 2, unterZarge + h / 2, (z0 + z1) / 2);
    m.castShadow = m.receiveShadow = true;
    m.userData.partId = 'zarge';
    zarge.add(m);
  };
  seg(-1000, 1000, 1000, 1000 + st);              // hinten
  seg(1000 - st, 1000, 1000 + st, 1800);          // rechts
  // Segment entlang X von x0 bis x1, ohne die Lücken
  const mitLuecken = (x0, x1, luecken, z0, z1) => {
    let x = x0;
    for (const [a, b] of [...luecken].sort((p, q) => p[0] - q[0])) { if (a > x) seg(x, a, z0, z1); x = Math.max(x, b); }
    if (x < x1) seg(x, x1, z0, z1);
  };
  mitLuecken(-400 - st, 1000 - st, hauptVorneLuecken, 1800 - st, 1800); // vorne (Hauptplatte)
  if (innenLuecke) {                              // Innenkante Seitenteil mit Lücke (z. B. für das Zeichenbrett)
    seg(-400 - st, -400, 1800, innenLuecke[0]);
    seg(-400 - st, -400, innenLuecke[1], seiteEnde);
  } else seg(-400 - st, -400, 1800, seiteEnde);  // Innenkante Seitenteil
  mitLuecken(-1000, -400 - st, seiteVorneLuecken, seiteEnde - st, seiteEnde); // vorne (Seitenteil)
  seg(-1000, -1000 + st, 1000 + st, seiteEnde - st); // links
  return zarge;
}

export default {
  titel: 'Obere Platte: 2 cm, wirkt wie 6 cm',
  kurz: 'Platte 20 mm + umlaufende Blende → 60 mm Optik; Gestell versteckt, Traverse nach hinten.',
  beschreibung: [
    'Die obere Platte ist jetzt nur 20 mm dick. Eine umlaufende Blende (Zarge) macht sie von außen 60 mm dick.',
    'Im 40 mm hohen Hohlraum darunter sitzen die Konsolen, mit denen die Beine an die Platte geschraubt sind – von der Seite unsichtbar.',
    'Die Traverse, die die Beine verbindet, sitzt jetzt ganz hinten direkt an der Hinterkante.',
    'Dadurch kann die untere Platte (nächster Schritt) hinten ausgeschnitten werden und beide Platten kommen sich sehr nah.',
  ],
  offeneFragen: [
    'Traversenprofil 60 × 50 mm angenommen; sie ragt 20 mm unter die Blende.',
    'Blende 20 mm stark angenommen. Höhe 40 mm – soll evtl. später mehr werden.',
  ],
  kamera: { position: [1.9, 0.55, 2.6], ziel: [0.6, 0.62, 1.4] },

  build(ctx) {
    const H = ctx.param('tischhoehe');
    const unterPlatte = H - PLATTE;
    const unterZarge = H - SICHTBAR;
    const konsoleY = unterPlatte - KONSOLE;
    const st = ZARGE_STAERKE;

    // --- Platten 20 mm
    ctx.replace('platte-haupt', () => ctx.box('platte-haupt', { size: [2000, PLATTE, 800], from: [-1000, unterPlatte, 1000], material: 'walnuss', radius: 2, name: 'Hauptplatte Walnuss (20 mm)' }));
    ctx.replace('platte-seite', () => ctx.box('platte-seite', { size: [600, PLATTE, 1200], from: [-1000, unterPlatte, 1800], material: 'walnuss', radius: 2, name: 'Seitenteil Walnuss (20 mm)' }));

    baueZarge(ctx, H, 3000);

    // --- Gestell neu an die Plattenunterseite
    const stahl = 'stahl_schwarz';
    const traverseZ1 = TRAVERSE.zVon + TRAVERSE.z;
    ctx.replace('traeger-haupt', () => ctx.box('traeger-haupt', { size: [1900, TRAVERSE.y, TRAVERSE.z], from: [-950, unterPlatte - TRAVERSE.y, TRAVERSE.zVon], material: stahl, name: 'Traverse (hinten)' }));
    ctx.replace('konsole-links', () => ctx.box('konsole-links', { size: [60, KONSOLE, 1750 - traverseZ1], from: [-730, konsoleY, traverseZ1], material: stahl, name: 'Konsole Säule links' }));
    ctx.replace('konsole-rechts', () => ctx.box('konsole-rechts', { size: [60, KONSOLE, 1750 - traverseZ1], from: [670, konsoleY, traverseZ1], material: stahl, name: 'Konsole Säule rechts' }));
    ctx.replace('konsole-vorne', () => ctx.box('konsole-vorne', { size: [560, KONSOLE, 60], from: [-980, konsoleY, 2670], material: stahl, name: 'Konsole Säule vorne' }));
    ctx.replace('traeger-seite', () => ctx.box('traeger-seite', { size: [60, KONSOLE, 2670 - traverseZ1], from: [-730, konsoleY, traverseZ1], material: stahl, name: 'Träger Seitenteil' }));
    for (const [id, p] of Object.entries(SAEULEN)) ctx.replace(id, () => saeule(ctx, id, { ...p, unten: FUSS, oben: konsoleY }));

    // --- Maße
    ctx.dim('mass-plattendicke', { from: [1040, unterZarge, 1800], to: [1040, H, 1800], label: '60 mm sichtbar (Platte 20)' });
  },
};
