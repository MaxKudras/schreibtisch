// Einstieg: Szene, Kamera, Navigation durch die Schritte, Panel.
// Die Schritte selbst stehen in src/steps/ – hier nichts Modell-Spezifisches einbauen.
import './lib/compat.js';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { CSS2DRenderer } from 'three/addons/renderers/CSS2DRenderer.js';
import { steps } from './steps/index.js';
import { buildModel, disposeModel, paramDefs } from './lib/builder.js';
import { setUmgebung } from './lib/materials.js';
import { schattenfleck } from './lib/effekte.js';

const COLORS = { neu: 0x2fbf71, geaendert: 0xf5a623, entfernt: 0xe5484d };

// ---------- Renderer & Szene ----------
const host = document.getElementById('canvas-host');
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;
host.appendChild(renderer.domElement);

const labelRenderer = new CSS2DRenderer();
labelRenderer.domElement.className = 'label-layer';
host.appendChild(labelRenderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xeceae6);
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

const hemi = new THREE.HemisphereLight(0xffffff, 0xb8b0a4, 0.6);
scene.add(hemi);
const sun = new THREE.DirectionalLight(0xffffff, 2.2);
sun.position.set(2.5, 4, 3);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.left = -3; sun.shadow.camera.right = 3;
sun.shadow.camera.top = 3; sun.shadow.camera.bottom = -3;
sun.shadow.bias = -0.0004;
sun.shadow.normalBias = 0.01;
scene.add(sun);

// ---------- Raumlicht: Tag / Abend / Nacht (nur die Umgebung – die Lampen im Modell leuchten immer selbst) ----------
const RAUMLICHT = {
  tag:   { label: '☀ Tag',   hemi: 0.6,  sun: 2.2,  sunFarbe: 0xffffff, bg: 0xeceae6, env: 1,    exp: 1.0 },
  abend: { label: '◐ Abend', hemi: 0.16, sun: 0.45, sunFarbe: 0xffa860, bg: 0x2e2824, env: 0.3,  exp: 1.15 },
  nacht: { label: '☾ Nacht', hemi: 0.025, sun: 0,   sunFarbe: 0xffffff, bg: 0x0b0d12, env: 0.05, exp: 1.3 },
};
let raumlicht = 'tag';
function setRaumlicht(name) {
  const r = RAUMLICHT[name] ?? RAUMLICHT.tag;
  raumlicht = RAUMLICHT[name] ? name : 'tag';
  hemi.intensity = r.hemi; sun.intensity = r.sun; sun.color.setHex(r.sunFarbe); sun.visible = r.sun > 0;
  scene.background.setHex(r.bg);
  renderer.toneMappingExposure = r.exp;
  setUmgebung(r.env);
  for (const gh of grid.children) { gh.material.transparent = true; gh.material.opacity = name === 'tag' ? 1 : name === 'abend' ? 0.25 : 0.06; gh.material.needsUpdate = true; }
  const b = document.getElementById('b-raumlicht'); if (b) b.textContent = r.label;
}
function naechstesRaumlicht() { const k = Object.keys(RAUMLICHT); setRaumlicht(k[(k.indexOf(raumlicht) + 1) % k.length]); }

const camera = new THREE.PerspectiveCamera(40, 1, 0.01, 100);
camera.position.set(3.2, 2.2, 5.4);
const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0, 0.7, 0.4);
controls.enableDamping = true;
controls.maxPolarAngle = Math.PI * 0.495;
controls.minDistance = 0.2;
controls.maxDistance = 12;

// Bodenraster: 100-mm-Linien, kräftiger alle 1000 mm (blendet mit "Hilfsobjekte" aus)
const grid = new THREE.Group();
const fine = new THREE.GridHelper(4, 40, 0xc9c4bb, 0xdcd8d1);
const coarse = new THREE.GridHelper(4, 4, 0xa59f95, 0xa59f95);
fine.position.set(0, 0.0005, 2.25); coarse.position.set(0, 0.001, 2.25);
fine.scale.set(1, 1, 1.125); coarse.scale.set(1, 1, 1.125);
grid.add(fine, coarse);
scene.add(grid);

// ---------- Zustand ----------
const state = {
  params: {}, // aktuelle Reglerwerte (mm), gelten über alle Schritte
  index: 0,
  showDiff: true,
  showDims: true,
  showHelpers: true,
  showHints: true,
  showAllDims: false, // false = nur Maße zu den Punkten dieses Schritts
  hint: null,         // angetippter Punkt (Nr.) → nur seine Maße + Details
  comparePrev: false,
  current: null,  // Model für aktuellen Schritt
  previous: null, // Model für Schritt davor (für Diff)
  overlay: new THREE.Group(), // Diff-Markierungen
  selected: null,
};
scene.add(state.overlay);

