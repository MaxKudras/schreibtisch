// Schritt 28 – Arbeitsplatz am Rechner: Tastatur + Maus, Stream Deck direkt hinter der Tastatur, Kontrollzentrum
// links daneben, zur Person gedreht. Spezifikation: docs/schritte/28-arbeitsplatz.md
import { bauePult, P } from './15-kontrollzentrum.js';
import { baueStreamdeck } from './14-streamdeck.js';

const PULT = { mitte: [-520, 1600], dreh: 25 };
const SD = { x: 0, z: 1470 };
const TAST = { x0: -220, x1: 220, z0: 1630, z1: 1770 };

export default {
  titel: 'Arbeitsplatz: Stream Deck + Kontrollzentrum am Rechner',
  kurz: 'Tastatur und Maus vor dem Ultrawide, Stream Deck direkt dahinter, Kontrollzentrum links daneben zu dir gedreht – alles ohne Aufstehen erreichbar.',
  beschreibung: [
    'Tastatur mittig vor dem Ultrawide, Maus rechts (neben dem Licht-Drehregler).',
    'Stream Deck XL jetzt mittig direkt hinter der Tastatur (vorher links hinten) – mit einer Handbewegung erreichbar.',
    'Kontrollzentrum zieht vom Seitenteil auf die Hauptplatte: links neben der Tastatur, 25° zu dir gedreht, als flaches Pult.',
    'Die Knöpfe und Stream-Deck-Tasten sind belegt (Szenen, Tischhöhe, Klappen …) – im Schritt „Bedienung“ funktionieren sie.',
  ],
  offeneFragen: ['Tastatur/Maus als Platzhalter-Größen (Full-Size). Pult links angenommen (rechts sind Maus + Drehregler).'],
  ansicht: { parameter: { tischhoehe: 750 } },
  kamera: { position: [0.15, 1.45, 2.45], ziel: [-0.25, 0.75, 1.6] },

  build(ctx) {
    const { THREE } = ctx;
    const H = ctx.param('tischhoehe');
    // Tastatur
    const t = ctx.group('tastatur', { name: 'Tastatur (Full-Size)', masse: '440 × 140 × 30', material: 'kunststoff_schwarz' });
    const m = (g, id, geo, mat, x, y, z, rot) => { const k = new THREE.Mesh(geo, ctx.mat(mat)); k.position.set(x, y, z); if (rot) k.rotation.set(...rot); k.castShadow = true; k.userData.partId = id; g.add(k); };
    m(t, 'tastatur', new THREE.BoxGeometry(TAST.x1 - TAST.x0, 22, TAST.z1 - TAST.z0), 'kunststoff_schwarz', 0, H + 11, (TAST.z0 + TAST.z1) / 2, [0.06, 0, 0]);
    for (let r = 0; r < 5; r++) for (let c = 0; c < 18; c++) m(t, 'tastatur', new THREE.BoxGeometry(18, 6, 18), r === 0 && c > 5 && c < 12 ? 'alu' : 'kunststoff_weiss', TAST.x0 + 22 + c * 22.5, H + 24 + r * 1.3, TAST.z1 - 20 - r * 24);
    // Maus + Pad
    const ms = ctx.group('maus', { name: 'Maus + Mauspad', masse: 'Pad 150 × 190', material: 'kunststoff_schwarz' });
    m(ms, 'maus', new THREE.BoxGeometry(150, 3, 190), 'filz_grau', 315, H + 1.5, 1695);
    m(ms, 'maus', new THREE.SphereGeometry(32, 20, 12), 'kunststoff_schwarz', 320, H + 6, 1710, null);
    ms.children[1].scale.set(1, 0.55, 1.8);

    // Stream Deck mittig hinter die Tastatur
    ctx.replace('streamdeck', () => ctx.add('streamdeck', baueStreamdeck(ctx, [SD.x, H, SD.z]), { name: 'Stream Deck XL (mittig hinter der Tastatur)', masse: '183 × 114 mm', material: 'kunststoff_schwarz' }));
    // Kontrollzentrum: Mitte → Ecke umrechnen (Pult 560 × 160, um Y gedreht)
    const W = P.x1 - P.x0, T = P.z1 - P.z0, a = THREE.MathUtils.degToRad(PULT.dreh);
    const ex = PULT.mitte[0] - (W / 2 * Math.cos(a) + T / 2 * Math.sin(a)), ez = PULT.mitte[1] - (-W / 2 * Math.sin(a) + T / 2 * Math.cos(a));
    ctx.replace('kontrollzentrum', () => ctx.add('kontrollzentrum', bauePult(ctx, [ex, H, ez], PULT.dreh, true).gruppe, { name: 'Kontrollzentrum (am Rechner, 25° gedreht)', masse: '560 × 160 mm', material: 'alu + kunststoff' }));

    ctx.dim('mass-sd-abstand', { from: [120, H + 5, SD.z + 60], to: [120, H + 5, TAST.z0], label: `${TAST.z0 - SD.z - 60} mm` });
    ctx.dim('mass-pult-abstand', { from: [TAST.x0, H + 60, 1700], to: [-300, H + 60, 1700], label: 'direkt daneben' });
    ctx.hinweis('Stream Deck XL direkt hinter der Tastatur.', [SD.x, H + 90, SD.z], { masse: ['mass-sd-abstand'], details: ['Mitte X 0, Z 1470 – ohne den Arm auszustrecken erreichbar.', 'Obere Tasten: Sitzen/Stehen/Max, Szenen, Alles aus; 2. Reihe: Klappen, Schubladen, Drucker, Homelab, Kammer.'] });
    ctx.hinweis('Kontrollzentrum links neben der Tastatur, zu dir gedreht.', [PULT.mitte[0], H + 40, PULT.mitte[1]], { masse: ['mass-pult-abstand'], details: ['Vorher auf dem Seitenteil (70 cm links) – jetzt 25° zum Sitzplatz gedreht.', 'Schieber, Schalter, Drehregler, Hebel (Tisch), Alles-Aus, 4 Szenen.'] });
    ctx.hinweis('Tastatur + Maus.', [0, H + 40, 1700], { details: ['Tastatur 44 × 14 cm mittig, Maus rechts.'] });
  },
};
