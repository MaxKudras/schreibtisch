// Schritt 92 (Aufgabe 98) – Bewegliches Whiteboard 80 × 140 cm auf Rollen (B20) + 5 Modul-Boxen mit Magnetkarten am Fuß (B21).
// Spezifikation: docs/schritte/92-whiteboard-mobil.md
import { teil } from './_teile.js';

const WB = { x: 1700, z: 2650, b: 800, h: 1400, rand: 25 };                // Parkplatz rechts neben dem Tisch, Tafel schaut zum Tisch (−X)
const FUSS = { b: 640, t: 560, y: 70 };                                       // Fahrgestell (entlang Z × entlang X)
const BOXEN = [['Homelab', 'blau'], ['Wissen', 'akzent_orange'], ['Projekte', 'led_gruen'], ['Lernen', 'gelb'], ['Frei', 'kunststoff_weiss']];

export default {
  titel: 'Whiteboard auf Rollen',
  kurz: 'Freistehendes Whiteboard 80 × 140 cm auf Rollen: hochkant oder quer drehbar, nach hinten neigbar, Stiftablage, Magnetrand, Schwamm – am Fuß 5 Modul-Boxen mit Magnetkarten.',
  beschreibung: [
    'Zusätzlich zum Whiteboard am Tisch: eine große Tafel (80 × 140 cm, magnetisch) auf einem Fahrgestell mit 4 feststellbaren Rollen – schiebst du dorthin, wo du gerade denkst.',
    'Die Tafel dreht sich in der Mitte: hochkant (z. B. Listen, Kanban) oder quer (Skizzen, Pläne). Neigung bis 20° nach hinten, damit man bequem schreibt.',
    'Unten an der Tafel: Stiftablage mit Stiften und Schwamm; rundum ein Magnetrand für Karten und Zettel.',
    'Am Fuß stehen 5 Modul-Boxen: Homelab, Wissen, Projekte (Kanban), Lernen, Frei. In jeder liegen Magnetkarten mit Aufgaben/Notizen – Karte rausnehmen, an die Tafel heften, fertig: zurück in die Box.',
    'Parkplatz: rechts neben dem Tisch hinter Luftbefeuchter und Laufband, die Tafel schaut zum Tisch.',
  ],
  offeneFragen: [
    'Größe 80 × 140 cm angenommen (du hattest 80 × 120 oder 140 genannt).',
    'Parkplatz rechts neben dem Tisch angenommen – oder lieber links neben dem Seitenteil?',
  ],
  parameter: {
    wb_drehung: { label: 'Whiteboard: hochkant ↔ quer', min: 0, max: 90, start: 0, schritt: 15, einheit: '°', klick: ['whiteboard-mobil'], klickWerte: [0, 90] },
    wb_neigung: { label: 'Whiteboard neigen', min: 0, max: 20, start: 8, schritt: 2, einheit: '°' },
  },
  ansicht: { parameter: { tischhoehe: 1100, wb_drehung: 0, wb_neigung: 8 } },
  kamera: { position: [-0.2, 1.6, 4.6], ziel: [1.55, 1.0, 2.6] },

  build(ctx) {
    const { THREE } = ctx;
    const dreh = ctx.param('wb_drehung') * Math.PI / 180, neig = ctx.param('wb_neigung') * Math.PI / 180;
    const t = teil(ctx, 'whiteboard-mobil', { name: `Whiteboard auf Rollen (${ctx.param('wb_drehung') >= 45 ? 'quer' : 'hochkant'})`, masse: '800 × 1400 mm Tafel, Fuß 640 × 560 mm', material: 'stahl_weiss + emaille' });
    // Fahrgestell: zwei Füße quer, Traverse, 4 Rollen, 2 Ständer
    [-1, 1].forEach((s) => {
      t.box(FUSS.t, 40, 60, 'stahl_schwarz', WB.x, FUSS.y, WB.z + s * (FUSS.b / 2 - 30));                         // Fuß (entlang X)
      [-1, 1].forEach((q) => {
        const x = WB.x + q * (FUSS.t / 2 - 30), z = WB.z + s * (FUSS.b / 2 - 30);
        t.zyl(30, 22, 'kunststoff_schwarz', x, 30, z, [0, 0, Math.PI / 2]);
        t.box(26, 20, 26, 'stahl_schwarz', x, 58, z);
        t.box(14, 6, 30, 'akzent_orange', x + 22 * q, 44, z);                                                      // Feststeller
      });
      t.box(40, 1200, 40, 'stahl_schwarz', WB.x, FUSS.y + 620, WB.z + s * (FUSS.b / 2 - 30));                     // Ständer
    });
    t.box(40, 40, FUSS.b - 60, 'stahl_schwarz', WB.x, FUSS.y, WB.z);                                               // Traverse
    t.box(30, 30, FUSS.b - 60, 'stahl_schwarz', WB.x, 300, WB.z);                                                  // Boden für die Boxen
    t.box(FUSS.t - 60, 8, FUSS.b - 100, 'birke_multiplex', WB.x, 320, WB.z);
    // 5 Modul-Boxen mit Magnetkarten auf dem Boden des Fahrgestells
    BOXEN.forEach(([name, farbe], i) => {
      const z = WB.z - (FUSS.b - 100) / 2 + 5 + i * ((FUSS.b - 100) / 5) + (FUSS.b - 100) / 10;
      t.box(180, 110, 92, 'kunststoff_schwarz', WB.x, 324 + 55, z);
      t.box(2, 30, 70, farbe, WB.x - 91, 324 + 80, z);                                                             // Farbetikett zur Tafel-Seite
      for (let k = 0; k < 4; k++) t.box(140 - k * 8, 2, 70, k % 2 ? 'papier' : farbe, WB.x - 10 + k * 12, 324 + 112 + k * 4, z, [0, 0, -0.5]);   // Magnetkarten schauen raus
    });
    // Tafel: dreht um die Mitte (Achse X), neigt nach hinten (um Z)
    const dreh0 = new THREE.Group(); dreh0.position.set(WB.x - 45, 1250, WB.z); dreh0.rotation.z = -neig; t.g.add(dreh0);
    const tafel = new THREE.Group(); tafel.rotation.x = dreh; dreh0.add(tafel);
    const tb = teil(ctx, 'whiteboard-mobil', null, tafel);
    tb.box(16, WB.h, WB.b, 'stahl_weiss', 0, 0, 0);                                                                // Tafel (Emaille, magnetisch)
    tb.box(1, WB.h - 2 * WB.rand, WB.b - 2 * WB.rand, 'kunststoff_weiss', -8.5, 0, 0);
    [-1, 1].forEach((s) => { tb.box(22, WB.rand, WB.b + 4, 'alu', 0, s * (WB.h / 2 - WB.rand / 2), 0); tb.box(22, WB.h + 4, WB.rand, 'alu', 0, 0, s * (WB.b / 2 - WB.rand / 2)); });   // Magnetrand
    // Inhalt: Kanban-Spalten + Karten + Skizze
    [-WB.b / 6, WB.b / 6].forEach((z) => tb.box(1, WB.h - 200, 3, 'kunststoff_schwarz', -9.5, -40, z));
    [['TODO', 'postit_gelb'], ['DOING', 'postit_blau'], ['DONE', 'led_gruen']].forEach(([, m], c) => {
      for (let k = 0; k < 4 - c; k++) tb.box(2, 90, 160, m, -10, WB.h / 2 - 190 - k * 130, (c - 1) * WB.b / 3);
    });
    tb.box(2, 40, 40, 'rot', -10, -WB.h / 2 + 260, -WB.b / 3 + 30);                                               // Magnete
    tb.box(2, 40, 40, 'blau', -10, -WB.h / 2 + 260, 0);
    // Stiftablage + Stifte + Schwamm (unten an der Tafel, dreht mit)
    tb.box(70, 12, WB.b - 100, 'alu', -40, -WB.h / 2 - 6, 0);
    tb.box(14, 18, WB.b - 100, 'alu', -72, -WB.h / 2 + 3, 0);
    ['kunststoff_schwarz', 'rot', 'blau', 'led_gruen'].forEach((m, k) => tb.zyl(8, 130, m, -40, -WB.h / 2 + 8, -200 + k * 60, [Math.PI / 2, 0, 0]));
    tb.box(50, 30, 110, 'filz_dunkel', -40, -WB.h / 2 + 15, 230);
    tb.box(52, 10, 112, 'akzent_orange', -40, -WB.h / 2 + 35, 230);
    // Drehachse (Klemmknauf links/rechts am Ständer)
    [-1, 1].forEach((s) => t.zyl(28, 30, 'kunststoff_schwarz', WB.x, 1250, WB.z + s * (FUSS.b / 2 - 5), [Math.PI / 2, 0, 0]));

    ctx.dim('mass-wb-breite', { from: [WB.x - 80, 1250 + WB.h / 2 + 60, WB.z - WB.b / 2], to: [WB.x - 80, 1250 + WB.h / 2 + 60, WB.z + WB.b / 2], label: '80 cm' });
    ctx.dim('mass-wb-hoehe', { from: [WB.x - 80, 1250 - WB.h / 2, WB.z + WB.b / 2 + 60], to: [WB.x - 80, 1250 + WB.h / 2, WB.z + WB.b / 2 + 60], label: '140 cm' });
    ctx.hinweis('Whiteboard auf Rollen (antippen: hochkant ↔ quer).', [WB.x - 120, 1250, WB.z], {
      masse: ['mass-wb-breite', 'mass-wb-hoehe'],
      details: ['80 × 140 cm, magnetisch, Magnetrand rundum.', 'Drehbar hochkant/quer, bis 20° nach hinten neigbar (Regler).', 'Stiftablage mit 4 Stiften + Schwamm, 4 feststellbare Rollen.'],
    });
    ctx.hinweis('5 Modul-Boxen mit Magnetkarten am Fuß.', [WB.x - 150, 480, WB.z], {
      details: BOXEN.map(([n], i) => `${i + 1}: ${n}`).concat(['Karte raus → an die Tafel heften → erledigt zurück in die Box.']),
    });
  },
};