// ---------- Kamera-Ansichten ----------
const VIEWS = {
  perspektive: { position: [3.2, 2.2, 5.4], ziel: [0, 0.7, 1.7] },
  vorne:       { position: [0, 1.25, 6.2],  ziel: [0, 0.8, 1.7] },
  oben:        { position: [0, 6.2, 1.81],  ziel: [0, 0.7, 1.8] },
  links:       { position: [-4.6, 1.2, 1.9], ziel: [0, 0.8, 1.9] },
  rechts:      { position: [4.6, 1.2, 1.9],  ziel: [0, 0.8, 1.9] },
};
let camTween = null;
function flyTo(view, instant = false) {
  if (!view) return;
  const toPos = new THREE.Vector3(...view.position);
  const toTarget = new THREE.Vector3(...view.ziel);
  if (instant) {
    camera.position.copy(toPos); controls.target.copy(toTarget); controls.update(); return;
  }
  camTween = { t: 0, fromPos: camera.position.clone(), fromTarget: controls.target.clone(), toPos, toTarget };
}

// ---------- Diff-Markierungen ----------
function clearOverlay() {
  for (const c of [...state.overlay.children]) {
    state.overlay.remove(c);
    c.traverse((o) => { o.geometry?.dispose(); if (o.material && o.userData.ownMaterial) o.material.dispose(); });
  }
}

function edgesFor(obj, color) {
  const g = new THREE.Group();
  obj.updateWorldMatrix(true, true);
  obj.traverse((o) => {
    if (!o.isMesh || o.userData.effekt) return;
    const e = new THREE.LineSegments(
      new THREE.EdgesGeometry(o.geometry, 25),
      new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.95, depthTest: true })
    );
    e.userData.ownMaterial = true;
    e.matrixAutoUpdate = false;
    e.matrix.copy(o.matrixWorld);
    g.add(e);
  });
  return g;
}

function ghostFor(obj) {
  const g = new THREE.Group();
  obj.updateWorldMatrix(true, true);
  obj.traverse((o) => {
    if (!o.isMesh || o.userData.effekt) return;
    const m = new THREE.Mesh(o.geometry.clone(), new THREE.MeshBasicMaterial({
      color: COLORS.entfernt, transparent: true, opacity: 0.25, depthWrite: false,
    }));
    m.userData.ownMaterial = true;
    m.matrixAutoUpdate = false;
    m.matrix.copy(o.matrixWorld);
    g.add(m);
  });
  g.add(edgesFor(obj, COLORS.entfernt));
  return g;
}

/** Ermittelt, was in Schritt index gegenüber index-1 neu/geändert/entfernt ist. */
function diff(current, previous, index) {
  const neu = [], geaendert = [], entfernt = [];
  for (const [id, p] of current.parts) {
    if (!previous || !previous.parts.has(id)) neu.push(id);
    else if (p.changedIn === index) geaendert.push(id);
  }
  if (previous) for (const id of previous.parts.keys()) if (!current.parts.has(id)) entfernt.push(id);
  return { neu, geaendert, entfernt };
}

function renderOverlay(changes) {
  clearOverlay();
  if (!state.showDiff || state.comparePrev) return;
  const visible = (m, id) => m.parts.get(id).obj.visible;
  changes = { ...changes, neu: changes.neu.filter((id) => visible(state.current, id)), geaendert: changes.geaendert.filter((id) => visible(state.current, id)) };
  for (const id of changes.neu) state.overlay.add(edgesFor(state.current.parts.get(id).obj, COLORS.neu));
  for (const id of changes.geaendert) state.overlay.add(edgesFor(state.current.parts.get(id).obj, COLORS.geaendert));
  for (const id of changes.entfernt) state.overlay.add(ghostFor(state.previous.parts.get(id).obj));
}

// ---------- Sichtbarkeit ----------
/** Welche Maßlinien zu sehen sind: angetippter Punkt → nur seine; sonst die der Punkte dieses Schritts; „Alle Maße“ → alle. */
function dimFilter() {
  if (state.showAllDims) return () => true;
  const hs = state.current ? state.current.hinweise : [];
  const gewaehlt = hs.find((h) => h.nr === state.hint);
  if (gewaehlt) return (id) => gewaehlt.masse.includes(id);
  const ids = new Set();
  hs.forEach((h) => h.masse.forEach((m) => ids.add(m)));
  if (ids.size) return (id) => ids.has(id);
  return (id, d) => d.addedIn === state.index; // Schritte ohne Punkte: Maße, die in diesem Schritt neu sind
}

