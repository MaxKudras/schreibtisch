# Schritt 93 (Aufgabe 99): Drucker + Archiv

## Erklärung des Nutzers (wortgetreu, 12.12.)

> „drucker und archive sind gewünscht gucke das es gut hinpasst wo du es hin packst“

Bezug: `docs/zukunftsplan.md` (Drucker/Archiv als Wunsch), Ablage aus Schritt 87.

## Was gebaut wird

- Büro-Sideboard auf dem Boden links neben dem Seitenteil, Front zum Raum (+Z), Schubladen ziehen nach vorne.
- Obendrauf A4-Multifunktionsdrucker; Antippen „druckt“ ein Blatt (Regler `buero_druck`).
- Obere Schublade „Papier/Toner“, untere große Schublade „Archiv – erledigt“ mit Hängeregistern nach Jahr
  (Regler `buero_schublade`: 0 zu, 1 Papier, 2 Archiv; Antippen schaltet weiter).

## Warum dort

- Links vom Seitenteil ist der Boden frei; die Orga-Wand am Seitenteil endet bei X −1070, das Sideboard beginnt bei X −1100
  → auch bei Sitzhöhe (71,5 cm) hängt nichts hinein (`npm run kollision` bei 715/1100/2000 ohne Treffer).
- Vom Stuhl erreichbar, ohne den Beinraum oder die Werkstatt-Ecke zu belegen.

## Maße

| Maß | Wert | Quelle |
|---|---|---|
| Sideboard | X −1550…−1100, Z 1900…2450, H 700 mm (45 × 70 × 55 cm) | Annahme |
| Abstand zum Seitenteil | 100 mm | aus Lage |
| Schublade Papier | Y 520…670, Auszug 350 | Annahme |
| Schublade Archiv | Y 60…510, Auszug 420, 16 Hängemappen | Annahme |
| Drucker | 400 × 270 × 360 mm, Oberkante 970 | typischer A4-Laser-MFP (Annahme) |

## Teile / IDs

| ID | |
|---|---|
| `sideboard` | Korpus + Walnuss-Deckplatte |
| `sideboard-schublade-papier` | Schublade Papier/Toner |
| `sideboard-schublade-archiv` | Schublade Archiv (Hängeregister) |
| `buero-drucker` | A4-Drucker |

## Offene Fragen / Annahmen

- Platz links neben dem Seitenteil angenommen – passt der Platz im Zimmer?
- Drucker-Größe angenommen – gibt es schon ein Modell?
