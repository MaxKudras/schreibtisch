// Schritt 78 (Aufgabe 82) – Kontrollzentrum 2.0: kompaktes, schräges Pult (26 × 19 cm) links neben der Tastatur –
// motorisierte Fader, Endlos-Drehregler mit LED-Ring, LCD-Tasten, Display, Joystick, Kipp-Schalter mit Schutzkappe, Not-Aus.
// Spezifikation: docs/schritte/78-kontrollzentrum-2.md
import { teil } from './_teile.js';
import { lcdTaste } from './_tasten.js';

export const PULT2 = { xm: -380, zv: 1760, b: 260, t: 190, kipp: 15, h: 22 };
const FADER = [['Licht', 'licht', [0, 1, 2, 3, 4], 4], ['Monitor', 'monitorlicht', [0, 50, 100], 100], ['Ambiente', 'ambiente', [0, 1, 2, 3, 4], 4],
  ['Künstler', 'kuenstlerlicht', [0, 50, 100], 100], ['Kamera', 'kameralicht', [0, 50, 100], 100], ['Mikro', 'mikrofon', [0, 100], 100], ['Musik', null], ['Master', null]];
const ENCODER = ['Höhe fein', 'Monitor-Hell.', 'Farbtemp.', 'Lüfter', 'Drucker-Temp.', 'Volume PC', 'Volume Meeting', 'Scroll/Zoom'];
const TASTEN = [['Gaming', '#7b5cff'], ['Arbeit', '#3a8dde'], ['Meeting', '#2fb36b'], ['Kunst', '#e8a33d'], ['Homelab', '#22b8cf'], ['Druck', '#e06c3d'],
  ['Musik', '#d94fa0'], ['Fokus', '#5a6170'], ['PC 1', '#3a8dde'], ['PC 2', '#7b5cff'], ['Server', '#22b8cf'], ['Szene+', '#f2b632']];