/** Punkt antippen → nur seine Maße + Details; nochmal antippen (oder ×) → zurück. */
function selectHint(nr) {
  state.hint = state.hint === nr ? null : nr;
  applyVisibility();
  renderHintCard();
  renderHintList();
}
function renderHintCard() {
  const card = $('hint-card');
  const h = state.current && state.current.hinweise.find((x) => x.nr === state.hint);
  card.hidden = !h;
  if (!h) return;
  const nr = document.createElement('span'); nr.className = 'hinweis-nr'; nr.textContent = h.nr;
  const t = document.createElement('strong'); t.textContent = h.text;
  const kopf = document.createElement('div'); kopf.className = 'hint-card-kopf'; kopf.append(nr, t);
  const zu = document.createElement('button'); zu.className = 'hint-card-zu'; zu.textContent = '×'; zu.title = 'Schließen';
  zu.addEventListener('click', () => selectHint(h.nr));
  const ul = document.createElement('ul');
  h.details.forEach((d) => ul.appendChild(li(d)));
  card.replaceChildren(zu, kopf, ul);
}
function renderHintList() {
  const hs = state.current ? state.current.hinweise : [];
  $('sec-hints').hidden = hs.length === 0;
  $('step-hints').replaceChildren(...hs.map((h) => {
    const el = document.createElement('li');
    el.className = state.hint === h.nr ? 'aktiv' : '';
    const n = document.createElement('span'); n.className = 'hinweis-nr'; n.textContent = h.nr;
    const body = document.createElement('div');
    body.appendChild(document.createTextNode(h.text));
    if (state.hint === h.nr && h.details.length) {
      const ul = document.createElement('ul'); h.details.forEach((d) => ul.appendChild(li(d))); body.appendChild(ul);
    }
    el.append(n, body);
    el.addEventListener('click', () => selectHint(h.nr));
    return el;
  }));
}
function applyVisibility() {
  for (const model of [state.current, state.previous]) {
    if (!model) continue;
    const isShown = state.comparePrev ? model === state.previous : model === state.current;
    model.root.visible = isShown;
    // Achtung: CSS2DRenderer prüft nur object.visible des Labels selbst (nicht der Eltern) und setzt
    // element.style.display bei jedem Bild neu → Sichtbarkeit über .visible des Labels steuern.
    const zeigen = dimFilter();
    for (const [id, d] of model.dims) {
      const an = state.showDims && zeigen(id, d);
      d.obj.visible = an;
      d.obj.traverse((o) => { if (o.isCSS2DObject) o.visible = isShown && an; });
    }
    for (const p of model.parts.values()) if (p.meta.hilfsobjekt) p.obj.visible = state.showHelpers;
    for (const h of model.hinweise) {
      h.obj.visible = isShown && state.showHints;
      h.el.classList.toggle('aktiv', state.hint === h.nr);
      h.el.classList.toggle('blass', state.hint != null && state.hint !== h.nr);
    }
  }
  if (state.current && !state.animiert) {
    const changes = diff(state.current, state.previous, state.index);
    renderOverlay(changes);
  }
  grid.visible = state.showHelpers;
  document.getElementById('compare-badge').hidden = !state.comparePrev;
}

// ---------- Schritt laden ----------
const $ = (id) => document.getElementById(id);
function showError(err) {
  console.error(err);
  const box = $('error');
  box.hidden = false;
  box.textContent = err.message;
}

// ---------- Veredeln nach jedem Aufbau: Kontaktschatten am Boden + bewegte Kleinigkeiten (userData.anim) ----------
const OHNE_SCHATTEN = new Set(['boden', 'wand', 'decke', 'person']);
const _b = new THREE.Box3();
function veredeln(model) {
  if (!model) return;
  model.root.updateMatrixWorld(true);
  const g = new THREE.Group(); g.name = 'kontaktschatten';
  for (const [id, p] of model.parts) {
    if (OHNE_SCHATTEN.has(id) || p.meta.hilfsobjekt) continue;
    _b.makeEmpty();
    p.obj.traverse((o) => { if (o.isMesh && !o.userData.effekt && o.geometry) { if (!o.geometry.boundingBox) o.geometry.computeBoundingBox(); _b.union(o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld)); } });
    if (_b.isEmpty() || _b.min.y * 1000 > 40) continue;
    const w = (_b.max.x - _b.min.x) * 1000, d = (_b.max.z - _b.min.z) * 1000;
    if (w > 2200 || d > 2200) continue;
    schattenfleck(g, [(_b.min.x + _b.max.x) * 500, 0, (_b.min.z + _b.max.z) * 500], w + 160, d + 160);
  }
  model.root.add(g);
  model.anim = [];
  model.root.traverse((o) => { if (o.userData.anim) model.anim.push({ o, pos: o.position.clone(), rot: o.rotation.clone(), scale: o.scale.clone() }); });
}
function animiere(model, t) {
  for (const { o, pos, rot, scale } of model?.anim ?? []) {
    const a = o.userData.anim;
    if (a.pendel) o.position[a.pendel.achse] = pos[a.pendel.achse] + Math.sin(t * Math.PI * 2 * a.pendel.hz) * a.pendel.weg;
    if (a.dreh) o.rotation[a.dreh.achse] = rot[a.dreh.achse] + t * a.dreh.rad;
    if (a.pulsieren) { const k = a.pulsieren.min + (1 - a.pulsieren.min) * (0.5 + 0.5 * Math.sin(t * Math.PI * 2 * a.pulsieren.hz)); o.scale.set(scale.x * k, scale.y * k, scale.z); }
  }
}

