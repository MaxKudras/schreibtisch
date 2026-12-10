# Schreibtisch – Schritt für Schritt in 3D

Interaktive 3D-Planung meines (komplett over-engineerten) Schreibtischs. Jeder Schritt = ein Feature;
man kann frei zwischen allen Schritten vor- und zurückspringen und sieht, was neu/geändert/entfernt ist.

```bash
npm run dev      # http://localhost:8080/#schritt-0
npm run check    # alle Schritte headless rendern & prüfen
npm run shots -- 3   # Screenshots von Schritt 3 aus 6 Ansichten → shots/
npm run masse -- 3   # gemessene Maße aller Teile in Schritt 3
```

Bedienung: ← → Schritte · V gedrückt = vorheriger Schritt · D Änderungen · M Maße · H Hilfsobjekte · 1–5 Ansichten · Klick = Teil-Details.

Arbeitsweise und Konventionen: siehe [CLAUDE.md](CLAUDE.md).
