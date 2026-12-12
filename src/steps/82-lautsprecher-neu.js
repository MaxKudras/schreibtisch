// Schritt 82 (Aufgabe 80) – Lautsprecher umgestellt: Center weg von der Platte (Phantom-Mitte), Satelliten weiter nach hinten.
// Spezifikation: docs/schritte/82-lautsprecher-neu.md
import { teil } from './_teile.js';

// Satelliten: gleiche Box wie Schritt 46, jetzt direkt hinter der Kabelklappe (Z ab 1172 statt 1195)
export const SAT2 = { b: 100, h: 160, t: 110, z0: 1172, links: -710, rechts: 710 };
const SUB = { x0: -195, x1: 5, z0: 1160, z1: 1380, h: 300 };   // unverändert aus Schritt 46

export default {
  titel: 'Lautsprecher umgestellt',
  kurz: 'Center-Lautsprecher von der Platte genommen (Phantom-Mitte), Satelliten 23 mm weiter nach hinten.',
  beschreibung: [
    'Der Center vor dem Leisten-Monitor ist weg – die Fläche zwischen Tastatur und Monitoren ist frei.',
    'Die Mitte kommt jetzt als „Phantom-Center“ aus beiden Satelliten (DSP im Subwoofer-Verstärker). Am Schreibtisch sitzt man genau im Dreieck – das klingt so sogar sauberer.',
    'Satelliten 23 mm weiter nach hinten: Z 1172–1282 (vorher 1195–1305), direkt hinter der Kabelklappe. Links bleibt er auf Ebene 0 des Eck-Regals.',
    'Subwoofer bleibt auf dem Boden.',
  ],
  offeneFragen: [
    'Center ganz weg (Phantom-Mitte) angenommen. Alternative: schmale Soundbar UNTER dem Ultrawide, dann müsste der Leisten-Monitor 6 cm nach vorne – lieber so?',
    'Satelliten gerade nach vorne (nicht eingedreht), damit der rechte nicht unter den Hochkant-Monitor ragt.',
  ],
  ansicht: { parameter: { tischhoehe: 1100 } },
  kamera: { position: [0.0, 1.55, 2.55], ziel: [0.0, 1.12, 1.25] },

  build(ctx) {
    const H = ctx.param('tischhoehe');
    ctx.replace('lautsprecher', () => {
      const t = teil(ctx, 'lautsprecher', { name: 'Lautsprecher 2.1 + Phantom-Center (L, R + Subwoofer)', masse: 'Satellit 100 × 160 × 110, Sub 200 × 300 × 220', material: 'walnuss + filz' });
      [SAT2.links, SAT2.rechts].forEach((x) => {
        const zv = SAT2.z0 + SAT2.t;
        t.box(SAT2.b, SAT2.h, SAT2.t, 'walnuss', x, H + SAT2.h / 2, SAT2.z0 + SAT2.t / 2);
        t.box(SAT2.b - 8, SAT2.h - 8, 2, 'filz_dunkel', x, H + SAT2.h / 2, zv + 1);
        t.zyl(30, 3, 'kunststoff_schwarz', x, H + 55, zv + 2, [Math.PI / 2, 0, 0]);
        t.zyl(12, 3, 'alu', x, H + 120, zv + 2, [Math.PI / 2, 0, 0]);
      });
      const sx = (SUB.x0 + SUB.x1) / 2, sz = (SUB.z0 + SUB.z1) / 2;
      t.box(SUB.x1 - SUB.x0, SUB.h - 10, SUB.z1 - SUB.z0, 'walnuss', sx, 10 + (SUB.h - 10) / 2, sz);
      [-1, 1].forEach((a) => [-1, 1].forEach((b) => t.zyl(10, 10, 'gummi', sx + a * 80, 5, sz + b * 90)));
      t.zyl(80, 4, 'kunststoff_schwarz', sx, 160, SUB.z1 + 1, [Math.PI / 2, 0, 0]);
      t.zyl(30, 4, 'alu', sx, 160, SUB.z1 + 2, [Math.PI / 2, 0, 0]);
      t.zyl(4, 2, 'led_warm', sx, 280, SUB.z1 + 1, [Math.PI / 2, 0, 0]);
      t.kabel([sx, 250, SUB.z0], [0, 480, 1150], 3);
      return t.g;
    });

    ctx.dim('mass-ls-hinten', { from: [SAT2.rechts + 70, H + 20, 1195], to: [SAT2.rechts + 70, H + 20, SAT2.z0], label: '23 mm nach hinten' });
    ctx.dim('mass-ls-frei', { from: [-110, H + 15, 1358], to: [110, H + 15, 1358], label: 'frei (Center weg)' });
    ctx.hinweis('Center weg → Fläche vor dem Leisten-Monitor frei (Phantom-Mitte aus L + R).', [0, H + 60, 1350], {
      masse: ['mass-ls-frei'], details: ['Vorher: Center 22 × 6 × 8 cm bei Z 1318–1398.', 'Phantom-Center per DSP im Subwoofer-Verstärker.'],
    });
    ctx.hinweis('Satelliten 23 mm weiter hinten (direkt hinter der Kabelklappe).', [SAT2.rechts, H + SAT2.h + 40, SAT2.z0 + 55], {
      masse: ['mass-ls-hinten'], details: [`Z ${SAT2.z0}–${SAT2.z0 + SAT2.t} (vorher 1195–1305), X ±660…760.`, 'Links weiter auf Ebene 0 des Eck-Regals (zwischen den Pfosten).'],
    });
  },
};
