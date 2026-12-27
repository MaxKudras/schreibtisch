// Schritt 85 (Aufgabe 91) – Drehregler fürs Monitorlicht mit deiner Bedienlogik:
// drücken = an/aus, drehen = Helligkeit, nochmal drücken = Farbtemperatur, doppelt drücken = aus.
// Spezifikation: docs/schritte/85-monitorlicht-regler.md
import { teil } from './_teile.js';

const R = { x: 420, z: 1650, r: 30, h: 28 };   // Lage aus Schritt 16
const SEG = 16;                                 // LED-Segmente im Ring

export default {
  titel: 'Monitorlicht-Regler: Bedienung',
  kurz: 'Der flache Drehregler fürs Monitorlicht arbeitet jetzt genau so, wie du es beschrieben hast – unabhängig vom Dashboard.',
  beschreibung: [
    'Drücken: Licht an/aus. Drehen: Helligkeit. Nochmal drücken: Drehen stellt jetzt die Farbtemperatur ein (warm 2700 K ↔ kalt 6500 K). Doppelt drücken: Licht aus.',
    'LED-Ring mit 16 Segmenten zeigt den Wert: im Helligkeits-Modus weiß, im Farb-Modus von orange (warm) bis blau (kalt).',
    'Funktioniert für sich (eigener Funk-Controller am Monitorlicht) – auch wenn PC und Dashboard aus sind; im Fokusmodus nur dieser Regler.',
    'Im Modell: Mitte antippen = an/aus, Ring antippen = Modus wechseln; Helligkeit und Farbtemperatur als Regler.',
  ],
  offeneFragen: ['Regler als Zylinder Ø 6 cm × 2,8 cm (flacher als breit) aus Schritt 16 übernommen.'],
  parameter: {
    monitorlicht_farbe: { label: 'Monitorlicht Farbtemperatur', min: 2700, max: 6500, start: 4000, schritt: 100, einheit: 'K' },
    regler_modus: { label: 'Regler-Modus (0 Helligkeit / 1 Farbe)', min: 0, max: 1, start: 0, schritt: 1, einheit: '' },
  },
  ansicht: { parameter: { tischhoehe: 1100, regler_modus: 1, monitorlicht_farbe: 3200 } },
  kamera: { position: [0.52, 1.3, 1.86], ziel: [0.42, 1.11, 1.65] },

  build(ctx) {
    const { THREE } = ctx;
    const H = ctx.param('tischhoehe');
    const hell = ctx.param('monitorlicht'), K = ctx.param('monitorlicht_farbe'), farbModus = ctx.param('regler_modus') >= 0.5;
    const anteil = farbModus ? (K - 2700) / 3800 : hell / 100;

    ctx.replace('licht-drehregler', () => {
      const t = teil(ctx, 'licht-drehregler', { name: `Drehregler Monitorlicht (${farbModus ? 'Farbe ' + K + ' K' : 'Helligkeit ' + hell + ' %'})`, masse: 'Ø 60 × 28 mm', material: 'alu' });
      // Grundring mit LED-Segmenten
      const ring = t.zyl(R.r + 6, 6, 'kunststoff_schwarz', R.x, H + 3, R.z, null, R.r + 7, 40);
      ring.userData.aktion = { label: 'Regler: nochmal drücken → Modus wechseln (Helligkeit ↔ Farbtemperatur)', umschalten: 'regler_modus', werte: [0, 1] };
      for (let i = 0; i < SEG; i++) {
        const w = -Math.PI * 0.75 + (i / (SEG - 1)) * Math.PI * 1.5;
        const an = hell > 0 && i / (SEG - 1) <= anteil + 0.001;
        const mat = !an ? 'led_aus' : farbModus ? (i < SEG * 0.35 ? 'led_orange' : i < SEG * 0.7 ? 'led_warm' : 'led_blau') : 'led_tageslicht';
        t.box(4, 1.5, 7, mat, R.x + Math.sin(w) * (R.r + 3), H + 6.6, R.z - Math.cos(w) * (R.r + 3), [0, -w, 0]);
      }
      // Knopf (dreht sichtbar mit dem Wert), Mitte = drücken
      const knopf = new THREE.Group(); knopf.position.set(R.x, H + 6, R.z); knopf.rotation.y = -(anteil - 0.5) * Math.PI * 1.5; t.g.add(knopf);
      const k = teil(ctx, 'licht-drehregler', null, knopf);
      k.zyl(R.r - 2, R.h - 6, 'alu', 0, (R.h - 6) / 2, 0, null, R.r, 48);
      k.box(2.5, 1, 12, 'kunststoff_weiss', 0, R.h - 5.5, -R.r + 9);
      k.zyl(8, 1, farbModus ? 'led_orange' : 'led_tageslicht', 0, R.h - 5.6, 0);
      knopf.userData.aktion = { label: `Regler drücken: Monitorlicht ${hell > 0 ? 'aus' : 'an'}`, setze: { monitorlicht: hell > 0 ? 0 : 100 } };
      return t.g;
    });

    // Monitorlicht-Leiste zeigt die Farbtemperatur (warm ↔ kalt)
    if (ctx.has('monitorlicht') && hell > 0) {
      const warm = ctx.mat('led_warm'), kalt = ctx.mat('led_tageslicht');
      ctx.update('monitorlicht', (o) => o.traverse((c) => { if (c.isMesh && (c.material === warm || c.material === kalt)) c.material = K >= 4800 ? kalt : warm; }));
    }

    ctx.hinweis('Monitorlicht-Regler: drücken an/aus · drehen Helligkeit · nochmal drücken Farbe · doppelt aus.', [R.x, H + 70, R.z], {
      details: [
        `Jetzt: ${hell > 0 ? 'an' : 'aus'}, Helligkeit ${hell} %, ${K} K, Modus ${farbModus ? 'Farbtemperatur' : 'Helligkeit'}.`,
        '1× drücken: an/aus · drehen: Wert ändern · nochmal drücken: Helligkeit ↔ Farbtemperatur · 2× schnell: aus.',
        'Läuft unabhängig vom Dashboard und vom PC.',
      ],
    });
  },
};
