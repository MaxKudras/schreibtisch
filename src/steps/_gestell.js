// Gemeinsame Bauteile des Tischgestells (von mehreren Schritten benutzt).

/**
 * Hubsäule (3-fach Teleskop) als ein Teil. Steht von Y = unten bis Y = oben (mm),
 * Mitte bei (x, z). Querschnitt außen 90 × 70 mm.
 */
export function saeule(ctx, id, { x, z, unten, oben, name }) {
  const { THREE } = ctx;
  const L = oben - unten;
  const g = ctx.group(id, { name, masse: `90 × 70 mm, Länge ${Math.round(L)} mm`, material: 'stahl_schwarz' });
  const stufen = [
    { b: 90, t: 70, von: 0, bis: 0.42 },
    { b: 80, t: 60, von: 0.28, bis: 0.72 },
    { b: 70, t: 50, von: 0.58, bis: 1 },
  ];
  for (const s of stufen) {
    const h = (s.bis - s.von) * L;
    const m = new THREE.Mesh(new THREE.BoxGeometry(s.b, h, s.t), ctx.mat('stahl_schwarz'));
    m.position.set(x, unten + s.von * L + h / 2, z);
    m.castShadow = m.receiveShadow = true;
    m.userData.partId = id;
    g.add(m);
  }
  return g;
}

/** Positionen der 3 Säulen (Mitte, mm) – seit Schritt 2. */
export const SAEULEN = {
  'saeule-links': { x: -700, z: 1400, name: 'Hubsäule links' },
  'saeule-rechts': { x: 700, z: 1400, name: 'Hubsäule rechts' },
  'saeule-vorne': { x: -700, z: 2700, name: 'Hubsäule vorne (Seitenteil)' },
};