function rebuild() {
  $('error').hidden = true;
  for (const m of [state.current, state.previous]) if (m) { scene.remove(m.root); disposeModel(m); }
  state.current = state.previous = null;
  try {
    state.current = buildModel(steps, state.index, state.params, { hinweise: true });
    state.previous = state.index > 0 ? buildModel(steps, state.index - 1, state.params) : null;
  } catch (err) {
    showError(err);
  }
  veredeln(state.current); veredeln(state.previous);
  if (state.current) scene.add(state.current.root);
  if (state.previous) scene.add(state.previous.root);
}

/** Regler verändert → Modell sofort neu bauen; Kamera und Auswahl bleiben. */
function setParam(name, value) {
  state.params[name] = value;
  const keep = state.selected;
  rebuild();
  selectPart(keep);
  applyVisibility();
  renderPanel({ keepParams: true });
}

function goTo(index, { fly = false } = {}) {
  index = Math.max(0, Math.min(steps.length - 1, index));
  state.index = index;
  state.hint = null;
  // Ein Schritt kann beim Öffnen Reglerwerte vorgeben, damit das Neue sichtbar ist (z. B. Tisch ganz hoch)
  const vorgabe = steps[index].ansicht?.parameter;
  if (vorgabe) Object.assign(state.params, vorgabe);
  rebuild();
  selectPart(null);
  applyVisibility();
  renderPanel();
  if (fly && steps[index].kamera) flyTo(steps[index].kamera);
  if (location.hash !== `#schritt-${index}`) history.replaceState(null, '', `#schritt-${index}`);
}

// ---------- Panel ----------
function li(text, cls) { const el = document.createElement('li'); el.textContent = text; if (cls) el.className = cls; return el; }

// Regler (Parameter) – Definition im Schritt: parameter: { name: { label, min, max, start, schritt, einheit: 'cm'|'mm' } }
// Werte intern immer in mm; bei einheit 'cm' wird in cm angezeigt/eingegeben.
function renderParams() {
  const defs = Object.values(paramDefs(steps, state.index));
  $('sec-params').hidden = defs.length === 0;
  const rows = defs.map((d) => {
    const f = d.einheit === 'cm' ? 10 : 1;
    // gleiche Begrenzung wie ctx.param(): ein Wert aus einem früheren Schritt kann außerhalb des neuen Bereichs liegen
    const val = Math.min(d.max, Math.max(d.min, state.params[d.name] ?? d.start));
    const wrap = document.createElement('div');
    wrap.className = 'param';
    const label = document.createElement('label');
    label.htmlFor = `p-${d.name}`;
    label.textContent = d.label;
    const range = document.createElement('input');
    range.type = 'range'; range.id = `p-${d.name}`;
    range.min = d.min / f; range.max = d.max / f; range.step = (d.schritt ?? f) / f; range.value = val / f;
    const num = document.createElement('input');
    num.type = 'number'; num.inputMode = 'decimal';
    num.min = range.min; num.max = range.max; num.step = range.step; num.value = val / f;
    num.setAttribute('aria-label', `${d.label} in ${d.einheit ?? 'mm'}`);
    const unit = document.createElement('span'); unit.className = 'unit'; unit.textContent = d.einheit ?? 'mm';
    const hint = document.createElement('small'); hint.textContent = `${d.min / f}–${d.max / f} ${d.einheit ?? 'mm'}`;
    const apply = (v, from) => {
      v = Math.min(d.max / f, Math.max(d.min / f, Number(v)));
      if (!Number.isFinite(v)) return;
      if (from !== range) range.value = v;
      if (from !== num) num.value = v;
      setParam(d.name, Math.round(v * f));
    };
    range.addEventListener('input', () => apply(range.value, range));
    num.addEventListener('change', () => apply(num.value, num));
    const line = document.createElement('div'); line.className = 'param-line';
    line.append(range, num, unit);
    wrap.append(label, line, hint);
    // Voreinstellungen (Modi) als Knöpfe, z. B. Sitzen / Stehen / Max
    if (d.presets?.length) {
      const bar = document.createElement('div'); bar.className = 'presets';
      for (const pr of d.presets) {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = d.einheit === '' ? pr.label : `${pr.label} · ${pr.wert / f} ${d.einheit ?? 'mm'}`;
        if (val === pr.wert) b.className = 'active';
        b.addEventListener('click', () => {
          apply(pr.wert / f);
          bar.querySelectorAll('button').forEach((x) => x.classList.toggle('active', x === b));
        });
        bar.appendChild(b);
      }
      range.addEventListener('input', () => bar.querySelectorAll('button').forEach((x, i) => x.classList.toggle('active', Number(range.value) * f === d.presets[i].wert)));
      wrap.appendChild(bar);
    }
    wrap.dataset.seit = d.seit;
    wrap.dataset.name = d.name;
    return wrap;
  });
  // Nur die Regler dieses Schritts (+ Tischhöhe) offen zeigen, die übrigen eingeklappt
  const wichtig = (w) => Number(w.dataset.seit) === state.index || w.dataset.name === 'tischhoehe';
  const weitere = rows.filter((w) => !wichtig(w));
  const kinder = rows.filter(wichtig);
  if (weitere.length) {
    const det = document.createElement('details'); det.className = 'mehr-regler';
    const sum = document.createElement('summary'); sum.textContent = `Weitere Regler (${weitere.length})`;
    det.append(sum, ...weitere);
    kinder.push(det);
  }
  if (defs.some((d) => d.klick)) {
    const tipp = document.createElement('p'); tipp.className = 'tipp';
    tipp.textContent = 'Tipp: Schubladen, Klappen, Türen, Drucker, Knöpfe und Stream-Deck-Tasten direkt im Modell antippen.';
    kinder.unshift(tipp);
  }
  $('params').replaceChildren(...kinder);
}

