// Kleine Bauhilfe für Schritte mit vielen Einzel-Meshes (alle Maße in mm).
// const t = teil(ctx, 'id', { name, masse, material });  t.box(...), t.zyl(...), t.kugel(...), t.kabel(...)

export function teil(ctx, id, meta, parent = null) {
  const { THREE } = ctx;
  const g = parent || ctx.group(id, meta);
  const fertig = (k, mat, x, y, z, rot, schatten = true) => {
    k.position.set(x, y, z);
    if (rot) k.rotation.set(...rot);
    k.castShadow = schatten; k.receiveShadow = true; k.userData.partId = id;
    g.add(k);
    return k;
  };
  const M = (mat) => ctx.mat(mat);
  return {
    g,
    // Quader: Mitte [x, y, z]
    box: (sx, sy, sz, mat, x, y, z, rot) => fertig(new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), M(mat)), mat, x, y, z, rot),
    // Zylinder (Achse Y): Mitte [x, y, z]
    zyl: (r, h, mat, x, y, z, rot, rUnten = r, seg = 24) => fertig(new THREE.Mesh(new THREE.CylinderGeometry(r, rUnten, h, seg), M(mat)), mat, x, y, z, rot),
    kugel: (r, mat, x, y, z, skala) => {
      const k = fertig(new THREE.Mesh(new THREE.SphereGeometry(r, 20, 14), M(mat)), mat, x, y, z);
      if (skala) k.scale.set(...skala);
      return k;
    },
    torus: (r, d, mat, x, y, z, rot, bogen = Math.PI * 2) => fertig(new THREE.Mesh(new THREE.TorusGeometry(r, d, 10, 40, bogen), M(mat)), mat, x, y, z, rot),
    geo: (geo, mat, x, y, z, rot) => fertig(new THREE.Mesh(geo, M(mat)), mat, x, y, z, rot),
    // gerader Stab/Kabel von a nach b
    kabel: (a, b, r, mat = 'kunststoff_schwarz') => {
      const v = new THREE.Vector3(...a), n = new THREE.Vector3(...b);
      const k = fertig(new THREE.Mesh(new THREE.CylinderGeometry(r, r, Math.max(0.5, v.distanceTo(n)), 10), M(mat)), mat, (v.x + n.x) / 2, (v.y + n.y) / 2, (v.z + n.z) / 2);
      k.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), n.clone().sub(v).normalize());
      k.userData.kabel = true;
      return k;
    },
  };
}

// Spotlicht mit Ziel und Reichweite (Meter), optional mit Schatten
export function spot(ctx, g, farbe, staerke, von, nach, winkel = 0.6, weite = 2.5, schatten = false) {
  const { THREE } = ctx;
  const sp = new THREE.SpotLight(farbe, staerke, weite, winkel, 0.6, 2);
  sp.position.set(...von);
  const ziel = new THREE.Object3D(); ziel.position.set(...nach); g.add(ziel); sp.target = ziel;
  if (schatten) { sp.castShadow = true; sp.shadow.mapSize.set(512, 512); sp.shadow.bias = -0.0008; sp.shadow.radius = 4; }
  g.add(sp);
  return sp;
}

export function punktlicht(ctx, g, farbe, staerke, pos, weite) {
  const l = new ctx.THREE.PointLight(farbe, staerke, weite, 2);
  l.position.set(...pos); g.add(l);
  return l;
}
