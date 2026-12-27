# Schritt 83 (Aufgabe 88): Eck-Regal L-förmig

## Erklärung des Nutzers (wortgetreu, Sprachnachricht 11.12.)

> „ebenso soll der trum regal dort L förmig sein und es soll noch auf der linksen seite der hauptplatte sein zu dem wo du es gerade hast extra. (Aus der ChatGPT-Liste: … Mineralien, Erz, Edelsteine … Knochen, Mammutknochen … so ein Pfeil von Steinzeit oder so oder einen Topf aus der Steinzeit oder ein Fossil …)“

## Was gebaut wird

Das Eck-Regal bekommt einen zweiten Schenkel an der linken Kante der Hauptplatte (20 × 38 cm) – zusammen ein L. Darin: Fossil, Mammutknochen, Erze, Steinzeit-Pfeilspitzen, Steinzeit-Topf.

- Bisheriger Teil bleibt hinten links (35 × 25 cm). Neu: Schenkel X −1000…−800, Z 1400…1780 an der linken Kante der Hauptplatte – gleiche Böden (30 / 62 / 88 cm), gleiche Stahlpfosten, durchgehende Walnuss-Böden → ein L.
- Ebene 1 (30 cm): Steinzeit-Topf + Vitrine mit 3 Pfeilspitzen aus Feuerstein.
- Ebene 2 (62 cm): Ammonit-Fossil auf Ständer + Erzstufen (Pyrit, Kupfererz).
- Oben (88 cm): Mammutknochen liegend auf zwei Haltern.
- Ebene 0 (Platte) bleibt frei. Fährt mit der Platte mit wie das ganze Regal.
- Die Mikrofon-Klemme stand genau dort → 195 mm nach rechts, vor den Schenkel.

## Teile / betroffene IDs

| ID |
|---|
| `mikrofon` |
| `freie-flaeche` |
| `eck-regal-schenkel` |
| `eck-regal-sammlung` |

Lage und Maße: Konstanten oben im Code + Hinweis-Punkte (Details).

## Offene Fragen / Annahmen

- „Links an der Hauptplatte“ als Schenkel nach vorne entlang der linken Kante verstanden – richtig? (Alternative: L nach rechts hinter die Monitore.)
- Tiefe des Schenkels 20 cm angenommen (freie Fläche links vorne schrumpft auf 25 × 33 cm).
- Sammlerstücke als Beispiel-Objekte (Größen angenommen) – deine echten Stücke?

## Korrektur 12.12. (Überlappungs-Prüfung mit `npm run kollision`)

- Mikrofon um 27 cm (statt 19,5 cm) nach rechts versetzt – sonst Kollision mit dem L-Schenkel.