function renderPanel({ keepParams = false } = {}) {
  if (!keepParams) renderParams();
  const s = steps[state.index];
  $('step-counter').textContent = `Schritt ${state.index} / ${steps.length - 1}`;
  $('step-title').textContent = s.titel;
  $('step-short').textContent = s.kurz ?? '';
  $('step-desc').replaceChildren(...(s.beschreibung ?? []).map((t) => li(t)));
  renderHintList();
  renderHintCard();

  const qs = s.offeneFragen ?? [];
  $('sec-questions').hidden = qs.length === 0;
  $('step-questions').replaceChildren(...qs.map((t) => li(t)));

  if (state.current) {
    const ch = diff(state.current, state.previous, state.index);
    const name = (m, id) => m.parts.get(id).meta.name;
    const items = [
      ...ch.neu.map((id) => li(`neu: ${name(state.current, id)}`, 'c-new')),
      ...ch.geaendert.map((id) => li(`geändert: ${name(state.current, id)}`, 'c-changed')),
      ...ch.entfernt.map((id) => li(`entfernt: ${name(state.previous, id)}`, 'c-removed')),
    ];
    $('step-changes').replaceChildren(...(items.length ? items : [li('keine Teile verändert')]));

    const rows = [...state.current.parts.entries()].map(([id, p]) => {
      const tr = document.createElement('tr');
      tr.dataset.id = id;
      if (p.addedIn === state.index) tr.className = 'r-new';
      else if (p.changedIn === state.index) tr.className = 'r-changed';
      for (const t of [p.meta.name, p.meta.masse ?? '–', String(p.addedIn)]) {
        const td = document.createElement('td'); td.textContent = t; tr.appendChild(td);
      }
      tr.addEventListener('click', () => selectPart(id));
      return tr;
    });
    $('parts').querySelector('tbody').replaceChildren(...rows);
  }

  const dots = steps.map((st, i) => {
    const el = document.createElement('li');
    const b = document.createElement('button');
    b.textContent = i;
    b.title = `${i}: ${st.titel}`;
    if (i === state.index) b.setAttribute('aria-current', 'step');
    if (i < state.index) b.className = 'done';
    b.addEventListener('click', () => goTo(i, { fly: true }));
    el.appendChild(b);
    return el;
  });
  const tl = $('timeline-dots');
  tl.replaceChildren(...dots);
  // aktuellen Schritt in der (auf dem Handy scrollbaren) Leiste sichtbar machen – ohne scrollIntoView (altes Safari)
  const akt = dots[state.index];
  if (akt && tl.scrollWidth > tl.clientWidth) tl.scrollLeft = Math.max(0, akt.offsetLeft - tl.offsetLeft - (tl.clientWidth - akt.offsetWidth) / 2);
  $('b-prev').disabled = state.index === 0;
  $('b-next').disabled = state.index === steps.length - 1;
}

// ---------- Auswahl per Klick ----------
let selectionOverlay = null;
function selectPart(id) {
  if (selectionOverlay) { scene.remove(selectionOverlay); selectionOverlay.traverse((o) => { o.geometry?.dispose(); o.material?.dispose?.(); }); selectionOverlay = null; }
  state.selected = id;
  document.querySelectorAll('#parts tr.selected').forEach((r) => r.classList.remove('selected'));
  if (!id || !state.current?.parts.has(id)) { $('sec-selected').hidden = true; return; }
  const p = state.current.parts.get(id);
  selectionOverlay = edgesFor(p.obj, 0x1f6feb);
  scene.add(selectionOverlay);
  document.querySelector(`#parts tr[data-id="${CSS.escape(id)}"]`)?.classList.add('selected');
  const dl = document.createElement('dl');
  const entries = { ID: id, ...p.meta, 'hinzugefügt in Schritt': p.addedIn, 'zuletzt geändert in Schritt': p.changedIn };
  for (const [k, v] of Object.entries(entries)) {
    if (v === undefined || k === 'name') continue;
    const dt = document.createElement('dt'); dt.textContent = k;
    const dd = document.createElement('dd'); dd.textContent = String(v);
    dl.append(dt, dd);
  }
  const h = document.createElement('h3'); h.textContent = p.meta.name;
  $('selected').replaceChildren(h, dl);
  $('sec-selected').hidden = false;
}

