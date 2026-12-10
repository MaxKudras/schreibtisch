// Schritt 3 – Handschalter rechts vorne, eingelassen. Spezifikation: docs/schritte/03-handschalter.md
export const HANDSCHALTER = { b: 120, t: 50, abRechts: 150, abVorne: 30 };

export function baueHandschalter(ctx, H) {
  const { b, t, abRechts, abVorne } = HANDSCHALTER;
  return ctx.box('handschalter', {
    size: [b, 2.5, t], from: [1000 - abRechts - b, H - 2, 1800 - abVorne - t],
    material: 'touch_glas', radius: 1, name: 'Handschalter (Touch, eingelassen)',
  });
}

export default {
  titel: 'Handschalter rechts',
  kurz: 'Touch-Bedienfeld bündig in der Hauptplatte, rechts vorne.',
  beschreibung: [
    'Bedienfeld zum Höhenverstellen, in die Hauptplatte eingelassen (bündig).',
    'Rechts vorne: 15 cm vom rechten Rand, 3 cm von der Vorderkante, 12 × 5 cm.',
    'Fährt mit der Platte mit – probier den Regler „Tischhöhe“.',
  ],
  offeneFragen: ['Größe 12 × 5 cm und die Abstände zum Rand sind angenommen.'],
  kamera: { position: [1.55, 1.35, 2.45], ziel: [0.75, 0.72, 1.6] },

  build(ctx) {
    const H = ctx.param('tischhoehe');
    baueHandschalter(ctx, H);
    ctx.dim('mass-handschalter-rand', { from: [1000 - HANDSCHALTER.abRechts, H + 15, 1800 - 15], to: [1000, H + 15, 1800 - 15], label: '150 mm' });
  },
};
