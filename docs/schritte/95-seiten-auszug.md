# Schritt 95 (Aufgabe 101): Seiten-Auszug hinter den Monitoren

## Erklärung des Nutzers (wortgetreu, 12.12.)

> „ich will immernoch wissen wie ich den bereich hinter den monitoren am besten nutze“ –
> zum Seiten-Auszug: „ja aber wofür und unnötig overengeniert will ich auch nicht haben“

Grundlage: `docs/zukunftsplan.md`, Abschnitt „## 8. Fläche hinter den Monitoren“ (Zeilen 116–127), Variante A (manuell) + D.

## Wofür (Antwort auf „wofür“)

Hinter den Monitoren kommt man nur mit dem Arm über/neben die Monitore. Deshalb dort:
- **im Schlitten** (mit einem Zug vor dir): Dinge, die man *ab und zu* braucht – Adapter, Speicherkarten, Ersatz-Akkus, Kabel-Bibliothek;
- **fest hinten auf der Platte** (Variante D): Dinge, die man nie anfasst – Netzteile, Hubs, KVM-Matrix (sind schon da).

Nicht overengineered: kein Motor, keine Elektronik, keine Sensoren.

## Maße

| Maß | Wert | Quelle |
|---|---|---|
| Schlitten | X 80…950, Z 1012…1162, 870 × 100 × 150 mm | zukunftsplan §8 (90 × 15 × 10 cm), an Monitor-Stange (X ±25) angepasst |
| Höhe über Platte | 135 mm (Kabelklappe, Geräte-Stapel ≤ 9 cm, Kabel darunter frei) | aus Lage |
| Auszug | 0…450 mm nach rechts (Regler `seitenauszug`, Antippen) | auf 45 cm begrenzt wegen Bodenpflanze |
| Träger | 2 Alu-Pfosten 30 × 20 mm + Querträger auf der Platte | Annahme |

## Teile / IDs

| ID | |
|---|---|
| `seiten-auszug-traeger` | Pfosten + Schiene (fest an der oberen Platte) |
| `seiten-auszug` | Schlitten mit 4 Boxen |

## Offene Fragen / Annahmen

- Auszug 45 cm statt 60–90 cm (Pflanze rechts) – reicht das, oder soll die Pflanze etwas weg?
- Box-Belegung ist ein Vorschlag.
