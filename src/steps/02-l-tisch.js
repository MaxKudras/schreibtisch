// Schritt 2 – Höhenverstellbarer L-Tisch. Spezifikation: docs/schritte/02-l-tisch.md
// Alle Höhen hängen vom Regler `tischhoehe` (H = Oberkante Platte) ab.
const DICKE = 40;       // Plattendicke
const TRAEGER = 30;     // Höhe der Träger unter der Platte
const FUSS = 30;        // Höhe der Füße
const WAND = 1000;      // Abstand Hinterkante Hauptplatte ↔ Wand
const HAUPT = { b: 2000, t: 800 };
const SEITE = { b: 600, t: 1200 };

export default {
  titel: 'Höhenverstellbarer L-Tisch',
  kurz: 'Walnuss-Platte in L-Form auf schwarzem 3-Säulen-Gestell – Höhe per Regler.',
  beschreibung: [
    'Hauptplatte 200 × 80 cm, mittig, Hinterkante 1 m vor der Wand.',
    'Seitenteil links: 60 cm breit, läuft ab der Vorderkante der Hauptplatte 120 cm weiter nach vorne.',
    'Platte Walnuss, 40 mm dick. Gestell schwarz mit 3 Teleskop-Hubsäulen.',
    'Mit dem Regler „Tischhöhe“ (50–200 cm) fährt der Tisch sofort auf die eingestellte Höhe.',
    'Bühne vergrößert: Boden und Decke jetzt 4,5 m tief, damit der Tisch nicht am Bühnenrand endet.',
  ],
  offeneFragen: [
    'Gestell-Details angenommen: Säulen 90 × 70 mm, Lage der Säulen, Füße 700/560 mm, Träger 30 × 60 mm.',
    'Reale Gestelle fahren meist nur ca. 62–128 cm; 50–200 cm ist hier wie gewünscht umgesetzt.',
    'Wo sitzt der Handschalter? (noch nicht modelliert)',
  ],
  parameter: {
    tischhoehe: { label: 'Tischhöhe (Oberkante Platte)', min: 500, max: 2000, start: 750, schritt: 10, einheit: 'cm' },
  },
  kamera: { position: [2.9, 2.1, 5.0], ziel: [-0.2, 0.6, 1.9] },

  build(ctx) {
    const { THREE } = ctx;
    const H = ctx.param('tischhoehe');
    const unterPlatte = H - DICKE;
    const traegerY = unterPlatte - TRAEGER;
    const zVorne = WAND + HAUPT.t; // Vorderkante Hauptplatte = 1800

    // --- Bühne vergrößern
    ctx.replace('boden', () => ctx.box('boden', { size: [4000, 20, 4500], from: [-2000, -20, 0], material: 'boden', name: 'Fußboden' }));
    ctx.update('decke', (o) => { o.geometry.dispose(); o.geometry = new THREE.PlaneGeometry(4000, 4500); o.position.z = 2250; });

    // --- Platten
    ctx.box('platte-haupt', { size: [HAUPT.b, DICKE, HAUPT.t], from: [-HAUPT.b / 2, unterPlatte, WAND], material: 'walnuss', radius: 3, name: 'Hauptplatte Walnuss' });
    ctx.box('platte-seite', { size: [SEITE.b, DICKE, SEITE.t], from: [-HAUPT.b / 2, unterPlatte, zVorne], material: 'walnuss', radius: 3, name: 'Seitenteil Walnuss (links)' });

    // --- Träger & Konsolen unter der Platte
    const stahl = 'stahl_schwarz';
    ctx.box('traeger-haupt', { size: [1900, TRAEGER, 60], from: [-950, traegerY, 1370], material: stahl, name: 'Längsträger Hauptplatte' });
    ctx.box('traeger-seite', { size: [60, TRAEGER, 1520], from: [-730, traegerY, 1430], material: stahl, name: 'Träger Seitenteil' });
    ctx.box('konsole-links', { size: [60, TRAEGER, 700], from: [-730, traegerY, 1050], material: stahl, name: 'Konsole Säule links' });
    ctx.box('konsole-rechts', { size: [60, TRAEGER, 700], from: [670, traegerY, 1050], material: stahl, name: 'Konsole Säule rechts' });
    ctx.box('konsole-vorne', { size: [560, TRAEGER, 60], from: [-980, traegerY, 2670], material: stahl, name: 'Konsole Säule vorne' });

    // --- Hubsäulen (3-fach Teleskop) + Füße
    const L = traegerY - FUSS; // Säulenlänge zwischen Fuß und Träger
    const saeule = (id, x, z, name) => {
      const g = ctx.group(id, { name, masse: `90 × 70 mm, Länge ${Math.round(L)} mm`, material: stahl });
      const stufen = [
        { b: 90, t: 70, von: 0, bis: 0.42 },
        { b: 80, t: 60, von: 0.28, bis: 0.72 },
        { b: 70, t: 50, von: 0.58, bis: 1 },
      ];
      for (const s of stufen) {
        const h = (s.bis - s.von) * L;
        const m = new THREE.Mesh(new THREE.BoxGeometry(s.b, h, s.t), ctx.mat(stahl));
        m.position.set(x, FUSS + s.von * L + h / 2, z);
        m.castShadow = m.receiveShadow = true;
        m.userData.partId = id;
        g.add(m);
      }
    };
    saeule('saeule-links', -700, 1400, 'Hubsäule links');
    saeule('saeule-rechts', 700, 1400, 'Hubsäule rechts');
    saeule('saeule-vorne', -700, 2700, 'Hubsäule vorne (Seitenteil)');
    ctx.box('fuss-links', { size: [70, FUSS, 700], from: [-735, 0, 1050], material: stahl, radius: 4, name: 'Fuß links' });
    ctx.box('fuss-rechts', { size: [70, FUSS, 700], from: [665, 0, 1050], material: stahl, radius: 4, name: 'Fuß rechts' });
    ctx.box('fuss-vorne', { size: [560, FUSS, 70], from: [-980, 0, 2665], material: stahl, radius: 4, name: 'Fuß vorne' });

    // --- Maße
    ctx.dim('mass-tischhoehe', { from: [1060, 0, zVorne], to: [1060, H, zVorne], label: `Tischhöhe ${H / 10} cm` });
    ctx.dim('mass-breite', { from: [-1000, H + 30, WAND - 30], to: [1000, H + 30, WAND - 30], label: '2000 mm' });
    ctx.dim('mass-tiefe-haupt', { from: [1030, H + 30, WAND], to: [1030, H + 30, zVorne], label: '800 mm' });
    ctx.dim('mass-tiefe-seite', { from: [-1030, H + 30, zVorne], to: [-1030, H + 30, zVorne + SEITE.t], label: '1200 mm' });
    ctx.dim('mass-breite-seite', { from: [-1000, H + 30, zVorne + SEITE.t + 30], to: [-400, H + 30, zVorne + SEITE.t + 30], label: '600 mm' });
    ctx.dim('mass-wandabstand', { from: [300, H - 20, 0], to: [300, H - 20, WAND], label: '1000 mm zur Wand' });
  },
};
