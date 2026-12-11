// Schritt 53 (Aufgabe 50) – Licht in den Schränken: geht an, sobald Schubladen aufgehen.
// Spezifikation: docs/schritte/53-schranklicht.md
import { teil, punktlicht } from './_teile.js';

const SCHRAENKE = [['links', -850, -600], ['rechts', 450, 950]];

export default {
  titel: 'Licht in den Schränken',
  kurz: 'LED-Leisten innen in beiden Schränken – gehen automatisch an, wenn eine Schublade aufgeht.',
  beschreibung: [
    'In jedem Schrank eine LED-Leiste innen unter der Decke, vorne – leuchtet von oben in die offenen Schubladen.',
    'Schaltet über einen Kontakt automatisch an, sobald eine Schublade aufgeht (Regler „Schubladen öffnen“).',
    'Warmweiß, blendfrei; Homelab-Box hat ihr eigenes Licht.',
  ],
  offeneFragen: ['Auch in den Keil-Auszügen und Klappfächern Licht?'],
  ansicht: { parameter: { tischhoehe: 1100, schubladen: 300, laufband: 0 }, raumlicht: 'abend' },
  kamera: { position: [1.1, 0.9, 2.9], ziel: [0.6, 0.4, 1.8] },

  build(ctx) {
    const auf = ctx.param('schubladen') > 0;
    const t = teil(ctx, 'schranklicht', { name: `Schrank-Licht (${auf ? 'an' : 'aus'})`, masse: 'LED-Leisten innen', material: 'alu + LED' });
    SCHRAENKE.forEach(([, x0, x1]) => {
      const xm = (x0 + x1) / 2, l = x1 - x0 - 40;
      t.box(l, 8, 14, 'alu', xm, 602, 1175);
      t.box(l - 10, 2, 10, auf ? 'led_warm' : 'led_aus', xm, 597, 1175);
      if (auf) {
        const z = 1800 + ctx.param('schubladen') / 2;
        ctx.glow(t.g, [xm, 560, z], 360, 0xffc070, 0.45);
        ctx.lichtfleck(t.g, [xm, 470, z], l, 380, 0xffc070, 0.35);
        punktlicht(ctx, t.g, 0xffc070, 0.4, [xm, 580, z], 0.5);
      }
    });
    ctx.hinweis(auf ? 'Schrank-Licht an (Schubladen offen).' : 'Schrank-Licht aus – geht mit den Schubladen an.', [700, 650, 2000], {
      details: ['LED-Leiste innen unter der Schrankdecke, links und rechts.', 'Schubladen antippen → Licht an.'],
    });
  },
};
