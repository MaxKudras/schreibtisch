---
name: vorschau-teilen
description: Veröffentlicht den aktuellen Stand der Schreibtisch-Seite als privates Claude-Artifact (mehrere Dateien), damit der Nutzer sie in der Claude-App/im Browser 3D ansehen kann. Verwenden nach einem fertigen Schritt oder wenn der Nutzer die Seite sehen will.
---

# Vorschau als Artifact teilen

1. `npm run check` muss grün sein.
2. Falls noch nicht geschehen: `guide` (topic `pages`) des claude-artifacts-Servers lesen.
3. Dateien mit `publish_files` hochladen – `as` = Pfad relativ zum Repo:
   `index.html`, `src/**`, `vendor/three/**` (nur die .js-Dateien), keine `node_modules/`, `shots/`, `tools/`.
   Dateiliste: `git ls-files index.html src vendor | grep -v LICENSE`.
4. Erstes Mal: ohne `slug`, Titel „Schreibtisch – Schritt für Schritt“, icon `desk` bzw. `3d`.
   Slug + Version in `docs/artifact.md` notieren (Datei anlegen, committen).
   Danach: `slug` + `base_version` (aus `docs/artifact.md` bzw. `get_artifact`) und vorher `list_files`
   aufrufen; entfernte Step-Dateien in `remove` angeben.
5. Link an den Nutzer geben (mit `#schritt=N` für einen bestimmten Schritt, falls die Artifact-URL Hashes durchreicht).
