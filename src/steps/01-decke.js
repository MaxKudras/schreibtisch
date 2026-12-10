// Schritt 1 – Deckenhöhe 2,50 m. Spezifikation: docs/schritte/01-decke.md
const DECKE = 2500;

export default {
  titel: 'Deckenhöhe 2,50 m',
  kurz: 'Der Raum bekommt eine Decke auf 2500 mm Höhe.',
  beschreibung: [
    'Zimmerdecke mit Unterkante auf 2500 mm über dem Boden.',
    'Die Wand hinter dem Tisch endet jetzt genau an der Decke (vorher 2600 mm hoch).',
    'Die Decke ist nur von unten sichtbar – von oben schaut man hindurch in den Raum.',
  ],
  offeneFragen: ['Raumbreite und -tiefe sind weiterhin unbekannt (Decke = Fläche der Bühne).'],
  kamera: { position: [1.6, 1.1, 4.6], ziel: [-0.6, 1.3, 0.6] },

  build(ctx) {
    const { THREE } = ctx;
    ctx.replace('wand', () => ctx.box('wand', { size: [4000, DECKE, 100], from: [-2000, 0, -100], material: 'wand', name: 'Wand hinter dem Tisch' }));

    // Einseitige Fläche, Normale zeigt nach unten → von oben unsichtbar
    const decke = new THREE.Mesh(new THREE.PlaneGeometry(4000, 3000), ctx.mat('decke'));
    decke.rotation.x = Math.PI / 2;
    decke.position.set(0, DECKE, 1500);
    ctx.add('decke', decke, { name: 'Zimmerdecke', masse: `Unterkante ${DECKE} mm` });
    decke.castShadow = false; // würde sonst den ganzen Raum verschatten

    ctx.dim('mass-deckenhoehe', { from: [-1900, 0, 60], to: [-1900, DECKE, 60], label: `${DECKE} mm Deckenhöhe` });
  },
};
