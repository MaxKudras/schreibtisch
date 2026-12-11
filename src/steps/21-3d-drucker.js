// Schritt 21 (Aufgabe 16) – Bambu Lab P1S neben dem Eck-Schrank, Schrank 15 cm schmaler, Drucker auf Bodenauszug.
// Spezifikation: docs/schritte/21-3d-drucker.md
import { UNTERPLATTE } from './05-unterplatte-boxen.js';
import { korpus, schublade, FRONTEN } from './20-schraenke.js';

const P = { x0: -600, b: 389, h: 458, t: 389, z1: 1794, y0: 8 };
const SCHRANK_X1 = -600;

export default {
  titel: '3D-Drucker Bambu Lab P1S',
  kurz: 'Der P1S steht neben dem Eck-Schrank, der dafür 15 cm schmaler wird – auf einem Bodenauszug zum Rausziehen.',
  beschreibung: [
    'Bambu Lab P1S (38,9 × 38,9 × 45,8 cm) steht rechts neben dem linken Schrank unter der unteren Platte.',
    'Der Schrank ist dafür 15 cm schmaler (Schubladen jetzt 34 cm breit) – der Drucker steht dadurch weniger im Weg.',
    'Er steht auf einem Bodenauszug mit Schienen und lässt sich zum Arbeiten nach vorne rausziehen.',
    'Die Kabelwanne hängt dafür 8 mm höher (direkt unter der Platte).',
  ],
  offeneFragen: [
    '15 cm Schrank weggeschnitten, Drucker steht 24 cm in den Beinraum – passt das?',
    'Über dem Drucker nur ~14 cm Luft: zum Deckel-Öffnen/Rollenwechsel rausziehen. AMS/Rolle nicht eingeplant.',
  ],
  parameter: {
    drucker: { label: 'Drucker rausziehen', min: 0, max: 450, start: 0, schritt: 10, einheit: 'cm', klick: ['drucker-'],
      presets: [{ label: 'Drin', wert: 0 }, { label: 'Raus', wert: 450 }] },
  },
  ansicht: { parameter: { tischhoehe: 1100, drucker: 300, schubladen: 0 } },
  kamera: { position: [0.3, 1.2, 3.3], ziel: [-0.45, 0.3, 1.7] },

  build(ctx) {
    const { THREE } = ctx;
    const a = ctx.param('drucker');
    const s = ctx.param('schubladen');
    // Schrank schmaler
    ctx.replace('schrank-links', () => korpus(ctx, 'schrank-links', 'Schrank links (15 cm schmaler)', -950, SCHRANK_X1, 0, UNTERPLATTE.BOX_H, 1000, 1800));
    FRONTEN.forEach(([y0, y1], i) => {
      ctx.replace(`schublade-l${i + 1}`, () => schublade(ctx, `schublade-l${i + 1}`, `Schublade links ${i + 1}${i === 0 ? ' (Custom-Fächer)' : ''}`, -947, SCHRANK_X1 - 3, y0, y1, 1800, 380, s * (i === 0 ? 1 : 0.6 + 0.1 * i), i === 0 ? 3 : 0));
    });
    // Kabelwanne 8 mm höher
    ['hauptorganisierer', 'steckdosenleiste-1', 'steckdosenleiste-2'].forEach((id) => ctx.update(id, (o) => { o.position.y += 8; }));

    // Bodenauszug + Schienen
    const az = ctx.group('drucker-auszug', { name: 'Bodenauszug Drucker', masse: '410 × 8 × 405', material: 'birke_multiplex' });
    const m = (g, id, geo, mat, x, y, z) => { const k = new THREE.Mesh(geo, ctx.mat(mat)); k.position.set(x, y, z); k.castShadow = k.receiveShadow = true; k.userData.partId = id; g.add(k); return k; };
    m(az, 'drucker-auszug', new THREE.BoxGeometry(410, 8, 405), 'birke_multiplex', P.x0 - 10 + 205, 4, 1395 + 202.5 + a);
    m(az, 'drucker-auszug', new THREE.BoxGeometry(80, 14, 14), 'alu', P.x0 + 185, 30, 1807 + a);
    [P.x0 - 5, P.x0 + 389 + 5].forEach((x) => m(az, 'drucker-auszug', new THREE.BoxGeometry(12, 6, 400), 'alu', x, 3, 1600));
    // Drucker
    const d = ctx.group('drucker-p1s', { name: 'Bambu Lab P1S', masse: '389 × 458 × 389', material: 'kunststoff_schwarz' });
    const xm = P.x0 + P.b / 2, ym = P.y0 + P.h / 2, zm = P.z1 - P.t / 2 + a;
    // Gehäuse als Rahmen (innen sichtbar): Sockel, Seiten, Rückwand, Deckelrahmen, Tür mit Glas
    const S = 14, SOCKEL = 90, zv = P.z1 + a, zh = P.z1 - P.t + a, yo = P.y0 + P.h;
    m(d, 'drucker-p1s', new THREE.BoxGeometry(P.b, SOCKEL, P.t), 'kunststoff_schwarz', xm, P.y0 + SOCKEL / 2, zm);
    [P.x0 + S / 2, P.x0 + P.b - S / 2].forEach((x) => m(d, 'drucker-p1s', new THREE.BoxGeometry(S, P.h - SOCKEL, P.t), 'kunststoff_schwarz', x, P.y0 + SOCKEL + (P.h - SOCKEL) / 2, zm));
    m(d, 'drucker-p1s', new THREE.BoxGeometry(P.b - 2 * S, P.h - SOCKEL, S), 'kunststoff_schwarz', xm, P.y0 + SOCKEL + (P.h - SOCKEL) / 2, zh + S / 2);
    m(d, 'drucker-p1s', new THREE.BoxGeometry(P.b, 20, P.t), 'kunststoff_schwarz', xm, yo - 10, zm);
    m(d, 'drucker-p1s', new THREE.BoxGeometry(P.b - 40, 2, P.t - 40), 'glas', xm, yo + 1, zm);                     // Glasdeckel
    m(d, 'drucker-p1s', new THREE.BoxGeometry(P.b - 2 * S, P.h - SOCKEL - 20, 3), 'glas', xm, P.y0 + SOCKEL + (P.h - SOCKEL - 20) / 2, zv - 2);  // Glastür
    m(d, 'drucker-p1s', new THREE.BoxGeometry(10, 120, 12), 'alu', P.x0 + P.b - 30, P.y0 + SOCKEL + 180, zv + 6);    // Türgriff
    m(d, 'drucker-p1s', new THREE.BoxGeometry(80, 45, 3), 'touch_glas', xm - 120, P.y0 + 45, zv + 1.5);               // Display
    m(d, 'drucker-p1s', new THREE.BoxGeometry(120, 6, 2), 'led_rgb', xm + 60, P.y0 + 45, zv + 1);                     // Statusleiste
    // Innenraum: Druckbett (PEI), gedrucktes Teil, Portal mit Druckkopf
    m(d, 'drucker-p1s', new THREE.BoxGeometry(256, 8, 256), 'pei_platte', xm, P.y0 + SOCKEL + 60, zm);
    const vase = new THREE.Mesh(new THREE.LatheGeometry([0, 30, 38, 34, 22, 26, 30].map((r, i) => new THREE.Vector2(r || 0.1, i * 16)), 32), ctx.mat('akzent_orange'));
    vase.position.set(xm - 30, P.y0 + SOCKEL + 64, zm + 20); vase.castShadow = true; vase.userData.partId = 'drucker-p1s'; d.add(vase);
    const yP = yo - 70;
    [zm - 60, zm + 60].forEach((z) => m(d, 'drucker-p1s', new THREE.CylinderGeometry(4, 4, P.b - 2 * S, 10), 'kunststoff_schwarz', xm, yP, z).rotation.z = Math.PI / 2);  // Carbon-Stangen
    const kopf = new THREE.Group(); kopf.userData.anim = { pendel: { achse: 'x', weg: 90, hz: 0.18 } }; d.add(kopf);   // druckt (fährt hin und her)
    m(kopf, 'drucker-p1s', new THREE.BoxGeometry(60, 70, 150), 'kunststoff_schwarz', xm + 40, yP - 10, zm);                // Schlitten
    m(kopf, 'drucker-p1s', new THREE.BoxGeometry(56, 76, 56), 'kunststoff_weiss', xm + 40, yP - 30, zm + 40);              // Druckkopf
    m(kopf, 'drucker-p1s', new THREE.CylinderGeometry(18, 18, 2, 20), 'kunststoff_schwarz', xm + 40, yP - 30, zm + 69).rotation.x = Math.PI / 2;
    // Bauraum-Licht (leuchtet durchs Glas)
    m(d, 'drucker-p1s', new THREE.BoxGeometry(200, 3, 10), 'led_warm', xm, yo - 22, zh + 30);
    const licht = new THREE.PointLight(0xfff0d8, 0.35, 0.45, 2); licht.position.set(xm, yo - 40, zm); d.add(licht);
    ctx.glow(d, [xm, yo - 40, zm], 300, 0xfff0d8, 0.25);
    const Y = UNTERPLATTE.OBERKANTE - UNTERPLATTE.DICKE;
    ctx.dim('mass-drucker-breite', { from: [P.x0, P.y0 + P.h + 30, P.z1 + a + 20], to: [P.x0 + P.b, P.y0 + P.h + 30, P.z1 + a + 20], label: '389 mm' });
    ctx.dim('mass-drucker-luft', { from: [P.x0 + P.b + 30, P.y0 + P.h, P.z1 + a], to: [P.x0 + P.b + 30, Y, P.z1 + a], label: `${Y - P.y0 - P.h} mm Luft` });
    ctx.dim('mass-schrank-schmaler', { from: [-950, 620, 1820], to: [SCHRANK_X1, 620, 1820], label: 'Schrank 350 mm' });
    ctx.dim('mass-drucker-auszug', { from: [P.x0 + P.b + 40, 20, 1800], to: [P.x0 + P.b + 40, 20, 1800 + a], label: `${a} mm raus` });
    ctx.hinweis('Bambu Lab P1S neben dem Eck-Schrank.', [xm, P.y0 + P.h, zm], { masse: ['mass-drucker-breite', 'mass-drucker-luft'], details: ['389 × 389 × 458 mm.', 'Über dem Drucker ~14 cm Luft bis zur unteren Platte.'] });
    ctx.hinweis('Schrank 15 cm schmaler.', [-775, 600, 1800], { masse: ['mass-schrank-schmaler'], details: ['Schubladen jetzt 34 cm breit.'] });
    ctx.hinweis('Bodenauszug: Drucker nach vorne rausziehen.', [xm, 10, 1800 + a], { masse: ['mass-drucker-auszug'], details: ['Auf Schienen, bis 45 cm raus.', 'Kabelwanne dafür 8 mm höher gehängt.'] });
  },
};
