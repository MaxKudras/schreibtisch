// Schritt 25 (Aufgabe 19) – Ordnungsplan: farbige Etiketten + Markierungen, wo was hinkommt; PLA-Trockenbox.
// Spezifikation: docs/schritte/25-ordnungsplan.md
import { SICHTBAR } from './04-platte-zarge.js';
import { FRONTEN } from './20-schraenke.js';

const FARBE = { schreiben: 'gold', kunst: 'ton', it: 'led_rgb', basteln: 'silber', pla: 'pflanze' };
const BOX = { x0: -590, x1: -230, y1: 250, z0: 1010, z1: 1390 };

export default {
  titel: 'Ordnungsplan: was wohin kommt',
  kurz: 'Jeder Stauraum hat eine Aufgabe – farbige Etiketten zeigen, was wohin kommt; PLA in eine Trockenbox hinter dem Drucker.',
  beschreibung: [
    'Regel: oft gebraucht = oben in den Klappfächern (direkt an der Hand), selten = in den Schubladen unten.',
    'Farben: gold = Schreiben, ton = Kunst, blau = IT, silber = Basteln, grün = 3D-Druck/PLA.',
    'Schrank links = Schreiben + Kunst, Schrank rechts = IT, Keil-Auszüge = Basteln/3D-Zubehör/Kunst.',
    'Neu: PLA-Trockenbox hinter dem Drucker (Drucker rausziehen → Box erreichbar).',
    'Jede Markierung antippen zeigt den Inhalt.',
  ],
  offeneFragen: ['Der ganze Plan ist ein Vorschlag – was soll woanders hin?', 'PLA-Trockenbox neu angenommen (Rollen passen in keine Schublade).'],
  ansicht: { parameter: { tischhoehe: 1100, schubladen: 0, auszuege: 0, drucker: 0, faecher: 90 } },
  kamera: { position: [0.1, 1.55, 3.6], ziel: [-0.15, 0.55, 1.7] },

  build(ctx) {
    const { THREE } = ctx;
    const H = ctx.param('tischhoehe');
    const s = ctx.param('schubladen'), a = ctx.param('auszuege'), d = ctx.param('drucker');
    const et = ctx.group('ordnungs-etiketten', { name: 'Etiketten (Ordnungsplan)', material: 'diverse' });
    const tag = (kat, x, y, z, seitlich = false) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(seitlich ? 2 : 50, 15, seitlich ? 50 : 2), ctx.mat(FARBE[kat]));
      m.position.set(x, y, z); m.userData.partId = 'ordnungs-etiketten'; et.add(m);
    };
    const links = ['schreiben', 'schreiben', 'kunst', 'kunst'], rechts = ['it', 'it', 'it', 'basteln'];
    FRONTEN.forEach(([, y1], i) => {
      const off = s * (i === 0 ? 1 : 0.6 + 0.1 * i);
      tag(links[i], -775, y1 - 50, 1801 + off);
      tag(rechts[i], 604, y1 - 50, 1801 + off);
    });
    tag('basteln', -42, 590, 1791 + a); tag('pla', 288, 590, 1791 + a); tag('kunst', -409 + a, 590, 2050, true);

    // PLA-Trockenbox hinter dem Drucker
    const box = ctx.group('pla-trockenbox', { name: 'PLA-Trockenbox (4 Rollen)', masse: `${BOX.x1 - BOX.x0} × ${BOX.y1} × ${BOX.z1 - BOX.z0}`, material: 'glas' });
    const k = new THREE.Mesh(new THREE.BoxGeometry(BOX.x1 - BOX.x0, BOX.y1, BOX.z1 - BOX.z0), ctx.mat('glas'));
    k.position.set((BOX.x0 + BOX.x1) / 2, BOX.y1 / 2, (BOX.z0 + BOX.z1) / 2); k.userData.partId = 'pla-trockenbox'; box.add(k);
    ['pflanze', 'led_rgb', 'kunststoff_weiss', 'ton'].forEach((mat, i) => {
      const r = new THREE.Mesh(new THREE.CylinderGeometry(100, 100, 70, 28), ctx.mat(mat));
      r.rotation.z = Math.PI / 2; r.position.set(BOX.x0 + 45 + i * 90, 120, (BOX.z0 + BOX.z1) / 2);
      r.userData.partId = 'pla-trockenbox'; box.add(r);
    });
    tag('pla', (BOX.x0 + BOX.x1) / 2, BOX.y1 - 30, BOX.z1 + 1);

    const yF = H - SICHTBAR / 2;
    const P = (text, p, details) => ctx.hinweis(text, p, { details });
    P('Klappfach 1: Notizblöcke, Post-its.', [-130, yF, 1830], ['Oft gebraucht → oben, direkt an der Hand.']);
    P('Klappfach 2: Stifte, Textmarker.', [390, yF, 1830], ['Oft gebraucht.']);
    P('Klappfach 3: USB-Sticks, SD-Karten.', [860, yF, 1830], ['Oft gebraucht (IT).']);
    P('Klappfach 4 (Seitenteil): Skizzenstifte, Fineliner.', [-700, yF, 2830], ['Kunst, oft gebraucht.']);
    P('Schrank links: Schreiben (selten) + Kunst.', [-775, 400, 1830 + s], ['1 (Custom): Stifte-Vorrat (Kugelschreiber, Bleistifte, Marker), Ersatzminen, langes Lineal, Zirkel, Locher', '2: Papier-/Notizblock-Vorrat', '3: Farben, Paletten', '4: Skizzenblöcke, kleine Leinwände']);
    P('Schrank rechts: IT-Teile.', [604, 400, 1830 + s], ['1 (Custom): RAM, M.2-SSDs, USB-Sticks Vorrat', '2: Festplatten', '3: Kabel, Adapter, Netzteile', '4: Elektronik, Lötzubehör']);
    P('Keil-Auszüge: Basteln + 3D-Zubehör.', [120, 560, 1810 + a], ['Links: Kleber, Cutter, Klebeband (direkt an der Werkfläche)', 'Rechts: Spachtel, Düsen, Zange für den Drucker']);
    P('Keil-Auszug Seitenteil: Pinsel, flache Kunstsachen.', [-390 + a, 560, 2050], ['Schablonen, Papier, Pinsel.']);
    P('PLA-Trockenbox hinter dem Drucker.', [(BOX.x0 + BOX.x1) / 2, BOX.y1, BOX.z1], ['Bis 4 Rollen trocken gelagert.', 'Erreichbar, wenn der Drucker rausgezogen ist (Regler „Drucker rausziehen“).', d > 300 ? 'Drucker ist gerade raus.' : 'Drucker steht gerade davor.']);
  },
};
