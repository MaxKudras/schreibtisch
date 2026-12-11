// Schritt 61 (Aufgabe 58) – Organisationswand an der Außenkante des Seitenteils mit Dokumentenhalter (4 Etagen-Fächer).
// Spezifikation: docs/schritte/61-dokumentenhalter.md
import { teil } from './_teile.js';

export const WAND = { x0: -1070, x1: -1052, z0: 1830, z1: 2790, unten: -40, oben: 600 };   // y relativ zu H
const FAECHER = [   // [z0, z1, y0, Beschriftung, Papierfarbe]
  [1845, 2085, 310, 'Unterschreiben', 'papier'],
  [2100, 2340, 310, 'Steuer', 'papier'],
  [1845, 2085, 40, 'Versicherung', 'postit_blau'],
  [2100, 2340, 40, 'Arzt / Behörde', 'postit_pink'],
];

export default {
  titel: 'Dokumentenhalter (aktive Dokumente)',
  kurz: 'Organisationswand an der Außenkante des Seitenteils mit 4 schrägen A4-Fächern für alles, was gerade aktiv ist.',
  beschreibung: [
    'Schwarze Wandplatte (96 × 64 cm) steht außen an der linken Kante des Seitenteils – vor dir, wenn du zum Seitenteil gedreht sitzt.',
    '4 schräge A4-Fächer in 2 Etagen: Unterschreiben · Steuer · Versicherung · Arzt/Behörde – nur aktive Dokumente.',
    'Die Fächer bleiben außerhalb der Platte → das Zeichenbrett klappt frei hoch. Fertige Dokumente gehen ins Archiv (nicht hier).',
  ],
  offeneFragen: [
    'Fachnamen angenommen – welche Kategorien willst du?',
    'Wo soll das Archiv (erledigte Dokumente) hin? Ein Hängeregister braucht ca. 35 × 27 × 30 cm.',
    'Ein Papier-Drucker: noch offen (du weißt es noch nicht) – nicht gebaut.',
  ],
  ansicht: { parameter: { tischhoehe: 1100, zeichenbrett: 0 } },
  kamera: { position: [0.2, 1.55, 2.25], ziel: [-1.0, 1.35, 2.2] },

  build(ctx) {
    const { THREE } = ctx;
    const H = ctx.param('tischhoehe');
    const t = teil(ctx, 'orga-wand', { name: 'Organisationswand Seitenteil', masse: `${WAND.z1 - WAND.z0} × ${WAND.oben - WAND.unten} × 18 mm`, material: 'lack_schwarz' });
    const zm = (WAND.z0 + WAND.z1) / 2;
    t.box(WAND.x1 - WAND.x0, WAND.oben - WAND.unten, WAND.z1 - WAND.z0, 'lack_schwarz', (WAND.x0 + WAND.x1) / 2, H + (WAND.unten + WAND.oben) / 2, zm);
    // Halter auf der Platte (2 Winkel)
    [WAND.z0 + 30, WAND.z1 - 30].forEach((z) => { t.box(64, 8, 30, 'stahl_schwarz', -1022, H + 4, z); t.box(8, 40, 30, 'stahl_schwarz', -990 + 4 - 8, H + 20, z); });

    const d = teil(ctx, 'dokumentenhalter', { name: 'Dokumentenhalter: 4 Fächer (aktive Dokumente)', masse: 'je A4 schräg, 240 breit', material: 'walnuss + papier' });
    FAECHER.forEach(([z0, z1, y0, name, papier]) => {
      const zf = (z0 + z1) / 2, b = z1 - z0, hh = 240;
      const fach = new THREE.Group(); fach.position.set(WAND.x1, H + y0, zf); fach.rotation.z = -0.22; t.g.add(fach);
      const f = teil(ctx, 'dokumentenhalter', null, fach);
      f.box(4, hh * 0.55, b, 'walnuss', 40, hh * 0.27, 0);                 // Front (niedrig)
      f.box(42, 6, b, 'walnuss', 21, 3, 0);                                // Boden
      [-1, 1].forEach((s) => f.box(42, hh * 0.55, 4, 'walnuss', 21, hh * 0.27, s * (b / 2 - 2)));
      f.box(3, hh, 210, papier, 18, hh / 2 + 8, 0);                        // Dokumente (A4)
      f.box(3, hh - 20, 200, 'papier', 24, hh / 2, 6);
      f.box(1, 26, 110, 'postit_gelb', 42.5, hh * 0.4, 0);                 // Etikett
    });
    ctx.dim('mass-orga-wand', { from: [WAND.x1 + 5, H + WAND.oben + 20, WAND.z0], to: [WAND.x1 + 5, H + WAND.oben + 20, WAND.z1], label: '96 cm' });
    ctx.hinweis('Dokumentenhalter: 4 Fächer für aktive Dokumente.', [WAND.x1 + 40, H + 600, 2090], {
      masse: ['mass-orga-wand'], details: FAECHER.map((f) => `Fach: ${f[3]}`).concat(['Fertiges → Archiv, nicht hier.']),
    });
  },
};
