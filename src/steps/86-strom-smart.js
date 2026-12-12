// Schritt 86 (Aufgabe 92) – Strom: jede Steckdose einzeln schaltbar, in Gruppen; Server/NAS/Drucker nur geordnet aus (USV).
// Dazu 3 aufrollbare Ladekabel an der Vorderkante.
// Spezifikation: docs/schritte/86-strom-smart.md
import { teil } from './_teile.js';

// Oben: smarte Leiste im Kabelkanal unter der Kabelklappe (rechts neben den 2 vorhandenen Steckdosen)
const OBEN = { x0: 85, z: 1110, n: 8, p: 62 };
const OBEN_BELEGUNG = [['PC', 'fest'], ['Monitore', 'strom_monitore'], ['Monitore', 'strom_monitore'], ['Laden', 'strom_laden'], ['Laden', 'strom_laden'],
  ['Licht', 'strom_licht'], ['Smart Home', 'fest'], ['frei', 'strom_laden']];
// Unten: Werkstatt-Leiste hinten rechts auf der unteren Platte
const UNTEN = { x0: 500, z: 1185, n: 6, p: 62 };
const UNTEN_BELEGUNG = [['Lötstation', 'strom_werkstatt'], ['Heißluft', 'strom_werkstatt'], ['Werkzeug-Akkus', 'strom_laden'], ['Dremel', 'strom_werkstatt'],
  ['3D-Drucker', 'fest'], ['Server/NAS', 'fest']];
// Kabel-Aufroller: im Hohlraum der oberen Platte, in der Lücke zwischen Klappfach F2 und F3 (X 639…761), Ausgang unter der Vorderkante
const ROLL = { xs: [665, 700, 735], z: 1765, r: 16, typ: ['USB-C 100 W', 'USB-C', 'Lightning/Uhr'] };
const GRUPPEN = { strom_monitore: 'Monitore', strom_laden: 'Ladegeräte', strom_licht: 'Licht', strom_werkstatt: 'Werkstatt' };

