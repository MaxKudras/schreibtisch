// Schritt 75 (Aufgabe 77) – Kamera für den unteren Arbeitsbereich: an der Unterseite der oberen Hauptplatte rechts hinten,
// schwenkbar (PTZ), filmt die untere Werkfläche (Meetings, Reparaturen, Dokumentation). Fährt mit.
// Spezifikation: docs/schritte/75-kamera-unten.md
import { teil } from './_teile.js';
import { SICHTBAR } from './04-platte-zarge.js';
import { UNTERPLATTE } from './05-unterplatte-boxen.js';

export const KAM = { x: 860, z: 1110 };          // Halter unter der Platte: hinter dem Träger, vor dem Schlitz-Rand (Z 1150)
const ZIEL = { x: -50, z: 1560 };                // Mitte der unteren Werkfläche (Schneidmatte + Metallplatte)

export default {
  titel: 'Kamera unten (rechts hinten unter der Platte)',
  kurz: 'Schwenkbare 4K-Kamera an der Unterseite der oberen Platte, rechts hinten – filmt die untere Werkfläche, fährt mit.',
  beschreibung: [
    'Kleine PTZ-Kamera (4K, motorisch schwenk-/neigbar, Auto-Tracking) hängt an einem Winkel unter der oberen Hauptplatte, rechts hinten.',
    'Schaut schräg von hinten oben auf die ganze untere Werkfläche: Hände, Platinen, Router, Werkstücke – für Meetings, Reparatur-Doku, Tutorials.',
    'Je höher die Platte, desto mehr sieht sie (bei 1,30 m ca. 1,2 m Bildbreite). Im Sitzen steckt sie im Schlitz hinten – dort ist keine untere Platte, also keine Kollision.',
    'Ein USB-C-Kabel zum Kabelkanal; Bild geht auf die unteren Monitore bzw. ins Meeting (Schritt 76).',
  ],
  offeneFragen: [
    'PTZ-Kamera (schwenkbar) angenommen statt fester Webcam – so kann sie jeder Stelle der Werkfläche folgen. Oder lieber fest + Weitwinkel?',
    'Lage X 860 / Z 1110 (direkt hinter dem Schlitz-Rand, rechts neben der Lochwand-Mitte) angenommen.',
  ],
  parameter: {
    kamera_unten: { label: 'Kamera unten', min: 0, max: 1, start: 1, schritt: 1, einheit: '', klick: ['kamera-unten'], klickWerte: [0, 1],
      presets: [{ label: 'Aus', wert: 0 }, { label: 'An (filmt)', wert: 1 }] },
  },
  ansicht: { parameter: { tischhoehe: 1300, kamera_unten: 1 } },
  kamera: { position: [0.0, 1.15, 1.85], ziel: [0.55, 0.95, 1.2] },

  build(ctx) {
    const { THREE } = ctx;
    const H = ctx.param('tischhoehe');
    const an = ctx.param('kamera_unten') >= 0.5;
    const U = H - SICHTBAR, Y = UNTERPLATTE.OBERKANTE;
    const t = teil(ctx, 'kamera-unten', { name: `Kamera unten, PTZ 4K (${an ? 'an' : 'aus'})`, masse: 'Halter 40 × 70, Kamera 55 × 85 × 55 mm', material: 'kunststoff_schwarz + alu' });
    // Halter: Platte an der Unterseite (im Hohlraum verschraubt) + kurzer Arm
    t.box(60, 6, 60, 'alu', KAM.x, U - 3, KAM.z);
    t.zyl(9, 40, 'alu', KAM.x, U - 26, KAM.z);
    // Fuß der PTZ-Kamera (hängt kopfüber), Gabel + Kopf
    t.box(50, 25, 50, 'kunststoff_schwarz', KAM.x, U - 58, KAM.z);
    const yK = U - 100;
    const dx = ZIEL.x - KAM.x, dz = ZIEL.z - KAM.z, dy = Y - yK;
    const gier = Math.atan2(dx, dz), neig = Math.atan2(-dy, Math.hypot(dx, dz));
    const kopf = new THREE.Group(); kopf.position.set(KAM.x, yK, KAM.z); kopf.rotation.set(0, gier, 0); t.g.add(kopf);
    const k = teil(ctx, 'kamera-unten', null, kopf);
    [-1, 1].forEach((s) => k.box(6, 45, 30, 'kunststoff_schwarz', s * 31, 18, 0));                   // Gabel
    const neiger = new THREE.Group(); neiger.rotation.x = neig; kopf.add(neiger);
    const n = teil(ctx, 'kamera-unten', null, neiger);
    n.box(54, 48, 54, 'kunststoff_schwarz', 0, 0, 0);
    n.zyl(16, 6, 'glas', 0, 0, 29, [Math.PI / 2, 0, 0]);
    n.zyl(18, 4, 'stahl_schwarz', 0, 0, 27.5, [Math.PI / 2, 0, 0]);
    n.box(4, 4, 1, an ? 'rot' : 'kunststoff_schwarz', 18, 16, 27.5);
    t.kabel([KAM.x - 20, U - 50, KAM.z], [KAM.x - 220, U - 4, KAM.z - 20], 2.5);
    // Sichtbereich (nur Anzeige): Kegel bis auf die Werkfläche + heller Fleck
    const ziel = [ZIEL.x, Y + 2, ZIEL.z];
    const breite = Math.round(2 * Math.hypot(dx, dz, dy) * Math.tan(THREE.MathUtils.degToRad(40)));
    if (an) {
      ctx.lichtkegel(t.g, [KAM.x, yK, KAM.z], ziel, breite / 2, 0x7fd3ff, 0.55);
      ctx.lichtfleck(t.g, [ZIEL.x, Y + 1, ZIEL.z], breite, breite * 0.6, 0x7fd3ff, 0.18);
    }
    ctx.dim('mass-kamera-unten', { from: [KAM.x + 60, Y, KAM.z], to: [KAM.x + 60, yK, KAM.z], label: `${Math.round(yK - Y)} mm über der Werkfläche` });
    ctx.hinweis('Kamera unten: rechts hinten unter der oberen Platte, schwenkbar.', [KAM.x, yK - 40, KAM.z + 40], {
      masse: ['mass-kamera-unten'],
      details: [`Sieht bei dieser Höhe ca. ${Math.round(breite / 10)} cm breit (80° Bildwinkel).`, 'Folgt automatisch deinen Händen (Auto-Tracking) oder fest auf Voreinstellungen: Werkfläche, Router, Schneidmatte.', 'Antippen: an/aus (rote LED = filmt).'],
    });
  },
};
