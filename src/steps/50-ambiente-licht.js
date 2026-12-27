// Schritt 50 (Aufgabe 47) – Ambiente-Lichter: Hexagon-Lichtpaneele an der Wand, Neon-Schriftzug, Sockel-Licht am Boden.
// Spezifikation: docs/schritte/50-ambiente-licht.md
import { teil, punktlicht } from './_teile.js';
import { neonSchild } from './_bildschirme.js';

// Szenen: [Name, Material, Farbe, CSS-Farbe]
const SZENEN = [
  ['Aus', 'led_aus', 0x000000, '#444'],
  ['Lila', 'led_lila', 0xa24dff, '#b46bff'],
  ['Cyan', 'led_cyan', 0x18d4ff, '#3fe0ff'],
  ['Sonnenuntergang', 'led_orange', 0xff6a20, '#ff8a3a'],
  ['Grün', 'led_gruen', 0x2bff6a, '#4dff88'],
];
const WAND_Z = 12;
const HEX = { x: -1500, y: 1600, r: 115 };          // Wabe links an der Wand
const NEON = { x: 0, y: 2280, b: 900, h: 225 };      // über dem Regal an der Wand

export default {
  titel: 'Ambiente-Licht (Waben, Neon, Sockel)',
  kurz: 'Leuchtende Waben an der Wand, ein Neon-Schriftzug über dem Regal und Licht am Sockel der Schränke – eine Farbe für alles.',
  beschreibung: [
    '9 Hexagon-Lichtpaneele (je 23 cm) als Wabe an der Wand links neben dem Regal, mit Lichtschein auf der Wand.',
    'Neon-Schriftzug „create“ (90 × 22 cm) an der Wand über dem Regal.',
    'LED-Sockel-Licht unten an den Schrankfronten: Lichtpfützen auf dem Boden.',
    'Ein Regler für alles: Aus / Lila / Cyan / Sonnenuntergang / Grün – Antippen der Waben oder des Neons schaltet weiter.',
  ],
  offeneFragen: [
    'Ort an der Wand, Text des Schriftzugs („create“) und die Farbszenen angenommen. Welches Wort/Logo soll leuchten?',
    'Sollen die Ambiente-Farben an die Licht-Szenen (Gaming/Lesen/…) gekoppelt werden?',
  ],
  parameter: {
    ambiente: { label: 'Ambiente-Licht', min: 0, max: 4, start: 1, schritt: 1, einheit: '', klick: ['ambiente-'], klickWerte: [0, 1, 2, 3, 4],
      presets: SZENEN.map(([n], i) => ({ label: n, wert: i })) },
  },
  ansicht: { parameter: { tischhoehe: 1100, ambiente: 1, laufband: 0 }, raumlicht: 'abend' },
  kamera: { position: [-0.2, 1.9, 4.2], ziel: [-0.7, 1.4, 0.5] },

  build(ctx) {
    const { THREE } = ctx;
    const sz = Math.round(ctx.param('ambiente'));
    const [name, mat, farbe, css] = SZENEN[sz];
    const an = sz > 0;

    // --- Hexagon-Wabe
    const hx = teil(ctx, 'ambiente-waben', { name: `Hexagon-Lichtpaneele (${name})`, masse: '9 × Ø 230 mm', material: 'kunststoff_weiss + LED' });
    const dx = HEX.r * Math.sqrt(3), dy = HEX.r * 1.5;
    const zellen = [[0, 0], [1, 0], [-1, 0], [0.5, 1], [-0.5, 1], [1.5, 1], [0.5, -1], [-0.5, -1], [-1.5, -1]];
    zellen.forEach(([cx, cy], i) => {
      const x = HEX.x + cx * dx, y = HEX.y + cy * dy;
      hx.geo(new THREE.CylinderGeometry(HEX.r - 4, HEX.r - 4, 10, 6), 'kunststoff_weiss', x, y, WAND_Z + 5, [Math.PI / 2, 0, 0]);
      const f = hx.geo(new THREE.CylinderGeometry(HEX.r - 14, HEX.r - 14, 2, 6), mat, x, y, WAND_Z + 11, [Math.PI / 2, 0, 0]);
      if (an) { f.material = f.material.clone(); f.material.emissiveIntensity = 1.1 + 0.25 * ((i * 7) % 4); }
    });
    if (an) {
      const fleck = ctx.lichtfleck(hx.g, [HEX.x, HEX.y, WAND_Z + 2], 1300, 1100, farbe, 0.6);
      fleck.rotation.x = 0;
      ctx.glow(hx.g, [HEX.x, HEX.y, WAND_Z + 40], 900, farbe, 0.35);
      punktlicht(ctx, hx.g, farbe, 1.2, [HEX.x, HEX.y, WAND_Z + 300], 1.6);
    }

    // --- Neon-Schriftzug
    const ne = teil(ctx, 'ambiente-neon', { name: `Neon-Schriftzug „create“ (${name})`, masse: `${NEON.b} × ${NEON.h} mm`, material: 'Acryl + LED-Neon' });
    const schild = ne.box(NEON.b, NEON.h, 8, 'glas', NEON.x, NEON.y, WAND_Z + 30);
    schild.material = an ? neonSchild('create', css) : ctx.mat('kunststoff_schwarz');
    [-1, 1].forEach((s) => ne.zyl(6, 26, 'alu', NEON.x + s * (NEON.b / 2 - 30), NEON.y, WAND_Z + 13, [Math.PI / 2, 0, 0]));
    if (an) {
      const fleck = ctx.lichtfleck(ne.g, [NEON.x, NEON.y, WAND_Z + 2], 1500, 650, farbe, 0.55);
      fleck.rotation.x = 0;
      ctx.glow(ne.g, [NEON.x, NEON.y, WAND_Z + 60], 1100, farbe, 0.25);
    }

    // --- Sockel-Licht an den Schrankfronten (Boden)
    const so = teil(ctx, 'ambiente-sockel', { name: `Sockel-Licht Schränke (${name})`, masse: 'LED-Streifen am Boden', material: 'LED' });
    const fronten = [[-850, -600], [450, 950]];
    fronten.forEach(([x0, x1]) => {
      const xm = (x0 + x1) / 2, l = x1 - x0;
      so.box(l - 10, 6, 10, mat, xm, 6, 1805);
      if (an) {
        ctx.leistenGlow(so.g, [xm, 1, 1830], l + 60, 80, 'x', farbe, 0.8);
        ctx.lichtfleck(so.g, [xm, 0.8, 1900], l + 260, 360, farbe, 0.7);
      }
    });
    // Seitenteil-Box (Homelab) zur Person hin
    so.box(10, 6, 380, mat, -395, 6, 2600);
    if (an) ctx.lichtfleck(so.g, [-300, 0.8, 2600], 300, 500, farbe, 0.6);

    ctx.dim('mass-waben', { from: [HEX.x - 2 * dx, HEX.y - 2.2 * HEX.r, WAND_Z + 20], to: [HEX.x + 2 * dx, HEX.y - 2.2 * HEX.r, WAND_Z + 20], label: '≈ 80 cm' });
    ctx.hinweis(`Hexagon-Lichtwabe an der Wand – Szene „${name}“ (antippen: nächste Farbe).`, [HEX.x, HEX.y + 280, WAND_Z + 30], {
      masse: ['mass-waben'], details: ['9 Paneele, Wand links neben dem Regal.', 'Regler „Ambiente-Licht“: Aus / Lila / Cyan / Sonnenuntergang / Grün.'],
    });
    ctx.hinweis('Neon-Schriftzug über dem Regal.', [NEON.x, NEON.y + 160, WAND_Z + 30], { details: ['90 × 22 cm, an der Wand (fährt nicht mit).'] });
    ctx.hinweis('Sockel-Licht: Lichtpfützen vor den Schränken.', [700, 60, 1900], { details: ['LED-Streifen unten an den Schrankfronten + am Homelab.'] });
  },
};
