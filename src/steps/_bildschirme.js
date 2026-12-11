// Bildinhalte der Monitore (auf Canvas gezeichnet, einmal je Inhalt). Nur Optik – keine Maße.
import * as THREE from 'three';

function rnd(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
const cache = new Map();

function bild(key, w, h, draw) {
  if (cache.has(key)) return cache.get(key);
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h, rnd(key.length * 977));
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  const m = new THREE.MeshStandardMaterial({ color: 0x050608, roughness: 0.12, metalness: 0.1, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: 0.95 });
  m.userData.bildschirm = key;
  cache.set(key, m);
  return m;
}

function rund(g, x, y, w, h, r, fill) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); g.fillStyle = fill; g.fill(); }

/** Ultrawide: Spiel – Sonnenuntergang, Berge, Straße, HUD. */
export function spiel(spiegeln = false) {
  return bild(`spiel${spiegeln ? '-s' : ''}`, 2048, 600, (g, w, h, r) => {
    if (spiegeln) { g.translate(w, 0); g.scale(-1, 1); }
    const sky = g.createLinearGradient(0, 0, 0, h * 0.62);
    sky.addColorStop(0, '#1b1446'); sky.addColorStop(0.45, '#7a2f6b'); sky.addColorStop(0.8, '#ff7a45'); sky.addColorStop(1, '#ffc46b');
    g.fillStyle = sky; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 160; i++) { g.fillStyle = `rgba(255,255,255,${0.2 + r() * 0.6})`; g.fillRect(r() * w, r() * h * 0.3, 2, 2); }
    const sonne = g.createRadialGradient(w * 0.55, h * 0.56, 10, w * 0.55, h * 0.56, 160);
    sonne.addColorStop(0, '#fff3c0'); sonne.addColorStop(0.35, '#ffb050'); sonne.addColorStop(1, 'rgba(255,120,60,0)');
    g.fillStyle = sonne; g.fillRect(0, 0, w, h);
    const berge = (farbe, basis, hoehe, seed) => {
      const q = rnd(seed); g.fillStyle = farbe; g.beginPath(); g.moveTo(0, h);
      for (let x = 0; x <= w; x += 32) g.lineTo(x, basis - Math.abs(Math.sin(x / 210 + seed)) * hoehe - q() * hoehe * 0.3);
      g.lineTo(w, h); g.fill();
    };
    berge('#4a2552', h * 0.6, 150, 3); berge('#2a1838', h * 0.66, 110, 8); berge('#140c1e', h * 0.72, 70, 13);
    g.fillStyle = '#0d0a14'; g.fillRect(0, h * 0.72, w, h);
    g.fillStyle = '#1e1a26'; g.beginPath(); g.moveTo(w * 0.5, h * 0.72); g.lineTo(w * 0.72, h); g.lineTo(w * 0.28, h); g.fill();
    g.strokeStyle = '#ffd36b'; g.lineWidth = 6; g.setLineDash([30, 26]); g.beginPath(); g.moveTo(w * 0.5, h * 0.73); g.lineTo(w * 0.5, h); g.stroke(); g.setLineDash([]);
    g.strokeStyle = '#ff4fd8'; g.lineWidth = 3; for (let i = 1; i < 9; i++) { const y = h * 0.72 + (h * 0.28) * (i / 9) ** 1.6; g.globalAlpha = 0.35; g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } g.globalAlpha = 1;
    // HUD
    g.fillStyle = 'rgba(0,0,0,0.45)'; g.beginPath(); g.arc(110, h - 110, 80, 0, 7); g.fill();
    g.strokeStyle = '#6fe3ff'; g.lineWidth = 3; g.stroke(); g.fillStyle = '#ff5050'; g.beginPath(); g.arc(110, h - 110, 6, 0, 7); g.fill();
    rund(g, w - 420, h - 70, 360, 22, 10, 'rgba(0,0,0,0.5)'); rund(g, w - 416, h - 66, 260, 14, 7, '#5dff8a');
    rund(g, w - 420, h - 40, 360, 14, 7, 'rgba(0,0,0,0.5)'); rund(g, w - 416, h - 37, 180, 8, 4, '#6fb0ff');
    g.font = 'bold 34px sans-serif'; g.fillStyle = '#ffffff'; g.fillText('LAP 2/3   01:42.37', 40, 60);
    g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = 3; g.beginPath(); g.moveTo(w / 2 - 18, h / 2); g.lineTo(w / 2 + 18, h / 2); g.moveTo(w / 2, h / 2 - 18); g.lineTo(w / 2, h / 2 + 18); g.stroke();
  });
}

