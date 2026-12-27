// Schritt 0 – Ausgangslage: leerer Raum als Bezugssystem.
// Noch KEIN Tisch. Die echten Raummaße kommen, sobald sie erklärt wurden.
/** Wand hinter dem Tisch mit Sockelleiste (60 mm, gehört zur Wand). */
export function wand(ctx, hoehe) {
  const w = ctx.box('wand', { size: [4000, hoehe, 100], from: [-2000, 0, -100], material: 'wand', name: 'Wand hinter dem Tisch' });
  const leiste = new ctx.THREE.Mesh(new ctx.THREE.BoxGeometry(4000, 60, 12), ctx.mat('kunststoff_weiss'));
  leiste.position.set(0, 30 - hoehe / 2, 56); leiste.userData.partId = 'wand'; leiste.receiveShadow = true; w.add(leiste);
  return w;
}

export default {
  titel: 'Ausgangslage: leerer Raum',
  kurz: 'Boden, Wand dahinter und Maßstab – noch kein Tisch.',
  beschreibung: [
    'Bezugssystem für alle weiteren Schritte: Boden (Y = 0) und Wand hinter dem Tisch (Z = 0).',
    'X = 0 ist die spätere Tischmitte. Alle Maße in Millimetern.',
    'Die Figur (1800 mm) und das 1-m-Maß dienen nur als Größenvergleich.',
  ],
  offeneFragen: [
    'Echte Raummaße (Breite, Höhe, Fenster, Steckdosen) – noch nicht angegeben.',
  ],
  kamera: { position: [2.6, 2.1, 3.6], ziel: [-0.3, 0.7, 0.6] },

  build(ctx) {
    ctx.box('boden', { size: [4000, 20, 3000], from: [-2000, -20, 0], material: 'boden', name: 'Fußboden' });
    wand(ctx, 2600);

    // Größenvergleich: stilisierte Person (1800 mm), rechts neben dem späteren Tisch
    const p = ctx.group('person', { name: 'Größenvergleich Person 1800 mm', meta: { hilfsobjekt: true } });
    const m = ctx.mat('hilfsobjekt');
    const body = new ctx.THREE.Mesh(new ctx.THREE.CapsuleGeometry(150, 1170, 8, 16), m);
    body.position.set(0, 150 + 585, 0);
    const head = new ctx.THREE.Mesh(new ctx.THREE.SphereGeometry(115, 24, 16), m);
    head.position.set(0, 1800 - 115, 0);
    p.add(body, head);
    p.position.set(-1500, 0, 1000);
    p.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.userData.partId = 'person'; } });

    ctx.dim('mass-1m', { from: [0, 5, 1600], to: [1000, 5, 1600], label: '1000 mm' });
    ctx.dim('mass-person', { from: [-1250, 0, 1000], to: [-1250, 1800, 1000], label: '1800 mm' });
  },
};
