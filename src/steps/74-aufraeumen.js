// Schritt 74 (Aufgabe 76) – Tisch aufgeräumt: Kontrollzentrum vom Hauptplatz aufs Seitenteil, Lavalampe weg, Fläche frei.
// Spezifikation: docs/schritte/74-aufraeumen.md
import { bauePult, P } from './15-kontrollzentrum.js';

export default {
  titel: 'Tisch aufgeräumt',
  kurz: 'Das Kontrollzentrum steht nicht mehr schräg auf dem Hauptplatz, sondern flach im festen Streifen vorne am Seitenteil; die Lavalampe ist weg – links vorne ist jetzt 70 × 36 cm frei.',
  beschreibung: [
    'Kontrollzentrum (56 × 16 cm) zurück auf das feste Stück vorne am Seitenteil, gerade ausgerichtet – mit der linken Hand erreichbar, verdeckt nichts mehr.',
    'Dort ist Platz, weil Getränke und Ladestation in den Seiten-Turm umgezogen sind.',
    'Lavalampe entfernt.',
    'Frei auf dem Hauptplatz: links vorne ca. 70 × 36 cm (X −940…−240, Z 1430…1795) – Arbeitsfläche für Papier, Zeichnen, Löten-Vorbereitung, Tablet.',
  ],
  offeneFragen: ['Kontrollzentrum aufs Seitenteil angenommen – oder lieber noch kleiner (z. B. nur Stream Deck + Szenen-Knöpfe)?'],
  ansicht: { parameter: { tischhoehe: 1100 } },
  kamera: { position: [0.25, 2.25, 2.7], ziel: [-0.45, 1.05, 1.75] },

  build(ctx) {
    const H = ctx.param('tischhoehe');
    if (ctx.has('lavalampe')) ctx.remove('lavalampe');
    ctx.replace('kontrollzentrum', () => ctx.add('kontrollzentrum', bauePult(ctx, [P.x0, H, P.z0], 0, true).gruppe, { name: 'Kontrollzentrum (Seitenteil vorne, gerade)', masse: '560 × 160 mm', material: 'alu + kunststoff' }));
    ctx.box('freie-flaeche', { size: [700, 1, 365], from: [-940, H + 0.5, 1430], material: 'hilfsobjekt', name: 'Freie Arbeitsfläche (Markierung)', meta: { hilfsobjekt: true } });
    ctx.dim('mass-frei-breite', { from: [-940, H + 10, 1810], to: [-240, H + 10, 1810], label: '70 cm frei' });
    ctx.dim('mass-frei-tiefe', { from: [-960, H + 10, 1430], to: [-960, H + 10, 1795], label: '36 cm' });
    ctx.hinweis('Kontrollzentrum jetzt vorne am Seitenteil.', [(P.x0 + P.x1) / 2, H + 90, (P.z0 + P.z1) / 2], { details: ['X −980…−420, Z 1820…1980, gerade (vorher 25° schräg auf dem Hauptplatz).', 'Szenen, Alles aus, Tisch-Hebel, Drehregler – wie vorher.'] });
    ctx.hinweis('Hier ist jetzt frei.', [-590, H + 40, 1610], { masse: ['mass-frei-breite', 'mass-frei-tiefe'], details: ['Vorher: Kontrollzentrum (schräg) + Totenkopf.', 'Lavalampe (Seitenteil hinten) entfernt.'] });
  },
};
