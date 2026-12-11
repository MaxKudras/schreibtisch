// Schritt 69 (Aufgabe 68) – KVM-Matrix: jeder Monitor zeigt frei wählbar jeden Rechner/Server, eine Tastatur + Maus für alles.
// Spezifikation: docs/schritte/69-kvm.md
import { teil } from './_teile.js';
import { UW, OBEN, LEISTE, VERT, obenLage } from './13-monitore.js';
import { BOEDEN } from './17-regal.js';
import { konsole, quelleSchild } from './_bildschirme.js';

export const QUELLEN = {
  win: ['Windows-PC', '#4f8cff'],
  laptop: ['Laptop (Dock)', '#c9d0dc'],
  linux: ['Linux-Rechner', '#ff9b3d'],
  workload: ['Workload-Server', '#b46bff'],
  mgmt: ['Management-Server', '#3ddc84'],
  homelab: ['Homelab-Server', '#2ec4b6'],
  router: ['Router (Konsole)', '#ffd34d'],
  switch: ['Switch (Konsole)', '#ff5f57'],
};
export const PROFILE = [
  { name: 'Alles am Windows-PC', uw: 'win', oben: 'win', leiste: 'win', vert: 'win' },
  { name: 'Gemischt (dein Beispiel)', uw: 'win', oben: 'workload', leiste: 'linux', vert: 'switch' },
  { name: 'Jeder Monitor ein Rechner', uw: 'win', oben: 'laptop', leiste: 'mgmt', vert: 'homelab' },
  { name: 'Server-Wartung direkt', uw: 'mgmt', oben: 'homelab', leiste: 'router', vert: 'switch' },
];
const TEXT = {
  laptop: ['Laptop – Desktop über Dock + Matrix', '', '!Dateien   Browser   Mail', 'Projekt: tischplan.html', 'Akku 100 % · lädt über Dock'],
  linux: ['max@linux:~$ htop', '!CPU [||||||||      38%]  MEM [|||||    4.1G/32G]', '  PID USER  %CPU COMMAND', ' 1412 max   21.0 blender', ' 2203 max    9.4 firefox', 'max@linux:~$ '],
  workload: ['workload-01 login: max', '!Last login: Do 11.12. 17:40 von 10.0.0.5', 'max@workload-01:~$ nvidia-smi', '!GPU 0  RTX  78 °C  91 %  22.1 / 24 GB', '  train.py   PID 3311   21.4 GB', 'max@workload-01:~$ tail -f train.log', '  epoch 41/120  loss 0.0312  eta 2:14h'],
  mgmt: ['mgmt-01 (Proxmox) – tty1', '!pve login: root', 'root@pve:~# qm list', '  VMID NAME        STATUS   MEM', '  101  homeassist  running  4096', '  102  pihole      running  1024', '  103  backup      stopped  2048', 'root@pve:~# '],
  homelab: ['homelab-01 – tty1 (direkt, ohne Weboberfläche)', '!homelab-01 login: admin', 'admin@homelab-01:~$ docker ps', '  nextcloud   Up 9 days', '  jellyfin    Up 9 days', '  grafana     Up 2 days', 'admin@homelab-01:~$ '],
  router: ['Router – serielle Konsole (115200 8N1)', '!router> show ip route', 'S* 0.0.0.0/0 via 192.168.1.1', 'C  10.0.0.0/24 is directly connected, LAN', 'router> '],
  switch: ['Switch – serielle Konsole', '!switch# show interfaces status', 'Port  Name      Status   Vlan  Speed', 'Gi1   homelab   connected 10   1G', 'Gi2   pc        connected 20   1G', 'Gi3   laptop    connected 20   1G', 'Gi4   –         notconnect 1   auto', 'switch# '],
};
const PIX = { uw: [2048, 620], oben: [2100, 890], leiste: [1400, 260], vert: [600, 1060] };

