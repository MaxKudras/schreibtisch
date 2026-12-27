---
name: schritt-pruefen
description: Prüft einen oder alle Schritte des Schreibtisch-Modells visuell und technisch (Render-Fehler, Maße gegen Spezifikation, Screenshots aus mehreren Ansichten). Verwenden nach jeder Änderung oder wenn der Nutzer fragt, ob etwas stimmt.
---

# Schritt prüfen

Argument: Schrittnummer (z. B. `3`), Bereich (`2-5`) oder leer = alle.

1. `npm run check` – technische Prüfung aller Schritte (Exceptions, Konsolenfehler, Teile unter Y=0).
2. Screenshots: einzelner Schritt → `npm run shots -- N` (6 Ansichten);
   Bereich → `npm run shots -- A-B schritt vorne oben`. Dateien in `shots/` mit Read ansehen.
3. Maße messen statt schätzen: `npm run masse -- N` listet jedes Teil mit Bounding-Box
   (min → max in mm, Größe, seit/geändert in Schritt). `--json` für maschinenlesbare Ausgabe.
4. Mit `docs/schritte/NN-*.md` vergleichen: jedes Teil der Maßtabelle vorhanden? Maße ±1 mm?
   Position? Neue/geänderte/entfernte Teile wie beabsichtigt (Panel „Änderungen gegenüber vorher“)?
5. Ergebnis als kurze Liste: ✓ stimmt / ✗ Abweichung (Soll, Ist, Datei:Zeile).
