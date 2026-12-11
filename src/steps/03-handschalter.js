// Schritt 3 – Handschalter rechts vorne, eingelassen. Spezifikation: docs/schritte/03-handschalter.md
export const HANDSCHALTER = { b: 120, t: 50, abRechts: 150, abVorne: 30 };

// Anzeige des Handschalters: Höhe in cm + Touch-Symbole, als leuchtende Textur (je Höhe einmal gezeichnet)
const anzeigen = new Map();
function anzeige(THREE, H) {
  const key = (H / 10).toFixed(1);
  if (anzeigen.has(key)) return anzeigen.get(key);
  if (anzeigen.size > 80) { for (const m of anzeigen.values()) { m.map.dispose(); m.dispose(); } anzeigen.clear(); }
  const c = document.createElement('canvas'); c.width = 512; c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = '#05070a'; g.fillRect(0, 0, 512, 256);
  g.fillStyle = '#7fd8ff'; g.font = 'bold 92px monospace'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(key, 190, 120);
  g.font = 'bold 30px sans-serif'; g.fillStyle = '#4aa8d8'; g.fillText('cm', 190, 196);
  g.strokeStyle = '#3b8fbd'; g.lineWidth = 6;
  g.beginPath(); g.moveTo(400, 50); g.lineTo(440, 95); g.lineTo(360, 95); g.closePath(); g.stroke();      // ▲
  g.beginPath(); g.moveTo(400, 210); g.lineTo(440, 165); g.lineTo(360, 165); g.closePath(); g.stroke();   // ▼
  g.font = 'bold 26px sans-serif'; g.fillStyle = '#3b8fbd';
  ['1', '2', '3', 'M'].forEach((t, i) => g.fillText(t, 480, 40 + i * 58));
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.MeshStandardMaterial({ color: 0x0a0c10, roughness: 0.06, metalness: 0.2, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 1.1, map: tex });
  anzeigen.set(key, m);
  return m;
}

export function baueHandschalter(ctx, H) {
  const { THREE } = ctx;
  const { b, t, abRechts, abVorne } = HANDSCHALTER;
  const x0 = 1000 - abRechts - b, z0 = 1800 - abVorne - t;
  const g = ctx.group('handschalter', { name: 'Handschalter (Touch, eingelassen)', masse: `${b} × ${t} mm, bündig`, material: 'touch_glas' });
  const m = (geo, mat, x, y, z) => { const k = new THREE.Mesh(geo, mat); k.position.set(x, y, z); k.receiveShadow = true; k.userData.partId = 'handschalter'; g.add(k); return k; };
  m(new THREE.BoxGeometry(b + 4, 2.5, t + 4), ctx.mat('alu'), x0 + b / 2, H - 1.5, z0 + t / 2);                 // Alu-Rahmen
  m(new THREE.BoxGeometry(b, 2.5, t), anzeige(THREE, H), x0 + b / 2, H - 1, z0 + t / 2);                       // Touch-Glas mit Anzeige
  return g;
}

export default {
  titel: 'Handschalter rechts',
  kurz: 'Touch-Bedienfeld bündig in der Hauptplatte, rechts vorne.',
  beschreibung: [
    'Bedienfeld zum Höhenverstellen, in die Hauptplatte eingelassen (bündig).',
    'Rechts vorne: 15 cm vom rechten Rand, 3 cm von der Vorderkante, 12 × 5 cm.',
    'Fährt mit der Platte mit – probier den Regler „Tischhöhe“.',
  ],
  offeneFragen: ['Größe 12 × 5 cm und die Abstände zum Rand sind angenommen.'],
  kamera: { position: [1.55, 1.35, 2.45], ziel: [0.75, 0.72, 1.6] },

  build(ctx) {
    const H = ctx.param('tischhoehe');
    baueHandschalter(ctx, H);
    ctx.dim('mass-handschalter-rand', { from: [1000 - HANDSCHALTER.abRechts, H + 15, 1800 - 15], to: [1000, H + 15, 1800 - 15], label: '150 mm' });
  },
};