export default {
  titel: 'KVM-Matrix: jeder Monitor, jeder Rechner',
  kurz: 'Eine KVM-Matrix (16 Eingänge × 4 Monitore) hinter den Monitoren: du bestimmst pro Monitor, welcher Rechner/Server drauf ist – alles mit einer Tastatur + Maus.',
  beschreibung: [
    'Matrix 16 × 4 (DisplayPort/HDMI + USB) liegt auf dem untersten Regalboden hinter dem Ultrawide – fährt mit, kurze Monitorkabel; Quellen kommen über die Kabel-Säule.',
    'Angeschlossen: Windows-PC (4 Ausgänge), Laptop (über das Dock), Linux-Rechner, Workload-Server, Management-Server, Homelab-Server und ein Konsolen-Server für Router + Switch (serielle Konsole). 5 Eingänge frei.',
    'Jeder Monitor frei zuordenbar: alle an einem Rechner, jeder Monitor ein eigener Rechner, zwei Betriebssysteme parallel – umschalten per Stream-Deck-Seite „KVM“ oder Tastenkürzel.',
    'Eine Tastatur + Maus für alles: Maus über die Monitorkante schieben → Eingabe springt zum Rechner auf diesem Monitor.',
    'Direkter Serverzugriff ohne Weboberfläche: die Server hängen mit echtem Bildausgang + USB an der Matrix (BIOS, Textkonsole, Notfall).',
    'Regler „KVM-Profil“ (oder Monitore antippen) zeigt 4 Beispiele; jeder Monitor trägt unten links ein Schild mit seiner Quelle.',
  ],
  offeneFragen: [
    'Welche Geräte sind real vorhanden? Annahme: Workload/Management/Homelab = Mini-PCs bzw. NAS im Homelab-Rack, Linux-Rechner = eigener Mini-PC.',
    'Matrix-Modell offen (16 × 4 mit USB + „Maus über die Kante“-Umschaltung). Bei 4K/5K2K auf allen Monitoren auf DP 1.4/HDMI 2.1 achten.',
    'Alternative ohne Hardware für Teile davon: Software-KVM (Input Leap) für Tastatur/Maus.',
  ],
  parameter: {
    kvm: { label: 'KVM-Profil', min: 0, max: 3, start: 0, schritt: 1, klick: ['monitor-', 'kvm-'], klickWerte: [0, 1, 2, 3] },
  },
  ansicht: { parameter: { tischhoehe: 1100, kvm: 1 } },
  kamera: { position: [0.3, 1.75, 2.75], ziel: [0.15, 1.5, 1.25] },

  build(ctx) {
    const { THREE } = ctx;
    const H = ctx.param('tischhoehe');
    const p = PROFILE[Math.round(ctx.param('kvm'))];
    const t = teil(ctx, 'kvm-anzeige', { name: `KVM-Belegung: ${p.name}`, material: 'Bildschirm-Inhalt' });
    const ebene = (parent, b, h, mat, x, y, z) => { const k = new THREE.Mesh(new THREE.PlaneGeometry(b, h), mat); k.position.set(x, y, z); k.userData.partId = 'kvm-anzeige'; parent.add(k); return k; };
    const bild = (mon, q, b, h) => konsole(`${mon}-${q}`, PIX[mon][0], PIX[mon][1], QUELLEN[q][0], QUELLEN[q][1], TEXT[q]);
    const schild = (q) => quelleSchild(QUELLEN[q][0], QUELLEN[q][1]);

    // oberer Monitor (nach vorne geneigt, Bild 6,5 mm vor der Mitte)
    const lage = obenLage(H), yO = lage.y;
    const go = new THREE.Group(); go.position.set(0, lage.y, lage.z); go.rotation.x = lage.kipp; t.g.add(go);
    if (p.oben !== 'win') ebene(go, OBEN.b - 14, OBEN.h + 6, bild('oben', p.oben), 0, 0, 7.4);
    ebene(go, 150, 28, schild(p.oben), -OBEN.b / 2 + 90, -(OBEN.h + 20) / 2 + 26, 7.8);
    // Leiste (−12° gekippt)
    const gl = new THREE.Group(); gl.position.set(0, H + LEISTE.mitte, LEISTE.z); gl.rotation.x = THREE.MathUtils.degToRad(-LEISTE.kipp); t.g.add(gl);
    if (p.leiste !== 'win') ebene(gl, LEISTE.b - 14, LEISTE.h - 14, bild('leiste', p.leiste), 0, 0, 7.2);
    ebene(gl, 130, 24, schild(p.leiste), -LEISTE.b / 2 + 78, -LEISTE.h / 2 + 22, 7.8);
    // Seitenmonitor (hochkant, gedreht)
    const gv = new THREE.Group(); gv.position.set(VERT.x, H + VERT.unten + VERT.h / 2, VERT.z); gv.rotation.y = THREE.MathUtils.degToRad(VERT.dreh); t.g.add(gv);
    if (p.vert !== 'win') ebene(gv, VERT.b - 14, VERT.h - 14, bild('vert', p.vert), 0, 0, 7.2);
    ebene(gv, 130, 24, schild(p.vert), -VERT.b / 2 + 78, -VERT.h / 2 + 24, 7.8);
    // Ultrawide (gekrümmt)
    const yM = H + UW.unten + UW.h / 2;
    if (p.uw !== 'win') {
      const halb = Math.asin(UW.b / 2 / UW.R) * 0.95;
      const geo = new THREE.CylinderGeometry(UW.R - 5, UW.R - 5, UW.h - 24, 64, 1, true, Math.PI - halb, 2 * halb);
      const mat = bild('uw', p.uw).clone(); mat.side = THREE.DoubleSide;
      const tx = mat.emissiveMap.clone(); tx.wrapS = THREE.RepeatWrapping; tx.repeat.x = -1; tx.offset.x = 1; tx.needsUpdate = true; mat.emissiveMap = tx;
      const k = new THREE.Mesh(geo, mat); k.position.set(0, yM, UW.z + UW.R); k.userData.partId = 'kvm-anzeige'; t.g.add(k);
    }
    const xs = -UW.b / 2 + 130, ws = Math.asin(xs / UW.R);
    const s = ebene(t.g, 170, 30, schild(p.uw), xs, yM - UW.h / 2 + 30, UW.z + UW.R - Math.sqrt(UW.R * UW.R - xs * xs) + 8);
    s.rotation.y = -ws;

    // Hardware: Matrix + Konsolen-Server auf dem untersten Regalboden
    const yB = H + BOEDEN[0] + 9;
    const hw = teil(ctx, 'kvm-matrix', { name: 'KVM-Matrix 16 × 4 + Konsolen-Server', masse: 'Matrix 440 × 44 × 210 mm', material: 'stahl_schwarz' });
    hw.box(440, 44, 210, 'stahl_schwarz', -660, yB + 22, 890);
    for (let i = 0; i < 16; i++) hw.box(6, 4, 1, i < 11 ? 'led_gruen' : 'led_aus', -860 + i * 14, yB + 32, 995.6);
    for (let i = 0; i < 4; i++) hw.box(12, 6, 1, 'led_cyan', -610 + i * 24, yB + 32, 995.6);
    hw.box(180, 3, 1, 'papier', -720, yB + 14, 995.6);
    hw.box(90, 30, 70, 'kunststoff_weiss', -375, yB + 15, 950);   // Konsolen-Server (Router/Switch seriell)
    hw.box(4, 4, 1, 'led_gruen', -400, yB + 22, 985.6);
    ctx.glow(hw.g, [-660, yB + 32, 1000], 260, 0x3ddc84, 0.2);

    const zeile = (mon, q) => `${mon}: ${QUELLEN[q][0]}`;
    ctx.hinweis(`KVM-Profil: ${p.name} (antippen = nächstes Profil).`, [0, yO + (OBEN.h + 20) / 2 + 60, UW.z + 20], {
      details: [zeile('Ultrawide', p.uw), zeile('oben', p.oben), zeile('Leiste unten', p.leiste), zeile('seitlich', p.vert), 'Eine Tastatur + Maus: Maus über die Kante → nächster Rechner.'],
    });
    ctx.hinweis('KVM-Matrix 16 × 4 hinter dem Ultrawide.', [-660, yB + 90, 900], {
      details: ['Liegt auf dem untersten Regalboden, fährt mit der Platte mit.', 'Eingänge: PC ×4, Laptop (Dock), Linux, Workload, Management, Homelab, Konsolen-Server (Router + Switch); 5 frei.', 'Server direkt mit Bild + USB – auch BIOS/Notfall ohne Weboberfläche.'],
    });
    ctx.hinweis('Umschalten: Stream-Deck-Seite „KVM“.', [0, H + 180, 1470], { details: ['4 Monitore × Quellen als Tasten, Profile auf einen Druck.', 'Zusätzlich Tastenkürzel an der Matrix.'] });
  },
};
