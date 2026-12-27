// Schritt 71 (Aufgabe 73) – Regal hinter den Monitoren entfernt (verdeckt, nicht erreichbar, Tisch kommt an die Wand);
// KVM-Matrix zieht an die Rückseite der Monitorstange.
// Spezifikation: docs/schritte/71-regal-hinten-weg.md
import { teil } from './_teile.js';

export default {
  titel: 'Regal hinter den Monitoren entfernt',
  kurz: 'Das Wandregal hinter den Monitoren fällt weg – man sieht es nicht und kommt nicht dran; später steht der Tisch an der Wand. Die Deko zieht in den neuen Seiten-Turm.',
  beschreibung: [
    'Entfernt: Wandregal (4 Böden), Regalstäbe, Deko darauf, Efeutute darunter.',
    'Die Deko (Edelsteine, Gold/Silber, Laborglas, Mikroskop, Pflanzen) kommt im nächsten Schritt in den Seiten-Turm links – dort sieht und erreicht man sie.',
    'Die KVM-Matrix lag auf dem untersten Regalboden: sie hängt jetzt flach an der Rückseite der Monitorstange (fährt weiter mit, kurze Kabel).',
  ],
  ansicht: { parameter: { tischhoehe: 1100 } },
  kamera: { position: [0.9, 2.2, 3.0], ziel: [0.0, 1.45, 1.0] },

  build(ctx) {
    const H = ctx.param('tischhoehe');
    ['regal', 'regal-deko', 'regal-staebe', 'pflanze-haengend'].forEach((id) => { if (ctx.has(id)) ctx.remove(id); });
    ['mass-regal-hoehe', 'mass-regal-tiefe', 'mass-regal-abstand'].forEach((d) => ctx.removeDim(d));
    ctx.replace('kvm-matrix', () => {
      const hw = teil(ctx, 'kvm-matrix', { name: 'KVM-Matrix 16 × 4 + Konsolen-Server (hinter der Monitorstange)', masse: 'Matrix 440 × 210 × 44 mm', material: 'stahl_schwarz' });
      const y0 = H + 180, z = 980;
      hw.box(440, 210, 44, 'stahl_schwarz', 0, y0 + 105, z);
      hw.box(60, 150, 4, 'alu', 0, y0 + 105, 1003);                                       // Halter an der Stange
      for (let i = 0; i < 16; i++) hw.box(6, 4, 1, i < 11 ? 'led_gruen' : 'led_aus', -200 + i * 14, y0 + 196, 957.6);
      for (let i = 0; i < 4; i++) hw.box(12, 6, 1, 'led_cyan', 60 + i * 24, y0 + 196, 957.6);
      hw.box(90, 65, 30, 'kunststoff_weiss', 0, y0 - 40, 985);                           // Konsolen-Server
      ctx.glow(hw.g, [0, y0 + 196, 950], 240, 0x3ddc84, 0.2);
      return hw.g;
    });
    ctx.hinweis('Hier war das Wandregal – entfernt.', [-450, H + 500, 890], { details: ['Verdeckt von den Monitoren, nicht erreichbar; der Tisch kommt später an die Wand.', 'Deko → Seiten-Turm links (nächster Schritt).'] });
    ctx.hinweis('KVM-Matrix jetzt hinten an der Monitorstange.', [0, H + 430, 960], { details: ['440 × 210 × 44 mm, flach, zwischen Stange und Wand.', 'Darunter der Konsolen-Server (Router/Switch).'] });
  },
};
