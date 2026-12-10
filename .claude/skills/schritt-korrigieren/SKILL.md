---
name: schritt-korrigieren
description: Korrigiert einen bereits gebauten Schritt des Schreibtisch-Modells oder setzt ihn zurück. Verwenden, wenn der Nutzer sagt, dass ein Schritt falsch ist, etwas anders sein soll, oder zu einer Vorstufe zurück will.
---

# Schritt korrigieren / zurücksetzen

## Was will der Nutzer?
1. **Nur anschauen** („zeig mir nochmal Schritt 3“) → nichts ändern; Link/Hinweis `#schritt-3`, Timeline, Taste V.
2. **Schritt K ist falsch** → Schritt K korrigieren (unten).
3. **Alles ab Schritt K verwerfen** → nachfragen, ob die Schritte > K wirklich gelöscht werden sollen
   (sie bleiben in der Git-Historie). Dann Step-Dateien + Specs entfernen, `index.js` anpassen,
   Commit `Schritte K+1..N verworfen`.
4. **Alten Stand aus Git wiederherstellen** → `git log --oneline -- src/steps/KK-*.js`, Datei mit
   `git show <commit>:<pfad>` holen (kein `reset --hard`, keine History umschreiben).

## Korrektur von Schritt K
1. Änderung zuerst in `docs/schritte/KK-*.md` eintragen (Abschnitt „Korrekturen“ mit Datum + Nutzertext).
2. `src/steps/KK-*.js` anpassen. **IDs nicht umbenennen**, sonst brechen spätere Schritte,
   die per `ctx.get/update` darauf zugreifen.
3. Wirkung auf spätere Schritte prüfen: `grep -n "<id>" src/steps/*.js` für jede geänderte ID.
   Hängen spätere Teile an der geänderten Geometrie (z. B. Bein unter Platte), müssen sie
   mitwandern – Nutzer informieren, wenn dafür spätere Schritte angepasst werden.
4. `npm run check` (alle Schritte!), dann `npm run shots -- K` und die Screenshots der
   betroffenen späteren Schritte ansehen.
5. Commit `Schritt KK korrigiert: <was>`; Nutzer berichten, welche späteren Schritte sich dadurch mitverändert haben.
