// Gerätefronten (Canvas): Patchpanel, Switch, Mini-PC, NAS, USV. Grundbild + Leucht-Bild (nur LEDs/Displays leuchten).
import * as THREE from 'three';

const cache = new Map();
function rund(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }

/** typ: patch | switch | pc | nas | usv. Breite:Höhe ~ 233 : (n·44). */
export function front(typ, he = 1) {
  const key = `${typ}|${he}`;
  if (cache.has(key)) return cache.get(key);
  const W = 512, H = Math.round(96 * he);
  const mk = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return c; };
  const cb = mk(), ce = mk(), b = cb.getContext('2d'), e = ce.getContext('2d');
  e.fillStyle = '#000'; e.fillRect(0, 0, W, H);
  const led = (x, y, r, f) => { for (const g of [b, e]) { g.fillStyle = f; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } };
  const grund = { patch: '#1e2024', switch: '#2a2d33', pc: '#d9dbde', nas: '#202226', usv: '#18191c' }[typ];
  b.fillStyle = grund; b.fillRect(0, 0, W, H);
  b.fillStyle = 'rgba(255,255,255,0.06)'; b.fillRect(0, 0, W, 3);
  b.fillStyle = '#0b0b0d'; [14, W - 14].forEach((x) => { b.beginPath(); b.arc(x, H / 2, 5, 0, 7); b.fill(); });   // Rack-Schrauben
  if (typ === 'patch' || typ === 'switch') {
    for (let i = 0; i < 12; i++) {
      const x = 40 + i * 36, y = H / 2 - 14;
      b.fillStyle = '#0a0a0b'; b.fillRect(x, y, 28, 24); b.fillStyle = '#3a3d44'; b.fillRect(x + 6, y + 18, 16, 6);
      if (typ === 'patch') { b.fillStyle = ['#2f7dff', '#ffcf3a', '#2fd36b', '#ff4f6a'][i % 4]; b.fillRect(x + 8, y - 2, 12, 8); }
      else { led(x + 6, y - 8, 3, i % 3 ? '#38ff7a' : '#ffb02e'); led(x + 22, y - 8, 3, '#38ff7a'); }
    }
    if (typ === 'switch') led(W - 40, H / 2, 5, '#38ff7a');
  } else if (typ === 'pc') {
    for (const x0 of [24, W / 2 + 8]) {
      b.fillStyle = '#c4c6ca'; rund(b, x0, 10, W / 2 - 32, H - 20, 8); b.fill();
      b.fillStyle = '#2a2c30'; for (let k = 0; k < 2; k++) b.fillRect(x0 + 14 + k * 22, H / 2 - 6, 14, 10);
      led(x0 + W / 2 - 60, H / 2, 6, '#4fb3ff');
    }
  } else if (typ === 'nas') {
    for (let i = 0; i < 4; i++) {
      const x = 30 + i * 112; b.fillStyle = '#121315'; rund(b, x, 10, 100, H - 20, 6); b.fill();
      b.fillStyle = '#2b2d31'; for (let k = 0; k < 6; k++) b.fillRect(x + 10, 22 + k * 14, 80, 6);
      led(x + 88, H - 22, 4, i === 3 ? '#ffb02e' : '#38ff7a');
    }
  } else if (typ === 'usv') {
    b.fillStyle = '#0a0a0b'; b.fillRect(40, H / 2 - 30, 120, 60);
    e.fillStyle = '#5fd4ff'; e.font = 'bold 34px monospace'; e.fillText('230V', 52, H / 2 + 12);
    b.fillStyle = '#5fd4ff'; b.font = 'bold 34px monospace'; b.fillText('230V', 52, H / 2 + 12);
    for (let i = 0; i < 5; i++) led(210 + i * 26, H / 2, 6, i < 4 ? '#38ff7a' : '#3a3d44');
    b.fillStyle = '#26282d'; for (let i = 0; i < 18; i++) b.fillRect(360 + (i % 6) * 20, 20 + Math.floor(i / 6) * 22, 12, 12);
  }
  const tb = new THREE.CanvasTexture(cb), te = new THREE.CanvasTexture(ce);
  tb.colorSpace = te.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.MeshStandardMaterial({ map: tb, emissive: 0xffffff, emissiveMap: te, emissiveIntensity: 1.4, roughness: 0.45, metalness: 0.3 });
  cache.set(key, m);
  return m;
}
