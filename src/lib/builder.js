// Builder-API für Schritte. ALLE Maße in Millimetern.
//
// Koordinatensystem (siehe CLAUDE.md):
//   X = Breite, von links (−) nach rechts (+), 0 = Mitte der Tischplatte
//   Y = Höhe, 0 = Fußboden, nach oben (+)
//   Z = Tiefe, 0 = Wand hinter dem Tisch, zum Nutzer hin (+)
//
// Jedes Teil hat eine eindeutige, stabile ID (z. B. 'platte', 'bein-links').
// Über die IDs erkennt die Ansicht, was in einem Schritt neu, geändert oder entfernt ist.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { CSS2DObject } from 'three/addons/renderers/CSS2DRenderer.js';
import { getMaterial } from './materials.js';
import * as effekte from './effekte.js';

const v3 = (a) => new THREE.Vector3(a[0], a[1], a[2]);

export class Model {
  constructor() {
    this.root = new THREE.Group();
    this.root.name = 'modell';
    this.root.scale.setScalar(0.001); // mm → m
    this.parts = new Map(); // id → { obj, meta, addedIn, changedIn }
    this.dims = new Map();  // id → { obj, addedIn }
    this.hinweise = [];     // [{ nr, text, obj }] – nummerierte Markierungen des angezeigten Schritts
    this.step = 0;
  }
}

