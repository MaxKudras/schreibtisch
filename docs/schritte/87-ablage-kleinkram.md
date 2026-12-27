# Schritt 87 (Aufgabe 93): Ablage + Kleinkram

## Erklärung des Nutzers (wortgetreu, Sprachnachricht 11.12.)

> „Schredder. Teebeutel, Zollstock, Powerbanks, Teelichter. Hanteln. B13–B19 mache (Versteckkasten, Schredder, Ladefach Powerbanks, Locher/Tacker/Zollstock/Duct Tape/Taschentücher, Collegeblock-Ablage + Pinselhalter).“

## Was gebaut wird

Versteckkasten in der Platte, Schredder auf dem Mülleimer, Ladefach für Powerbanks, Locher/Tacker, Taschentücher, Teebeutel, Teelichter, Zollstock + Duct Tape, Hanteln, Pinsel- und Collegeblock-Halter.

- Versteckkasten: bündiger Walnuss-Deckel (10 × 12,5 cm) rechts vorne in der Platte – sieht aus wie Tischfläche, 2 Grifflöcher, darunter ein Einsatz im Hohlraum (USB-Sticks, Mini-Werkzeug). Antippen hebt ihn heraus.
- Schredder: Schneidwerk sitzt auf dem vorderen Teil des Mülleimers im rechten Schrank (Papierfach vorne, Restmüll aus der Röhre hinten).
- Eck-Regal-Schenkel, Ebene 0: geschlossenes Ladefach mit 4 Powerbanks (Klappe zur Seite), Locher, Tacker, Taschentuch-Box.
- Ebene 1: Teedose mit Teebeuteln (neben dem Steinzeit-Topf). Ebene 2: 3 Teelichter im Glas auf Metallschale – mit Abstand zu Papier und Pflanzen.
- Zollstock + Duct Tape am SKÅDIS rechts. 2 Kurzhanteln (2 × 3 kg) im Ständer rechts neben dem Tisch.
- Seitenteil, fester Streifen am Haupttisch: Pinselhalter (8 Pinsel) und schräger Halter für Collegeblöcke/Skizzen.

## Teile / betroffene IDs

| ID |
|---|
| `versteckkasten` |
| `schredder` |
| `ladefach-powerbank` |
| `buero-kleinkram` |
| `teedose` |
| `teelichter` |
| `zollstock-tape` |
| `hanteln` |
| `pinsel-college` |

Lage und Maße: Konstanten oben im Code + Hinweis-Punkte (Details).

## Offene Fragen / Annahmen

- Collegeblock-Halter in den 20-cm-Streifen (der äußere Streifen ist mit Kabeldurchlässen und Pflanze belegt) – ok?
- Teelichter: echte Flamme oder LED-Teelichter (sicherer neben Papier/Lösungsmitteln)? Echt angenommen, mit Metallschale.
- Hantelgewicht 3 kg angenommen.

## Korrektur 12.12. (Überlappungs-Prüfung mit `npm run kollision`)

- Collegeblock-Halter bei X −720 (Lehne nach hinten geneigt), wegen neuem Kabeldurchlass. Versteckkasten flacher (Deckel 7 mm, Filzmulde 12 mm) bei X 760…860, Z 1580…1705. Schredder ist jetzt ein Bodengerät neben dem Schrank (X 975…1135, Z 1230…1510, 38 cm hoch) – auf dem Müllrohr kollidierte er. Duct Tape bei X 540, Zollstock bei X 796; Ladefach-Klappe öffnet nach links.
