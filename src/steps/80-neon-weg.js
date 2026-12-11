// Schritt 80 (Aufgabe 84) – Neon-Schriftzug „create“ entfernt („das create Licht gefällt mir nicht“).
// Spezifikation: docs/schritte/80-neon-weg.md
const NEON = { x: 0, y: 2280, b: 900, h: 225 };   // Lage aus Schritt 50 (an der Wand über dem oberen Monitor)

export default {
  titel: 'Neon „create“ entfernt',
  kurz: 'Der Neon-Schriftzug „create“ an der Wand über dem oberen Monitor ist weg – die Wand dort ist wieder ruhig.',
  beschreibung: [
    'Entfernt: Neon-Schriftzug „create“ (90 × 22,5 cm) aus Schritt 50 samt Lichtschein an der Wand.',
    'Waben-Licht links an der Wand und Sockel-Licht bleiben – der Regler „Ambiente-Licht“ steuert weiter beide.',
  ],
  offeneFragen: [
    'Ganz weg angenommen. Soll stattdessen etwas anderes dorthin (anderes Wort/Logo, dezente indirekte LED-Leiste, Bild)? Oder bleibt die Wand frei?',
  ],
  ansicht: { parameter: { tischhoehe: 1100, ambiente: 1 }, raumlicht: 'abend' },
  kamera: { position: [0.6, 1.75, 2.6], ziel: [0, 2.05, 0.6] },

  build(ctx) {
    ctx.remove('ambiente-neon');
    ctx.hinweis('Hier hing der Neon-Schriftzug „create“ – entfernt.', [NEON.x, NEON.y, 60], {
      details: [`Vorher: ${NEON.b} × ${NEON.h} mm an der Wand, Mitte ${NEON.y / 10} cm über dem Boden.`, 'Waben- und Sockel-Licht bleiben.'],
    });
  },
};
