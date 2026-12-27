// Tastenbeschriftungen (Canvas) für Tastatur und Stream Deck + Tastatur-Bauer. Nur Optik.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const matCache = new Map();
const geoCache = new Map();

/** Beschriftung als transparente Fläche (Tastatur). */
function legende(text, farbe) {
  const k = `leg|${text}|${farbe}`;
  if (matCache.has(k)) return matCache.get(k);
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d');
  g.fillStyle = farbe; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = `bold ${text.length > 3 ? 15 : text.length > 1 ? 20 : 30}px sans-serif`;
  g.fillText(text, 32, 34);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false });
  matCache.set(k, m);
  return m;
}

/** Leuchtende LCD-Taste (Stream Deck): Hintergrund, Symbol, Text. */
export function lcdTaste(text, bg, fg = '#ffffff', symbol = '') {
  const k = `lcd|${text}|${bg}|${symbol}`;
  if (matCache.has(k)) return matCache.get(k);
  const c = document.createElement('canvas'); c.width = c.height = 96;
  const g = c.getContext('2d');
  const v = g.createLinearGradient(0, 0, 0, 96); v.addColorStop(0, bg); v.addColorStop(1, '#0a0a10');
  g.fillStyle = v; g.fillRect(0, 0, 96, 96);
  g.fillStyle = fg; g.strokeStyle = fg; g.lineWidth = 5; g.textAlign = 'center'; g.textBaseline = 'middle';
  const sy = 38;
  if (symbol === 'hoch') { g.beginPath(); g.moveTo(48, sy - 16); g.lineTo(64, sy + 6); g.lineTo(32, sy + 6); g.closePath(); g.fill(); }
  else if (symbol === 'kreis') { g.beginPath(); g.arc(48, sy, 15, 0, 7); g.stroke(); }
  else if (symbol === 'power') { g.beginPath(); g.arc(48, sy + 2, 15, -1.1, 4.25); g.stroke(); g.beginPath(); g.moveTo(48, sy - 18); g.lineTo(48, sy + 2); g.stroke(); }
  else if (symbol === 'tuer') { g.strokeRect(34, sy - 16, 28, 32); g.fillRect(55, sy, 4, 4); }
  else if (symbol === 'punkt') { g.beginPath(); g.arc(48, sy, 9, 0, 7); g.fill(); }
  g.font = `bold ${text.length > 6 ? 15 : 19}px sans-serif`;
  g.fillText(text, 48, symbol ? 76 : 48);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.4, map: t, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: 0.8 });
  matCache.set(k, m);
  return m;
}

function kappe(b, t, h) {
  const k = `${b}|${t}|${h}`;
  if (!geoCache.has(k)) geoCache.set(k, new RoundedBoxGeometry(b, h, t, 1, 2.2));
  return geoCache.get(k);
}

// Full-Size-Layout in Einheiten (1u = 19,05 mm). Reihen von hinten (F-Reihe) nach vorne. 'g' = Lücke.
const L = [
  [['Esc', 1, 'a'], ['g', 1], ['F1'], ['F2'], ['F3'], ['F4'], ['g', 0.5], ['F5'], ['F6'], ['F7'], ['F8'], ['g', 0.5], ['F9'], ['F10'], ['F11'], ['F12'], ['g', 0.25], ['Prt', 1, 'm'], ['Scr', 1, 'm'], ['Pau', 1, 'm'], ['g', 0.25], ['g', 4]],
  [['^'], ['1'], ['2'], ['3'], ['4'], ['5'], ['6'], ['7'], ['8'], ['9'], ['0'], ['ß'], ['´'], ['⌫', 2, 'm'], ['g', 0.25], ['Ins', 1, 'm'], ['Pos', 1, 'm'], ['Bi', 1, 'm'], ['g', 0.25], ['Num', 1, 'm'], ['/', 1, 'm'], ['*', 1, 'm'], ['-', 1, 'm']],
  [['Tab', 1.5, 'm'], ['Q'], ['W'], ['E'], ['R'], ['T'], ['Z'], ['U'], ['I'], ['O'], ['P'], ['Ü'], ['+'], ['↵', 1.5, 'a'], ['g', 0.25], ['Ent', 1, 'm'], ['End', 1, 'm'], ['Bd', 1, 'm'], ['g', 0.25], ['7'], ['8'], ['9'], ['+', 1, 'm']],
  [['Caps', 1.75, 'm'], ['A'], ['S'], ['D'], ['F'], ['G'], ['H'], ['J'], ['K'], ['L'], ['Ö'], ['Ä'], ['#'], ['', 1.25, 'a'], ['g', 3.5], ['4'], ['5'], ['6'], ['g', 1]],
  [['⇧', 1.25, 'm'], ['<'], ['Y'], ['X'], ['C'], ['V'], ['B'], ['N'], ['M'], [','], ['.'], ['-'], ['⇧', 2.75, 'm'], ['g', 1.25], ['↑', 1, 'm'], ['g', 1.25], ['1'], ['2'], ['3'], ['↵', 1, 'a']],
  [['Strg', 1.25, 'm'], ['❖', 1.25, 'm'], ['Alt', 1.25, 'm'], ['', 6.25], ['AltG', 1.25, 'm'], ['Fn', 1.25, 'm'], ['≡', 1.25, 'm'], ['Strg', 1.25, 'm'], ['g', 0.25], ['←', 1, 'm'], ['↓', 1, 'm'], ['→', 1, 'm'], ['g', 0.25], ['0', 2], [',', 1], ['g', 1]],
];
const FARBEN = { '': 'kunststoff_weiss', m: 'tastenkappe_grau', a: 'akzent_orange' };

