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
    m(d, 'drucker-p1s', new THREE.BoxGeometry(P.b, P.h, P.t), 'kunststoff_schwarz', xm, ym, zm);
    m(d, 'drucker-p1s', new THREE.BoxGeometry(P.b - 40, P.h - 90, 2), 'glas', xm, ym + 15, P.z1 + 1 + a);
    m(d, 'drucker-p1s', new THREE.BoxGeometry(P.b - 40, 2, P.t - 40), 'glas', xm, P.y0 + P.h + 1, zm);
    m(d, 'drucker-p1s', new THREE.BoxGeometry(80, 50, 3), 'bildschirm', xm - 120, P.y0 + 40, P.z1 + 2 + a);
    m(d, 'drucker-p1s', new THREE.BoxGeometry(250, 6, 250), 'stahl_schwarz', xm, P.y0 + 120, zm);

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
