// Schritt 83 (Aufgabe 88) – Eck-Regal wird L-förmig: zusätzlicher Schenkel an der linken Kante der Hauptplatte nach vorne,
// mit den fehlenden Sammlerstücken (Fossil, Mammutknochen, Erze, Steinzeit-Pfeilspitzen, Steinzeit-Topf).
// Spezifikation: docs/schritte/83-eck-regal-l.md
import { teil } from './_teile.js';
import { REGAL } from './72-seiten-turm.js';

// Neuer Schenkel: links an der Hauptplatte, vom vorhandenen Regal (Z 1400) bis kurz vor die Vorderkante (Z 1780)
export const SCHENKEL = { x0: -1000, x1: -800, z0: 1400, z1: 1780 };
const W = 18, POST = 20;
const MIKRO_DX = 270;   // Mikrofon-Fuß rückt vor den Schenkel (X −965 → −695; Korrektur 12.12.: 27 statt 19,5 cm, frei von Ladefach + Pfosten)

export default {
  titel: 'Eck-Regal L-förmig',
  kurz: 'Das Eck-Regal bekommt einen zweiten Schenkel an der linken Kante der Hauptplatte (20 × 38 cm) – zusammen ein L. Darin: Fossil, Mammutknochen, Erze, Steinzeit-Pfeilspitzen, Steinzeit-Topf.',
  beschreibung: [
    'Bisheriger Teil bleibt hinten links (35 × 25 cm). Neu: Schenkel X −1000…−800, Z 1400…1780 an der linken Kante der Hauptplatte – gleiche Böden (30 / 62 / 88 cm), gleiche Stahlpfosten, durchgehende Walnuss-Böden → ein L.',
    'Ebene 1 (30 cm): Steinzeit-Topf + Vitrine mit 3 Pfeilspitzen aus Feuerstein.',
    'Ebene 2 (62 cm): Ammonit-Fossil auf Ständer + Erzstufen (Pyrit, Kupfererz).',
    'Oben (88 cm): Mammutknochen liegend auf zwei Haltern.',
    'Ebene 0 (Platte) bleibt frei. Fährt mit der Platte mit wie das ganze Regal.',
    'Die Mikrofon-Klemme stand genau dort → 270 mm nach rechts, vor den Schenkel.',
  ],
  offeneFragen: [
    '„Links an der Hauptplatte“ als Schenkel nach vorne entlang der linken Kante verstanden – richtig? (Alternative: L nach rechts hinter die Monitore.)',
    'Tiefe des Schenkels 20 cm angenommen (freie Fläche links vorne schrumpft auf 25 × 33 cm).',
    'Sammlerstücke als Beispiel-Objekte (Größen angenommen) – deine echten Stücke?',
  ],
  ansicht: { parameter: { tischhoehe: 1100, mikrofon: 0 } },
  kamera: { position: [-0.05, 1.75, 2.75], ziel: [-0.85, 1.45, 1.55] },

  build(ctx) {
    const { THREE } = ctx;
    const H = ctx.param('tischhoehe');
    const S = SCHENKEL, sb = S.x1 - S.x0, st = S.z1 - S.z0, sxm = (S.x0 + S.x1) / 2, szm = (S.z0 + S.z1) / 2;
    const top = REGAL.boeden[REGAL.boeden.length - 1];

    // Mikrofon-Klemme aus dem Weg (ganzer Arm verschiebt sich mit)
    ctx.update('mikrofon', (o) => { o.position.x += MIKRO_DX; });
    if (ctx.has('freie-flaeche')) ctx.replace('freie-flaeche', () => ctx.box('freie-flaeche', { size: [250, 1, 330], from: [-790, H + 1, 1430], material: 'hilfsobjekt', name: 'Freie Fläche (25 × 33 cm)', meta: { hilfsobjekt: true } }));

    // ---------- Schenkel des Regals
    const r = teil(ctx, 'eck-regal-schenkel', { name: 'Eck-Regal Schenkel (L, linke Kante)', masse: `${sb} × ${top} × ${st} mm`, material: 'walnuss + stahl_schwarz' });
    // Pfosten: vorne links + vorne rechts + Mitte rechts (hinten nutzt er die Pfosten des vorhandenen Regals)
    [[S.x0 + POST / 2, S.z1 - POST / 2], [S.x1 - POST / 2, S.z1 - POST / 2], [S.x1 - POST / 2, S.z0 + POST / 2]].forEach(([x, z]) => r.box(POST, top, POST, 'stahl_schwarz', x, H + top / 2, z));
    REGAL.boeden.forEach((y) => {
      r.box(sb, W, st, 'walnuss', sxm, H + y - W / 2, szm);
      r.box(3, 3, st - 60, 'led_warm', S.x0 + 30, H + y - W - 2, szm);
      ctx.lichtfleck(r.g, [sxm, H + y - 300 + 2, szm], sb + 40, st, 0xffd9a0, 0.2);
    });
    r.box(4, 160, st - 2 * POST, 'stahl_schwarz', S.x0 + 2, H + REGAL.boeden[1] - W - 80, szm);   // Seitenblech außen (Ebene 1)

    // ---------- Sammlerstücke
    const d = teil(ctx, 'eck-regal-sammlung', { name: 'Sammlung: Fossil, Mammutknochen, Erze, Steinzeit', material: 'diverse' });
    const y1 = H + REGAL.boeden[0], y2 = H + REGAL.boeden[1], y3 = H + top;
    // Ebene 1: Steinzeit-Topf (bauchig, Ton) + Vitrine mit Pfeilspitzen
    d.zyl(55, 110, 'ton', sxm, y1 + 55, S.z0 + 90, null, 40, 20);
    d.zyl(45, 25, 'ton', sxm, y1 + 122, S.z0 + 90, null, 55, 20);
    d.box(150, 8, 110, 'walnuss', sxm, y1 + 4, S.z1 - 100);
    d.box(150, 70, 110, 'glas', sxm, y1 + 43, S.z1 - 100);
    [-45, 0, 45].forEach((dx, i) => { const k = d.geo(new THREE.ConeGeometry(14, 46, 3), 'lack_schwarz', sxm + dx, y1 + 20, S.z1 - 100, [Math.PI / 2, 0, 0.3 * (i - 1)]); k.scale.set(1, 1, 0.3); });
    // Ebene 2: Ammonit auf Ständer + Erzstufen
    d.box(10, 50, 10, 'stahl_schwarz', sxm, y2 + 25, S.z0 + 110);
    [52, 38, 26, 16, 8].forEach((rr, i) => d.torus(rr, 6 - i * 0.6, 'geode_stein', sxm + (52 - rr) * 0.4, y2 + 100 + (52 - rr) * 0.3, S.z0 + 110, [0, Math.PI / 2, 0]));
    d.kugel(40, 'geode_stein', sxm - 30, y2 + 28, S.z1 - 110, [1.2, 0.7, 1]);
    for (let i = 0; i < 6; i++) d.box(16, 16, 16, 'gold', sxm - 50 + (i % 3) * 14, y2 + 50 + Math.floor(i / 3) * 12, S.z1 - 120 + (i % 2) * 14, [0.3 * i, 0.5 * i, 0]);
    d.kugel(30, 'geode_stein', sxm + 45, y2 + 22, S.z1 - 70, [1, 0.7, 1.1]);
    for (let i = 0; i < 5; i++) d.kugel(9, 'kupfer', sxm + 35 + (i % 3) * 10, y2 + 40, S.z1 - 80 + i * 6);
    // oben: Mammutknochen auf zwei Haltern (entlang Z)
    [S.z0 + 60, S.z1 - 60].forEach((z) => d.box(40, 30, 14, 'stahl_schwarz', sxm, y3 + 15, z));
    d.zyl(28, st - 40, 'knochen', sxm, y3 + 58, szm, [Math.PI / 2, 0, 0], 22, 16);
    [S.z0 + 25, S.z1 - 25].forEach((z) => d.kugel(42, 'knochen', sxm, y3 + 58, z, [1, 0.85, 0.7]));

    // ---------- Maße + Markierungen
    ctx.dim('mass-schenkel-tiefe', { from: [S.x0, H + top + 140, S.z1 + 20], to: [S.x1, H + top + 140, S.z1 + 20], label: `${sb / 10} cm` });
    ctx.dim('mass-schenkel-laenge', { from: [S.x1 + 25, H + top + 140, S.z0], to: [S.x1 + 25, H + top + 140, S.z1], label: `${st / 10} cm nach vorne` });
    ctx.hinweis('Regal jetzt L-förmig: neuer Schenkel an der linken Kante der Hauptplatte.', [sxm, H + top + 200, szm], {
      masse: ['mass-schenkel-tiefe', 'mass-schenkel-laenge'],
      details: [`X ${S.x0}…${S.x1}, Z ${S.z0}…${S.z1}, Böden 30 / 62 / 88 cm wie hinten.`, 'Fährt mit der Platte mit. Ebene 0 bleibt frei.', 'Mikrofon 27 cm nach rechts versetzt.'],
    });
    ctx.hinweis('Sammlung: Steinzeit-Topf, Pfeilspitzen, Ammonit, Erze, Mammutknochen.', [S.x1 + 40, y2 + 60, szm], {
      details: ['Ebene 1: Steinzeit-Topf + Vitrine mit 3 Feuerstein-Pfeilspitzen.', 'Ebene 2: Ammonit-Fossil, Pyrit- und Kupfererz.', 'Oben: Mammutknochen (≈ 38 cm) auf zwei Haltern.'],
    });
  },
};
