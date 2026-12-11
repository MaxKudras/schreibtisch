// Gemeinsame Bauteile des Tischgestells (von mehreren Schritten benutzt).
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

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
  const add = (geo, mat, y) => {
    const m = new THREE.Mesh(geo, ctx.mat(mat));
    m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; m.userData.partId = id; g.add(m); return m;
  };
  stufen.forEach((s, i) => {
    const h = (s.bis - s.von) * L, y0 = unten + s.von * L;
    add(new RoundedBoxGeometry(s.b, h, s.t, 2, 4), 'stahl_schwarz', y0 + h / 2);              // Profil mit Radien
    if (i < stufen.length - 1) {
      add(new RoundedBoxGeometry(s.b + 4, 10, s.t + 4, 2, 3), 'kunststoff_schwarz', y0 + h - 5);  // Gleitkragen oben
    }
    add(new THREE.BoxGeometry(2, h - 20, 1), 'alu', y0 + h / 2).position.z = z + s.t / 2 + 0.3;     // feine Lichtkante vorne
  });
  // Motorgehäuse unten + Kabelauslass
  add(new RoundedBoxGeometry(94, 60, 78, 2, 6), 'kunststoff_schwarz', unten + 30);
  const kabel = add(new THREE.CylinderGeometry(4, 4, 40, 8), 'kunststoff_schwarz', unten + 30);
  kabel.rotation.x = Math.PI / 2; kabel.position.z = z - 55;
  return g;
}

/** Positionen der 3 Säulen (Mitte, mm) – seit Schritt 2. */
export const SAEULEN = {
  'saeule-links': { x: -700, z: 1400, name: 'Hubsäule links' },
  'saeule-rechts': { x: 700, z: 1400, name: 'Hubsäule rechts' },
  'saeule-vorne': { x: -700, z: 2700, name: 'Hubsäule vorne (Seitenteil)' },
};
