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
  return bild('leiste-2', 1400, 260, (g, w, h) => {
    g.fillStyle = '#0c0d12'; g.fillRect(0, 0, w, h);
    const cover = g.createLinearGradient(20, 20, 200, 200); cover.addColorStop(0, '#ff4f8b'); cover.addColorStop(1, '#5a2dff');
    rund(g, 16, 20, 200, 200, 14, cover);
    g.font = 'bold 30px sans-serif'; g.fillStyle = '#fff'; g.fillText('Midnight Drive', 232, 70);
    g.font = '22px sans-serif'; g.fillStyle = '#9aa3b5'; g.fillText('Synthwave Mix', 232, 104);
    rund(g, 232, 150, 240, 8, 4, '#2b2f3a'); rund(g, 232, 150, 150, 8, 4, '#1ed760');
    g.fillStyle = '#c9d1e0'; g.font = '26px sans-serif'; g.fillText('⏮   ⏯   ⏭', 262, 210);
    // Cheat-Sheet
    rund(g, 496, 14, 330, 232, 14, '#16181f'); g.font = 'bold 22px sans-serif'; g.fillStyle = '#ffcb6b'; g.fillText('Cheat Sheet · Blender', 512, 46);
    [['G / R / S', 'Bewegen/Drehen/Skalieren'], ['Tab', 'Edit-Modus'], ['Strg+R', 'Loop-Cut'], ['E', 'Extrudieren'], ['Num .', 'Fokus auf Auswahl']].forEach(([k, t], i) => {
      rund(g, 512, 62 + i * 36, 104, 28, 6, '#2b2f3a'); g.font = 'bold 17px monospace'; g.fillStyle = '#fff'; g.fillText(k, 520, 82 + i * 36);
      g.font = '17px sans-serif'; g.fillStyle = '#aab2c5'; g.fillText(t, 626, 82 + i * 36);
    });
    // Legende (Farben im Setup)
    rund(g, 840, 14, 300, 232, 14, '#16181f'); g.font = 'bold 22px sans-serif'; g.fillStyle = '#8c9eff'; g.fillText('Legende', 856, 46);
    [['#4f8cff', 'IT / Windows-PC'], ['#ff9b3d', 'Linux'], ['#b46bff', 'Workload-Server'], ['#3ddc84', 'Management / Homelab'], ['#ffd34d', 'Netzwerk (Router/Switch)']].forEach(([f, t], i) => {
      rund(g, 856, 64 + i * 36, 24, 24, 5, f); g.font = '18px sans-serif'; g.fillStyle = '#dcddde'; g.fillText(t, 890, 83 + i * 36);
    });
    // Status
    rund(g, 1154, 14, 232, 232, 14, '#15181f');
    [['CPU', 0.42, '#6fd3ff'], ['GPU', 0.71, '#ff7a45'], ['RAM', 0.55, '#9dff7a']].forEach(([n, v, f], i) => {
      g.font = '18px sans-serif'; g.fillStyle = '#9aa3b5'; g.fillText(n, 1170, 46 + i * 52);
      rund(g, 1170, 54 + i * 52, 200, 11, 6, '#2b2f3a'); rund(g, 1170, 54 + i * 52, 200 * v, 11, 6, f);
    });
    g.font = '18px sans-serif'; g.fillStyle = '#3ddc84'; g.fillText('● Druck 63 % · 41 min', 1170, 212);
    g.fillStyle = '#ffcb6b'; g.fillText('● Backup 02:00', 1170, 236);
  });
}

