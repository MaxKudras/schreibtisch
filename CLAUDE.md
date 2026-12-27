# Schreibtisch – 3D-Planung Schritt für Schritt

Dieses Projekt ist eine einzelne HTML-Seite (`index.html`), die den (bewusst
over-engineerten) Schreibtisch des Nutzers **Schritt für Schritt** in 3D zeigt.
Jeder Schritt ist ein Feature, das der Nutzer vorher ausführlich erklärt.
Man kann jederzeit zu jedem früheren Schritt zurückspringen und sieht farbig,
was sich gegenüber dem Vorschritt geändert hat.

Sprache im Projekt: **Deutsch** (UI-Texte, Kommentare, Commit-Messages, Antworten an den Nutzer).

## Das Konzept (Kurzfassung – Details in `docs/plan.md`)

- **Zwei Tische übereinander**, beide L-Form (Hauptteil 200 × 80 cm, Seitenteil links 60 × 100 cm nach vorne (seit Schritt 6; vorher 120)):
  - **oben** höhenverstellbar (3 Säulen, Modi *Sitzen 75 / Stehen 110 / Max 200 cm*), Walnuss 2 cm mit Blende → 6 cm Optik.
    Hauptteil = Arbeitsplatz mit Monitoren; Seitenteil = Künstler-/Allzweck-Ecke.
  - **unten** fest auf 65 cm, Walnuss 4 cm, Säulen fahren durch Löcher. Hauptteil unten = Bastel-/Werkstatt-Ecke,
    Seitenteil unten = Whiteboard-/Künstler-Ecke.
- Je höher die obere Platte, desto mehr wird die untere nutzbar – alles, was an der oberen Platte hängt
  (Kabel, Müllröhre, SKÅDIS), muss **bei jeder Höhe** funktionieren und darf nie mit der unteren Platte kollidieren.
- Schwarze Boxen um die Beine (Stauraum, Homelab, 3D-Drucker) – Details noch zu klären.

## Ablauf der Zusammenarbeit (vom Nutzer festgelegt – IMMER einhalten)

1. **Backlog:** `docs/plan.md` ist die Aufgabenliste (Reihenfolge, Abhängigkeiten, Status). Status pflegen.
2. **Eine Aufgabe = ein Schritt.** Aufgabe bauen → prüfen → im Modell zeigen → committen/veröffentlichen.
   Seit 10.12. (Nutzer: „arbeite alle Aufgaben Schritt für Schritt ab“): danach direkt mit der nächsten Aufgabe
   weitermachen, bis der Nutzer etwas anderes sagt. Unklares nicht blockierend erfragen, sondern als Annahme
   (`platzhalter`/`offeneFragen`) bauen und gesammelt melden.
3. **Im Modell zeigen, was gemacht wurde:** in jedem Schritt `ctx.hinweis(text, [x, y, z], { masse: [...], details: [...] })`
   für jede wichtige Änderung und eine `kamera`, die genau darauf schaut. Der Nutzer will **nur die Daten zu den
   Punkten** sehen: Standardmäßig zeigt der Viewer nur die Maßlinien, die in `masse` eines Punkts stehen; Antippen
   eines Punkts zeigt nur dessen Maße + `details`. Jede neue Maßlinie deshalb einem Punkt zuordnen.
   Handy zuerst denken: nichts darf das Modell dauerhaft verdecken – alles Überlagernde ist zuklappbar.
4. **Notizen-Eingang:** Sagt der Nutzer nebenbei etwas, das nicht zur laufenden Aufgabe gehört → in
   `docs/notizen.md` eintragen (mit Aufgabennummer). Beim Start jeder Aufgabe dort nachsehen.
5. Unklarheiten der Aufgabe **vor** dem Bauen klären (AskUserQuestion mit Vorschlägen). Der Nutzer diktiert per
   Sprache: Zahlen und Einheiten können verrutschen („4 mm“ meinte 4 cm) – bei Zweifel nachfragen.
6. Neue Ideen von Claude nur als Vorschlag (Abschnitt „Vorschläge“ in `docs/plan.md`), nie ungefragt bauen.
7. Verweise auf Dateien immer **genau**: Datei + Abschnitt (Überschrift) und/oder Zeile – nie nur „steht in Datei X“ (Nutzer 12.12.).

## Arbeitsweise (wichtigste Regeln)

1. **Ein Schritt = genau ein Feature, das der Nutzer erklärt hat.** Nichts dazuerfinden.
   Fehlt ein Maß oder ist etwas mehrdeutig: **nachfragen**, nicht raten. Wenn trotzdem
   ein Platzhalter nötig ist, Material `platzhalter` (rosa, halbtransparent) verwenden
   und die Annahme unter `offeneFragen` eintragen.
