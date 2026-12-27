---
name: vorschau-teilen
description: Veröffentlicht den aktuellen Stand der Schreibtisch-Seite als privates Claude-Artifact (mehrere Dateien), damit der Nutzer sie in der Claude-App/im Browser 3D ansehen kann. Verwenden nach einem fertigen Schritt oder wenn der Nutzer die Seite sehen will.
---

# Vorschau teilen

**Hauptweg (funktioniert auf dem alten iPhone):** GitHub Pages. `npm run build && CHECK_DIST=1 NO_WEBGL2=1 npm run check`,
dann committen/pushen – der Workflow `.github/workflows/pages.yml` veröffentlicht bei Push auf `main`.
Die claude.ai-Artifact-Ansicht unten läuft auf dem alten iPhone NICHT, nur am Computer / neueren Geräten.

## Zusätzlich: Artifact (nur neuere Geräte)

1. `npm run check` muss grün sein.
2. Falls noch nicht geschehen: `guide` (topic `pages`) des claude-artifacts-Servers lesen.
3. `npm run build`, dann `list_files`, dann `publish_files` mit slug + base_version (aus `docs/artifact.md`),
   `mode: "replace"` und genau EINER Datei: `{as: "index.html", path: "<repo>/dist/index.html"}`.
4. Neue Version in `docs/artifact.md` eintragen und committen.
5. Link an den Nutzer geben (mit `#schritt-N` für einen bestimmten Schritt, falls die Artifact-URL Hashes durchreicht).
