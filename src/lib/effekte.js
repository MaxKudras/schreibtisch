// Licht-Effekte ohne Post-Processing (WebGL1-tauglich): Lichtschein (Halo), Lichtkegel, Lichtfleck.
// Alle Effekte sind additiv, werfen keinen Schatten, sind nicht antippbar und bekommen keine Diff-Kanten.
import * as THREE from 'three';

const texCache = new Map();
function canvasTex(key, w, h, draw) {
  if (texCache.has(key)) return texCache.get(key);
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  texCache.set(key, t);
  return t;
}

/** Weicher, radialer Verlauf (Halo / Lichtfleck). */
function radialTex() {
  return canvasTex('radial', 128, 128, (g, w) => {
    const r = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
    r.addColorStop(0, 'rgba(255,255,255,1)');
    r.addColorStop(0.18, 'rgba(255,255,255,0.55)');
    r.addColorStop(0.45, 'rgba(255,255,255,0.16)');
    r.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = r; g.fillRect(0, 0, w, w);
  });
}
/** Länglicher Verlauf für Leisten (in der Mitte hell, an den Rändern weich). */
function streifenTex() {
  return canvasTex('streifen', 16, 128, (g, w, h) => {
    const r = g.createLinearGradient(0, 0, 0, h);
    r.addColorStop(0, 'rgba(255,255,255,0)'); r.addColorStop(0.5, 'rgba(255,255,255,1)'); r.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = r; g.fillRect(0, 0, w, h);
  });
}
/** Kegel: oben (an der Lampe) hell, unten ausgeblendet. */
function kegelTex() {
  return canvasTex('kegel', 4, 128, (g, w, h) => {
    const r = g.createLinearGradient(0, 0, 0, h);
    r.addColorStop(0, 'rgba(255,255,255,0.9)'); r.addColorStop(0.35, 'rgba(255,255,255,0.35)'); r.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = r; g.fillRect(0, 0, w, h);
  });
}

const matCache = new Map();
function addMat(key, map, color, opacity, sprite) {
  const k = `${key}|${color}|${opacity.toFixed(3)}`;
  if (matCache.has(k)) return matCache.get(k);
  const p = { map, color: new THREE.Color(color), transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false };
  const m = sprite ? new THREE.SpriteMaterial(p) : new THREE.MeshBasicMaterial({ ...p, side: THREE.DoubleSide });
  matCache.set(k, m);
  return m;
}

const kein = () => {};
function markiere(o) { o.userData.effekt = true; o.castShadow = false; o.receiveShadow = false; o.raycast = kein; o.renderOrder = 5; return o; }

/** Halo an einer Lichtquelle. pos in mm, groesse = Durchmesser in mm. */
export function glow(parent, pos, groesse, color, staerke = 1) {
  const s = markiere(new THREE.Sprite(addMat('radial', radialTex(), color, Math.min(1, 0.85 * staerke), true)));
  s.position.set(pos[0], pos[1], pos[2]);
  s.scale.set(groesse, groesse, 1);
  parent.add(s);
  return s;
}

/** Lichtkegel von `von` (Lampe) nach `nach` (Fläche), Radius unten in mm. */
export function lichtkegel(parent, von, nach, radius, color, staerke = 1) {
  const a = new THREE.Vector3(...von), b = new THREE.Vector3(...nach);
  const len = a.distanceTo(b);
  const geo = new THREE.CylinderGeometry(radius * 0.12, radius, len, 32, 1, true);
  // UV v: 1 oben (Lampe) → 0 unten; Textur hat oben die helle Seite → flipY passt
  const m = markiere(new THREE.Mesh(geo, addMat('kegel', kegelTex(), color, 0.16 * staerke)));
  m.position.copy(a).add(b).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), a.clone().sub(b).normalize());
  parent.add(m);
  return m;
}

/** Heller Lichtfleck auf einer Fläche (liegt waagerecht, knapp über y). */
export function lichtfleck(parent, mitte, breite, tiefe, color, staerke = 1) {
  const m = markiere(new THREE.Mesh(new THREE.PlaneGeometry(breite, tiefe), addMat('radial', radialTex(), color, 0.5 * staerke)));
  m.rotation.x = -Math.PI / 2;
  m.position.set(mitte[0], mitte[1] + 0.6, mitte[2]);
  parent.add(m);
  return m;
}

/** Leuchtender Saum um eine LED-Leiste (Streifen, senkrecht zur Leiste weich). achse: 'x' | 'z'. */
export function leistenGlow(parent, mitte, laenge, breite, achse, color, staerke = 1) {
  const m = markiere(new THREE.Mesh(new THREE.PlaneGeometry(achse === 'x' ? laenge : breite, achse === 'x' ? breite : laenge),
    addMat(achse === 'x' ? 'streifen' : 'streifenZ', achse === 'x' ? streifenTex() : streifenTexZ(), color, 0.7 * staerke)));
  m.rotation.x = Math.PI / 2;                       // zeigt nach unten (Leisten sitzen unter Platten)
  m.position.set(mitte[0], mitte[1], mitte[2]);
  parent.add(m);
  return m;
}
function streifenTexZ() {
  return canvasTex('streifenZ', 128, 16, (g, w, h) => {
    const r = g.createLinearGradient(0, 0, w, 0);
    r.addColorStop(0, 'rgba(255,255,255,0)'); r.addColorStop(0.5, 'rgba(255,255,255,1)'); r.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = r; g.fillRect(0, 0, w, h);
  });
}

/** Weicher Kontaktschatten (dunkler Fleck) unter einem Gegenstand – damit nichts schwebt, auch nachts ohne Sonne. */
const schattenMat = { m: null };
export function schattenfleck(parent, mitte, breite, tiefe, staerke = 1) {
  if (!schattenMat.m) schattenMat.m = new THREE.MeshBasicMaterial({ map: radialTex(), color: 0x000000, transparent: true, opacity: 0.42, depthWrite: false });
  const mat = staerke === 1 ? schattenMat.m : schattenMat.m.clone();
  if (staerke !== 1) mat.opacity = 0.42 * staerke;
  const m = markiere(new THREE.Mesh(new THREE.PlaneGeometry(breite, tiefe), mat));
  m.rotation.x = -Math.PI / 2;
  m.position.set(mitte[0], mitte[1] + 0.8, mitte[2]);
  m.renderOrder = 1;
  parent.add(m);
  return m;
}
