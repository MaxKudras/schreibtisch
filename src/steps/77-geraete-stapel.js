// Schritt 77 (Aufgabe 79) – Geräte-Stapel: Ethernet-Switch und USB-Hub kommen oben auf die Dockingstation
// (Alu-Rahmen mit Luftspalt). Die Fläche davor wird frei.
// Spezifikation: docs/schritte/77-geraete-stapel.md
import { teil } from './_teile.js';

const D = { x0: 230, x1: 460, z0: 1320, z1: 1410, h: 32 };           // Dockingstation (Schritt 39) – Korrektur 12.12.: 80 mm nach rechts, frei vom Center (X ≤ 210)
const VERSATZ = 80;
const LUFT = 4;                                                          // Gummi-Abstandshalter (Wärme)
export const STAPEL = { xm: (D.x0 + D.x1) / 2, zm: (D.z0 + D.z1) / 2, hoehe: D.h + LUFT + 26 + LUFT + 22 };

export default {
  titel: 'Geräte-Stapel: Switch + Hub auf der Dockingstation',
  kurz: 'Ethernet-Switch und USB-Hub liegen jetzt übereinander auf der Dockingstation – ein kompakter Turm hinter der Tastatur, alle Anschlüsse zu dir.',
  beschreibung: [
    'Unten Dockingstation, darauf der 8-Port-Switch, oben der USB-Hub – je 4 mm Gummi-Abstand für die Wärme.',
    'Ein schmaler Alu-Rahmen links/rechts hält den Stapel, ein Klettband bündelt die Kabel nach hinten.',
    'Alle Ports zeigen weiter zu dir; die Fläche davor (ca. 30 × 10 cm) ist frei.',
  ],
  offeneFragen: ['„auf die Dockingstation und die Switch“ als Stapel Dock → Switch → USB-Hub verstanden. Gemeint war vielleicht nur Switch auf Dock?'],
  ansicht: { parameter: { tischhoehe: 1100 } },
  kamera: { position: [0.6, 1.3, 1.95], ziel: [0.26, 1.13, 1.38] },

  build(ctx) {
    const H = ctx.param('tischhoehe');
    const ySw = D.h + LUFT, yHub = ySw + 26 + LUFT;
    ctx.update('dockingstation', (o) => { o.position.x += VERSATZ; });
    ctx.update('ethernet-switch', (o) => { o.position.x += STAPEL.xm - 345; o.position.y += ySw; o.position.z += STAPEL.zm - 1490; });
    ctx.update('usb-hub', (o) => { o.position.x += STAPEL.xm - 190; o.position.y += yHub; o.position.z += STAPEL.zm - 1500; });
    const t = teil(ctx, 'geraete-stapel', { name: 'Stapel-Rahmen (Alu) + Gummi-Abstandshalter', masse: `Höhe ${STAPEL.hoehe} mm`, material: 'alu' });
    [D.x0 - 8, D.x1 + 8].forEach((x) => {
      t.box(6, STAPEL.hoehe + 6, 70, 'alu', x, H + (STAPEL.hoehe + 6) / 2, STAPEL.zm);
      t.box(14, 4, 70, 'alu', x + (x < STAPEL.xm ? 6 : -6), H + STAPEL.hoehe + 4, STAPEL.zm);
    });
    [[D.h, 0], [ySw + 26, 1]].forEach(([y]) => [-60, 60].forEach((dx) => [-25, 25].forEach((dz) => t.box(10, LUFT, 10, 'gummi', STAPEL.xm + dx, H + y + LUFT / 2, STAPEL.zm + dz))));
    t.box(14, STAPEL.hoehe - 10, 3, 'kunststoff_schwarz', STAPEL.xm + 40, H + STAPEL.hoehe / 2, D.z0 - 3);    // Klettband hinten
    ctx.dim('mass-stapel', { from: [D.x1 + 30, H, STAPEL.zm], to: [D.x1 + 30, H + STAPEL.hoehe, STAPEL.zm], label: `${STAPEL.hoehe} mm hoch` });
    ctx.hinweis('Geräte-Stapel: Dock → Switch → USB-Hub.', [STAPEL.xm, H + STAPEL.hoehe + 40, STAPEL.zm], {
      masse: ['mass-stapel'], details: ['Unter dem Leisten-Monitor, hinter der Tastatur; alle Ports zu dir.', 'Je 4 mm Gummi-Abstand (Wärme), Alu-Rahmen gegen Verrutschen.', 'Vorher lagen Switch und Hub davor – die Fläche ist jetzt frei.'],
    });
  },
};