/** Tastatur (Alu-Gehäuse, Kappen mit Beschriftung, RGB-Unterleuchten). x0..x1, z0..z1 in mm, H = Plattenoberkante. */
export function baueTastatur(ctx, g, id, H, { x0, x1, z0, z1 }, rgb = null) {
  const add = (geo, mat, x, y, z, rot) => {
    const k = new THREE.Mesh(geo, typeof mat === 'string' ? ctx.mat(mat) : mat);
    k.position.set(x, y, z); if (rot) k.rotation.set(...rot); k.castShadow = true; k.receiveShadow = true; k.userData.partId = id; g.add(k); return k;
  };
  const B = x1 - x0, T = z1 - z0, neig = 0.06;
  const platte = new THREE.Group(); platte.position.set((x0 + x1) / 2, H, (z0 + z1) / 2); platte.rotation.x = neig; g.add(platte);
  const p = (geo, mat, x, y, z) => { const k = new THREE.Mesh(geo, typeof mat === 'string' ? ctx.mat(mat) : mat); k.position.set(x, y, z); k.castShadow = true; k.receiveShadow = true; k.userData.partId = id; platte.add(k); return k; };
  p(new RoundedBoxGeometry(B, 18, T, 2, 5), 'alu', 0, 11, 0);                    // Gehäuse
  p(new THREE.BoxGeometry(B - 12, 2, T - 12), 'kunststoff_schwarz', 0, 20.5, 0);  // Plate
  const u = (B - 12) / 22.75, rh = (T - 14) / 6;
  L.forEach((reihe, r) => {
    let x = -(B - 12) / 2;
    const z = -(T - 14) / 2 + rh * (r + 0.5);
    for (const [txt, w = 1, art = ''] of reihe) {
      const bw = w * u;
      if (txt !== 'g') {
        const cx = x + bw / 2;
        p(kappe(bw - 2.4, rh - 2.6, 8), FARBEN[art], cx, 25.5, z);
        if (txt) {
          const s = new THREE.Mesh(new THREE.PlaneGeometry(Math.min(bw - 4, 15), 15), legende(txt, art === '' ? '#2c2f36' : '#f4f4f2'));
          s.rotation.x = -Math.PI / 2; s.position.set(cx, 29.7, z); s.userData.partId = id; s.raycast = () => {}; platte.add(s);
        }
      }
      x += bw;
    }
  });
  if (rgb) ctx.lichtfleck(g, [(x0 + x1) / 2, H, (z0 + z1) / 2], B + 90, T + 80, rgb, 0.55);   // Unterleuchten
  return add;
}