/** Oberer Monitor (40″ 21:9): Tutorial-Video, Dokumentation, Monitoring – drei Fenster nebeneinander. */
export function arbeitOben() {
  return bild('arbeit-oben', 2100, 900, (g, w, h, r) => {
    g.fillStyle = '#0d0f15'; g.fillRect(0, 0, w, h);
    // Video (YouTube-Tutorial)
    rund(g, 20, 20, 1000, 640, 16, '#000');
    const v = g.createLinearGradient(20, 20, 1020, 620); v.addColorStop(0, '#203a5c'); v.addColorStop(1, '#0b1422'); rund(g, 30, 30, 980, 551, 10, v);
    g.fillStyle = '#3f6fae'; g.beginPath(); g.moveTo(330, 470); g.lineTo(520, 260); g.lineTo(690, 470); g.fill();      // Werkstück
    g.fillStyle = 'rgba(255,255,255,0.9)'; g.beginPath(); g.arc(520, 305, 56, 0, 7); g.fill();
    g.fillStyle = '#ff0033'; g.beginPath(); g.moveTo(500, 275); g.lineTo(500, 335); g.lineTo(552, 305); g.fill();
    rund(g, 30, 590, 980, 8, 4, '#3a3a3a'); rund(g, 30, 590, 410, 8, 4, '#ff0033');
    g.font = 'bold 34px sans-serif'; g.fillStyle = '#fff'; g.fillText('ESP32 + Sensoren löten – Tutorial', 34, 640);
    rund(g, 20, 676, 1000, 204, 16, '#151821');
    for (let i = 0; i < 3; i++) { rund(g, 36, 694 + i * 60, 110, 50, 6, ['#5a2dff', '#e2563b', '#2f9c6b'][i]); rund(g, 160, 700 + i * 60, 380 + i * 90, 14, 6, '#3a3f4d'); rund(g, 160, 722 + i * 60, 220, 12, 6, '#2a2e38'); }
    // Dokumentation
    rund(g, 1040, 20, 560, 860, 16, '#f4f5f7');
    g.font = 'bold 30px sans-serif'; g.fillStyle = '#1b1e27'; g.fillText('Doku: ESP32 Pinout', 1066, 66);
    for (let i = 0; i < 26; i++) { const l = 300 + r() * 200; rund(g, 1066, 96 + i * 30, (i % 7 === 0 ? 220 : l), 12, 6, i % 7 === 0 ? '#2f6fde' : '#b9bec9'); }
    rund(g, 1066, 520, 500, 160, 10, '#1b1e27'); for (let i = 0; i < 5; i++) rund(g, 1084, 540 + i * 26, 200 + r() * 240, 10, 5, ['#c792ea', '#82aaff', '#c3e88d', '#f78c6c', '#ffcb6b'][i]);
    // Monitoring
    rund(g, 1620, 20, 460, 860, 16, '#141822');
    g.font = 'bold 28px sans-serif'; g.fillStyle = '#e8eefc'; g.fillText('Monitoring', 1644, 64);
    [['homelab-01', '#3ddc84', 0.34], ['workload', '#b46bff', 0.82], ['nas', '#3ddc84', 0.51], ['router', '#ffd34d', 0.12]].forEach(([n, f, v], i) => {
      const y = 96 + i * 120; rund(g, 1640, y, 420, 104, 12, '#1c2130');
      g.fillStyle = f; g.beginPath(); g.arc(1664, y + 30, 9, 0, 7); g.fill(); g.font = '22px sans-serif'; g.fillStyle = '#c9d0ee'; g.fillText(n, 1684, y + 38);
      g.strokeStyle = f; g.lineWidth = 3; g.beginPath(); for (let k = 0; k <= 24; k++) { const x = 1656 + k * 16, yy = y + 88 - (Math.sin(k / 2 + i) * 0.3 + v) * 40 - r() * 10; if (k) g.lineTo(x, yy); else g.moveTo(x, yy); } g.stroke();
    });
    rund(g, 1640, 590, 420, 270, 12, '#1c2130'); g.font = '22px sans-serif'; g.fillStyle = '#8f9bb8'; g.fillText('Netz: 940 Mbit/s ↓  112 ↑', 1660, 630);
    for (let k = 0; k < 18; k++) rund(g, 1660 + k * 22, 840 - (30 + r() * 150), 14, 30 + r() * 150, 4, k % 2 ? '#4f8cff' : '#3ddc84');
  });
}

