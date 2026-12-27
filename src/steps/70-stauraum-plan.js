// Schritt 70 (Aufgabe 69) – Stauraum-Plan aktualisiert: Eck-Box = Selten-Gebrauchtes, untere Auszüge = Vorräte/Kleinteile.
// Spezifikation: docs/schritte/70-stauraum-plan.md
import { teil } from './_teile.js';
import { FRONTEN } from './20-schraenke.js';

export default {
  titel: 'Stauraum-Plan: selten, Vorrat, täglich',
  kurz: 'Jeder Stauraum hat jetzt eine klare Rolle: täglich = SKÅDIS/Platte, Vorrat + Kleinteile = untere Auszüge/Schränke, selten = Eck-Box beim Bein.',
  beschreibung: [
    'Eck-Box (verdeckt das höhenverstellbare Bein): nur selten Gebrauchtes – graue Etiketten. Nicht für regelmäßige Dokumente, Filament, Alltagswerkzeug oder Schreibwaren.',
    'Untere Auszüge/Schränke = Vorrat + Kleinteile: Stifte-/Schreibwaren-Vorrat, RAM, CPUs, SSDs, HDDs, Kabel, kleine IT-Teile, Ersatzteile, Bastelmaterial, Magnete, Kleinteile.',
    'Täglich: auf der Platte nur 2–3 Stifte + Arbeitsgeräte; SKÅDIS hinten (Werkzeug, Schrauben-Sets, Tastaturen, Headsets), Seitenteil (Kunst), Orga-Wand (aktive Dokumente).',
  ],
  offeneFragen: [
    '„Unterer ausziehbarer Lagerbereich“ = Schubladen der Schränke + Keil-Auszüge angenommen. Gemeint war vielleicht nur eins davon?',
    'Inhalt der Eck-Box angenommen (Beispiele) – was benutzt du selten?',
  ],
  ansicht: { parameter: { tischhoehe: 1100, schubladen: 0, auszuege: 0, drucker: 0 } },
  kamera: { position: [0.55, 1.35, 3.85], ziel: [-0.3, 0.4, 1.9] },

  build(ctx) {
    const t = teil(ctx, 'etiketten-selten', { name: 'Etiketten Eck-Box (selten)', material: 'grau' });
    FRONTEN.forEach(([, y1]) => t.box(1, 15, 50, 'filz_grau', -385, y1 - 50, 2459));
    ctx.hinweis('Eck-Box beim Bein: nur Selten-Gebrauchtes.', [-386, 640, 2460], {
      details: ['1: Ersatz-Netzteile, Reserve-Lüfter, Adapter für alte Geräte', '2: Spezialwerkzeug (Crimpzange, Heißluft-Düsen, Abisolierer groß)', '3: Handbücher, Garantie, Originalverpackungs-Teile', '4: Saisonales, Reserve-Leuchtmittel', 'Nicht hier: regelmäßige Dokumente, Filament, Alltagswerkzeug, Schreibwaren.'],
    });
    ctx.hinweis('Schrank links: Schreibwaren-Vorrat, Bastelmaterial, Magnete.', [-725, 640, 1830], {
      details: ['1: Stifte-Vorrat (Kugelschreiber, Bleistifte, Marker), Ersatzminen, Lineal lang, Locher', '2: Papier, Notizblöcke, Post-its Vorrat', '3: Bastelmaterial, Magnete, Kleber-Vorrat', '4: Kunst-Vorrat (Farben, Leinwände klein)'],
    });
    ctx.hinweis('Schrank rechts: IT-Vorrat + Ersatzteile.', [604, 640, 1830], {
      details: ['1 (Custom-Fächer): RAM, CPUs, M.2-SSDs', '2: HDDs/SSDs 2,5″/3,5″', '3: Kabel, Adapter, Netzteile', '4: kleine IT-Komponenten, Ersatzteile'],
    });
    ctx.hinweis('Keil-Auszüge: Kleinteile + Werkstatt.', [125, 520, 1830], {
      details: ['Links: Kleinteile (Sortierboxen), Kleber, Cutter, Klebeband', 'Rechts: Werkstatt-Set (Löten, Reparieren, 3D-Nachbearbeitung)', 'Seitenteil: Pinsel, Schablonen, Papier'],
    });
  },
};