export default {
  titel: 'Strom: einzeln schaltbar + Kabel-Aufroller',
  kurz: 'Smarte Steckdosenleisten oben (8×) und unten (6×): jede Dose einzeln schaltbar, in Gruppen. Server, NAS und Drucker nur geordnet aus. Dazu 3 aufrollbare Ladekabel vorne.',
  beschreibung: [
    'Oben im Kabelkanal (unter der Kabelklappe): 8 einzeln schaltbare Dosen + USB-C/USB-A, je Dose LED (grün = an).',
    'Unten hinten rechts in der unteren Platte: 6 Dosen für die Werkstatt (Lötstation, Heißluft, Werkzeug-Akkus, Dremel, 3D-Drucker, Server/NAS) – bündig eingelassen, weil die obere Platte im Sitzen bis 5 mm über die untere fährt.',
    'Gruppen (Regler im Panel + Antippen der Dose): Monitore, Ladegeräte, Licht, Werkstatt. „Alles aus“ schaltet nur diese Gruppen.',
    'PC, Smart Home, 3D-Drucker und Server/NAS sind „fest“ (gelber Ring): kein hartes Abschalten – nur geordnet herunterfahren (USV/Home Assistant), sonst gehen Daten oder Drucke kaputt.',
    '3 Kabel-Aufroller im Hohlraum vorne rechts (USB-C 100 W, USB-C, Lightning/Uhr): rausziehen, kurzer Zug → rollt sich wieder ein. Regler „Ladekabel“ zeigt das ausgezogene Kabel.',
  ],
  offeneFragen: ['Belegung der Dosen angenommen – welche Geräte hast du genau?', 'Aufroller-Lage vorne rechts (zwischen Klappfach F2 und F3) angenommen.'],
  parameter: {
    strom_monitore: { label: 'Strom: Monitore', min: 0, max: 1, start: 1, schritt: 1, einheit: '' },
    strom_laden: { label: 'Strom: Ladegeräte', min: 0, max: 1, start: 1, schritt: 1, einheit: '' },
    strom_licht: { label: 'Strom: Licht', min: 0, max: 1, start: 1, schritt: 1, einheit: '' },
    strom_werkstatt: { label: 'Strom: Werkstatt', min: 0, max: 1, start: 0, schritt: 1, einheit: '' },
    ladekabel: { label: 'Ladekabel ausgezogen', min: 0, max: 600, start: 0, schritt: 50, einheit: 'mm', klick: ['kabel-aufroller'], klickWerte: [0, 450] },
  },
  ansicht: { parameter: { tischhoehe: 1100, klappe: 90, ladekabel: 450, strom_werkstatt: 1 } },
  kamera: { position: [0.95, 1.45, 2.15], ziel: [0.55, 1.0, 1.45] },

  build(ctx) {
    const H = ctx.param('tischhoehe');
    const UP = 650;   // Oberkante untere Platte

    const leiste = (id, name, L, belegung, y, nachOben) => {
      const t = teil(ctx, id, { name, masse: `${L.n} Dosen + USB`, material: 'kunststoff_weiss' });
      const b = L.n * L.p + 70, xm = L.x0 + b / 2;
      t.box(b, 36, 56, 'kunststoff_weiss', xm, y + (nachOben ? 18 : -18), L.z);
      const fy = y + (nachOben ? 36.5 : -36.5);
      belegung.forEach(([n, g], i) => {
        const x = L.x0 + 30 + i * L.p, an = g === 'fest' || ctx.param(g) >= 0.5;
        const dose = t.zyl(20, 2, 'kunststoff_schwarz', x, fy, L.z);
        t.zyl(4, 2.2, 'kunststoff_weiss', x - 8, fy, L.z); t.zyl(4, 2.2, 'kunststoff_weiss', x + 8, fy, L.z);
        if (g === 'fest') t.torus(22, 1.5, 'gelb', x, fy, L.z, [Math.PI / 2, 0, 0]);
        t.box(5, 1.5, 3, an ? 'led_gruen' : 'led_aus', x, fy, L.z + 25);
        dose.userData.aktion = g === 'fest'
          ? { label: `${n}: fest – nur geordnet herunterfahren (USV), kein hartes Aus` }
          : { label: `${n} (Gruppe ${GRUPPEN[g]}) ${an ? 'aus' : 'an'}`, umschalten: g, werte: [0, 1] };
      });
      // USB-C/USB-A-Modul am Ende
      const xu = L.x0 + L.n * L.p + 30;
      t.box(4, 1.5, 9, 'kunststoff_schwarz', xu - 8, fy, L.z - 8); t.box(4, 1.5, 9, 'kunststoff_schwarz', xu + 8, fy, L.z - 8);
      t.box(12, 1.5, 5, 'kunststoff_schwarz', xu, fy, L.z + 10);
      return t;
    };
    leiste('steckdosen-smart-oben', 'Smarte Steckdosenleiste oben (8 × einzeln schaltbar)', OBEN, OBEN_BELEGUNG, H - 58, true);
    leiste('steckdosen-smart-unten', 'Smarte Steckdosenleiste Werkstatt (6 × einzeln schaltbar, bündig eingelassen)', UNTEN, UNTEN_BELEGUNG, UP - 36, true);   // versenkt: im Sitzen fährt die obere Platte bis 5 mm darüber

    // Kabel-Aufroller
    const zug = ctx.param('ladekabel');
    const r = teil(ctx, 'kabel-aufroller', { name: `3 Kabel-Aufroller (${zug > 0 ? 'USB-C ausgezogen ' + zug + ' mm' : 'eingerollt'})`, masse: 'je Ø 32 × 30 mm', material: 'kunststoff_schwarz' });
    const yR = H - 40;
    ROLL.xs.forEach((x, i) => {
      r.zyl(ROLL.r, 28, 'kunststoff_schwarz', x, yR, ROLL.z, [0, 0, Math.PI / 2]);
      r.zyl(ROLL.r - 4, 29, i === 0 ? 'akzent_orange' : 'alu', x, yR, ROLL.z, [0, 0, Math.PI / 2]);
      const yA = H - 64;                                                                       // Austritt unter der Vorderkante (davor hängt der Getränkehalter)
      r.box(12, 6, 10, 'kunststoff_schwarz', x, H - 61, 1788);
      const len = i === 1 ? zug : 0, farbe = i === 0 ? 'akzent_orange' : 'kunststoff_weiss';
      r.kabel([x, yR - ROLL.r, ROLL.z], [x, yA, 1788], 2, farbe);
      r.kabel([x, yA, 1788], [x, yA, 1792 + len], 2, farbe);
      r.box(9, 5, 16, 'alu', x, yA, 1800 + len);                                               // Stecker
    });

    ctx.dim('mass-steckdosen-oben', { from: [OBEN.x0, H - 10, OBEN.z + 40], to: [OBEN.x0 + OBEN.n * OBEN.p + 70, H - 10, OBEN.z + 40], label: `${OBEN.n} Dosen einzeln schaltbar` });
    ctx.dim('mass-aufroller', { from: [ROLL.xs[1] + 25, H - 64, 1792], to: [ROLL.xs[1] + 25, H - 64, 1792 + Math.max(zug, 1)], label: `${Math.round(zug / 10)} cm ausgezogen` });
    ctx.hinweis('Smarte Steckdosen oben (unter der Kabelklappe): jede einzeln, in Gruppen.', [OBEN.x0 + 250, H + 40, OBEN.z], {
      masse: ['mass-steckdosen-oben'],
      details: OBEN_BELEGUNG.map(([n, g], i) => `${i + 1}: ${n} – ${g === 'fest' ? 'fest (nur geordnet aus)' : 'Gruppe ' + GRUPPEN[g]}`),
    });
    ctx.hinweis('Werkstatt-Steckdosen unten (6 × einzeln schaltbar).', [UNTEN.x0 + 200, UP + 80, UNTEN.z], {
      details: UNTEN_BELEGUNG.map(([n, g], i) => `${i + 1}: ${n} – ${g === 'fest' ? 'fest (Server/Drucker: nur geordnet herunterfahren)' : 'Gruppe ' + GRUPPEN[g]}`),
    });
    ctx.hinweis('3 Kabel-Aufroller vorne: rausziehen, kurzer Zug → rollt ein (antippen).', [ROLL.xs[1], H + 40, 1810], {
      masse: ['mass-aufroller'], details: ROLL.typ.map((n, i) => `${i + 1}: ${n}`).concat(['Im Hohlraum zwischen Klappfach F2 und F3, Ausgang unter der Vorderkante (davor hängt der Getränkehalter).']),
    });
  },
};
