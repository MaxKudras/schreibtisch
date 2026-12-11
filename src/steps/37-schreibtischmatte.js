// Schritt 37 (Aufgabe 34) – eine Schreibtischmatte für Tastatur und Maus.
// Spezifikation: docs/schritte/37-schreibtischmatte.md

const M = { x0: -228, x1: 382, z0: 1560, z1: 1795, d: 4 };

export default {
  titel: 'Matte für Maus und Tastatur',
  kurz: 'Eine Filz-Schreibtischmatte unter Tastatur und Maus – ersetzt das kleine Mauspad.',
  beschreibung: [
    'Dunkelgraue Filzmatte 61 × 23,5 cm, 4 mm dick, mit umnähter Kante.',
    'Tastatur und Maus liegen darauf; das kleine Mauspad entfällt.',
    'So groß, wie zwischen Kontrollzentrum (links), Lichtregler (rechts) und Stream Deck (hinten) Platz ist.',
  ],
  offeneFragen: [
    'Größe durch die Nachbarn begrenzt (61 × 23,5 cm) – größer ginge nur, wenn Kontrollzentrum oder Lichtregler rücken.',
    'Material Filz angenommen (Alternative: Leder oder Kork).',
  ],
  ansicht: { parameter: { tischhoehe: 1100 } },
  kamera: { position: [0.1, 1.55, 2.35], ziel: [0.08, 1.1, 1.67] },

  build(ctx) {
    const { THREE } = ctx;
    const H = ctx.param('tischhoehe');
    const id = 'schreibtischmatte';
    const b = M.x1 - M.x0, t = M.z1 - M.z0, xm = (M.x0 + M.x1) / 2, zm = (M.z0 + M.z1) / 2;
    const g = ctx.group(id, { name: 'Schreibtischmatte', masse: `${b} × ${M.d} × ${t} mm`, material: 'filz_dunkel' });
    const m = (geo, mat, x, y, z) => {
      const k = new THREE.Mesh(geo, ctx.mat(mat)); k.position.set(x, y, z);
      k.receiveShadow = true; k.castShadow = false; k.userData.partId = id; g.add(k); return k;
    };
    m(new THREE.BoxGeometry(b - 6, M.d, t - 6), 'filz_dunkel', xm, H + M.d / 2, zm);
    // umnähte Kante
    for (const s of [-1, 1]) {
      m(new THREE.BoxGeometry(b, M.d + 0.4, 3), 'kunststoff_schwarz', xm, H + M.d / 2, zm + s * (t / 2 - 1.5));
      m(new THREE.BoxGeometry(3, M.d + 0.4, t), 'kunststoff_schwarz', xm + s * (b / 2 - 1.5), H + M.d / 2, zm);
    }

    // Tastatur + Maus liegen jetzt auf der Matte; das kleine Mauspad entfällt
    ctx.update('tastatur', (obj) => { obj.position.y += M.d; });
    ctx.update('maus', (obj) => {
      obj.position.y += M.d;
      const weg = [];
      obj.traverse((k) => {
        const p = k.geometry && k.geometry.parameters;
        if (p && ((p.width === 150 && p.depth === 190) || (p.width === 146 && p.depth === 186))) weg.push(k);
      });
      weg.forEach((k) => k.parent.remove(k));
    });

    // --- Maße + Markierung
    ctx.dim('mass-matte-breite', { from: [M.x0, H + 20, M.z1 + 30], to: [M.x1, H + 20, M.z1 + 30], label: '61 cm' });
    ctx.dim('mass-matte-tiefe', { from: [M.x1 + 25, H + 20, M.z0], to: [M.x1 + 25, H + 20, M.z1], label: '23,5 cm' });
    ctx.hinweis('Schreibtischmatte (Filz) unter Tastatur und Maus.', [xm + 140, H + 30, M.z0 + 25], {
      masse: ['mass-matte-breite', 'mass-matte-tiefe'],
      details: ['X −228…382, Z 1560…1795, 4 mm dick.', 'Links Kontrollzentrum, rechts Lichtregler, hinten Stream Deck.', 'Ersetzt das kleine Mauspad.'],
    });
  },
};
