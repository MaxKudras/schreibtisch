// Schritt 91 (Aufgabe 97) – Zauberstab: Smart-Home-Fernbedienung mit Gesten, steht in einer Lade-Halterung auf der freien Fläche.
// Spezifikation: docs/schritte/91-zauberstab.md
import { teil, punktlicht } from './_teile.js';

const Z = { x: -735, z: 1700 };   // auf der freien Fläche links (Schritt 83), hinten-rechts von Mikrofon und Eck-Regal

export default {
  titel: 'Zauberstab (Gesten-Fernbedienung)',
  kurz: 'Zauberstab mit Bewegungssensor in einer Lade-Halterung: Gesten schalten Licht, Modi und Geräte – „Lumos“ lässt die Spitze leuchten.',
  beschreibung: [
    'Walnuss-Stab (35 cm) mit Bewegungssensor, Vibration und LED in der Spitze; lädt kabellos in einer Halterung auf der freien Fläche links.',
    'Gesten (Smart Home): Lumos = Licht an, Nox = Licht aus, Kreis = nächster Modus, Wisch nach oben/unten = obere Platte hoch/runter, Stoß = Fokus-Modus.',
    'Regler „Zauberstab“: 0 = in der Halterung, 1 = herausgenommen, 2 = Lumos (Spitze leuchtet, Licht auf der Fläche).',
  ],
  offeneFragen: [
    'Welche Gesten sollen was schalten? Vorschlag in den Details – bitte anpassen.',
    'Platz auf der freien Fläche links angenommen.',
  ],
  parameter: {
    zauberstab: { label: 'Zauberstab', min: 0, max: 2, start: 0, schritt: 1, einheit: '', klick: ['zauberstab'], klickWerte: [0, 1, 2] },
  },
  ansicht: { parameter: { zauberstab: 2, tischhoehe: 1100, mikrofon: 0 }, raumlicht: 'abend' },
  kamera: { position: [-0.35, 1.5, 2.25], ziel: [-0.72, 1.2, 1.68] },

  build(ctx) {
    const { THREE } = ctx;
    const H = ctx.param('tischhoehe');
    const zs = Math.round(ctx.param('zauberstab'));
    const t = teil(ctx, 'zauberstab', { name: `Zauberstab (${['in der Halterung', 'in der Hand', 'Lumos'][zs]})`, masse: 'Stab 350 mm, Halterung 90 × 60 × 70 mm', material: 'walnuss + messing' });
    // Halterung mit Ladespule
    t.box(90, 20, 60, 'walnuss', Z.x, H + 10, Z.z);
    t.box(14, 50, 14, 'walnuss', Z.x - 30, H + 45, Z.z);
    t.box(14, 50, 14, 'walnuss', Z.x + 30, H + 45, Z.z);
    t.torus(16, 2, zs === 0 ? 'led_blau' : 'led_aus', Z.x, H + 21, Z.z, [Math.PI / 2, 0, 0]);
    // Stab: liegt in der Halterung oder steht schräg in der Luft (gehalten)
    const stab = new THREE.Group();
    if (zs === 0) { stab.position.set(Z.x - 175, H + 75, Z.z); stab.rotation.z = -Math.PI / 2; }
    else { stab.position.set(Z.x + 40, H + 120, Z.z - 20); stab.rotation.set(-0.5, 0, -0.35); }
    t.g.add(stab);
    const s = teil(ctx, 'zauberstab', null, stab);
    s.zyl(11, 120, 'walnuss', 0, 60, 0, null, 12, 16);                    // Griff
    [20, 45, 100].forEach((y) => s.torus(11.5, 1.5, 'gold', 0, y, 0, [Math.PI / 2, 0, 0]));
    s.zyl(5, 230, 'walnuss', 0, 235, 0, null, 10, 16);                    // Schaft
    s.kugel(5, zs === 2 ? 'led_warm' : 'kunststoff_weiss', 0, 352, 0);
    if (zs === 2) {
      ctx.glow(stab, [0, 355, 0], 160, 0xffe2a0, 0.6);
      punktlicht(ctx, stab, 0xffe2a0, 0.35, [0, 360, 0], 0.7);
    }
    ctx.hinweis(`Zauberstab: ${['liegt in der Lade-Halterung', 'herausgenommen – Gesten aktiv', 'Lumos!'][zs]} (antippen).`, [Z.x, H + 260, Z.z], {
      details: ['Lumos = Licht an · Nox = Licht aus', 'Kreis = nächster Modus (Arbeit, Kreativ, Werkstatt …)', 'Wisch hoch/runter = obere Platte hoch/runter', 'Stoß nach vorne = Fokus-Modus', 'Lädt kabellos in der Halterung.'],
    });
  },
};