2. **Erst Spezifikation, dann Code.** Die Erklärung des Nutzers kommt wortgetreu nach
   `docs/schritte/NN-kurzname.md` (Vorlage: `docs/schritte/_vorlage.md`), inklusive einer
   Tabelle aller daraus abgeleiteten Maße. Erst danach `src/steps/NN-kurzname.js` schreiben.
3. **Nach jedem Schritt prüfen:** `npm run check` (muss grün sein) und
   `npm run shots -- NN` – die Screenshots ansehen und mit der Spezifikation vergleichen.
4. **Ein Commit pro Schritt**, Message `Schritt NN: <Titel>`. So kann man auch per Git
   zu jedem Stand zurück (`git log --oneline`).
5. **Frühere Schritte nur ändern, wenn der Nutzer es sagt.** Eine Änderung an Schritt K
   wirkt auf alle Schritte > K – danach ALLE Schritte mit `npm run check` prüfen und
   Screenshots der betroffenen Schritte ansehen. Commit: `Schritt KK korrigiert: …`.
6. Dem Nutzer nach jedem Schritt kurz melden: was gebaut wurde, welche Maße verwendet
   wurden, welche Annahmen/offenen Fragen es gibt.

Dafür gibt es Projekt-Skills: `/neuer-schritt`, `/schritt-korrigieren`, `/schritt-pruefen`, `/vorschau-teilen`
und Agenten in `.claude/agents/` (siehe unten).

## Befehle

| Befehl | Zweck |
|---|---|
| `npm run dev` | lokaler Server → http://localhost:8080/#schritt-3 (ES-Module laufen nicht über `file://`) |
| `npm run check` (`START=77` = erst ab Schritt 77) | rendert alle Schritte headless in Chromium; Fehler, doppelte IDs, Teile unter dem Boden → Exit 1 |
| `npm run shots` | Screenshot jedes Schritts (Schritt-Kamera) nach `shots/` |
| `npm run shots -- 3` | Schritt 3 aus allen 6 Ansichten |
| `HANDY=1 npm run shots -- 6 schritt` | Screenshot in iPhone-Größe (375 × 667) |
| `npm run shots -- 2-4 vorne oben` | Bereich + bestimmte Ansichten (`schritt, perspektive, vorne, oben, links, rechts`) |
| `npm run masse -- 3` | alle Teile von Schritt 3 mit gemessener Bounding-Box in mm |
| `npm run kollision -- 3` (`PARAMS="tischhoehe=715"`, Bereich `1-95`) | Teile, die sich durchdringen (Mesh gegen Mesh); Gewolltes steht in `ERLAUBT` in `tools/kollision.mjs` |
| `npm run build` | `dist/index.html` bauen – eine Datei mit allem, läuft auf altem iOS-Safari |
| `CHECK_DIST=1 NO_WEBGL2=1 npm run check` | gebaute Datei prüfen und dabei ein Gerät ohne WebGL2 simulieren |
| `npm run vendor` | Three.js aus `node_modules` nach `vendor/three` kopieren (nur bei Versions-Update) |

Playwright/Chromium sind in der Cloud-Umgebung vorinstalliert (nicht neu installieren).
Lokal ggf. `npm i -D playwright && npx playwright install chromium`.

## Architektur

```
index.html              Layout, Import-Map (three → vendor/three)
src/main.js             Szene, Licht, Kamera, Navigation, Diff-Anzeige, Panel – NICHTS Modell-Spezifisches
src/style.css
src/lib/builder.js      Builder-API (ctx) für Schritte, Modellaufbau, Diff-Grundlage
src/lib/materials.js    Materialbibliothek (nur hier Farben/Oberflächen definieren)
src/steps/index.js      Reihenfolge aller Schritte (neue Schritte HINTEN anhängen)
src/steps/NN-name.js    ein Schritt = ein Modul
docs/schritte/NN-name.md  Spezifikation des Schritts (Nutzer-Erklärung + Maßtabelle)
tools/                  serve.mjs, check.mjs, screenshot.mjs, vendor.mjs
vendor/three/           Three.js 0.162.0 (eingecheckt, keine CDN-Abhängigkeit) – bewusst r162:
                        letzte Version mit WebGL1-Fallback (altes iPhone des Nutzers!). Nicht ohne Rückfrage updaten.
dist/index.html         Build-Ergebnis (gitignored): EINE Datei, ES2017, ohne Import-Map
.github/workflows/pages.yml  baut dist/ und veröffentlicht auf GitHub Pages (bei Push auf main)
```

