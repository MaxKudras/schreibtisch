// Schritt 29 – Kleine Airbrush-/Spray-Kammer auf der unteren Platte (Bastelecke), faltbar, mit Absaugung.
// Spezifikation: docs/schritte/29-airbrush-kammer.md
import { SICHTBAR } from './04-platte-zarge.js';
import { UNTERPLATTE } from './05-unterplatte-boxen.js';

const K = { x0: -795, x1: -420, z0: 1420, z1: 1790, h: 400, flach: 40 };   // Korrektur 12.12.: links 45 mm schmaler – daneben fahren die Turm-Schubladen heraus

export default {
  titel: 'Airbrush-/Spray-Kammer',
  kurz: 'Kleine faltbare Spritzkabine auf der unteren Platte links: Absaugung mit Filter, Licht, Drehteller – zusammengeklappt 4 cm flach.',
  beschreibung: [
    'Auf der unteren Platte links (über dem Eck-Schrank und dem Drucker) steht eine kleine Airbrush-/Spray-Kammer: 42 × 37 cm, 40 cm hoch.',
    'Hinten Lüfter + Filter; Abluftschlauch links raus und durch den Schlitz an der Außenkante nach unten (beim Falten abgezogen).',
    'Innen LED-Licht und ein Drehteller für das Werkstück; vorne offen.',
    'Die obere Platte deckt die untere ganz ab → die Kammer ist faltbar (4 cm flach). Aufbauen geht nur, wenn die obere Platte hoch genug ist.',
  ],
  offeneFragen: [
    'Lage links auf der unteren Platte und Größe angenommen.',
    'Abluft: Schlauch nach hinten/unten angenommen – wohin genau (Fenster? Aktivkohlefilter)?',
    'Im Modell klappt die Kammer automatisch so weit zusammen, wie die obere Platte Platz lässt. In echt braucht es einen Kollisionsschutz (siehe Vorschläge).',
  ],
  parameter: {
    kammer: { label: 'Airbrush-Kammer aufbauen', min: 0, max: 100, start: 0, schritt: 5, einheit: '%', klick: ['airbrush-kammer'],
      presets: [{ label: 'Gefaltet', wert: 0 }, { label: 'Aufgebaut', wert: 100 }] },
    absaugung: { label: 'Absaugung', min: 0, max: 1, start: 0, schritt: 1, einheit: '', klick: ['airbrush-abluft'],
      presets: [{ label: 'Aus', wert: 0 }, { label: 'An', wert: 1 }] },
  },
  ansicht: { parameter: { tischhoehe: 1500, kammer: 100, absaugung: 1 } },
  kamera: { position: [0.1, 1.25, 2.75], ziel: [-0.6, 0.8, 1.6] },

  build(ctx) {
    const { THREE } = ctx;
    const H = ctx.param('tischhoehe');
    const Y = UNTERPLATTE.OBERKANTE;
    const platz = H - SICHTBAR - Y - 5;                                   // Luft unter der oberen Platte
    const soll = K.flach + (K.h - K.flach) * ctx.param('kammer') / 100;
    const h = Math.max(K.flach, Math.min(soll, platz));
    const an = ctx.param('absaugung') > 0;
    const g = ctx.group('airbrush-kammer', { name: 'Airbrush-/Spray-Kammer (faltbar)', masse: `${K.x1 - K.x0} × ${Math.round(h)} × ${K.z1 - K.z0}${h < soll ? ' (durch obere Platte begrenzt)' : ''}`, material: 'kunststoff_weiss' });
    const m = (geo, mat, x, y, z, rot) => { const k = new THREE.Mesh(geo, ctx.mat(mat)); k.position.set(x, y, z); if (rot) k.rotation.set(...rot); k.castShadow = k.receiveShadow = true; k.userData.partId = 'airbrush-kammer'; g.add(k); return k; };
    const xm = (K.x0 + K.x1) / 2, zm = (K.z0 + K.z1) / 2, b = K.x1 - K.x0, t = K.z1 - K.z0;
    m(new THREE.BoxGeometry(b, 8, t), 'stahl_weiss', xm, Y + 4, zm);                                  // Boden
    m(new THREE.BoxGeometry(b, 8, t), 'stahl_weiss', xm, Y + h - 4, zm);                              // Dach
    [K.x0 + 4, K.x1 - 4].forEach((x) => m(new THREE.BoxGeometry(8, h - 16, t), 'stahl_weiss', x, Y + h / 2, zm));
    m(new THREE.BoxGeometry(b - 16, h - 16, 40), 'stahl_weiss', xm, Y + h / 2, K.z0 + 20);            // Rückwand mit Filter
    if (h > 120) {
      m(new THREE.BoxGeometry(b - 60, h - 80, 3), 'filz_grau', xm, Y + h / 2, K.z0 + 42);               // Filtermatte
      m(new THREE.CylinderGeometry(70, 70, 10, 24), an ? 'led_rgb' : 'kunststoff_schwarz', xm, Y + h / 2, K.z0 + 46, [Math.PI / 2, 0, 0]); // Lüfter
      m(new THREE.BoxGeometry(b - 40, 4, 20), 'led_warm', xm, Y + h - 10, K.z1 - 40);                   // LED innen
      m(new THREE.CylinderGeometry(70, 70, 12, 28), 'alu', xm, Y + 14, zm + 40);                         // Drehteller
      m(new THREE.CylinderGeometry(15, 25, 60, 16), 'ton', xm, Y + 50, zm + 40);                         // Werkstück
    }
    // Abluftschlauch (nur aufgebaut, beim Falten abgezogen): links raus, durch den Schlitz an der Außenkante nach unten
    if (h >= 150) {
      const sch = ctx.group('airbrush-abluft', { name: 'Abluftschlauch Ø 80 (abnehmbar)', material: 'alu' });
      const r = 40, ys = Y + 90, xs = -950, zs = 1450;   // läuft vor dem Schubladen-Turm (ab Schritt 72) – zum Öffnen der Turm-Schubladen kurz abziehen
      const s1 = new THREE.Mesh(new THREE.CylinderGeometry(r, r, ys - 50, 20, 1, true), ctx.mat('alu'));
      s1.position.set(xs, (ys + 50) / 2, zs); s1.userData.partId = 'airbrush-abluft'; sch.add(s1);
      const s2 = new THREE.Mesh(new THREE.CylinderGeometry(r, r, K.x0 - xs, 20, 1, true), ctx.mat('alu'));
      s2.rotation.z = Math.PI / 2; s2.position.set((K.x0 + xs) / 2, ys, zs); s2.userData.partId = 'airbrush-abluft'; sch.add(s2);
    }

    ctx.dim('mass-kammer-hoehe', { from: [K.x1 + 20, Y, K.z1], to: [K.x1 + 20, Y + h, K.z1], label: `${Math.round(h)} mm` });
    ctx.dim('mass-kammer-breite', { from: [K.x0, Y + h + 15, K.z1], to: [K.x1, Y + h + 15, K.z1], label: `${b} mm` });
    ctx.hinweis('Airbrush-/Spray-Kammer – faltbar.', [xm, Y + h, zm], { masse: ['mass-kammer-hoehe', 'mass-kammer-breite'], details: [`${b} × ${t} mm, aufgebaut ${K.h} mm hoch, gefaltet ${K.flach} mm.`, `Platz unter der oberen Platte gerade: ${Math.round(platz)} mm.`, 'Innen LED-Licht + Drehteller.'] });
    ctx.hinweis('Absaugung: Lüfter + Filter, Schlauch durch den Schlitz links nach unten.', [-950, Y + 90, 1450], { details: [an ? 'Absaugung läuft (Lüfter leuchtet).' : 'Absaugung aus.', 'Abluft-Ziel noch offen (Fenster / Aktivkohle).'] });
  },
};
