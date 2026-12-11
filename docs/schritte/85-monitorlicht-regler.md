# Schritt 85 (Aufgabe 91): Monitorlicht-Regler: Bedienung

## Erklärung des Nutzers (wortgetreu, Sprachnachricht 11.12.)

> „B4 mache (Monitorlicht-Regler mit meiner Knopf-Logik: drücken an/aus, drehen Helligkeit, nochmal drücken Farbtemperatur, doppelt aus).“

## Was gebaut wird

Der flache Drehregler fürs Monitorlicht arbeitet jetzt genau so, wie du es beschrieben hast – unabhängig vom Dashboard.

- Drücken: Licht an/aus. Drehen: Helligkeit. Nochmal drücken: Drehen stellt jetzt die Farbtemperatur ein (warm 2700 K ↔ kalt 6500 K). Doppelt drücken: Licht aus.
- LED-Ring mit 16 Segmenten zeigt den Wert: im Helligkeits-Modus weiß, im Farb-Modus von orange (warm) bis blau (kalt).
- Funktioniert für sich (eigener Funk-Controller am Monitorlicht) – auch wenn PC und Dashboard aus sind; im Fokusmodus nur dieser Regler.
- Im Modell: Mitte antippen = an/aus, Ring antippen = Modus wechseln; Helligkeit und Farbtemperatur als Regler.

## Teile / betroffene IDs

| ID |
|---|
| `licht-drehregler` |
| `monitorlicht` |

Lage und Maße: Konstanten oben im Code + Hinweis-Punkte (Details).

## Offene Fragen / Annahmen

- Regler als Zylinder Ø 6 cm × 2,8 cm (flacher als breit) aus Schritt 16 übernommen.