/** Oberer Monitor: Smart-Home-Dashboard. */
export function dashboard() {
  return bild('dashboard', 1024, 600, (g, w, h, r) => {
    g.fillStyle = '#0f1420'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#161d2e'; g.fillRect(0, 0, 70, h);
    for (let i = 0; i < 6; i++) rund(g, 18, 30 + i * 70, 34, 34, 8, i === 0 ? '#4f8cff' : '#2a3550');
    g.font = 'bold 30px sans-serif'; g.fillStyle = '#e8eefc'; g.fillText('Zuhause', 96, 52);
    const kachel = (x, y, kw, kh, titel, wert, farbe) => {
      rund(g, x, y, kw, kh, 14, '#1a2235'); g.font = '18px sans-serif'; g.fillStyle = '#8f9bb8'; g.fillText(titel, x + 16, y + 30);
      if (wert) { g.font = 'bold 40px sans-serif'; g.fillStyle = farbe; g.fillText(wert, x + 16, y + 80); }
    };
    kachel(96, 80, 200, 120, 'Raum', '21,4 °C', '#ffb86b'); kachel(312, 80, 200, 120, 'Luftfeuchte', '46 %', '#6fd3ff');
    kachel(528, 80, 200, 120, 'Strom jetzt', '312 W', '#9dff7a'); kachel(744, 80, 250, 120, 'Homelab', '7 / 7 ok', '#5dff8a');
    kachel(96, 220, 632, 340, 'Verbrauch heute', '', '');
    g.strokeStyle = '#4f8cff'; g.lineWidth = 4; g.beginPath();
    for (let i = 0; i <= 40; i++) { const x = 120 + i * 14.6, y = 500 - (Math.sin(i / 4) * 60 + 90 + r() * 40); if (i) g.lineTo(x, y); else g.moveTo(x, y); } g.stroke();
    g.fillStyle = 'rgba(79,140,255,0.18)'; g.lineTo(704, 530); g.lineTo(120, 530); g.fill();
    kachel(744, 220, 250, 340, 'Szenen', '', '');
    ['Gaming', 'Lesen', 'TV', 'Arbeit'].forEach((s, i) => { rund(g, 764, 260 + i * 70, 210, 52, 12, ['#7b3fe4', '#d9922e', '#2f4cff', '#3a8f5a'][i]); g.font = 'bold 22px sans-serif'; g.fillStyle = '#fff'; g.fillText(s, 784, 293 + i * 70); });
  });
}

