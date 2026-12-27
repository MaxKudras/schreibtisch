// Materialbibliothek. Steps verwenden Materialien nur über ihren Namen (ctx.mat('eiche')),
// damit Farben/Oberflächen zentral angepasst werden können.
import * as THREE from 'three';
import { holz, parkett, putz, gebuerstet, weltProjektion } from './texturen.js';

const defs = {
  // Holz
  eiche:        { color: 0xc8a27a, roughness: 0.65, metalness: 0.0, textur: () => holz('eiche', 0xc8a27a, 0x8a6440, 0xdcbc94, 5), kachel: 0.6 },
  nussbaum:     { color: 0x6b4a32, roughness: 0.6,  metalness: 0.0, textur: () => holz('nussbaum', 0x6b4a32, 0x37241a, 0x8a6446, 9), kachel: 0.5 },
  walnuss:      { color: 0x5b3a26, roughness: 0.5,  metalness: 0.0, textur: () => holz('walnuss', 0x5e3c27, 0x26150c, 0x86593a, 2), kachel: 0.55 }, // amerik. Nussbaum, geölt
  birke_multiplex: { color: 0xe2cfa8, roughness: 0.7, metalness: 0.0, textur: () => holz('birke', 0xe2cfa8, 0xb89f78, 0xf0e2c4, 4), kachel: 0.35 },
  // Metall
  stahl_schwarz:{ color: 0x2a2a2d, roughness: 0.45, metalness: 0.6 },
  stahl_weiss:  { color: 0xe8e8e6, roughness: 0.4,  metalness: 0.3 },
  alu:          { color: 0xb8bcc2, roughness: 0.3,  metalness: 0.9, textur: () => gebuerstet(0xb8bcc2), kachel: 0.25 },
  // Kunststoff / Sonstiges
  kunststoff_schwarz: { color: 0x1c1c1f, roughness: 0.55, metalness: 0.0 },
  kunststoff_weiss:   { color: 0xf2f2f0, roughness: 0.5,  metalness: 0.0 },
  kunststoff_grau: { color: 0x9a9ea5, roughness: 0.6, metalness: 0.0 },   // Bürogeräte (Drucker)
  filz_grau:    { color: 0x7d7f84, roughness: 0.95, metalness: 0.0 },
  filz_dunkel:  { color: 0x3a3c41, roughness: 0.97, metalness: 0.0 },
  gummi:        { color: 0x2a2b2e, roughness: 0.9,  metalness: 0.0 },
  samt_petrol:  { color: 0x1f4b55, roughness: 1.0,  metalness: 0.0 },   // weicher Bezug (Fußkissen)
  stoff_natur:  { color: 0xcdbb9c, roughness: 1.0,  metalness: 0.0 },   // Baumwolle (Hängematte)
  platine:      { color: 0x1e6b3a, roughness: 0.6,  metalness: 0.1 },   // Leiterplatte (ESP, Sensoren)
  kupfer:       { color: 0xb87333, roughness: 0.35, metalness: 0.9 },
  glas:         { color: 0xbfd8e8, roughness: 0.05, metalness: 0.0, transparent: true, opacity: 0.3 },
  bildschirm:   { color: 0x0b0d12, roughness: 0.2,  metalness: 0.1 },
  bildschirm_an: { color: 0x22406a, roughness: 0.15, metalness: 0.1, emissive: 0x2d5a96, emissiveIntensity: 0.9 },
  touch_glas:   { color: 0x0a0a0c, roughness: 0.08, metalness: 0.2, emissive: 0x1a2a3a, emissiveIntensity: 0.6 },
  led_warm:     { color: 0xffd9a0, emissive: 0xffc070, emissiveIntensity: 1.5, roughness: 0.4 },
  led_aus:      { color: 0x4a4a48, roughness: 0.5 },
  led_gaming:   { color: 0xd6b3ff, emissive: 0xa24dff, emissiveIntensity: 1.6, roughness: 0.4 },
  led_tv:       { color: 0x8aa4ff, emissive: 0x2f4cff, emissiveIntensity: 0.8, roughness: 0.4 },
  led_rgb:      { color: 0x9fd0ff, emissive: 0x6fb0ff, emissiveIntensity: 1.5, roughness: 0.4 },
  // Deko / Regal
  gold:         { color: 0xd4a93a, roughness: 0.25, metalness: 1.0 },
  silber:       { color: 0xd8dadd, roughness: 0.2,  metalness: 1.0 },
  edelstein:    { color: 0x5a2d82, roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.8 },
  amethyst:     { color: 0x8a4fd8, roughness: 0.08, metalness: 0.0, transparent: true, opacity: 0.85, emissive: 0x2a0e55, emissiveIntensity: 0.4 },
  smaragd:      { color: 0x1fa86a, roughness: 0.06, metalness: 0.0, transparent: true, opacity: 0.85, emissive: 0x053d22, emissiveIntensity: 0.4 },
  rubin:        { color: 0xd0213f, roughness: 0.06, metalness: 0.0, transparent: true, opacity: 0.85, emissive: 0x4a0612, emissiveIntensity: 0.4 },
  geode_stein:  { color: 0x8a8378, roughness: 0.95, metalness: 0.0, side: THREE.DoubleSide },
  wasser:       { color: 0xcfe8ff, roughness: 0.05, metalness: 0.0, transparent: true, opacity: 0.45 },
  nebel:        { color: 0xf4f8ff, roughness: 1.0, metalness: 0.0, transparent: true, opacity: 0.18, depthWrite: false },
  sirup_rot:    { color: 0xb0122a, roughness: 0.1, metalness: 0.0, transparent: true, opacity: 0.85 },
  sirup_orange: { color: 0xff7a1a, roughness: 0.1, metalness: 0.0, transparent: true, opacity: 0.85 },
  sirup_gruen:  { color: 0x5fae2e, roughness: 0.1, metalness: 0.0, transparent: true, opacity: 0.85 },
  knochen:      { color: 0xe6dcc6, roughness: 0.6,  metalness: 0.0 },
  moos:         { color: 0x4f7a2a, roughness: 1.0,  metalness: 0.0 },
  lava:         { color: 0xff5a2a, roughness: 0.3, metalness: 0.0, emissive: 0xff3a10, emissiveIntensity: 1.2 },
  led_lila:     { color: 0xd9b8ff, emissive: 0xa24dff, emissiveIntensity: 1.8, roughness: 0.4 },
  led_cyan:     { color: 0xb8f4ff, emissive: 0x18d4ff, emissiveIntensity: 1.8, roughness: 0.4 },
  led_orange:   { color: 0xffd0a8, emissive: 0xff6a20, emissiveIntensity: 1.8, roughness: 0.4 },
  alu_dunkel:   { color: 0x3a3d44, roughness: 0.35, metalness: 0.85 },
  bildschirm_aus: { color: 0x07080b, roughness: 0.15, metalness: 0.2 },
  led_blau:     { color: 0xbfe0ff, emissive: 0x2f8cff, emissiveIntensity: 1.8, roughness: 0.4 },
  rot_transparent: { color: 0xd0201a, roughness: 0.2, metalness: 0.0, transparent: true, opacity: 0.6 },
  gelb:         { color: 0xf2c418, roughness: 0.45, metalness: 0.05 },
  led_gruen:    { color: 0xc4ffd0, emissive: 0x2bff6a, emissiveIntensity: 1.8, roughness: 0.4 },
  led_tageslicht: { color: 0xffffff, emissive: 0xf4f6ff, emissiveIntensity: 1.8, roughness: 0.4 },
  fluessig_gruen: { color: 0x6dff9a, roughness: 0.1, metalness: 0.0, transparent: true, opacity: 0.75, emissive: 0x2bd166, emissiveIntensity: 0.8 },
  fluessig_blau: { color: 0x5fb8ff, roughness: 0.1, metalness: 0.0, transparent: true, opacity: 0.75, emissive: 0x1f6fd1, emissiveIntensity: 0.7 },
  erde:         { color: 0x3b2a1e, roughness: 1.0,  metalness: 0.0 },
  blatt_hell:   { color: 0x5da34a, roughness: 0.6,  metalness: 0.0, side: THREE.DoubleSide },
  blatt_dunkel: { color: 0x2f6b34, roughness: 0.6,  metalness: 0.0, side: THREE.DoubleSide },
  pflanze:      { color: 0x3f7d3a, roughness: 0.8,  metalness: 0.0 },
  ton:          { color: 0xb86b45, roughness: 0.9,  metalness: 0.0 },
  // Schreibtisch-Kleinkram
  papier:       { color: 0xf7f5ef, roughness: 0.9,  metalness: 0.0 },
  postit_gelb:  { color: 0xf6e04a, roughness: 0.85, metalness: 0.0 },
  postit_pink:  { color: 0xff7eb6, roughness: 0.85, metalness: 0.0 },
  postit_blau:  { color: 0x6fc8f2, roughness: 0.85, metalness: 0.0 },
  keramik:      { color: 0x2f3a40, roughness: 0.35, metalness: 0.0 },
  kaffee:       { color: 0x3b2316, roughness: 0.15, metalness: 0.0 },
  snack:        { color: 0xc58b4a, roughness: 0.7,  metalness: 0.0 },
  lack_schwarz: { color: 0x1a1b1e, roughness: 0.32, metalness: 0.05 },
  pei_platte:   { color: 0x9c7a3c, roughness: 0.55, metalness: 0.4 },
  tastenkappe_grau: { color: 0x8c929b, roughness: 0.55, metalness: 0.0 },
  akzent_orange: { color: 0xe8743b, roughness: 0.5, metalness: 0.0 },
  rot:          { color: 0xc4302b, roughness: 0.4,  metalness: 0.2 },
  blau:         { color: 0x2f5fb3, roughness: 0.4,  metalness: 0.2 },
  // Raum
  boden:        { color: 0xb09070, roughness: 0.6,  metalness: 0.0, textur: () => parkett(0xb09070, 0x86643f, 0xc4a580), kachel: 1.6 },
  wand:         { color: 0xf4f2ee, roughness: 0.95, metalness: 0.0, textur: () => putz(0xf4f2ee), kachel: 0.4 },
  decke:        { color: 0xfbfaf7, roughness: 0.95, metalness: 0.0, emissive: 0xdedad3, emissiveIntensity: 0.75, raum: true }, // Licht kommt von oben → selbstleuchtend, sonst schwarz
  hilfsobjekt:  { color: 0x9aa3ad, roughness: 0.9, metalness: 0.0, transparent: true, opacity: 0.45 },
  // Platzhalter (für noch nicht genau definierte Teile)
  platzhalter:  { color: 0xff8fb1, roughness: 0.8, metalness: 0.0, transparent: true, opacity: 0.6 },
};