const raycaster = new THREE.Raycaster();
let downAt = null;
renderer.domElement.addEventListener('pointerdown', (e) => { downAt = [e.clientX, e.clientY]; });
renderer.domElement.addEventListener('pointerup', (e) => {
  if (!downAt || Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) > 4 || !state.current) return;
  const r = renderer.domElement.getBoundingClientRect();
  const ndc = new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  raycaster.setFromCamera(ndc, camera);
  const hit = raycaster.intersectObject(state.current.root, true).find((h) => h.object.visible && h.object.userData.partId);
  const aktion = hit && aktionFuer(hit.object);
  if (aktion && fuehreAus(aktion)) return;   // Bedienelement angetippt → ausführen statt auswählen
  selectPart(hit ? hit.object.userData.partId : null);
});
// Mauszeiger: Hand über bedienbaren Teilen (nur Maus, gedrosselt)
let hoverZeit = 0;
renderer.domElement.addEventListener('pointermove', (e) => {
  if (e.pointerType !== 'mouse' || !state.current || e.buttons) return;
  const jetzt = performance.now(); if (jetzt - hoverZeit < 120) return; hoverZeit = jetzt;
  const r = renderer.domElement.getBoundingClientRect();
  raycaster.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1), camera);
  const hit = raycaster.intersectObject(state.current.root, true).find((h) => h.object.visible && h.object.userData.partId);
  const a = hit && aktionFuer(hit.object);
  renderer.domElement.style.cursor = a && aktionZiele(a) ? 'pointer' : '';
});

// ---------- Bedienung im Modell: Teile/Knöpfe antippen ----------
// Ein Mesh kann userData.aktion tragen ({ label, setze: {param: wert}, umschalten: 'param', werte: [...] }),
// sonst gilt: Regler mit klick: ['teil-id', 'praefix-'] schalten beim Antippen des Teils um (klickWerte oder min/max).
function aktionFuer(obj) {
  for (let o = obj; o; o = o.parent) if (o.userData && o.userData.aktion) return o.userData.aktion;
  const id = obj.userData.partId;
  for (const d of Object.values(paramDefs(steps, state.index))) {
    if (d.klick && d.klick.some((k) => (k.endsWith('-') ? id.startsWith(k) : id === k))) return { label: d.label, umschalten: d.name, werte: d.klickWerte };
  }
  return null;
}
function aktionZiele(aktion) {
  const defs = paramDefs(steps, state.index), ziel = {};
  if (aktion.setze) for (const k of Object.keys(aktion.setze)) if (defs[k]) ziel[k] = Math.min(defs[k].max, Math.max(defs[k].min, aktion.setze[k]));
  const d = aktion.umschalten && defs[aktion.umschalten];
  if (d) {
    const w = aktion.werte && aktion.werte.length ? aktion.werte : [d.min, d.max];
    const jetzt = state.params[d.name] ?? d.start;
    let i = 0; w.forEach((v, k) => { if (Math.abs(v - jetzt) < Math.abs(w[i] - jetzt)) i = k; });
    ziel[d.name] = Math.min(d.max, Math.max(d.min, w[(i + 1) % w.length]));
  }
  return Object.keys(ziel).length ? ziel : null;
}
function fuehreAus(aktion) {
  const ziel = aktionZiele(aktion);
  if (!ziel) { if (aktion.setze || aktion.umschalten) { toast(`${aktion.label} – funktioniert ab dem Schritt „Bedienung“`); return true; } return false; }
  toast(aktion.label);
  animiereParams(ziel);
  return true;
}
let toastTimer = null;
function toast(text) {
  let el = $('toast');
  if (!el) { el = document.createElement('div'); el.id = 'toast'; el.className = 'toast'; host.appendChild(el); }
  el.textContent = text; el.classList.add('sichtbar');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('sichtbar'), 1600);
}
let anim = null;
function animiereParams(ziel) {
  const defs = paramDefs(steps, state.index);
  const start = {}; for (const k of Object.keys(ziel)) start[k] = state.params[k] ?? defs[k].start;
  if (anim) cancelAnimationFrame(anim);
  const t0 = performance.now(), dauer = 450;
  const schritt = () => {
    const t = Math.min(1, (performance.now() - t0) / dauer), e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    for (const k of Object.keys(ziel)) {
      const d = defs[k], diskret = d.max - d.min <= 10;
      state.params[k] = diskret || t === 1 ? ziel[k] : Math.round(start[k] + (ziel[k] - start[k]) * e);
    }
    if (t < 1) { zwischenbild(); anim = requestAnimationFrame(schritt); return; }
    anim = null; state.animiert = false;
    const k0 = Object.keys(ziel)[0];
    setParam(k0, ziel[k0]);
  };
  state.animiert = true;
  anim = requestAnimationFrame(schritt);
}
/** Während einer Bewegung nur das aktuelle Modell neu bauen (ohne Vergleich) – schneller. */
function zwischenbild() {
  for (const m of [state.current, state.previous]) if (m) { scene.remove(m.root); disposeModel(m); }
  state.previous = null;
  try { state.current = buildModel(steps, state.index, state.params, { hinweise: true }); } catch (err) { state.current = null; showError(err); return; }
  veredeln(state.current);
  scene.add(state.current.root);
  clearOverlay();
  applyVisibility();
}

