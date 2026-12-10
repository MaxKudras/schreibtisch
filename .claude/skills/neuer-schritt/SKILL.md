---
name: neuer-schritt
description: Baut den nächsten Schritt/das nächste Feature des Schreibtischs als 3D-Modell, nachdem der Nutzer es erklärt hat. Verwenden, wenn der Nutzer ein neues Feature, Teil oder Bauteil seines Schreibtischs beschreibt ("nächster Schritt", "jetzt kommt …", "als Nächstes …").
---

# Neuen Schritt bauen

Ziel: Die Erklärung des Nutzers **fehlerfrei** in genau einen neuen Schritt übersetzen.
Lies zuerst `CLAUDE.md` (Koordinatensystem, ctx-API), falls nicht schon im Kontext.

## 0. Vorher
- Aufgabe in `docs/plan.md` auf 🔨 setzen; `docs/notizen.md` nach Einträgen für diese Aufgabe durchsuchen.

## 1. Verstehen & Rückfragen (VOR jedem Code)
- Liste alle Teile auf, die die Erklärung nennt, mit Maßen und Position.
- Prüfe für jedes Teil: Breite, Höhe, Tiefe, Position (an welcher Kante/Seite, Abstand),
  Material/Farbe, Bezug zu bestehenden Teilen (`window.__desk.parts()` bzw. bisherige Steps lesen).
- Fehlt etwas Wesentliches oder ist es mehrdeutig (z. B. „links“ – vom Sitzenden aus?
  „Höhe 75“ – Oberkante oder Unterkante?): **den Nutzer fragen** (AskUserQuestion, max. 4 Fragen,
  jeweils mit konkretem Vorschlag). Nur Kleinigkeiten dürfen als Annahme laufen – dann
  `platzhalter`-Material oder in `offeneFragen` dokumentieren.

## 2. Spezifikation schreiben
- `docs/schritte/NN-kurzname.md` aus `docs/schritte/_vorlage.md`. NN = nächste Nummer, zweistellig.
- Nutzertext wortgetreu, Maßtabelle mit Quelle pro Zahl, Abnahme-Kriterien.

## 3. Implementieren
- `src/steps/NN-kurzname.js` nach dem Muster in CLAUDE.md; in `src/steps/index.js` HINTEN anhängen.
- Stabile, sprechende IDs. Bestehende Teile nur per `ctx.update/replace/remove` ändern.
- Wichtige Maße zusätzlich als `ctx.dim(...)` einzeichnen (Breite, Höhe, Abstände).
- `kamera` so setzen, dass das neue Feature gut sichtbar ist (Meter!).
- Für jede wichtige Änderung `ctx.hinweis('Was hier gemacht wurde', [x, y, z], { masse: ['mass-…'], details: ['…'] })`
  setzen (Pflicht – der Nutzer will im Modell sehen, was passiert ist). Jede neue Maßlinie einem Punkt zuordnen:
  der Viewer zeigt standardmäßig NUR Maße, die in `masse` eines Punkts stehen; Antippen zeigt Maße + `details`.
- Ist das Feature bei Sitzhöhe verdeckt: `ansicht: { parameter: { tischhoehe: 2000 } }` – beim Öffnen des Schritts
  fährt der Tisch dorthin.
- Fehlt ein Material: in `src/lib/materials.js` ergänzen.
- Für komplexe Geometrie darf der Agent `modell-bauer` beauftragt werden (Spezifikationsdatei übergeben).

## 4. Prüfen (Pflicht)
- `npm run check` → muss „Alle N Schritte OK“ melden.
- `npm run shots -- NN` und `HANDY=1 npm run shots -- NN schritt` → mit Read ansehen. Stimmen Lage, Proportionen,
  Abstände mit der Maßtabelle? Ist das Feature von der Schritt-Kamera aus gut sichtbar?
- Bei Maßen/Statik/Ergonomie unsicher → Agent `masse-pruefer`. Für eine unabhängige
  Sichtprüfung → Agent `visueller-pruefer`.
- Fehler beheben, erneut prüfen.

## 5. Abschließen
- Commit: `Schritt NN: <Titel>` (nur die Dateien dieses Schritts + ggf. materials.js).
- Push auf den Arbeits-Branch. Optional `/vorschau-teilen`, damit der Nutzer es in der App sieht.
- `docs/plan.md`: Aufgabe auf ✅, Notizen als erledigt markieren.
- **STOPP – auf „weiter“ vom Nutzer warten.** Nicht mit der nächsten Aufgabe beginnen.
- Dem Nutzer melden (mit Verweis auf die nummerierten Markierungen): was gebaut wurde, verwendete Maße (kurz), Annahmen, offene Fragen,
  und dass er mit `#schritt-NN-1` bzw. Taste V den Vorher-Zustand sieht.