const cache = new Map();
let umgebung = 1;   // Raumlicht-Faktor (Tag 1 … Nacht ~0): Spiegelungen der Umgebung + selbstleuchtende Decke

function wendeUmgebungAn(m) {
  m.envMapIntensity = (m.userData.env ?? 0.55) * umgebung;
  if (m.userData.raumEmissiv !== undefined) m.emissiveIntensity = m.userData.raumEmissiv * umgebung;
}
/** Raumlicht setzen (vom Viewer). Wirkt auf alle Materialien, auch später erzeugte. */
export function setUmgebung(k) { umgebung = k; for (const m of cache.values()) wendeUmgebungAn(m); }

export function getMaterial(name) {
  if (typeof name !== 'string') return name; // erlaubt eigenes THREE.Material
  if (cache.has(name)) return cache.get(name);
  const def = defs[name];
  if (!def) throw new Error(`Unbekanntes Material "${name}". Verfügbar: ${Object.keys(defs).join(', ')}`);
  const { raum, textur, kachel, ...rest } = def;
  const m = new THREE.MeshStandardMaterial({ envMapIntensity: 0.55, ...rest });
  if (textur && typeof document !== 'undefined') { m.map = textur(); m.color.set(0xffffff); weltProjektion(m, kachel); }
  m.name = name;
  m.userData.env = m.envMapIntensity;
  if (raum) m.userData.raumEmissiv = def.emissiveIntensity;
  wendeUmgebungAn(m);
  cache.set(name, m);
  return m;
}

export const materialNames = Object.keys(defs);