**Prinzip:** Schritt N wird angezeigt, indem die Schritte `0..N` der Reihe nach auf ein
leeres Modell angewendet werden. Für den Vergleich wird zusätzlich `0..N-1` gebaut.
Teile mit gleicher ID gelten als „dasselbe Teil“ → daraus entstehen *neu / geändert / entfernt*.
Deshalb: **IDs sind stabil und eindeutig** (kebab-case, deutsch, z. B. `platte`, `bein-links`,
`monitor-arm-rechts`). Nie eine ID für ein anderes Teil wiederverwenden.

## Koordinatensystem & Einheiten (verbindlich)

- **Alle Maße in Millimetern.** (Das Modell wird intern ×0,001 auf Meter skaliert.)
- **X** = Breite: links (−) → rechts (+), aus Sicht des Sitzenden. `X = 0` = Tischmitte.
- **Y** = Höhe: `Y = 0` = Fußboden, nach oben (+).
- **Z** = Tiefe: `Z = 0` = Wand hinter dem Tisch, zum Sitzenden hin (+).
- „Links/rechts“ immer aus Sicht der Person, die am Tisch sitzt.
- Größen bei `box`: `size: [Breite X, Höhe Y, Tiefe Z]`.
- Position: `from: [x, y, z]` = Ecke **links-unten-hinten** (min. Koordinaten) – bevorzugt,
  weil Maße meist von Kanten aus angegeben werden. Alternativ `center: [x, y, z]`.
- Rotation: `rotation: [x°, y°, z°]` in Grad.

## Aufbau eines Schritts

```js
// src/steps/03-monitorarm.js
export default {
  titel: 'Monitorarm links',                 // kurz, erscheint in Timeline + Panel
  kurz: 'Gasdruck-Arm an der hinteren Kante.',// ein Satz
  beschreibung: ['…', '…'],                   // Stichpunkte: WAS und WARUM
  offeneFragen: ['Klemme oder Durchbohrung?'],// Annahmen/Unklarheiten – sonst weglassen
  kamera: { position: [x, y, z], ziel: [x, y, z] }, // in METERN, optional
  build(ctx) {
    ctx.box('platte', { size: [1600, 25, 800], from: [-800, 725, 0], material: 'eiche', name: 'Tischplatte' });
    ctx.cylinder('bein-links', { radius: 30, height: 725, center: [-700, 362.5, 400], material: 'stahl_schwarz' });
    ctx.update('platte', (obj, meta) => { /* ändern → als „geändert“ markiert */ });
    ctx.replace('platte', () => ctx.box('platte', { … }));   // neu bauen, gleiche ID
    ctx.remove('alter-teil');
    ctx.dim('mass-plattenbreite', { from: [-800, 760, 820], to: [800, 760, 820] }); // Maßlinie
  },
};
```

**Regler (Parameter):** Ein Schritt kann `parameter: { tischhoehe: { label, min, max, start, schritt, einheit: 'cm' } }`
deklarieren (Werte immer in mm; `einheit: 'cm'` nur für die Anzeige). Im `build` liefert `ctx.param('tischhoehe')`
den aktuellen Wert. Das Panel zeigt Schieberegler + Zahlenfeld; jede Änderung baut das Modell sofort neu.
Regler gelten auch in allen späteren Schritten. `npm run check` testet jeden Regler an Minimum und Maximum.
Alles, was von einem Regler abhängt (z. B. Säulenlänge, Maßlinien), muss aus dem Reglerwert berechnet werden.

**Antippen im Modell (Bedienung):** Ein Regler kann `klick: ['teil-id', 'praefix-']` (+ optional `klickWerte: [...]`)
deklarieren – Antippen eines passenden Teils schaltet den Regler um (min ↔ max bzw. durch `klickWerte`, mit kurzer Bewegung).
Ein einzelnes Mesh (z. B. ein Knopf) kann `userData.aktion = { label, setze: { regler: wert }, umschalten: 'regler', werte }` tragen.
Neue bewegliche Teile deshalb immer mit `klick` an ihren Regler hängen.

`ctx.hinweis(text, [x, y, z], { masse, details })` setzt eine nummerierte, antippbare Markierung (nur im gerade angezeigten
Schritt sichtbar); `masse` = IDs der zugehörigen Maßlinien, `details` = Zeilen für die Info-Karte.

**Licht-Effekte** (ohne Post-Processing, WebGL1-tauglich, `src/lib/effekte.js`): `ctx.glow(gruppe, [x,y,z], durchmesser, farbe, stärke)`
(Halo), `ctx.lichtkegel(gruppe, von, nach, radius, farbe, stärke)`, `ctx.lichtfleck(gruppe, mitte, breite, tiefe, farbe, stärke)`,
`ctx.leistenGlow(gruppe, mitte, länge, breite, 'x'|'z', farbe, stärke)`. Effekte sind additiv, werfen keinen Schatten, sind nicht
antippbar und zählen nicht zu Bounding-Boxen. Echte Lichter (`PointLight`/`SpotLight`) immer mit Reichweite, damit sie nicht durch
Platten auf den Boden scheinen. Viewer: Schalter **Raumlicht** (Taste L: Tag / Abend / Nacht) – Screenshots mit `RAUMLICHT=nacht`,
Regler mit `PARAMS="licht=2,tischhoehe=1500"`.

