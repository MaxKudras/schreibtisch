# Schritt 92 (Aufgabe 98): Whiteboard auf Rollen

## Erklärung des Nutzers (wortgetreu, 12.12.)

> „Bewegliches Whiteboard (B20/B21) … mach das auch“ – „mach Bewegliches Whiteboard (B20/B21) das auch“

Bezug: `docs/abgleich-chatgpt.md`, Teil B, Zeilen B20 (fahrbares Whiteboard 80 × 120/140 cm, drehbar, neigbar,
Stiftablage, Magnetrand) und B21 (Modul-Boxen mit Magnetkarten: Homelab, Wissen, Projekte, Lernen, Frei).

## Was gebaut wird

- Freistehende Tafel auf Fahrgestell mit 4 feststellbaren Rollen, Parkplatz rechts neben dem Tisch.
- Tafel dreht um ihre Mitte (Regler `wb_drehung` 0° hochkant … 90° quer, Antippen schaltet) und neigt nach hinten (Regler `wb_neigung` 0–20°).
- Stiftablage (4 Stifte, Schwamm), Alu-Magnetrand, Beispiel-Kanban (TODO/DOING/DONE).
- Auf dem Boden des Fahrgestells 5 Modul-Boxen mit Farbetikett und Magnetkarten.

## Maße

| Maß | Wert | Quelle |
|---|---|---|
| Tafel | 800 × 1400 × 16 mm | B20 (140 gewählt, Annahme) |
| Magnetrand | 25 mm Alu | Annahme |
| Drehachse (Mitte Tafel) | Y 1250 | Annahme (Oberkante hochkant 1950) |
| Fahrgestell | 560 (X) × 640 (Z) mm, Ständer 40 × 40 | Annahme |
| Parkplatz (Mitte) | X 1700, Z 2650 | frei neben Befeuchter (X 1210–1410) |
| Boxen | 5 × 180 × 110 × 92 mm auf Y 324 | B21, Größe Annahme |
| Neigung | 0–20°, Start 8° | Annahme |

## Teile / IDs

| ID | |
|---|---|
| `whiteboard-mobil` | Tafel, Fahrgestell, Boxen (eine Gruppe) |

## Offene Fragen / Annahmen

- Größe 80 × 140 cm angenommen (du hattest 80 × 120 oder 140 genannt).
- Parkplatz rechts neben dem Tisch angenommen – oder lieber links neben dem Seitenteil?