/** Seitenmonitor hochkant: Discord, Monitoring, Fortschritt – permanente Kommunikation + Status. */
export function kommunikation() {
  return bild('kommunikation', 600, 1060, (g, w, h, r) => {
    g.fillStyle = '#313338'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#1e1f22'; g.fillRect(0, 0, 64, 640);
    for (let i = 0; i < 7; i++) { g.fillStyle = ['#5865f2', '#eb459e', '#3ba55d', '#faa61a', '#ed4245', '#5865f2', '#3ba55d'][i]; g.beginPath(); g.arc(32, 36 + i * 62, 22, 0, 7); g.fill(); }
    g.font = 'bold 22px sans-serif'; g.fillStyle = '#f2f3f5'; g.fillText('# werkstatt', 80, 36);
    const msg = [['Alex', '#5865f2', 'Druck fertig? 🙂'], ['Lena', '#eb459e', 'Schaltplan ist hochgeladen'], ['Tom', '#3ba55d', 'Server-Update läuft heute Nacht'], ['Du', '#faa61a', 'Ich löte gleich den Sensor ran']];
    msg.forEach(([n, f, t], i) => { const y = 80 + i * 96; g.fillStyle = f; g.beginPath(); g.arc(98, y + 18, 16, 0, 7); g.fill();
      g.font = 'bold 19px sans-serif'; g.fillText(n, 124, y + 14); g.font = '18px sans-serif'; g.fillStyle = '#dbdee1'; g.fillText(t, 124, y + 42); rund(g, 124, y + 54, 200 + r() * 180, 10, 5, '#404249'); });
    rund(g, 74, 488, 508, 40, 10, '#383a40'); g.font = '18px sans-serif'; g.fillStyle = '#949ba4'; g.fillText('🔊 voice: Alex, Lena, Tom', 88, 515);
    rund(g, 74, 540, 508, 90, 10, '#2b2d31'); g.fillStyle = '#3ba55d'; g.font = '18px sans-serif'; g.fillText('● Alex spricht …', 90, 570); rund(g, 90, 590, 300, 10, 5, '#3ba55d');
    // Monitoring + Fortschritt
    g.fillStyle = '#16181d'; g.fillRect(0, 650, w, h - 650);
    g.font = 'bold 22px sans-serif'; g.fillStyle = '#e8eefc'; g.fillText('Status & Fortschritt', 20, 690);
    [['3D-Druck: Gehäuse', 0.63, '#3ddc84'], ['Render: Szene_07', 0.28, '#b46bff'], ['Backup → NAS', 0.91, '#4f8cff'], ['Download: ISO', 0.47, '#ffcb6b']].forEach(([t, v, f], i) => {
      const y = 716 + i * 62; g.font = '18px sans-serif'; g.fillStyle = '#c9d0ee'; g.fillText(t, 20, y + 18); g.fillText(Math.round(v * 100) + ' %', 520, y + 18);
      rund(g, 20, y + 30, 560, 12, 6, '#2b2f3a'); rund(g, 20, y + 30, 560 * v, 12, 6, f);
    });
    [['CPU', '41 %'], ['GPU', '67 °C'], ['Homelab', '7/7 ok']].forEach(([n, v], i) => { rund(g, 20 + i * 190, 970, 176, 70, 10, '#1f232d'); g.font = '16px sans-serif'; g.fillStyle = '#8f9bb8'; g.fillText(n, 34 + i * 190, 996); g.font = 'bold 24px sans-serif'; g.fillStyle = '#fff'; g.fillText(v, 34 + i * 190, 1028); });
  });
}

/** Textkonsole (direkter Server-/Gerätezugriff ohne Weboberfläche). w × h in Pixeln passend zum Monitor. */
export function konsole(key, w, h, titel, farbe, zeilen) {
  return bild(`konsole-${key}`, w, h, (g) => {
    g.fillStyle = '#05070a'; g.fillRect(0, 0, w, h);
    g.fillStyle = farbe; g.fillRect(0, 0, w, 44);
    g.font = 'bold 26px monospace'; g.fillStyle = '#0b0d12'; g.fillText(titel, 16, 31);
    const zh = Math.max(24, Math.min(34, (h - 70) / Math.max(zeilen.length + 2, 12)));
    g.font = `${Math.round(zh * 0.72)}px monospace`;
    zeilen.forEach((z, i) => { g.fillStyle = z.startsWith('!') ? farbe : '#c8d0dc'; g.fillText(z.replace(/^!/, ''), 18, 70 + i * zh); });
    g.fillStyle = farbe; g.fillRect(18, 70 + zeilen.length * zh - zh * 0.7, zh * 0.5, zh * 0.8);
  });
}

