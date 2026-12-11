// Schritt 7 (Aufgabe 2) – Hintere Leiste: 5 cm fest, 10 cm Klappe zur Wand, darunter Kabelkanal mit Steckdosen.
// Spezifikation: docs/schritte/07-kabelklappe.md
import { PLATTE } from './04-platte-zarge.js';

const FEST = { z0: 1000, z1: 1050 };         // letzte 5 cm fest
const KLAPPE = { x0: -950, x1: 950, z0: 1050, z1: 1150 };
const KANAL = { x0: -700, x1: 650, z0: 1075, z1: 1145, h: 38 };
const DOSEN = [-50, 50];

export default {
  titel: 'Kabelklappe + Steckdosen hinten',
  kurz: 'Hinten 5 cm fest, davor 10 cm Klappe, die man zur Wand hin aufklappt – darunter Kabelkanal mit 2 Steckdosen.',
  beschreibung: [
    'Die letzten 5 cm der Hauptplatte (an der Wandseite) bleiben fest.',
    'Davor eine 10 cm tiefe Klappe über fast die ganze Breite – sie klappt vom Sitzenden weg Richtung Wand auf.',
    'Unter der Klappe liegt im Hohlraum ein Kabelkanal mit 2 Steckdosen – hier steckst du Geräte ein und klappst wieder zu.',
    'Regler „Kabelklappe“: zum Öffnen und Schließen. Beim Öffnen dieses Schritts ist sie offen.',
  ],
  offeneFragen: [
    '„5 cm … 5 % 10 %“ als 5 cm fest + 10 cm Klappe verstanden – richtig?',
    'Erst nur an der Hauptplatte (du sagtest „bei der Haupttischplatte“). Soll das Seitenteil auch eine kleine Klappe bekommen?',
    'Kanal nur 3,8 cm tief (Hohlraum 4 cm) – reicht für flache Einbausteckdosen. Lage der Steckdosen (Mitte) angenommen.',
  ],
  parameter: {
    klappe: { label: 'Kabelklappe öffnen', min: 0, max: 90, start: 0, schritt: 5, einheit: '°', klick: ['kabelklappe'],
      presets: [{ label: 'Zu', wert: 0 }, { label: 'Offen', wert: 90 }] },
  },
  ansicht: { parameter: { tischhoehe: 750, klappe: 90 } },
  kamera: { position: [0.45, 1.2, 1.6], ziel: [-0.05, 0.72, 1.08] },

  build(ctx) {
    const { THREE } = ctx;
    const H = ctx.param('tischhoehe');
    const winkel = ctx.param('klappe');
    const unten = H - PLATTE;

    // --- Hauptplatte mit Aussparung für die Klappe
    ctx.replace('platte-haupt', () => {
      const g = ctx.group('platte-haupt', { name: 'Hauptplatte Walnuss (20 mm, mit Klappe)', masse: '2000 × 800, Aussparung 1900 × 100', material: 'walnuss' });
      const teil = (x0, x1, z0, z1) => {
        const m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, PLATTE, z1 - z0), ctx.mat('walnuss'));
        m.position.set((x0 + x1) / 2, unten + PLATTE / 2, (z0 + z1) / 2);
        m.castShadow = m.receiveShadow = true;
        m.userData.partId = 'platte-haupt';
        g.add(m);
      };
      teil(-1000, 1000, FEST.z0, FEST.z1);                 // feste Leiste hinten
      teil(-1000, 1000, KLAPPE.z1, 1800);                  // Hauptfläche
      teil(-1000, KLAPPE.x0, KLAPPE.z0, KLAPPE.z1);        // Rand links
      teil(KLAPPE.x1, 1000, KLAPPE.z0, KLAPPE.z1);         // Rand rechts
      return g;
    });

    // --- Klappe: Scharnier an der Vorderkante der festen Leiste (oben), klappt Richtung Wand
    const klappe = ctx.group('kabelklappe', { name: 'Kabelklappe (10 cm, klappt zur Wand)', masse: `${KLAPPE.x1 - KLAPPE.x0} × ${PLATTE} × ${KLAPPE.z1 - KLAPPE.z0}, offen ${winkel}°`, material: 'walnuss' });
    const scharnier = new THREE.Group();
    scharnier.position.set(0, H, KLAPPE.z0);
    scharnier.rotation.x = -THREE.MathUtils.degToRad(winkel);
    const brett = new THREE.Mesh(new THREE.BoxGeometry(KLAPPE.x1 - KLAPPE.x0 - 4, PLATTE, KLAPPE.z1 - KLAPPE.z0 - 2), ctx.mat('walnuss'));
    brett.position.set((KLAPPE.x0 + KLAPPE.x1) / 2, -PLATTE / 2, (KLAPPE.z1 - KLAPPE.z0) / 2);
    brett.castShadow = brett.receiveShadow = true;
    brett.userData.partId = 'kabelklappe';
    scharnier.add(brett);
    klappe.add(scharnier);

    // --- Kabelkanal im Hohlraum + Steckdosen
    ctx.box('kabelkanal', { size: [KANAL.x1 - KANAL.x0, KANAL.h, KANAL.z1 - KANAL.z0], from: [KANAL.x0, unten - KANAL.h, KANAL.z0], material: 'stahl_schwarz', name: 'Kabelkanal unter der Klappe' });
    DOSEN.forEach((x, i) => ctx.box(`steckdose-${i + 1}`, { size: [50, 25, 50], from: [x - 25, unten - 25, 1085], material: 'kunststoff_weiss', radius: 3, name: `Einbausteckdose ${i + 1}` }));

    // --- Maße
    ctx.dim('mass-leiste-fest', { from: [-1000, H + 30, FEST.z0], to: [-1000, H + 30, FEST.z1], label: '50 fest' });
    ctx.dim('mass-klappe-tief', { from: [-920, H + 30, KLAPPE.z0], to: [-920, H + 30, KLAPPE.z1], label: '100 Klappe' });
    ctx.dim('mass-klappe-breit', { from: [KLAPPE.x0, H + 60, KLAPPE.z0 - 30], to: [KLAPPE.x1, H + 60, KLAPPE.z0 - 30], label: '1900 mm' });
    ctx.dim('mass-kanal', { from: [KANAL.x0, unten - KANAL.h - 20, KANAL.z1], to: [KANAL.x1, unten - KANAL.h - 20, KANAL.z1], label: 'Kanal 1350' });

    // --- Markierungen
    ctx.hinweis('Letzte 5 cm der Platte bleiben fest.', [-600, H, 1025], { masse: ['mass-leiste-fest'], details: ['Z 1000…1050, ganze Breite 2000 mm.'] });
    ctx.hinweis('10 cm Klappe – klappt vom Sitzenden weg Richtung Wand auf.', [300, H + 95, 1060], { masse: ['mass-klappe-tief', 'mass-klappe-breit'], details: ['1900 × 100 mm, Scharnier an der festen Leiste.', 'Regler „Kabelklappe“ 0–90° (senkrecht offen – weiter würde sie an Monitorstange/Regalstäbe stoßen).'] });
    ctx.hinweis('Kabelkanal unter der Klappe (im Hohlraum der Platte).', [400, unten - 20, 1110], { masse: ['mass-kanal'], details: ['X −700…650 zwischen den Konsolen, 38 mm tief.', 'Bei tiefster Stellung 7 mm Luft zur unteren Platte.'] });
    ctx.hinweis('2 Steckdosen zum Einstecken bei offener Klappe.', [0, H, 1110], { details: ['Einbausteckdosen in der Mitte (Lage angenommen).'] });
  },
};
