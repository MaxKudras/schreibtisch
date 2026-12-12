// Schritt 95 (Aufgabe 101) – Seiten-Auszug hinter den Monitoren (Variante A aus docs/zukunftsplan.md §8, manuell).
// Spezifikation: docs/schritte/95-seiten-auszug.md
import { teil } from './_teile.js';

const S = { x0: 80, x1: 950, z0: 1012, z1: 1162, yu: 135, h: 100 };   // Schlitten: rechts von der Monitor-Stange, 13,5 cm über der Platte (Kabelklappe + Geräte-Stapel bleiben frei)
const BOXEN = [['Adapter', 'blau'], ['Speicherkarten', 'akzent_orange'], ['Ersatz-Akkus', 'led_gruen'], ['Kabel-Bibliothek', 'gelb']];

export default {
  titel: 'Seiten-Auszug hinter den Monitoren',
  kurz: 'Ein einfacher Schlitten (87 × 15 × 10 cm) hinter den Monitoren, auf Vollauszug-Schienen nach rechts herausziehbar – 4 Boxen für Dinge, die man ab und zu braucht.',
  beschreibung: [
    'Wofür: Hinter den Monitoren kommt man schlecht hin. Statt dort Dinge zu stapeln, liegt alles, was du ab und zu brauchst, in einem Schlitten – mit einem Zug nach rechts ist er vor dir.',
    'Box 1 Adapter (USB-C, HDMI, DisplayPort), Box 2 Speicherkarten + Kartenleser, Box 3 Ersatz-Akkus (Maus, Tastatur, Kamera), Box 4 Kabel-Bibliothek (kurze Kabel, aufgewickelt).',
    'Ohne Motor, ohne Elektronik: 2 Pfosten auf der Platte tragen eine Alu-Schiene, darauf läuft der Schlitten auf Schienen (45 cm Auszug – dann sind 3 von 4 Boxen rechts neben den Monitoren frei zugänglich).',
    'Er hängt 13,5 cm über der Platte: Kabelklappe, Geräte-Stapel und Kabel darunter bleiben frei; die Monitore und Arme sind höher bzw. weiter vorne. Er fährt mit der Platte mit.',
    'Hinten auf der Platte bleibt nur, was man nie anfasst: Netzteile, Hubs, KVM (Variante D).',
  ],
  offeneFragen: [
    'Auszug auf 45 cm begrenzt, weil rechts daneben die Bodenpflanze steht (bei 60 cm würden ihre Blätter stören).',
    'Belegung der 4 Boxen ist ein Vorschlag – du kannst sie frei umbenennen.',
  ],
  parameter: {
    seitenauszug: { label: 'Seiten-Auszug herausziehen', min: 0, max: 450, start: 0, schritt: 50, einheit: 'cm', klick: ['seiten-auszug'], klickWerte: [0, 450] },
  },
  ansicht: { parameter: { tischhoehe: 1100, seitenauszug: 450 } },
  kamera: { position: [0.75, 1.95, 2.35], ziel: [0.95, 1.25, 1.1] },

  build(ctx) {
    const H = ctx.param('tischhoehe'), a = ctx.param('seitenauszug');
    const y0 = H + S.yu, zm = (S.z0 + S.z1) / 2, d = S.z1 - S.z0;
    // Träger: 2 Pfosten + Alu-Schiene (fest an der Platte)
    const tr = teil(ctx, 'seiten-auszug-traeger', { name: 'Träger Seiten-Auszug (2 Pfosten + Schiene)', masse: '870 × 135 × 30 mm', material: 'alu' });
    [S.x0 + 15, S.x1 - 15].forEach((x) => {
      tr.box(30, S.yu - 12, 20, 'alu_dunkel', x, H + (S.yu - 12) / 2, S.z0 + 10);
      tr.box(50, 4, 40, 'alu_dunkel', x, H + 2, S.z0 + 20);                         // Fußplatte (geschraubt)
    });
    tr.box(S.x1 - S.x0, 12, 30, 'alu_dunkel', (S.x0 + S.x1) / 2, H + S.yu - 6, S.z0 + 15);   // Querträger
    tr.box(S.x1 - S.x0, 12, d - 30, 'alu', (S.x0 + S.x1) / 2, H + S.yu - 6, S.z0 + 30 + (d - 30) / 2);   // Schienenbett

    // Schlitten (zieht nach rechts)
    const x0 = S.x0 + a, x1 = S.x1 + a, xm = (x0 + x1) / 2, b = x1 - x0;
    const s = teil(ctx, 'seiten-auszug', { name: 'Seiten-Auszug (Schlitten mit 4 Boxen)', masse: '870 × 100 × 150 mm', material: 'alu + kunststoff' });
    s.box(b, 6, d, 'alu', xm, y0 + 3, zm);                                          // Boden
    [S.z0 + 3, S.z1 - 3].forEach((z) => s.box(b, S.h, 6, 'alu', xm, y0 + S.h / 2, z));   // Wangen
    [x0 + 3, x1 - 3].forEach((x) => s.box(6, S.h, d, 'alu', x, y0 + S.h / 2, zm));
    s.box(40, 24, 24, 'kunststoff_schwarz', x1 + 18, y0 + S.h / 2, zm);             // Griff rechts
    s.box(6, 30, 20, 'kunststoff_schwarz', x1 + 3, y0 + S.h / 2, zm - 30);
    s.box(6, 30, 20, 'kunststoff_schwarz', x1 + 3, y0 + S.h / 2, zm + 30);
    const bw = (b - 12) / 4;
    BOXEN.forEach(([, m], i) => {
      const bx = x0 + 6 + bw * i + bw / 2;
      s.box(bw - 8, S.h - 14, d - 16, 'kunststoff_schwarz', bx, y0 + 6 + (S.h - 14) / 2, zm);
      s.box(bw - 30, 18, 2, m, bx, y0 + S.h - 20, S.z1 + 1);                       // Etikett vorne (zu dir)
      if (i === 0) [0, 1, 2].forEach((k) => s.box(30, 14, 50, ['blau', 'alu', 'kunststoff_weiss'][k], bx - 60 + k * 55, y0 + S.h - 14, zm));   // Adapter
      if (i === 1) for (let k = 0; k < 6; k++) s.box(32, 24, 2, k % 2 ? 'akzent_orange' : 'stahl_schwarz', bx - 70 + k * 28, y0 + S.h - 16, zm, [0.3, 0, 0]);   // Karten
      if (i === 2) for (let k = 0; k < 8; k++) s.zyl(7, 50, k % 2 ? 'led_gruen' : 'kupfer', bx - 70 + k * 20, y0 + S.h - 20, zm, [Math.PI / 2, 0, 0]);   // Akkus
      if (i === 3) [0, 1, 2].forEach((k) => s.torus(26, 7, ['kunststoff_schwarz', 'kunststoff_weiss', 'blau'][k], bx - 60 + k * 60, y0 + S.h - 20, zm, [Math.PI / 2, 0, 0]));   // Kabel-Rollen
    });

    ctx.dim('mass-auszug-laenge', { from: [x0, y0 + S.h + 25, S.z1], to: [x1, y0 + S.h + 25, S.z1], label: '87 cm' });
    ctx.dim('mass-auszug-hoehe', { from: [x1 + 50, H, S.z1], to: [x1 + 50, y0, S.z1], label: '13,5 cm über Platte' });
    ctx.dim('mass-auszug-weg', { from: [S.x1, y0 - 20, S.z1 + 20], to: [S.x1 + a, y0 - 20, S.z1 + 20], label: `${Math.round(a / 10)} cm Auszug` });
    ctx.hinweis('Seiten-Auszug: nach rechts herausziehen (antippen).', [xm, y0 + S.h + 60, zm], {
      masse: ['mass-auszug-laenge', 'mass-auszug-hoehe', 'mass-auszug-weg'],
      details: ['87 × 10 × 15 cm, 45 cm Auszug nach rechts.', 'Läuft hinter den Monitoren über Kabelklappe und Geräte-Stapel.', 'Manuell – kein Motor.'],
    });
    ctx.hinweis('4 Boxen: Adapter · Speicherkarten · Ersatz-Akkus · Kabel-Bibliothek.', [xm - bw, y0 + S.h, S.z1 + 10], {
      details: BOXEN.map(([n], i) => `${i + 1}: ${n}`).concat(['= Dinge, die man ab und zu braucht. Nie Benutztes bleibt hinten (Netzteile, Hubs, KVM).']),
    });
  },
};
