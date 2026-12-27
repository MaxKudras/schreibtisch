// Schritt 81 (Aufgabe 85) – Ergonomischer Stuhl: gepolstert, Synchronmechanik, Forward Tilt, Nacken-/Rückenkissen,
// Armlehnen → Sitzerweiterung, ausziehbare Beinauflage. Alles per Regler/Antippen ein- und ausschaltbar.
// Spezifikation: docs/schritte/81-stuhl.md
import { teil } from './_teile.js';

// Stuhl steht frei vor dem Hauptteil. Sitz-Mitte X 0, Z 2200 (Vorderkante Sitz ≈ 1960, Tischkante 1800).
export const STUHL = { x: 0, z: 2200, sitzB: 500, sitzT: 480, polster: 80, lehneH: 640, lehneB: 470, fussR: 340 };
const GRAD = Math.PI / 180;

export default {
  titel: 'Ergonomischer Stuhl',
  kurz: 'Gepolsterter Bürostuhl mit Synchronmechanik, Forward Tilt, Nacken- und Rückenkissen, Armlehnen als Sitzerweiterung und ausziehbarer Beinauflage.',
  beschreibung: [
    'Synchronmechanik: Lehne neigt bis 25° nach hinten, der Sitz geht im Verhältnis 1 : 3 mit (Becken bleibt stabil, Füße bleiben am Boden).',
    'Forward Tilt: Sitz kippt bis 8° nach vorne – zum konzentrierten Arbeiten/Zeichnen nah am Tisch (offenes Becken, gerader Rücken).',
    'Rückenkissen (Lordosenstütze) und Nackenkissen: einzeln an/aus (Antippen oder Regler).',
    'Armlehnen: normal ODER Polster klappen nach außen auf Sitzhöhe → Sitzfläche wird breiter (Schneidersitz, seitlich sitzen).',
    'Beinauflage: fährt bis 45 cm aus dem Sitz nach vorne (Teleskop-Schienen), Polster knapp unter Sitzhöhe – zum Zurücklehnen und Entspannen.',
    'Alles gepolstert (dunkler Stoff, Kissen in Petrol-Samt). Sitzhöhe per Gaslift 42–56 cm.',
  ],
  offeneFragen: [
    'Maße eines typischen Ergo-Stuhls angenommen (Sitz 50 × 48 cm, Lehne 64 cm, Kopfstütze).',
    'Farbe/Bezug offen: Stoff dunkelgrau + Petrol-Samt angenommen (Leder? Mesh-Lehne für Sommer?).',
    'Beinauflage voll ausgefahren (45 cm) reicht unter den Tisch – im Beinraum (≈ 43 cm breit) nur mit etwas zurückgerolltem Stuhl nutzen.',
    'Synchron-Verhältnis 1 : 3 angenommen (übliche Werte 1 : 2 bis 1 : 3).',
  ],
  parameter: {
    stuhl_sitzhoehe: { label: 'Stuhl: Sitzhöhe', min: 420, max: 560, start: 480, schritt: 10, einheit: 'cm' },
    stuhl_lehne: { label: 'Stuhl: Lehne zurück (Synchron)', min: 0, max: 25, start: 0, schritt: 1, einheit: '°', klick: ['stuhl'], klickWerte: [0, 25] },
    stuhl_vorneigung: { label: 'Stuhl: Forward Tilt', min: 0, max: 8, start: 0, schritt: 1, einheit: '°' },
    stuhl_armlehnen: { label: 'Stuhl: Armlehnen → Sitzerweiterung', min: 0, max: 1, start: 0, schritt: 1, einheit: '' },
    stuhl_bein: { label: 'Stuhl: Beinauflage ausfahren', min: 0, max: 450, start: 0, schritt: 10, einheit: 'mm' },
    stuhl_nacken: { label: 'Stuhl: Nackenkissen', min: 0, max: 1, start: 1, schritt: 1, einheit: '' },
    stuhl_ruecken: { label: 'Stuhl: Rückenkissen', min: 0, max: 1, start: 1, schritt: 1, einheit: '' },
  },
  ansicht: { parameter: { tischhoehe: 750, stuhl_lehne: 15, stuhl_bein: 450, stuhl_armlehnen: 1 } },
  kamera: { position: [0.98, 1.0, 3.15], ziel: [-0.05, 0.6, 2.15] },

  build(ctx) {
    const { THREE } = ctx;
    const SH = ctx.param('stuhl_sitzhoehe');
    const lehne = ctx.param('stuhl_lehne') * GRAD;
    const vor = ctx.param('stuhl_vorneigung') * GRAD;
    const erweitert = ctx.param('stuhl_armlehnen') >= 0.5;
    const bein = ctx.param('stuhl_bein');
    const nacken = ctx.param('stuhl_nacken') >= 0.5, ruecken = ctx.param('stuhl_ruecken') >= 0.5;
    const S = STUHL;
    const sitzKipp = lehne / 3 - vor;   // + = Vorderkante hoch (Synchron), − = Vorderkante runter (Forward Tilt)

    const t = teil(ctx, 'stuhl', {
      name: `Ergo-Stuhl (Lehne ${ctx.param('stuhl_lehne')}°, Tilt ${ctx.param('stuhl_vorneigung')}°)`,
      masse: `Sitz ${S.sitzB} × ${S.sitzT}, Sitzhöhe ${SH} mm`, material: 'Stoff gepolstert + Alu',
    });
    t.g.userData.aktion = { label: 'Stuhl: Lehne zurück / aufrecht', umschalten: 'stuhl_lehne', werte: [0, 25] };

    // ---------- Fußkreuz mit 5 Rollen + Gaslift
    t.zyl(40, 60, 'alu_dunkel', S.x, 110, S.z);
    for (let i = 0; i < 5; i++) {
      const w = i * 2 * Math.PI / 5 + Math.PI / 2;
      const dx = Math.cos(w), dz = Math.sin(w);
      t.kabel([S.x + dx * 30, 110, S.z + dz * 30], [S.x + dx * (S.fussR - 20), 75, S.z + dz * (S.fussR - 20)], 18, 'alu');
      t.zyl(8, 20, 'stahl_schwarz', S.x + dx * (S.fussR - 20), 62, S.z + dz * (S.fussR - 20));
      t.zyl(28, 30, 'kunststoff_schwarz', S.x + dx * (S.fussR - 20), 28, S.z + dz * (S.fussR - 20), [0, 0, Math.PI / 2]);
    }
    const mechY = SH - S.polster - 30;
    t.zyl(26, mechY - 140, 'stahl_schwarz', S.x, 140 + (mechY - 140) / 2, S.z);
    t.zyl(20, 60, 'alu', S.x, mechY - 50, S.z);
    t.box(260, 50, 300, 'alu_dunkel', S.x, mechY, S.z);                                   // Synchronmechanik
    t.zyl(12, 160, 'stahl_schwarz', S.x + 200, mechY, S.z - 60, [0, 0, Math.PI / 2]);      // Hebel (Tilt / Arretierung)
    t.kugel(14, 'kunststoff_schwarz', S.x + 285, mechY, S.z - 60);

    // ---------- Sitz (dreht um die Mechanik)
    const sitz = new THREE.Group(); sitz.position.set(S.x, mechY + 25, S.z); sitz.rotation.x = sitzKipp; t.g.add(sitz);
    const s = teil(ctx, 'stuhl', null, sitz);
    s.box(S.sitzB - 20, 20, S.sitzT - 20, 'stahl_schwarz', 0, 10, 0);
    s.box(S.sitzB, S.polster - 20, S.sitzT - 60, 'filz_dunkel', 0, 20 + (S.polster - 20) / 2, 10);
    s.zyl((S.polster - 20) / 2 + 4, S.sitzB, 'filz_dunkel', 0, 20 + (S.polster - 20) / 2, -S.sitzT / 2 + 34, [0, 0, Math.PI / 2]);  // Wasserfallkante
    [-1, 1].forEach((q) => s.box(40, S.polster - 4, S.sitzT - 80, 'filz_dunkel', q * (S.sitzB / 2 - 20), 20 + (S.polster - 4) / 2, 20));  // Seitenwangen

    // ---------- Beinauflage (fährt vorne aus dem Sitz)
    if (bein > 0) {
            const fuss = new THREE.Group(); fuss.position.set(0, 0, -S.sitzT / 2 + 30); sitz.add(fuss);
      fuss.rotation.x = -0.12;
      const f = teil(ctx, 'stuhl', null, fuss);
      [-1, 1].forEach((q) => f.box(16, 14, bein + 40, 'alu', q * 150, -6, -(bein + 40) / 2 + 40));
      const pol = new THREE.Group(); pol.position.set(0, -6, -bein); pol.rotation.x = 0.12; fuss.add(pol);
      const p = teil(ctx, 'stuhl', null, pol);
      p.box(420, 50, 340, 'filz_dunkel', 0, 0, -150);
      p.box(400, 6, 320, 'samt_petrol', 0, 28, -150);
      pol.userData.aktion = { label: 'Beinauflage ein/aus', umschalten: 'stuhl_bein', werte: [0, 450] };
    }
    const griff = s.box(120, 14, 14, 'alu', 0, 6, -S.sitzT / 2 + 8);
    griff.userData.aktion = { label: 'Beinauflage ein/aus', umschalten: 'stuhl_bein', werte: [0, 450] };

    // ---------- Armlehnen / Sitzerweiterung
    [-1, 1].forEach((q) => {
      const x = q * (S.sitzB / 2 + 30);
      const arm = new THREE.Group(); sitz.add(arm);
      const a = teil(ctx, 'stuhl', null, arm);
      a.box(30, 40, 200, 'alu_dunkel', q * (S.sitzB / 2 - 40), -5, 40);           // Ausleger unter dem Sitz
      if (!erweitert) {
        a.box(40, 240, 60, 'alu_dunkel', x, 120, 60);
        a.box(110, 36, 300, 'filz_dunkel', x, 255, 30);
        a.box(100, 4, 280, 'samt_petrol', x, 274, 30);
      } else {
        // Stütze eingefahren, Polster nach außen geklappt: bündig mit der Sitzfläche
        a.box(40, 40, 60, 'alu_dunkel', x, 25, 60);
        a.box(170, S.polster - 22, 380, 'filz_dunkel', q * (S.sitzB / 2 + 85), 20 + (S.polster - 22) / 2, 30);
        a.box(160, 4, 360, 'samt_petrol', q * (S.sitzB / 2 + 85), S.polster, 30);
      }
      arm.userData.aktion = { label: 'Armlehne ↔ Sitzerweiterung', umschalten: 'stuhl_armlehnen', werte: [0, 1] };
    });

    // ---------- Rückenlehne (Synchron: dreht stärker als der Sitz)
    const rueck = new THREE.Group(); rueck.position.set(0, 20, S.sitzT / 2 - 10); rueck.rotation.x = lehne - sitzKipp + 0.08; sitz.add(rueck);
    const r = teil(ctx, 'stuhl', null, rueck);
    r.box(60, 120, 30, 'alu_dunkel', 0, 20, 20);                                       // Lehnenträger
    r.box(S.lehneB, S.lehneH, 70, 'filz_dunkel', 0, 60 + S.lehneH / 2, 40);
    r.box(S.lehneB - 60, S.lehneH - 80, 6, 'samt_petrol', 0, 60 + S.lehneH / 2, 3);   // Steppung vorne
    [-1, 1].forEach((q) => r.box(40, S.lehneH - 60, 90, 'filz_dunkel', q * (S.lehneB / 2 - 10), 60 + S.lehneH / 2, 30));
    // Kopfstütze (höhenverstellbar) + Nackenkissen
    r.box(30, 140, 20, 'alu', 0, 60 + S.lehneH + 50, 60);
    r.box(300, 120, 60, 'filz_dunkel', 0, 60 + S.lehneH + 130, 45);
    const nk = new THREE.Group(); rueck.add(nk);
    if (nacken) { const n = teil(ctx, 'stuhl', null, nk); n.zyl(55, 280, 'samt_petrol', 0, 60 + S.lehneH + 70, -5, [0, 0, Math.PI / 2]); }
    nk.userData.aktion = { label: 'Nackenkissen an/aus', umschalten: 'stuhl_nacken', werte: [0, 1] };
    const rk = new THREE.Group(); rueck.add(rk);
    if (ruecken) { const l = teil(ctx, 'stuhl', null, rk); l.box(380, 150, 70, 'samt_petrol', 0, 60 + 210, -30); l.zyl(35, 380, 'samt_petrol', 0, 60 + 210, -55, [0, 0, Math.PI / 2]); }
    rk.userData.aktion = { label: 'Rückenkissen an/aus', umschalten: 'stuhl_ruecken', werte: [0, 1] };

    // ---------- Maße + Markierungen
    const vorne = S.z - S.sitzT / 2;
    ctx.dim('mass-stuhl-sitzhoehe', { from: [S.x + S.sitzB / 2 + 160, 0, S.z], to: [S.x + S.sitzB / 2 + 160, SH, S.z], label: `Sitzhöhe ${SH / 10} cm` });
    ctx.dim('mass-stuhl-sitz', { from: [-S.sitzB / 2, SH + 10, vorne - 20], to: [S.sitzB / 2, SH + 10, vorne - 20], label: erweitert ? `Sitz ${S.sitzB / 10} cm (+ 2 × 17 cm Erweiterung)` : `Sitz ${S.sitzB / 10} cm` });
    ctx.dim('mass-stuhl-bein', { from: [S.sitzB / 2 + 40, SH - 120, vorne], to: [S.sitzB / 2 + 40, SH - 120, vorne - Math.max(bein, 1) - 300], label: `Beinauflage ${Math.round(bein / 10)} cm ausgefahren` });
    ctx.hinweis('Synchronmechanik + Forward Tilt (Regler; Lehne antippen = zurücklehnen).', [S.x + 300, mechY + 40, S.z], {
      masse: ['mass-stuhl-sitzhoehe'],
      details: [`Lehne ${ctx.param('stuhl_lehne')}° → Sitz ${Math.round(ctx.param('stuhl_lehne') / 3)}° mit (1 : 3).`, `Forward Tilt ${ctx.param('stuhl_vorneigung')}° (0–8°).`, 'Sitzhöhe 42–56 cm (Gaslift).'],
    });
    ctx.hinweis('Armlehnen → Sitzerweiterung (antippen).', [S.x - S.sitzB / 2 - 90, SH + 80, S.z], {
      masse: ['mass-stuhl-sitz'],
      details: ['Normal: Armlehne 23 cm über dem Sitz.', 'Erweitert: Polster klappen nach außen auf Sitzhöhe → 84 cm breite Sitzfläche (Schneidersitz).'],
    });
    ctx.hinweis('Beinauflage: fährt bis 45 cm aus (antippen).', [S.x, SH - 60, vorne - 200], {
      masse: ['mass-stuhl-bein'],
      details: ['Teleskop-Schienen unter dem Sitz, Polster liegt fast waagerecht knapp unter Sitzhöhe.', 'Eingefahren unsichtbar unter dem Sitz.'],
    });
    ctx.hinweis('Nacken- und Rückenkissen (einzeln antippen: an/aus).', [S.x, SH + 600, S.z + S.sitzT / 2 + 40], {
      details: ['Nackenkissen Ø 11 cm an der höhenverstellbaren Kopfstütze.', 'Rückenkissen = Lordosenstütze auf Höhe der Lendenwirbel (≈ 20 cm über dem Sitz).'],
    });
  },
};