/** Leisten-Monitor: Musik, Discord, System. */
export function leiste() {
  return bild('leiste', 1400, 260, (g, w, h) => {
    g.fillStyle = '#0c0d12'; g.fillRect(0, 0, w, h);
    const cover = g.createLinearGradient(20, 20, 220, 220); cover.addColorStop(0, '#ff4f8b'); cover.addColorStop(1, '#5a2dff');
    rund(g, 20, 20, 220, 220, 14, cover);
    g.font = 'bold 34px sans-serif'; g.fillStyle = '#fff'; g.fillText('Midnight Drive', 260, 80);
    g.font = '24px sans-serif'; g.fillStyle = '#9aa3b5'; g.fillText('Synthwave Mix', 260, 118);
    rund(g, 260, 170, 300, 8, 4, '#2b2f3a'); rund(g, 260, 170, 190, 8, 4, '#1ed760');
    for (let i = 0; i < 24; i++) { const bh = 20 + Math.abs(Math.sin(i * 1.7)) * 50; rund(g, 600 + i * 12, 200 - bh, 8, bh, 3, '#1ed760'); }
    rund(g, 920, 16, 230, 228, 14, '#1b1d2a'); g.font = 'bold 22px sans-serif'; g.fillStyle = '#8c9eff'; g.fillText('# voice', 940, 52);
    ['Alex', 'Lena', 'Tom'].forEach((n, i) => { g.fillStyle = ['#5865f2', '#eb459e', '#3ba55d'][i]; g.beginPath(); g.arc(956, 92 + i * 50, 16, 0, 7); g.fill(); g.font = '22px sans-serif'; g.fillStyle = '#dcddde'; g.fillText(n, 984, 100 + i * 50); });
    rund(g, 1170, 16, 214, 228, 14, '#15181f');
    [['CPU', 0.42, '#6fd3ff'], ['GPU', 0.71, '#ff7a45'], ['RAM', 0.55, '#9dff7a']].forEach(([n, v, f], i) => {
      g.font = '20px sans-serif'; g.fillStyle = '#9aa3b5'; g.fillText(n, 1186, 56 + i * 66);
      rund(g, 1186, 66 + i * 66, 180, 12, 6, '#2b2f3a'); rund(g, 1186, 66 + i * 66, 180 * v, 12, 6, f);
    });
  });
}

/** Seitenmonitor hochkant: Code-Editor. */
export function code() {
  return bild('code', 600, 1060, (g, w, h, r) => {
    g.fillStyle = '#1b1e27'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#14161d'; g.fillRect(0, 0, w, 44); g.fillRect(0, 0, 46, h);
    ['#ff5f57', '#febc2e', '#28c840'].forEach((f, i) => { g.fillStyle = f; g.beginPath(); g.arc(20 + i * 22, 22, 7, 0, 7); g.fill(); });
    const farben = ['#c792ea', '#82aaff', '#c3e88d', '#f78c6c', '#89ddff', '#ffcb6b', '#a6accd'];
    for (let z = 0; z < 46; z++) {
      const y = 70 + z * 21; g.font = '13px monospace'; g.fillStyle = '#4b5263'; g.fillText(String(z + 1), 10, y + 4);
      let x = 60 + (z % 7 === 0 ? 0 : (1 + Math.floor(r() * 3)) * 22);
      const teile = 1 + Math.floor(r() * 4);
      for (let t = 0; t < teile && x < w - 30; t++) { const l = 24 + r() * 110; rund(g, x, y - 7, Math.min(l, w - 30 - x), 10, 4, farben[Math.floor(r() * farben.length)]); x += l + 10; }
    }
  });
}

/** Neon-Schriftzug auf dunkler Acrylplatte. farbe = CSS-Farbe. */
export function neonSchild(text, farbe) {
  return bild(`neon-${text}-${farbe}`, 1024, 256, (g, w, h) => {
    g.fillStyle = '#050505'; g.fillRect(0, 0, w, h);
    g.font = 'bold 150px "Segoe Script", "Brush Script MT", cursive';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    for (const [blur, alpha] of [[60, 0.6], [30, 0.8], [12, 1]]) {
      g.shadowColor = farbe; g.shadowBlur = blur; g.globalAlpha = alpha;
      g.strokeStyle = farbe; g.lineWidth = 10; g.strokeText(text, w / 2, h / 2 + 6);
    }
    g.globalAlpha = 1; g.shadowBlur = 8; g.fillStyle = '#ffffff'; g.fillText(text, w / 2, h / 2 + 6);
  });
}