export default {
  titel: 'Kontrollzentrum 2.0 (kompakt, neben der Tastatur)',
  kurz: 'Neues Pult, nur 26 × 19 cm, schräg, links direkt neben der Tastatur: 8 Motor-Fader, 8 Drehregler, 12 LCD-Tasten, Display, Joystick, 3 Schutzkappen-Schalter, Not-Aus, 3 Höhen-Tasten.',
  beschreibung: [
    'Viel dichter gepackt als vorher (56 × 16 cm → 26 × 19 cm) und 15° zu dir geneigt – alles mit der linken Hand, ohne hinzuschauen (Fader fühlbar, Rasterung).',
    'Vorne 8 motorisierte Fader (fahren selbst, wenn eine Szene wechselt): Licht, Monitorlicht, Ambiente, Künstlerlicht, Kameralicht, Mikro, Musik, Master – antippen schaltet um.',
    'Mitte 8 Endlos-Drehregler mit LED-Ring (Höhe fein, Helligkeit, Farbtemperatur, Lüfter, Drucker-Temperatur, Lautstärken, Zoom).',
    'Hinten links 12 LCD-Tasten (Szenen + KVM-Rechner), Mitte OLED-Display (Status), 3 Kipp-Schalter mit roter Schutzkappe (Homelab, Drucker, Alles aus), Joystick für die Kamera unten, 2 große Drehknöpfe.',
    'Rechts: Not-Aus für den Tischmotor + 3 Höhen-Tasten (Sitzen / Stehen / Max).',
    'Vom Seitenteil weg: dort ist jetzt wieder Platz (z. B. Getränke, Ablage).',
  ],
  offeneFragen: ['Lage links neben der Tastatur angenommen (verdeckt nichts, linke Hand). Lieber rechts neben der Maus?', 'Belegung der Fader/Regler/Tasten angenommen – frei programmierbar (z. B. Home Assistant + Bitfocus Companion).'],
  ansicht: { parameter: { tischhoehe: 1100 } },
  kamera: { position: [-0.28, 1.42, 2.12], ziel: [-0.38, 1.12, 1.67] },

  build(ctx) {
    const { THREE } = ctx;
    const H = ctx.param('tischhoehe');
    const P = PULT2, k = THREE.MathUtils.degToRad(P.kipp), hinten = P.t * Math.sin(k);
    ctx.replace('kontrollzentrum', () => {
      const t = teil(ctx, 'kontrollzentrum', { name: 'Kontrollzentrum 2.0 (Pult)', masse: `${P.b} × ${P.t} mm, 15° geneigt`, material: 'alu eloxiert + walnuss' });
      // Gehäuse: Keil (Seitenwangen Walnuss, Boden, Rückwand)
      [-1, 1].forEach((s) => t.box(10, hinten + P.h + 3, P.t, 'walnuss', P.xm + s * (P.b / 2 - 5), H + (hinten + P.h + 3) / 2, P.zv - P.t / 2));
      t.box(P.b - 20, 8, P.t, 'lack_schwarz', P.xm, H + 4, P.zv - P.t / 2);
      t.box(P.b - 20, hinten + P.h, 8, 'lack_schwarz', P.xm, H + (hinten + P.h) / 2, P.zv - P.t + 4);
      // geneigte Oberseite: Gruppe, lokal x = rechts, z = nach hinten negativ, y = aus der Fläche
      const top = new THREE.Group(); top.position.set(P.xm, H + P.h, P.zv); top.rotation.x = k; t.g.add(top);
      const o = teil(ctx, 'kontrollzentrum', null, top);
      o.box(P.b - 20, 3, P.t, 'alu_dunkel', 0, -1.5, -P.t / 2);
      // Fader
      FADER.forEach(([label, regler, w, max], i) => {
        const x = -117 + i * 28;
        o.box(4, 1, 48, 'kunststoff_schwarz', x, 0.3, -36);
        const v = regler ? ctx.param(regler) / max : 0.6 - i * 0.05;
        const kappe = o.box(15, 9, 10, i === 7 ? 'rot' : 'kunststoff_weiss', x, 5, -14 - 44 * (1 - Math.min(1, Math.max(0, v))));
        if (regler) kappe.userData.aktion = { label: `Fader ${label}`, umschalten: regler, werte: w };
        o.box(18, 0.5, 6, 'led_warm', x, 0.4, -62);
      });
      // Drehregler mit LED-Ring
      ENCODER.forEach((n, i) => {
        const x = -117 + i * 28;
        o.torus(10.5, 1.8, i % 2 ? 'led_rgb' : 'led_gaming', x, 0.6, -82, [Math.PI / 2, 0, 0]);
        o.zyl(7.5, 12, 'alu', x, 6, -82, null, 8, 18);
        o.box(1.5, 1, 5, 'kunststoff_weiss', x, 12.2, -86);
      });
      // LCD-Tasten 4 × 3
      TASTEN.forEach(([n, f], i) => {
        const x = -112 + (i % 4) * 20, z = -116 - Math.floor(i / 4) * 21;
        o.box(17, 6, 17, 'kunststoff_schwarz', x, 3, z);
        const p = new THREE.Mesh(new THREE.PlaneGeometry(15, 15), lcdTaste(n, f)); p.rotation.x = -Math.PI / 2; p.position.set(x, 6.2, z); p.userData.partId = 'kontrollzentrum'; top.add(p);
      });
      // OLED-Display
      o.box(74, 4, 32, 'kunststoff_schwarz', -8, 2, -126);
      o.box(68, 0.6, 26, 'bildschirm_aus', -8, 4.3, -126);
      for (let r = 0; r < 4; r++) o.box(20 + (r * 13) % 40, 0.4, 2.5, r === 0 ? 'led_gruen' : 'led_blau', -36 + (20 + (r * 13) % 40) / 2, 4.7, -117 - r * 6);
      // Kipp-Schalter mit Schutzkappe
      [['Homelab', -36], ['Drucker', -10], ['Alles aus', 16]].forEach(([n, x], i) => {
        o.zyl(5, 3, 'alu', x, 1.5, -168);
        o.zyl(1.6, 12, 'alu', x, 7, -168, [0.4, 0, 0]);
        o.box(13, 2, 22, 'rot_transparent', x, 15, -172, [-0.9, 0, 0]);
        o.box(3, 1, 3, i === 2 ? 'led_orange' : 'led_gruen', x, 0.6, -156);
      });
      // Joystick (Kamera unten schwenken)
      o.zyl(17, 6, 'kunststoff_schwarz', 55, 3, -142, null, 19, 24);
      o.zyl(3.5, 30, 'alu', 55, 20, -142);
      o.kugel(8, 'rot', 55, 37, -142);
      // 2 große Drehknöpfe
      [-122, -164].forEach((z, i) => { o.zyl(15, 16, 'alu_dunkel', 100, 8, z, null, 16, 32); o.box(2, 1, 9, 'kunststoff_weiss', 100, 16.5, z - 7); o.torus(17, 1.5, i ? 'led_blau' : 'led_warm', 100, 0.8, z, [Math.PI / 2, 0, 0]); });
      // Not-Aus + Höhen-Tasten (echte Aktionen)
      o.zyl(16, 6, 'gelb', 112, 3, -30, null, 18, 24);
      const pilz = o.zyl(12, 12, 'rot', 112, 12, -30, null, 13, 24); pilz.userData.aktion = { label: 'Not-Aus: Tischmotor gestoppt', setze: {} };
      [['Sitzen', 750, -62, 'led_gruen'], ['Stehen', 1100, -80, 'led_blau'], ['Max', 2000, -98, 'led_orange']].forEach(([n, wert, z, mat]) => {
        o.zyl(6, 4, 'kunststoff_schwarz', 112, 2, z);
        const kn = o.zyl(5, 3, mat, 112, 5, z); kn.userData.aktion = { label: `Tisch: ${n}`, setze: { tischhoehe: wert } };
      });
      return t.g;
    });
    // freie Fläche (Hinweis aus Schritt 74) wird kleiner: rechts davon steht jetzt das Pult
    if (ctx.has('freie-flaeche')) ctx.replace('freie-flaeche', () => ctx.box('freie-flaeche', { size: [400, 1, 330], from: [-940, H + 1, 1430], material: 'hilfsobjekt', name: 'Freie Fläche (40 × 33 cm)', meta: { hilfsobjekt: true } }));
    ctx.dim('mass-pult2-breite', { from: [P.xm - P.b / 2, H + 80, P.zv + 15], to: [P.xm + P.b / 2, H + 80, P.zv + 15], label: `${P.b} mm` });
    ctx.dim('mass-pult2-tiefe', { from: [P.xm - P.b / 2 - 15, H + 80, P.zv - P.t], to: [P.xm - P.b / 2 - 15, H + 80, P.zv], label: `${P.t} mm` });
    ctx.hinweis('Kontrollzentrum 2.0: kompakt, links neben der Tastatur.', [P.xm, H + 110, P.zv - 90], {
      masse: ['mass-pult2-breite', 'mass-pult2-tiefe'],
      details: ['8 Motor-Fader: ' + FADER.map((f) => f[0]).join(', ') + ' (antippen = umschalten).', '8 Drehregler: ' + ENCODER.join(', ') + '.', '12 LCD-Tasten: ' + TASTEN.map((f) => f[0]).join(', ') + '.', 'OLED-Status, Joystick (Kamera unten), 2 große Knöpfe, 3 Schutzkappen-Schalter (Homelab, Drucker, Alles aus).', 'Not-Aus + Höhen-Tasten Sitzen/Stehen/Max – antippen fährt den Tisch.'],
    });
  },
};