/** Erzeugt den ctx, den ein Step in build(ctx) bekommt. */
export function createContext(model, stepIndex, params = {}, steps = [], { hinweise = false } = {}) {
  model.step = stepIndex;

  function register(id, obj, meta = {}) {
    if (model.parts.has(id)) {
      throw new Error(`Schritt ${stepIndex}: ID "${id}" existiert schon. Zum Ändern ctx.update/ctx.replace benutzen.`);
    }
    obj.name = id;
    obj.userData.partId = id;
    obj.traverse((o) => {
      if (o.isMesh && !o.userData.effekt) { o.castShadow = true; o.receiveShadow = true; o.userData.partId = id; }
    });
    model.root.add(obj);
    model.parts.set(id, { obj, meta: { ...meta }, addedIn: stepIndex, changedIn: stepIndex });
    return obj;
  }

  /** Position aus {from:[x,y,z]} (minimale Ecke links/unten/hinten) oder {center:[x,y,z]}. */
  function place(obj, size, opts) {
    if (opts.center) obj.position.copy(v3(opts.center));
    else if (opts.from) obj.position.set(opts.from[0] + size[0] / 2, opts.from[1] + size[1] / 2, opts.from[2] + size[2] / 2);
    else throw new Error('Position fehlt: "from" (Ecke links/unten/hinten) oder "center" angeben.');
    if (opts.rotation) obj.rotation.set(...opts.rotation.map(THREE.MathUtils.degToRad));
  }

  const ctx = {
    THREE,
    step: stepIndex,

    /**
     * Aktueller Wert eines Reglers (in mm bzw. Grundeinheit). Der Regler muss in diesem
     * oder einem früheren Schritt unter `parameter` deklariert sein.
     */
    param(name) {
      const def = paramDefs(steps, stepIndex)[name];
      if (!def) throw new Error(`Schritt ${stepIndex}: Parameter "${name}" ist in keinem Schritt ≤ ${stepIndex} deklariert.`);
      const v = params[name];
      return typeof v === 'number' && Number.isFinite(v) ? Math.min(def.max, Math.max(def.min, v)) : def.start;
    },

    /** Material per Name aus src/lib/materials.js */
    mat: getMaterial,

    /**
     * Quader. size = [Breite X, Höhe Y, Tiefe Z] in mm.
     * opts: { size, from | center, material, radius (Kantenradius mm), rotation [°,°,°], name, meta }
     */
    box(id, opts) {
      const s = opts.size;
      const geo = opts.radius
        ? new RoundedBoxGeometry(s[0], s[1], s[2], 4, opts.radius)
        : new THREE.BoxGeometry(s[0], s[1], s[2]);
      const mesh = new THREE.Mesh(geo, getMaterial(opts.material ?? 'platzhalter'));
      place(mesh, s, opts);
      return register(id, mesh, { name: opts.name ?? id, masse: `${s[0]} × ${s[1]} × ${s[2]} mm`, material: opts.material, ...opts.meta });
    },

    /**
     * Zylinder (Rohr, Bein, Kabel). Achse standardmäßig Y (senkrecht).
     * opts: { radius, height, center | from (Ecke der Bounding-Box), axis: 'x'|'y'|'z', material, segments }
     */
    cylinder(id, opts) {
      const geo = new THREE.CylinderGeometry(opts.radiusTop ?? opts.radius, opts.radius, opts.height, opts.segments ?? 32);
      const mesh = new THREE.Mesh(geo, getMaterial(opts.material ?? 'platzhalter'));
      const axis = opts.axis ?? 'y';
      const d = opts.radius * 2;
      const size = axis === 'x' ? [opts.height, d, d] : axis === 'z' ? [d, d, opts.height] : [d, opts.height, d];
      place(mesh, size, opts);
      if (axis === 'x') mesh.rotation.z = Math.PI / 2;
      if (axis === 'z') mesh.rotation.x = Math.PI / 2;
      return register(id, mesh, { name: opts.name ?? id, masse: `Ø ${d} × ${opts.height} mm`, material: opts.material, ...opts.meta });
    },

    /** Beliebiges eigenes THREE.Object3D (Koordinaten in mm) registrieren. */
    add(id, object3d, meta = {}) {
      return register(id, object3d, { name: meta.name ?? id, ...meta });
    },

    /** Licht-Effekte (additiv, ohne Schatten, nicht antippbar) – siehe src/lib/effekte.js. */
    glow: effekte.glow,
    lichtkegel: effekte.lichtkegel,
    lichtfleck: effekte.lichtfleck,
    leistenGlow: effekte.leistenGlow,

    /** Leere Gruppe, in die man mehrere Meshes hängt; zählt als EIN Teil. */
    group(id, meta = {}) {
      return register(id, new THREE.Group(), { name: meta.name ?? id, ...meta });
    },

    has: (id) => model.parts.has(id),
    get(id) {
      const p = model.parts.get(id);
      if (!p) throw new Error(`Schritt ${stepIndex}: Teil "${id}" gibt es nicht. Vorhanden: ${[...model.parts.keys()].join(', ')}`);
      return p.obj;
    },

    /** Bestehendes Teil verändern; es wird in diesem Schritt als "geändert" markiert. */
    update(id, fn) {
      const obj = ctx.get(id);
      const p = model.parts.get(id);
      fn(obj, p.meta);
      p.changedIn = stepIndex;
      return obj;
    },

    /** Teil durch neue Version ersetzen (gleiche ID) – gilt als "geändert". */
    replace(id, factory) {
      const old = model.parts.get(id);
      ctx.remove(id);
      const obj = factory();
      const p = model.parts.get(id);
      if (p && old) { p.addedIn = old.addedIn; p.changedIn = stepIndex; }
      return obj;
    },

    remove(id) {
      const p = model.parts.get(id);
      if (!p) throw new Error(`Schritt ${stepIndex}: remove("${id}") – Teil existiert nicht.`);
      model.root.remove(p.obj);
      model.parts.delete(id);
    },

    /**
     * Maßlinie zwischen zwei Punkten (mm). label optional – Standard ist die Länge in mm.
     * opts: { from, to, label, color }
     */
    dim(id, opts) {
      const a = v3(opts.from), b = v3(opts.to);
      const len = Math.round(a.distanceTo(b));
      const g = new THREE.Group();
      const color = opts.color ?? 0xe4572e;
      const lineMat = new THREE.LineBasicMaterial({ color, depthTest: false, transparent: true });
      g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([a, b]), lineMat));
      // Endstriche
      const dir = b.clone().sub(a).normalize();
      const perp = Math.abs(dir.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
      for (const p of [a, b]) {
        const t = perp.clone().multiplyScalar(20);
        g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([p.clone().sub(t), p.clone().add(t)]), lineMat));
      }
      g.children.forEach((l) => (l.renderOrder = 999));
      const el = document.createElement('div');
      el.className = 'dim-label';
      el.textContent = opts.label ?? `${len} mm`;
      const label = new CSS2DObject(el);
      label.position.copy(a.clone().add(b).multiplyScalar(0.5));
      g.add(label);
      g.name = id;
      g.userData.isDim = true;
      if (model.dims.has(id)) throw new Error(`Schritt ${stepIndex}: Maß-ID "${id}" existiert schon.`);
      model.root.add(g);
      model.dims.set(id, { obj: g, addedIn: stepIndex });
      return g;
    },

    /**
     * Nummerierte Markierung im Modell: zeigt dem Nutzer, WO etwas gemacht wurde.
     * Nur für den gerade angezeigten Schritt sichtbar (in früheren Schritten ignoriert).
     * punkt in mm, text = kurze Erklärung (erscheint nummeriert im Panel).
     * opts.masse = IDs der Maßlinien, die zu diesem Punkt gehören (nur diese werden standardmäßig gezeigt),
     * opts.details = weitere Zeilen, die beim Antippen des Punkts erscheinen.
     */
    hinweis(text, punkt, { masse = [], details = [] } = {}) {
      if (!hinweise) return;
      const nr = model.hinweise.length + 1;
      const el = document.createElement('div');
      el.className = 'hinweis-pin';
      el.textContent = String(nr);
      el.title = text;
      const pin = new CSS2DObject(el);
      pin.position.copy(v3(punkt));
      pin.userData.isHinweis = true;
      model.root.add(pin);
      el.dataset.nr = String(nr);
      model.hinweise.push({ nr, text, obj: pin, el, masse, details });
    },

    removeDim(id) {
      const d = model.dims.get(id);
      if (!d) throw new Error(`Schritt ${stepIndex}: removeDim("${id}") – Maß existiert nicht.`);
      model.root.remove(d.obj);
      model.dims.delete(id);
    },
  };
  return ctx;
}

/** Baut das Modell für die Schritte 0..upTo (inklusive) frisch auf. */
/** Alle Regler-Definitionen der Schritte 0..upTo (spätere überschreiben frühere gleichen Namens). */
export function paramDefs(steps, upTo) {
  const defs = {};
  for (let i = 0; i <= upTo && i < steps.length; i++) {
    for (const [name, def] of Object.entries(steps[i].parameter ?? {})) defs[name] = { ...def, name, seit: i };
  }
  return defs;
}

export function buildModel(steps, upTo, params = {}, { hinweise = false } = {}) {
  const model = new Model();
  for (let i = 0; i <= upTo; i++) {
    try {
      steps[i].build(createContext(model, i, params, steps, { hinweise: hinweise && i === upTo }));
    } catch (err) {
      err.message = `Fehler in Schritt ${i} („${steps[i].titel}“): ${err.message}`;
      throw err;
    }
  }
  return model;
}

/** Gibt GPU-Ressourcen eines Modells frei. */
export function disposeModel(model) {
  model.root.traverse((o) => {
    if (o.geometry) o.geometry.dispose();
    if (o.isCSS2DObject) o.element.remove();
  });
}
