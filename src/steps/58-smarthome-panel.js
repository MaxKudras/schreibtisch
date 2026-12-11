// Schritt 58 (Aufgabe 55) – Separates Smart-Home-Panel (Touch-Display) hinten links.
// Spezifikation: docs/schritte/58-smarthome-panel.md
import { teil } from './_teile.js';
import { smartHome } from './_bildschirme.js';

const P = { x: -527, z: 1360, b: 240, h: 160, neig: 0.38 };

export default {
  titel: 'Smart-Home-Panel',
  kurz: 'Eigenes 10″-Touch-Display hinten links: dasselbe Smart-Home-Dashboard wie Spiegel/Bild in den anderen Räumen – ständig sichtbar.',
  beschreibung: [
    'Separates Gerät (10,1″ Touch, 24 × 16 cm) auf einem schrägen Alu-Ständer, hinten links zwischen Kontrollzentrum und Ultrawide.',
    'Zeigt das Smart-Home-Dashboard: Räume, Licht, Klima, Luft, Strom, Tür, Kalender des Tages, Szenen – wie im Smart Mirror (Schlafzimmer, Flur) und Smart Painting (Wohnzimmer).',
    'Bleibt unter dem Rand des Ultrawide; per Touch alles steuern, ohne den PC.',
  ],
  offeneFragen: ['Gerät angenommen (10″-Tablet/Display mit Home Assistant). Lieber größer (13–15″) an einem Arm?'],
  ansicht: { parameter: { tischhoehe: 1100 } },
  kamera: { position: [-0.3, 1.45, 2.0], ziel: [-0.52, 1.2, 1.36] },

  build(ctx) {
    const { THREE } = ctx;
    const H = ctx.param('tischhoehe');
    const t = teil(ctx, 'smarthome-panel', { name: 'Smart-Home-Panel (10″ Touch)', masse: `${P.b} × ${P.h} mm`, material: 'alu + glas' });
    t.box(P.b - 40, 8, 80, 'alu', P.x, H + 4, P.z);
    t.box(P.b - 60, 1, 70, 'gummi', P.x, H + 0.5, P.z);
    const g = new THREE.Group(); g.position.set(P.x, H + 18, P.z + 20); g.rotation.x = -P.neig; t.g.add(g);
    const d = teil(ctx, 'smarthome-panel', null, g);
    d.box(P.b, P.h, 9, 'kunststoff_schwarz', 0, P.h / 2, 0);
    const bild = d.geo(new THREE.PlaneGeometry(P.b - 14, P.h - 14), 'bildschirm', 0, P.h / 2, 4.6);
    bild.material = smartHome();
    d.box(60, 40, 30, 'alu', 0, 40, -20);
    ctx.glow(t.g, [P.x, H + 100, P.z + 60], 260, 0x8a6bff, 0.15);
    ctx.dim('mass-smarthome', { from: [P.x - P.b / 2, H + 200, P.z], to: [P.x + P.b / 2, H + 200, P.z], label: '10,1″ · 24 cm' });
    ctx.hinweis('Smart-Home-Panel – eigenes Gerät, dasselbe Dashboard wie Spiegel/Bild.', [P.x, H + 220, P.z], {
      masse: ['mass-smarthome'], details: ['Hinten links, X −647…−407, Z 1320…1400.', 'Räume, Licht, Klima, Luft, Strom, Kalender, Szenen.'],
    });
  },
};
