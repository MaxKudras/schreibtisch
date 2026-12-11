// Schritt 90 (Aufgabe 96) – Tageslicht-Fenster: künstliches Himmelsfenster an der Decke über dem Arbeitsplatz.
// Spezifikation: docs/schritte/90-tageslicht-fenster.md
import { teil, spot } from './_teile.js';
import { himmel, HIMMEL } from './_bildschirme.js';

const F = { x0: -1900, x1: -1100, y0: 1930, y1: 2420, rahmen: 50, tiefe: 90, wand: 12 };   // Oberlicht an der Wand links, über den Waben-Leuchten
// Lichtfarbe + Stärke je Szene (0 = aus)
const LICHT = [[0x000000, 0], [0xffa58a, 0.8], [0xffd9a0, 1.4], [0xf4f8ff, 2.2], [0xffb070, 1.3], [0xff7a50, 0.8], [0x9fb4ff, 0.35], [0x6f80c0, 0.2]];

export default {
  titel: 'Tageslicht-Fenster',
  kurz: 'Künstliches Fenster (80 × 50 cm) als Oberlicht an der Wand links: Morgenröte, Sonnenaufgang, Mittag, Sonnenuntergang, Abendrot, Mond- und Sternennacht.',
  beschreibung: [
    'LED-Panel in einem 9 cm tiefen Kasten mit Laibung, Sprossen und Fensterbank – wirkt wie ein echtes Fenster mit Himmel.',
    'Szenen per Regler/Antippen; das Smart Home kann dem echten Tageslauf folgen (Lichtwecker morgens, warm abends).',
    'Lichtfarbe und Helligkeit folgen der Szene (Mittag hell/kühl, Abend warm/gedimmt, Nacht nur schwaches Blau).',
    'Kein UV: gut für die Stimmung und den Tagesrhythmus, bildet aber kein Vitamin D.',
  ],
  offeneFragen: [
    'Größe 80 × 50 cm und Platz an der Wand links über den Waben-Leuchten angenommen.',
    'Lieber an die Decke (Dachfenster-Optik)? Geht auch – im Viewer kann man aber nicht von unten nach oben schauen, deshalb Wand.',
  ],
  parameter: {
    tageslicht: { label: 'Tageslicht-Fenster (Szene)', min: 0, max: 7, start: 0, schritt: 1, einheit: '', klick: ['tageslicht-fenster'], klickWerte: [0, 1, 2, 3, 4, 5, 6, 7] },
  },
  ansicht: { parameter: { tageslicht: 3, tischhoehe: 1100 }, raumlicht: 'abend' },
  kamera: { position: [-0.9, 1.8, 2.6], ziel: [-1.5, 2.15, 0] },

  build(ctx) {
    const { THREE } = ctx;
    const s = Math.round(ctx.param('tageslicht'));
    const t = teil(ctx, 'tageslicht-fenster', { name: `Tageslicht-Fenster (${HIMMEL[s]})`, masse: '800 × 500 mm, 90 mm tief', material: 'alu + LED-Panel' });
    const xm = (F.x0 + F.x1) / 2, ym = (F.y0 + F.y1) / 2, b = F.x1 - F.x0, h = F.y1 - F.y0, z1 = F.wand + F.tiefe;
    // Laibung (4 Seiten, weiß) + Alu-Rahmen + Fensterbank
    [-1, 1].forEach((sx) => t.box(20, h + 40, F.tiefe, 'kunststoff_weiss', xm + sx * (b / 2 + 10), ym, F.wand + F.tiefe / 2));
    [-1, 1].forEach((sy) => t.box(b, 20, F.tiefe, 'kunststoff_weiss', xm, ym + sy * (h / 2 + 10), F.wand + F.tiefe / 2));
    [-1, 1].forEach((sx) => t.box(F.rahmen, h + 2 * F.rahmen, 12, 'alu', xm + sx * (b / 2 + F.rahmen / 2), ym, z1 + 6));
    t.box(b, F.rahmen, 12, 'alu', xm, F.y1 + F.rahmen / 2, z1 + 6);
    t.box(b + 2 * F.rahmen + 40, 20, 60, 'kunststoff_weiss', xm, F.y0 - 10, z1 - 10);
    // Himmel (zeigt in den Raum)
    const bild = t.geo(new THREE.PlaneGeometry(b, h), 'bildschirm', xm, ym, F.wand + 20);
    bild.material = himmel(s);
    const [farbe, staerke] = LICHT[s];
    if (staerke > 0) {
      ctx.glow(t.g, [xm, ym, z1 + 40], 1100, farbe, 0.08 * staerke);
      spot(ctx, t.g, farbe, staerke * 2.2, [xm, ym, z1], [-200, 700, 1900], 0.7, 3.5);
    }
    ctx.dim('mass-fenster-breite', { from: [F.x0, F.y0 - 60, z1 + 60], to: [F.x1, F.y0 - 60, z1 + 60] });
    ctx.hinweis(`Tageslicht-Fenster: ${HIMMEL[s]} (antippen: nächste Szene).`, [xm, F.y0 - 150, z1 + 50], {
      masse: ['mass-fenster-breite'],
      details: ['Szenen: ' + HIMMEL.slice(1).join(', ') + '.', 'Folgt auf Wunsch dem Tageslauf (Lichtwecker, Feierabend warm).', 'Kein UV → kein Vitamin D.'],
    });
  },
};
