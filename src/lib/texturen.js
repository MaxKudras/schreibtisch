// Prozedurale Oberflächen (Holzmaserung, Parkett, Putz) – auf Canvas gezeichnet, keine Bilddateien.
// Projektion in Weltkoordinaten (triplanar, dominante Achse): Maserung ist auf jedem Teil gleich groß,
// egal ob 2-m-Platte oder 9-cm-Getränkehalter. Läuft mit WebGL1 (nur Standard-GLSL).
import * as THREE from 'three';

/** Deterministischer Zufall (Screenshots bleiben gleich). */
function rnd(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

const cache = new Map();
function tex(key, size, draw) {
  if (cache.has(key)) return cache.get(key);
  const c = document.createElement('canvas'); c.width = c.height = size;
  draw(c.getContext('2d'), size);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  t.generateMipmaps = true;
  cache.set(key, t);
  return t;
}

const hex = (c) => `#${c.toString(16).padStart(6, '0')}`;
function mische(a, b, k) {
  const ca = new THREE.Color(a), cb = new THREE.Color(b);
  return `#${ca.lerp(cb, k).getHexString()}`;
}

/** Holz: Längsmaserung entlang u (x im Bild), Jahresringe als wellige Linien, ein paar Fladern. */
export function holz(name, basis, dunkel, hell, seed = 1) {
  return tex(`holz-${name}`, 512, (g, n) => {
    const r = rnd(seed);
    g.fillStyle = hex(basis); g.fillRect(0, 0, n, n);
    // breite, weiche Farbbahnen
    for (let i = 0; i < 18; i++) {
      const y = r() * n, h = 10 + r() * 40;
      g.fillStyle = mische(basis, r() < 0.5 ? dunkel : hell, 0.25 + r() * 0.25);
      g.globalAlpha = 0.35; g.fillRect(0, y, n, h); g.fillRect(0, y - n, n, h);
    }
    g.globalAlpha = 1;
    // feine Maserungslinien (wellig, nahtlos: Welle mit ganzzahliger Periode)
    for (let i = 0; i < 140; i++) {
      const y0 = r() * n, amp = 1 + r() * 5, per = 1 + Math.floor(r() * 3), ph = r() * 6.28;
      g.strokeStyle = mische(basis, dunkel, 0.35 + r() * 0.55);
      g.globalAlpha = 0.18 + r() * 0.35; g.lineWidth = 0.6 + r() * 1.6;
      for (const off of [0, n]) {
        g.beginPath();
        for (let x = 0; x <= n; x += 8) {
          const y = y0 - off + Math.sin((x / n) * Math.PI * 2 * per + ph) * amp;
          if (x === 0) g.moveTo(x, y); else g.lineTo(x, y);
        }
        g.stroke();
      }
    }
    // Fladern (gestreckte Ellipsen = Kathedralen-Muster)
    for (let i = 0; i < 5; i++) {
      const cx = r() * n, cy = r() * n;
      for (let k = 0; k < 7; k++) {
        g.strokeStyle = mische(basis, dunkel, 0.6); g.globalAlpha = 0.18; g.lineWidth = 1.2;
        g.beginPath(); g.ellipse(cx, cy, 40 + k * 22, 5 + k * 4, 0, 0, Math.PI * 2); g.stroke();
      }
    }
    // Poren
    g.globalAlpha = 0.25;
    for (let i = 0; i < 2500; i++) { g.fillStyle = mische(basis, dunkel, 0.8); g.fillRect(r() * n, r() * n, 2 + r() * 3, 0.8); }
    g.globalAlpha = 1;
  });
}

/** Parkett: Dielen 1/4 Bildbreite hoch, versetzte Stöße, je Diele leicht andere Farbe. */
export function parkett(basis, dunkel, hell) {
  return tex('parkett', 1024, (g, n) => {
    const r = rnd(7);
    const reihen = 8, h = n / reihen;
    for (let j = 0; j < reihen; j++) {
      let x = -r() * n * 0.5;
      while (x < n) {
        const l = n * (0.35 + r() * 0.4);
        g.fillStyle = mische(basis, r() < 0.5 ? dunkel : hell, r() * 0.3);
        g.fillRect(x, j * h, l, h);
        for (let i = 0; i < 14; i++) {
          g.strokeStyle = mische(basis, dunkel, 0.4 + r() * 0.4); g.globalAlpha = 0.25; g.lineWidth = 1;
          const yy = j * h + r() * h; g.beginPath(); g.moveTo(x, yy); g.bezierCurveTo(x + l * 0.3, yy + (r() - 0.5) * 6, x + l * 0.6, yy + (r() - 0.5) * 6, x + l, yy); g.stroke();
        }
        g.globalAlpha = 0.7; g.fillStyle = mische(basis, dunkel, 0.75); g.fillRect(x, j * h, 2, h);   // Stoßfuge
        g.globalAlpha = 1;
        x += l;
      }
      g.globalAlpha = 0.8; g.fillStyle = mische(basis, dunkel, 0.7); g.fillRect(0, j * h, n, 2); g.globalAlpha = 1;  // Längsfuge
    }
  });
}

/** Putz / Rauhfaser: sehr feines Rauschen. */
export function putz(basis) {
  return tex('putz', 256, (g, n) => {
    const r = rnd(3);
    g.fillStyle = hex(basis); g.fillRect(0, 0, n, n);
    for (let i = 0; i < 9000; i++) { g.fillStyle = r() < 0.5 ? 'rgba(0,0,0,0.035)' : 'rgba(255,255,255,0.05)'; g.fillRect(r() * n, r() * n, 1 + r() * 2, 1 + r() * 2); }
  });
}

/** Gebürstetes Metall: feine Längsstriche. */
export function gebuerstet(basis) {
  return tex(`gebuerstet-${basis}`, 256, (g, n) => {
    const r = rnd(11);
    g.fillStyle = hex(basis); g.fillRect(0, 0, n, n);
    for (let i = 0; i < 900; i++) { g.fillStyle = r() < 0.5 ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.07)'; g.fillRect(r() * n, r() * n, 20 + r() * 120, 1); }
  });
}

/**
 * Material auf Welt-Projektion umstellen: Textur je nach Flächenrichtung aus (x,z) / (x,y) / (z,y) in Metern.
 * kachel = Meter pro Texturkachel. Maserung läuft auf Deck-/Front-Flächen entlang X, auf Seitenflächen entlang Z.
 */
export function weltProjektion(mat, kachel) {
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uKachel = { value: 1 / kachel };
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vWPos;\nvarying vec3 vWNorm;')
      .replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\nvWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;\nvWNorm = normalize(mat3(modelMatrix) * objectNormal);');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vWPos;\nvarying vec3 vWNorm;\nuniform float uKachel;')
      .replace('#include <map_fragment>', `
        vec3 an = abs(vWNorm);
        vec2 wuv = an.y > max(an.x, an.z) ? vWPos.xz : (an.z >= an.x ? vWPos.xy : vWPos.zy);
        vec4 sampledDiffuseColor = texture2D(map, wuv * uKachel);
        diffuseColor *= sampledDiffuseColor;`);
  };
  mat.customProgramCacheKey = () => `welt-${kachel}`;
  return mat;
}