Weitere ctx-Funktionen: `ctx.group(id, meta)` (mehrere Meshes = ein Teil), `ctx.add(id, object3d, meta)`,
`ctx.get(id)`, `ctx.has(id)`, `ctx.removeDim(id)`, `ctx.mat(name)`, `ctx.THREE`.
`meta.hilfsobjekt: true` → wird mit dem Schalter „Hilfsobjekte“ ausgeblendet.
Eigene Meshes in einer Gruppe: Koordinaten ebenfalls in mm.

Materialien (`src/lib/materials.js`): `eiche, nussbaum, walnuss, decke, birke_multiplex, stahl_schwarz, stahl_weiss,
alu, kunststoff_schwarz, kunststoff_weiss, filz_grau, glas, bildschirm, led_warm, led_rgb, boden, wand,
hilfsobjekt, platzhalter` u. v. m. (Liste in der Datei). Neue Materialien dort ergänzen, nicht im Schritt.
Holz/Boden/Wand/Alu haben prozedurale Texturen in Weltkoordinaten (`src/lib/texturen.js`). Bildinhalte (Monitore,
Tasten, Gerätefronten, Whiteboard) liegen als Canvas-Zeichnungen in `src/steps/_bildschirme.js`, `_tasten.js`, `_fronten.js`.
`userData.anim = { pendel | dreh | pulsieren }` an einem Objekt → der Viewer bewegt es (z. B. Druckkopf).
Werkzeuge: `node tools/nah.mjs <schritt> "[x,y,z]" "[zx,zy,zz]"` (Nahaufnahme), `node tools/tempo.mjs` (Neuaufbau-Zeit).

## Viewer-Funktionen (für Erklärungen an den Nutzer)

- Timeline unten, ◀ ▶ oder Pfeiltasten; URL `#schritt-N` ist teil-/verlinkbar.
- „Änderungen“ (D): grün = neu, orange = geändert, rot transparent = entfernt.
- „Vorher ⇆“ gedrückt halten oder Taste **V**: zeigt den vorherigen Schritt.
- Ansichten 1–5 (3D, vorne, oben, links, rechts), C = Kamera des Schritts.
- Leisten über „☰“ zuklappbar (Handy: eingeklappt). Maße (M) – standardmäßig nur die zu den Punkten, Schalter „alle Maße“;
  Punkt antippen → Info-Karte. Hilfsobjekte/Raster (H), Markierungen (N). Klick auf Teil oder Zeile der Stückliste → Details.
- `window.__desk` = Test-API (`goTo`, `view`, `parts`, `bounds`, `error`, `params`, `setParam`) – von `tools/` benutzt.

## Alte Geräte (wichtig)

Der Nutzer schaut oft auf einem **alten iPhone** (kein Update mehr möglich). Die claude.ai-Artifact-Ansicht
läuft dort nicht („This browser isn't supported“). Deshalb:
- Hauptweg zum Ansehen: `dist/index.html` über GitHub Pages (Workflow `pages.yml`).
- Kein Code, der neueres Safari braucht, ohne Fallback: z. B. `structuredClone`, `Array.prototype.at`,
  `:has()`, Container Queries, Top-Level-await. Neue DOM-APIs ggf. in `src/lib/compat.js` nachrüsten.
- Nach UI-Änderungen: `npm run build && CHECK_DIST=1 NO_WEBGL2=1 npm run check`.

## Qualitätsregeln

- Keine externen Laufzeit-Abhängigkeiten (kein CDN). Three.js liegt in `vendor/`.
- `src/main.js` bleibt generisch; Modell-Logik gehört in `src/steps/`.
- Maße nie „schätzen, weil es gut aussieht“ – jede Zahl muss aus der Spezifikation stammen
  oder als Annahme in `offeneFragen` stehen.
- Physik-Plausibilität: Teile schweben nicht, durchdringen sich nicht (außer gewollt, z. B. Schraube),
  nichts unter Y = 0. Der Agent `masse-pruefer` hilft dabei.
- Nach Änderungen an `main.js`/`builder.js`: alle Schritte mit `npm run check` prüfen.

## Empfohlene Erweiterungen (in `.claude/settings.json` aktiviert)

- Plugin **frontend-design** (Anthropic) – für UI/Design-Arbeit am Viewer.
- Plugin **playwright** (Microsoft, MCP) – interaktives Klicken/Screenshots im Browser.
  Für die Routine-Prüfung reichen `npm run check` und `npm run shots`.