/** Smart-Home-Panel: Räume, Licht, Klima, Kalender, Aufgaben. */
export function smartHome() {
  return bild('smarthome', 1024, 640, (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, w, h); bg.addColorStop(0, '#0f1424'); bg.addColorStop(1, '#1b1030');
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    g.fillStyle = '#e8ecff'; g.font = 'bold 44px sans-serif'; g.fillText('Zuhause', 36, 64);
    g.font = '26px sans-serif'; g.fillStyle = '#9aa3c7'; g.fillText('Do 11.12. · 17:42 · 21,4 °C', 36, 104);
    const kachel = (x, y, ww, hh, titel, wert, farbe) => {
      rund(g, x, y, ww, hh, 18, 'rgba(255,255,255,0.07)');
      g.fillStyle = farbe; g.beginPath(); g.arc(x + 34, y + 36, 12, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#c9d0ee'; g.font = '24px sans-serif'; g.fillText(titel, x + 58, y + 44);
      g.fillStyle = '#ffffff'; g.font = 'bold 34px sans-serif'; g.fillText(wert, x + 24, y + hh - 26);
    };
    kachel(36, 140, 220, 140, 'Wohnzimmer', '3 Lichter an', '#ffc46b');
    kachel(276, 140, 220, 140, 'Schlafzimmer', '19 °C', '#6fb0ff');
    kachel(516, 140, 220, 140, 'Flur', 'Spiegel an', '#b46bff');
    kachel(36, 300, 220, 140, 'Luft', 'CO₂ 612', '#4dff88');
    kachel(276, 300, 220, 140, 'Strom', '312 W', '#ff8a3a');
    kachel(516, 300, 220, 140, 'Tür', 'verriegelt', '#4dff88');
    rund(g, 760, 140, 228, 460, 18, 'rgba(255,255,255,0.07)');
    g.fillStyle = '#e8ecff'; g.font = 'bold 28px sans-serif'; g.fillText('Heute', 784, 184);
    [['09:00', 'Arzt – Formular!', '#ff6b8a'], ['12:30', 'Steuer: Belege', '#ffc46b'], ['15:00', 'Server-Update', '#6fb0ff'], ['18:00', 'Malen', '#b46bff'], ['20:00', 'Training', '#4dff88']].forEach(([t, txt, f], i) => {
      g.fillStyle = f; g.fillRect(784, 214 + i * 74, 6, 54);
      g.fillStyle = '#9aa3c7'; g.font = '22px sans-serif'; g.fillText(t, 802, 236 + i * 74);
      g.fillStyle = '#ffffff'; g.font = '24px sans-serif'; g.fillText(txt, 802, 264 + i * 74);
    });
    rund(g, 36, 460, 700, 140, 18, 'rgba(255,255,255,0.07)');
    g.fillStyle = '#e8ecff'; g.font = 'bold 26px sans-serif'; g.fillText('Szenen', 60, 500);
    [['Arbeit', '#ffc46b'], ['Gaming', '#b46bff'], ['Lesen', '#6fb0ff'], ['Nacht', '#3b5bff']].forEach(([n, f], i) => { rund(g, 60 + i * 168, 520, 150, 56, 14, f); g.fillStyle = '#10131f'; g.font = 'bold 24px sans-serif'; g.fillText(n, 80 + i * 168, 557); });
  });
}

/** Luftqualitäts-Sensor: CO₂, Feinstaub, VOC, Temperatur, Feuchte. */
export function luftWerte() {
  return bild('luft', 512, 320, (g, w, h) => {
    g.fillStyle = '#07090d'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#4dff88'; g.font = 'bold 96px sans-serif'; g.fillText('612', 28, 120);
    g.fillStyle = '#9aa3c7'; g.font = '30px sans-serif'; g.fillText('ppm CO₂', 230, 116);
    [['PM2.5', '4 µg', '#4dff88'], ['VOC', '82', '#ffc46b'], ['21,4 °C', '46 %', '#6fb0ff']].forEach(([a, b, f], i) => {
      g.fillStyle = f; g.fillRect(28 + i * 160, 170, 140, 6);
      g.fillStyle = '#c9d0ee'; g.font = '26px sans-serif'; g.fillText(a, 28 + i * 160, 216);
      g.fillStyle = '#ffffff'; g.font = 'bold 34px sans-serif'; g.fillText(b, 28 + i * 160, 262);
    });
  });
}