// ---------- Bedienung ----------
$('b-prev').addEventListener('click', () => goTo(state.index - 1, { fly: true }));
$('b-next').addEventListener('click', () => goTo(state.index + 1, { fly: true }));
document.querySelectorAll('[data-view]').forEach((b) => b.addEventListener('click', () => {
  flyTo(b.dataset.view === 'schritt' ? steps[state.index].kamera ?? VIEWS.perspektive : VIEWS[b.dataset.view]);
}));
const bindToggle = (id, key) => $(id).addEventListener('change', (e) => { state[key] = e.target.checked; applyVisibility(); });
bindToggle('t-diff', 'showDiff');
bindToggle('t-dims', 'showDims');

// Leisten zuklappbar: auf dem Handy startet alles eingeklappt, Maßzahlen aus (verdecken sonst das Modell)
const handy = window.matchMedia && window.matchMedia('(max-width: 860px)').matches;
function setMenu(offen) {
  $('toolbars').classList.toggle('zu', !offen);
  $('b-menu').setAttribute('aria-expanded', String(offen));
  $('b-menu-text').textContent = offen ? 'Einklappen' : 'Ansicht & Anzeige';
}
$('b-menu').addEventListener('click', () => setMenu($('toolbars').classList.contains('zu')));
setMenu(!handy);
bindToggle('t-alle-masse', 'showAllDims');
// Punkte im Modell antippbar
labelRenderer.domElement.addEventListener('click', (e) => {
  const pin = e.target.closest && e.target.closest('.hinweis-pin');
  if (pin) selectHint(Number(pin.dataset.nr));
});
bindToggle('t-helpers', 'showHelpers');
bindToggle('t-hints', 'showHints');
const setCompare = (on) => { if (state.comparePrev === on || (on && !state.previous)) return; state.comparePrev = on; applyVisibility(); };
$('b-raumlicht').addEventListener('click', naechstesRaumlicht);
const hold = $('b-prev-hold');
hold.addEventListener('pointerdown', () => setCompare(true));
for (const ev of ['pointerup', 'pointerleave', 'pointercancel']) hold.addEventListener(ev, () => setCompare(false));

const flip = (id) => { const el = $(id); el.checked = !el.checked; el.dispatchEvent(new Event('change')); };
window.addEventListener('keydown', (e) => {
  if (e.target.closest?.('input, textarea')) return;
  const viewKeys = { 1: 'perspektive', 2: 'vorne', 3: 'oben', 4: 'links', 5: 'rechts' };
  if (e.key === 'ArrowRight') goTo(state.index + 1, { fly: true });
  else if (e.key === 'ArrowLeft') goTo(state.index - 1, { fly: true });
  else if (e.key === 'Home') goTo(0, { fly: true });
  else if (e.key === 'End') goTo(steps.length - 1, { fly: true });
  else if (e.key === 'v' || e.key === 'V') setCompare(true);
  else if (e.key === 'd' || e.key === 'D') flip('t-diff');
  else if (e.key === 'm' || e.key === 'M') flip('t-dims');
  else if (e.key === 'h' || e.key === 'H') flip('t-helpers');
  else if (e.key === 'n' || e.key === 'N') flip('t-hints');
  else if (e.key === 'l' || e.key === 'L') naechstesRaumlicht();
  else if (e.key === 'c' || e.key === 'C') flyTo(steps[state.index].kamera ?? VIEWS.perspektive);
  else if (viewKeys[e.key]) flyTo(VIEWS[viewKeys[e.key]]);
  else return;
  e.preventDefault();
});
window.addEventListener('keyup', (e) => { if (e.key === 'v' || e.key === 'V') setCompare(false); });
window.addEventListener('hashchange', () => {
  const n = readHash();
  if (n !== null && n !== state.index) goTo(n, { fly: true });
});

