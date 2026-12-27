// Schritt 94 (Aufgabe 100) – Mehr Beinfreiheit (Test): PC in den rechten Schrank (A), USV flach hinten unter den Hauptorganisierer (B).
// Spezifikation: docs/schritte/94-beinfreiheit.md
import { teil } from './_teile.js';

// Fach links im rechten Schrank: innen X 468…748; hinten steht die Tischsäule (Z 1275…1389) → nutzbar Z 1395…1782, Y 48…455 (unter Schublade 1)
const PC = { x0: 493, x1: 723, z0: 1397, z1: 1777, y0: 48, y1: 448 };   // kompakter Micro-ATX-Tower 23 × 40 × 38 cm
const TUER = { x0: 455, x1: 753, y0: 42, y1: 455, z: 1800 };
const USV = { x0: -200, x1: 230, y0: 377, y1: 462, z0: 1215, z1: 1445 };   // flach, hängt unter dem Hauptorganisierer (Unterkante 468)

export default {
  titel: 'Mehr Beinfreiheit (Test)',
  kurz: 'Test: Der PC wandert stehend in den rechten Schrank (statt 3 Schubladen eine Lüftungstür), die USV liegt flach hinten unter dem Hauptorganisierer – der Boden im Beinraum wird frei.',
  beschreibung: [
    'A) PC in den rechten Schrank: Im linken Fach des rechten Schranks steht hinten die rechte Tischsäule – vor ihr bleiben 38 cm Tiefe, 28 cm Breite, 41 cm Höhe. Ein Midi-Tower (45 cm tief) passt nicht; ein kompakter Micro-ATX-Tower (23 × 40 × 38 cm, z. B. Größe Cooler Master Q300L) passt. Dafür fallen die Schubladen 2–4 weg, Schublade 1 bleibt.',
    'Vor dem PC: eine Tür mit Lüftungsschlitzen (antippen zum Öffnen). Frische Luft kommt vorne durch die Schlitze, die warme Luft geht hinten neben der Tischsäule nach oben weg.',
    'Kabel: Strom + Monitorkabel durch ein Loch in der linken Schrankwand direkt zum Hauptorganisierer (ca. 25 cm).',
    'B) USV flach hinten: Statt der stehenden Tower-USV auf dem Boden eine flache USV (43 × 8,5 × 23 cm), die unter dem Hauptorganisierer an zwei Winkeln hängt – ganz hinten, über dem Subwoofer.',
    'Ergebnis: Hinten im Beinraum steht auf dem Boden nur noch der Subwoofer; links bleibt der 3D-Drucker (C – nur erklärt, nicht gebaut).',
    'Regler „PC-Ort“: 0 = alter Platz auf dem Boden, 1 = Test im Schrank – zum Vergleichen.',
  ],
  offeneFragen: [
    'Testweise gebaut: Die 3 unteren Schubladen rechts fallen weg. Brauchst du deren Platz woanders?',
    'Dafür ist ein kleineres Gehäuse nötig (Micro-ATX, max. 28 × 40 × 38 cm) – Grafikkarte bis ca. 30 cm Länge. Ok, oder lieber der alte Platz mit Midi-Tower (Regler PC-Ort = 0)?',
    'Flache USV 43 × 8,5 × 23 cm (Slim-USV ca. 1000 VA) angenommen – reicht die Leistung?',
  ],
  parameter: {
    pc_ort: { label: 'PC-Ort (0 Boden, 1 Schrank – Test)', min: 0, max: 1, start: 1, schritt: 1, einheit: '' },
    pc_tuer: { label: 'PC-Tür öffnen', min: 0, max: 1, start: 0, schritt: 1, einheit: '', klick: ['pc-tuer'], klickWerte: [0, 1] },
  },
  ansicht: { parameter: { tischhoehe: 1100, pc_ort: 1, pc_tuer: 1, laufband: 0 } },
  kamera: { position: [0.88, 0.8, 2.5], ziel: [0.45, 0.3, 1.55] },

  build(ctx) {
    const imSchrank = ctx.param('pc_ort') >= 1;

    // --- B) USV: flach unter dem Hauptorganisierer
    ctx.replace('usv', () => {
      const u = teil(ctx, 'usv', { name: 'USV flach (Slim, ca. 1000 VA)', masse: '430 × 85 × 230 mm', material: 'kunststoff_schwarz' });
      const xm = (USV.x0 + USV.x1) / 2, zm = (USV.z0 + USV.z1) / 2, b = USV.x1 - USV.x0, d = USV.z1 - USV.z0, h = USV.y1 - USV.y0;
      u.box(b, h, d, 'kunststoff_schwarz', xm, USV.y0 + h / 2, zm);
      u.box(b - 20, h - 20, 1, 'stahl_schwarz', xm, USV.y0 + h / 2, USV.z1 + 0.5);
      u.box(60, 26, 1, 'bildschirm_an', xm - 120, USV.y0 + h / 2, USV.z1 + 1.1);
      u.zyl(7, 2, 'led_gruen', xm - 60, USV.y0 + h / 2, USV.z1 + 1, [Math.PI / 2, 0, 0]);
      ctx.glow(u.g, [xm - 60, USV.y0 + h / 2, USV.z1 + 6], 40, 0x2bff6a, 0.35);
      [USV.x0 + 30, USV.x1 - 30].forEach((x) => {                       // 2 Winkel am Hauptorganisierer
        u.box(30, 6, d + 10, 'stahl_schwarz', x, USV.y0 - 3, zm);
        u.box(30, 468 - USV.y0 + 6, 4, 'stahl_schwarz', x, (USV.y0 - 6 + 468) / 2, USV.z1 + 7);
        u.box(30, 468 - USV.y0 + 6, 4, 'stahl_schwarz', x, (USV.y0 - 6 + 468) / 2, USV.z0 - 7);
      });
      u.kabel([USV.x0 + 40, USV.y0 + 40, USV.z0], [USV.x0 + 40, 60, 1020], 4);   // Wand → USV
      u.kabel([USV.x1 - 40, USV.y1, USV.z0 + 30], [USV.x1 - 40, 480, 1290], 4);  // USV → Steckdosenleiste
      return u.g;
    });
    ctx.removeDim('mass-usv'); ctx.removeDim('mass-usv-h');
    ctx.dim('mass-usv-flach', { from: [USV.x0, USV.y0 - 25, USV.z1 + 10], to: [USV.x1, USV.y0 - 25, USV.z1 + 10], label: '43 cm' });
    ctx.hinweis('B) USV jetzt flach hinten unter dem Hauptorganisierer.', [(USV.x0 + USV.x1) / 2, USV.y0 - 40, USV.z1], {
      masse: ['mass-usv-flach'],
      details: ['43 × 8,5 × 23 cm, hängt an 2 Winkeln (Unterkante 37,7 cm).', 'Boden darunter frei – nur noch der Subwoofer steht hinten.', 'Vorher: Tower-USV 15 × 23 × 27 cm auf dem Boden.'],
    });

    if (!imSchrank) return;

    // --- A) PC in den rechten Schrank: kompaktes Micro-ATX-Gehäuse (Midi-Tower 45 cm tief passt nicht – Tischsäule steht hinten im Fach)
    ctx.replace('pc', () => {
      const p = teil(ctx, 'pc', { name: 'PC (kompakter Micro-ATX-Tower, im Schrank)', masse: '230 × 400 × 380 mm', material: 'stahl_schwarz + glas' });
      const xm = (PC.x0 + PC.x1) / 2, zm = (PC.z0 + PC.z1) / 2, b = PC.x1 - PC.x0, d = PC.z1 - PC.z0, y0 = PC.y0 + 8, y1 = PC.y1, h = y1 - y0, ym = (y0 + y1) / 2;
      [[PC.x0 + 25, PC.z0 + 35], [PC.x1 - 25, PC.z0 + 35], [PC.x0 + 25, PC.z1 - 35], [PC.x1 - 25, PC.z1 - 35]].forEach(([x, z]) => p.zyl(12, 8, 'gummi', x, PC.y0 + 4, z));
      p.box(b, 6, d, 'stahl_schwarz', xm, y0 + 3, zm);
      p.box(b, 6, d, 'stahl_schwarz', xm, y1 - 3, zm);
      p.box(4, h, d, 'stahl_schwarz', PC.x1 - 2, ym, zm);                        // rechte Seite
      p.box(b, h, 4, 'stahl_schwarz', xm, ym, PC.z0 + 2);                        // Rückseite
      p.box(b, h, 14, 'kunststoff_schwarz', xm, ym, PC.z1 - 7);                  // Front
      p.box(b - 30, h - 60, 1, 'filz_dunkel', xm, ym - 10, PC.z1 + 0.5);         // Front-Mesh
      p.box(4, h - 12, d - 12, 'glas', PC.x0 + 2, ym, zm);                       // Glasseite
      p.zyl(7, 3, 'alu', xm - 50, y1 - 20, PC.z1 + 1.5, [Math.PI / 2, 0, 0]);    // Ein-Knopf
      [-60, 60].forEach((dy) => p.torus(48, 4, 'led_rgb', xm, ym + 20 + dy, PC.z1 - 20));   // 2 RGB-Lüfter
      p.box(4, 250, 220, 'stahl_schwarz', PC.x1 - 12, y0 + 220, zm - 30);        // Mainboard
      p.box(50, 55, 55, 'alu', PC.x1 - 45, y0 + 270, zm - 30);                   // CPU-Kühler
      p.box(120, 50, 240, 'kunststoff_schwarz', PC.x1 - 70, y0 + 150, zm - 10);  // Grafikkarte
      p.box(110, 4, 220, 'led_rgb', PC.x1 - 70, y0 + 123, zm - 10);
      p.box(b - 12, 80, 140, 'stahl_schwarz', xm, y0 + 44, PC.z0 + 80);          // Netzteil
      return p.g;
    });
    ['mass-pc-hoehe', 'mass-pc-luft', 'mass-pc-breite', 'mass-pc-tiefe'].forEach((d) => ctx.removeDim(d));
    ['schublade-r2', 'schublade-r3', 'schublade-r4'].forEach((id) => ctx.remove(id));
    if (ctx.has('ordnungs-etiketten')) ctx.update('ordnungs-etiketten', (o) => o.children.forEach((m) => { if (Math.abs(m.position.x - 604) < 1 && m.position.y < 455) m.visible = false; }));   // Etiketten der weggefallenen Schubladen
    // neue Kabel: PC-Rückseite → Loch in der linken Schrankwand → Hauptorganisierer
    const kb = teil(ctx, 'pc-kabel', { name: 'PC-Kabel (Schrank → Organisierer)', material: 'kunststoff_schwarz' });
    kb.kabel([PC.x0 + 30, PC.y0 + 60, PC.z0], [480, PC.y0 + 60, 1250], 4);       // hinter dem PC an der Säule vorbei
    kb.kabel([480, PC.y0 + 60, 1250], [480, 420, 1250], 4);
    kb.kabel([480, 420, 1250], [380, 480, 1290], 4);                             // durch die Tülle zur Steckdosenleiste
    kb.kabel([PC.x0 + 60, PC.y0 + 200, PC.z0], [490, PC.y0 + 200, 1230], 3.5);    // Monitorkabel
    kb.kabel([490, PC.y0 + 200, 1230], [490, 400, 1230], 3.5);
    kb.kabel([490, 400, 1230], [-380, 470, 1180], 3.5);
    kb.zyl(16, 22, 'gummi', 459, 410, 1240, [0, 0, Math.PI / 2]);           // Kabeltülle in der linken Schrankwand

    // Lüftungstür vor dem PC (Scharnier links)
    const offen = ctx.param('pc_tuer') >= 1;
    const t = teil(ctx, 'pc-tuer', { name: 'PC-Tür mit Lüftungsschlitzen', masse: `${TUER.x1 - TUER.x0} × ${TUER.y1 - TUER.y0} × 18 mm`, material: 'lack_schwarz' });
    const dreh = new ctx.THREE.Group(); dreh.position.set(TUER.x0, 0, TUER.z); dreh.rotation.y = offen ? -1.75 : 0; t.g.add(dreh);
    const tt = teil(ctx, 'pc-tuer', null, dreh);
    const b = TUER.x1 - TUER.x0, h = TUER.y1 - TUER.y0;
    tt.box(b - 3, h - 3, 18, 'lack_schwarz', b / 2, TUER.y0 + h / 2, -9);
    for (let i = 0; i < 12; i++) tt.box(b - 90, 6, 2, 'kunststoff_schwarz', b / 2, TUER.y0 + 90 + i * 26, 1);   // Lüftungsschlitze
    tt.box(10, 120, 14, 'alu', b - 25, TUER.y0 + h - 110, 9);
    tt.box(70, 22, 1, 'led_rgb', b / 2, TUER.y0 + 50, 1);                   // Ein-Knopf-Leiste (PC-Taster durchgeführt)

    ctx.dim('mass-pc-fach', { from: [468, 530, 1810], to: [748, 530, 1810], label: '28 cm innen' });
    ctx.dim('mass-pc-fach-h', { from: [440, 48, 1810], to: [440, 455, 1810], label: '41 cm' });
    ctx.dim('mass-pc-fach-t', { from: [760, 300, 1389], to: [760, 300, 1782], label: '38 cm vor der Säule' });
    ctx.hinweis('A) PC steht jetzt im rechten Schrank (Test).', [(PC.x0 + PC.x1) / 2, 300, 1800], {
      masse: ['mass-pc-fach', 'mass-pc-fach-h', 'mass-pc-fach-t'],
      details: ['PC X 493…723, Z 1397…1777, steht auf dem Schrankboden vor der Tischsäule.', 'Kompakter Micro-ATX-Tower 23 × 40 × 38 cm (Midi-Tower passt nicht).', 'Schubladen 2–4 entfallen, Schublade 1 bleibt.', 'Lüftungstür vorne, Kabel durch die linke Schrankwand zum Organisierer.', 'Regler „PC-Ort“ 0 zeigt den alten Platz.'],
    });
    ctx.hinweis('Beinraum hinten rechts jetzt frei (vorher PC + USV).', [200, 120, 1450], {
      details: ['Frei: X 30…440 am Boden (ca. 41 cm breit).', 'C) 3D-Drucker links bleibt – siehe Erklärung im Bericht.'],
    });
  },
};