/** Draufsicht einer Tastatur als Bild (für Tastaturen, die nur hängen – billiger als echte Kappen). */
export function tastaturBild(hell = true) {
  const k = `tastbild|${hell}`;
  if (matCache.has(k)) return matCache.get(k);
  const c = document.createElement('canvas'); c.width = 512; c.height = 160;
  const g = c.getContext('2d');
  g.fillStyle = hell ? '#2a2c30' : '#141518'; g.fillRect(0, 0, 512, 160);
  const u = 500 / 22.75, rh = 150 / 6;
  L.forEach((reihe, r) => {
    let x = 6;
    for (const [txt, w = 1, art = ''] of reihe) {
      if (txt !== 'g') {
        g.fillStyle = art === 'a' ? '#e8743b' : art === 'm' ? (hell ? '#8c929b' : '#2e3036') : (hell ? '#f2f2f0' : '#3a3c42');
        g.fillRect(x + 1.5, 5 + r * rh + 1.5, w * u - 3, rh - 3);
        g.fillStyle = 'rgba(0,0,0,0.12)'; g.fillRect(x + 1.5, 5 + r * rh + rh - 5, w * u - 3, 3.5);
      }
      x += w * u;
    }
  });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.MeshStandardMaterial({ map: t, roughness: 0.6 });
  matCache.set(k, m);
  return m;
}

/** Whiteboard-Skizze: Tischplan, To-do-Liste, Pfeile, Magnete. */
export function whiteboardBild() {
  const k = 'whiteboard';
  if (matCache.has(k)) return matCache.get(k);
  const c = document.createElement('canvas'); c.width = 1024; c.height = 1228;
  const g = c.getContext('2d');
  g.fillStyle = '#fbfbf9'; g.fillRect(0, 0, 1024, 1228);
  g.lineCap = 'round'; g.lineJoin = 'round';
  const stift = (f, w) => { g.strokeStyle = f; g.fillStyle = f; g.lineWidth = w; };
  // L-Tisch-Skizze mit Maßen
  stift('#1d3f8f', 7);
  g.beginPath(); g.moveTo(120, 160); g.lineTo(820, 160); g.lineTo(820, 440); g.lineTo(330, 440); g.lineTo(330, 760); g.lineTo(120, 760); g.closePath(); g.stroke();
  stift('#c62828', 5); g.font = 'bold 46px "Comic Sans MS", cursive, sans-serif';
  g.fillText('200', 430, 140); g.fillText('80', 840, 310); g.fillText('100', 350, 620);
  stift('#1d3f8f', 4); [[260, 300], [700, 300], [225, 650]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 22, 0, 7); g.stroke(); });
  // To-do
  stift('#222', 6); g.font = 'bold 54px "Comic Sans MS", cursive, sans-serif'; g.fillText('TO DO', 520, 560);
  g.font = '40px "Comic Sans MS", cursive, sans-serif';
  ['Säulen bestellen', 'Walnuss ölen', 'Kabel labeln', 'Rack verkabeln'].forEach((t, i) => {
    stift('#222', 4); g.strokeRect(470, 600 + i * 70, 34, 34);
    if (i < 2) { stift('#2e7d32', 6); g.beginPath(); g.moveTo(474, 616 + i * 70); g.lineTo(488, 632 + i * 70); g.lineTo(512, 596 + i * 70); g.stroke(); }
    stift('#222', 4); g.fillText(t, 520, 630 + i * 70);
  });
  // Pfeil + Wolke
  stift('#2e7d32', 6); g.beginPath(); g.moveTo(200, 900); g.bezierCurveTo(300, 840, 400, 980, 520, 900); g.stroke();
  g.beginPath(); g.moveTo(520, 900); g.lineTo(490, 880); g.moveTo(520, 900); g.lineTo(500, 930); g.stroke();
  stift('#c62828', 5); g.beginPath(); for (let i = 0; i < 7; i++) g.arc(650 + Math.cos(i) * 110, 1000 + Math.sin(i) * 60, 50, 0, 7); g.stroke();
  g.font = 'bold 40px "Comic Sans MS", cursive, sans-serif'; g.fillText('Ideen!', 590, 1015);
  // Magnete
  [['#e53935', 130, 90], ['#1e88e5', 900, 90], ['#fdd835', 900, 1140], ['#43a047', 130, 1140]].forEach(([f, x, y]) => { g.fillStyle = f; g.beginPath(); g.arc(x, y, 30, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,0.4)'; g.beginPath(); g.arc(x - 9, y - 9, 9, 0, 7); g.fill(); });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  const m = new THREE.MeshStandardMaterial({ map: t, roughness: 0.18 });
  matCache.set(k, m);
  return m;
}