function readHash() {
  const m = location.hash.match(/schritt[-=](\d+)/);
  return m ? Number(m[1]) : null;
}

// ---------- Größe & Render-Loop ----------
function resize() {
  const w = host.clientWidth, h = host.clientHeight;
  renderer.setSize(w, h);
  labelRenderer.setSize(w, h);
  camera.aspect = w / h;
  // Hochformat (Handy): vertikalen Bildwinkel vergrößern, damit seitlich nichts abgeschnitten wird
  // (Handy: etwas enger, damit das Modell größer erscheint – Ränder der Bühne dürfen abgeschnitten werden)
  const hfovHalf = THREE.MathUtils.degToRad(camera.aspect < 1 ? 21 : 27);
  camera.fov = camera.aspect >= 1.4 ? 40 : Math.min(80, THREE.MathUtils.radToDeg(2 * Math.atan(Math.tan(hfovHalf) / camera.aspect)));
  camera.updateProjectionMatrix();
}
if ('ResizeObserver' in window) new ResizeObserver(resize).observe(host);
else window.addEventListener('resize', resize);
resize();

const clock = new THREE.Clock();
renderer.setAnimationLoop(() => {
  const dt = clock.getDelta();
  if (camTween) {
    camTween.t = Math.min(1, camTween.t + dt / 0.7);
    const k = 1 - Math.pow(1 - camTween.t, 3);
    camera.position.lerpVectors(camTween.fromPos, camTween.toPos, k);
    controls.target.lerpVectors(camTween.fromTarget, camTween.toTarget, k);
    if (camTween.t >= 1) camTween = null;
  }
  controls.update();
  animiere(state.current, clock.elapsedTime);
  renderer.render(scene, camera);
  labelRenderer.render(scene, camera);
});

// ---------- Start ----------
const start = readHash() ?? steps.length - 1;
goTo(start);
flyTo(steps[state.index].kamera ?? VIEWS.perspektive, true);

// Test-/Automatisierungs-Schnittstelle (tools/check.mjs, tools/screenshot.mjs)
window.__desk = {
  count: steps.length,
  // Test: Teil antippen (erstes Mesh mit Aktion; optional nach Aktions-Label filtern)
  tippe: (id, label) => {
    const p = state.current && state.current.parts.get(id); if (!p) return null;
    let a = null;
    p.obj.traverse((o) => { if (!a && o.isMesh) { const x = aktionFuer(o); if (x && (!label || x.label === label)) a = x; } });
    if (!a) return null; fuehreAus(a); return a.label;
  },
  goTo: (n) => goTo(n),
  view: (name) => flyTo(name === 'schritt' ? steps[state.index].kamera ?? VIEWS.perspektive : VIEWS[name], true),
  current: () => state.index,
  parts: () => state.current ? [...state.current.parts.entries()].map(([id, p]) => ({ id, ...p.meta, addedIn: p.addedIn, changedIn: p.changedIn })) : [],
  bounds: (id) => {
    const b = new THREE.Box3(), o = state.current.parts.get(id).obj;
    o.updateWorldMatrix(true, true);
    o.traverse((k) => { if (k.isMesh && !k.userData.effekt) b.expandByObject(k, false); });
    if (b.isEmpty()) b.setFromObject(o);
    return { min: b.min.toArray().map((v) => Math.round(v * 1000)), max: b.max.toArray().map((v) => Math.round(v * 1000)) };
  },
  // Für tools/kollision.mjs: jedes Mesh als orientierte Box (lokale Geometrie-Box + Weltmatrix), nach Teil gruppiert.
  meshBoxen: () => {
    const out = [];
    for (const [id, p] of state.current.parts) {
      if (p.meta && p.meta.hilfsobjekt) continue;
      p.obj.updateWorldMatrix(true, true);
      p.obj.traverse((k) => {
        if (!k.isMesh || k.userData.effekt || !k.visible || !k.geometry) return;
        let v = k; while (v) { if (!v.visible) return; v = v.parent; }
        const m = k.material; if (m && (m.opacity < 0.3 || m.blending === THREE.AdditiveBlending)) return;
        if (!k.geometry.boundingBox) k.geometry.computeBoundingBox();
        const b = k.geometry.boundingBox;
        out.push({ id, typ: k.geometry.type, kabel: !!k.userData.kabel || k.geometry.type === 'TubeGeometry', min: b.min.toArray(), max: b.max.toArray(), m: k.matrixWorld.elements.slice() });
      });
    }
    return out;
  },
  error: () => ($('error').hidden ? null : $('error').textContent),
  params: () => Object.values(paramDefs(steps, state.index)),
  werte: () => ({ ...state.params }),
  setParam: (name, value) => setParam(name, value),
  raumlicht: (name) => setRaumlicht(name),
  kamera: (pos, ziel) => { camTween = null; camera.position.set(...pos); controls.target.set(...ziel); controls.update(); },
  ready: true,
};
