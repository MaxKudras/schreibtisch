# Schritt 94 (Aufgabe 100): Mehr Beinfreiheit (Test)

## Erklärung des Nutzers (wortgetreu, 12.12.)

> „A) PC in den rechten Schrank: erstmal testweise“ – „B) USV: flach hinten“ – „C) 3D-Drucker raus: erkläre ausführlicher“

C wird nur erklärt (Bericht + `docs/zukunftsplan.md`), nicht gebaut.

## Was gebaut wird

- **A (Test, Regler `pc_ort`: 0 alter Platz, 1 Schrank):** PC steht im linken Fach des rechten Schranks.
  - Hinten in diesem Fach steht die rechte Tischsäule (X 653…747, Z 1275…1389) → vor ihr bleiben 38 cm Tiefe.
  - Ein Midi-Tower (45 cm tief) passt deshalb **nicht**; gebaut ist ein kompakter Micro-ATX-Tower 23 × 40 × 38 cm.
  - Schubladen 2–4 entfallen (samt Etiketten), Schublade 1 bleibt; davor eine Lüftungstür (Regler `pc_tuer`, Antippen).
  - Kabel hinter dem PC an der Säule vorbei, durch eine Tülle in der linken Schrankwand zum Hauptorganisierer.
- **B:** Tower-USV vom Boden ersetzt durch flache USV 43 × 8,5 × 23 cm, an 2 Winkeln unter dem Hauptorganisierer.

## Maße

| Maß | Wert | Quelle |
|---|---|---|
| Fach innen | X 468…748 (28 cm), Y 48…455 (41 cm), Z 1395…1782 (38 cm vor der Säule) | gemessen (`npm run masse`) |
| PC | X 493…723, Y 48…448, Z 1397…1777 | Gehäusegröße Annahme (z. B. Cooler Master Q300L ≈ 23 × 39 × 38 cm) |
| Tür | X 455…753, Y 42…455, 18 mm | wie die alten Fronten 2–4 |
| USV | X −200…230, Y 377…462, Z 1215…1445 | Annahme Slim-USV ~1000 VA |

## Teile / IDs

| ID | |
|---|---|
| `pc` | ersetzt (kompakter Tower im Schrank) – nur bei `pc_ort` = 1 |
| `pc-tuer`, `pc-kabel` | neu |
| `schublade-r2…r4` | entfernt (bei `pc_ort` = 1) |
| `usv` | ersetzt (flach) |

## Offene Fragen / Annahmen

- Kompakteres PC-Gehäuse nötig (max. 28 × 40 × 38 cm) – ok, oder alter Platz mit Midi-Tower?
- Schubladen 2–4 rechts fallen weg – brauchst du den Platz woanders?
- Leistung der flachen USV (~1000 VA) – reicht das?