/** Kleines Quellen-Schild (welcher Rechner gerade auf dem Monitor ist). */
export function quelleSchild(text, farbe) {
  return bild(`quelle-${text}`, 512, 96, (g, w, h) => {
    rund(g, 0, 0, w, h, 22, 'rgba(10,12,16,0.92)');
    g.fillStyle = farbe; g.beginPath(); g.arc(46, h / 2, 22, 0, 7); g.fill();
    g.font = 'bold 40px sans-serif'; g.fillStyle = '#fff'; g.fillText(text, 84, h / 2 + 14);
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

/** Nummern-Schild (matt, wie ein gedrucktes Etikett) – z. B. „F1“ für Klappfach 1. */
const schildCache = new Map();
export function nummernSchild(text, farbe = '#f2b632') {
  const key = `${text}|${farbe}`;
  if (schildCache.has(key)) return schildCache.get(key);
  const c = document.createElement('canvas'); c.width = 128; c.height = 96;
  const g = c.getContext('2d');
  rund(g, 0, 0, 128, 96, 18, '#15171c');
  rund(g, 6, 6, 116, 84, 14, farbe);
  g.font = 'bold 58px sans-serif'; g.fillStyle = '#15171c'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(text, 64, 52);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  const m = new THREE.MeshStandardMaterial({ map: t, roughness: 0.6, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: 0.25 });
  schildCache.set(key, m);
  return m;
}

/** Meeting (Videokonferenz, quer): 3 Personen + großes Bild der Kamera unten (Werkfläche von oben). */
export function meeting() {
  return bild('meeting', 1024, 640, (g, w, h) => {
    g.fillStyle = '#1b1d22'; g.fillRect(0, 0, w, h);
    // großes Bild: Werkfläche von oben (Schneidmatte, Platine, Hände)
    rund(g, 16, 16, 700, 540, 14, '#2f8f5b');
    g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = 2;
    for (let x = 36; x < 716; x += 40) { g.beginPath(); g.moveTo(x, 16); g.lineTo(x, 556); g.stroke(); }
    for (let y = 36; y < 556; y += 40) { g.beginPath(); g.moveTo(16, y); g.lineTo(716, y); g.stroke(); }
    rund(g, 250, 190, 230, 150, 8, '#1d5c2e'); for (let i = 0; i < 6; i++) rund(g, 270 + i * 34, 215, 22, 30, 3, '#111');
    rund(g, 120, 360, 150, 70, 30, '#e0b08c'); rund(g, 470, 320, 160, 70, 30, '#d9a47f');
    rund(g, 28, 520, 330, 28, 8, 'rgba(0,0,0,0.55)'); g.font = 'bold 18px sans-serif'; g.fillStyle = '#fff'; g.fillText('● Kamera unten – Werkfläche', 40, 540);
    // Teilnehmer rechts
    [['Alex', '#5865f2'], ['Lena', '#eb459e'], ['Tom', '#3ba55d']].forEach(([n, f], i) => {
      rund(g, 732, 16 + i * 182, 276, 170, 12, '#2b2e36');
      g.fillStyle = f; g.beginPath(); g.arc(870, 86 + i * 182, 42, 0, 7); g.fill();
      g.font = '18px sans-serif'; g.fillStyle = '#e8eaf0'; g.fillText(n, 746, 172 + i * 182);
    });
    // Leiste unten
    rund(g, 300, 572, 424, 52, 26, '#2b2e36');
    ['#3ba55d', '#e8eaf0', '#e8eaf0', '#ed4245'].forEach((f, i) => { g.fillStyle = f; g.beginPath(); g.arc(350 + i * 108, 598, 16, 0, 7); g.fill(); });
  });
}

/** Handy quer: Video-Tutorial (Lötkurs) mit Fortschrittsbalken. */
export function tutorial() {
  return bild('tutorial', 640, 300, (g, w, h) => {
    g.fillStyle = '#0d0f12'; g.fillRect(0, 0, w, h);
    const v = g.createLinearGradient(0, 0, 0, h); v.addColorStop(0, '#3a4048'); v.addColorStop(1, '#1d2126');
    g.fillStyle = v; g.fillRect(0, 0, w, h);
    rund(g, 120, 90, 400, 160, 10, '#1d5c2e');
    for (let i = 0; i < 8; i++) rund(g, 160 + i * 42, 120, 26, 36, 3, '#111');
    g.strokeStyle = '#c9c9c9'; g.lineWidth = 10; g.beginPath(); g.moveTo(620, 20); g.lineTo(380, 150); g.stroke();
    g.fillStyle = '#ffcf6b'; g.beginPath(); g.arc(380, 150, 9, 0, 7); g.fill();
    rund(g, 14, 14, 250, 34, 8, 'rgba(0,0,0,0.55)'); g.font = 'bold 20px sans-serif'; g.fillStyle = '#fff'; g.fillText('Tutorial: SMD löten – Teil 3', 24, 38);
    g.fillStyle = 'rgba(255,255,255,0.3)'; g.fillRect(20, 278, 600, 6); g.fillStyle = '#ff3b3b'; g.fillRect(20, 278, 260, 6);
    g.beginPath(); g.arc(280, 281, 9, 0, 7); g.fill();
  });
}

/** Tageslicht-Fenster (Schritt 90): Himmel je Szene. 0 = aus, 1–7 = Morgenröte … Sterne. */
export const HIMMEL = ['Aus', 'Morgenröte', 'Sonnenaufgang', 'Mittag', 'Sonnenuntergang', 'Abendrot', 'Nacht mit Mond', 'Nacht mit Sternen'];
export function himmel(i) {
  return bild(`himmel-${i}`, 512, 384, (g, w, h, r) => {
    const verl = [
      ['#08090c', '#08090c'], ['#2a2a5e', '#f08a6a'], ['#6fa8e0', '#ffd28a'], ['#3f8fe8', '#bfe2ff'],
      ['#4a5fa8', '#ff9a4a'], ['#3a1f4e', '#e2523a'], ['#050a1e', '#16264a'], ['#02030a', '#0a1030'],
    ][i];
    const lg = g.createLinearGradient(0, 0, 0, h); lg.addColorStop(0, verl[0]); lg.addColorStop(1, verl[1]);
    g.fillStyle = lg; g.fillRect(0, 0, w, h);
    if (i === 0) return;
    const sonne = { 1: [380, 330, 40, '#ffb08a'], 2: [330, 280, 46, '#fff0b0'], 3: [256, 90, 50, '#fffbe8'], 4: [170, 290, 50, '#ffc060'], 5: [120, 350, 44, '#ff7a40'], 6: [370, 90, 34, '#f4f1e0'] }[i];
    if (sonne) {
      const [x, y, rad, f] = sonne;
      const rg = g.createRadialGradient(x, y, 0, x, y, rad * 4); rg.addColorStop(0, f); rg.addColorStop(0.25, f); rg.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = rg; g.fillRect(0, 0, w, h);
      g.fillStyle = f; g.beginPath(); g.arc(x, y, rad, 0, Math.PI * 2); g.fill();
    }
    if (i >= 6) for (let k = 0; k < (i === 7 ? 260 : 70); k++) { g.fillStyle = `rgba(255,255,255,${0.3 + r() * 0.7})`; g.fillRect(r() * w, r() * h, 1 + r() * 2, 1 + r() * 2); }
    if (i >= 1 && i <= 5) for (let k = 0; k < 5; k++) { g.fillStyle = i === 3 ? 'rgba(255,255,255,0.75)' : 'rgba(255,190,160,0.35)'; const x = r() * w, y = 40 + r() * 160; [0, 30, 60].forEach((dx, j) => { g.beginPath(); g.arc(x + dx, y - (j === 1 ? 12 : 0), 26, 0, Math.PI * 2); g.fill(); }); }
    g.fillStyle = 'rgba(20,24,30,0.9)'; g.fillRect(w / 2 - 3, 0, 6, h); g.fillRect(0, h / 2 - 3, w, 6);   // Sprossen
  });
}
