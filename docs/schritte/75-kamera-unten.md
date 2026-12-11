# Schritt 75 (Aufgabe 77): Kamera unten (rechts hinten unter der Platte)

## Erklärung des Nutzers (wortgetreu, Sprachnachricht 11.12.)

> „ich will auch eine Kamera … am SKÅDIS-Board haben oder irgendwo unten, also unter der höhenverstellbaren Platte, damit ich meinen Arbeitsbereich unten filmen kann, beziehungsweise wenn ich mal im Meeting bin und an einem Gerät arbeite, dass ich da alles sehe und verwalten kann. … (Antwort auf Rückfrage:) an der höhenverstellbaren Platte an der Unterseite an der Haupttischplatte rechts hinten“

## Was gebaut wird

Schwenkbare 4K-Kamera an der Unterseite der oberen Platte, rechts hinten – filmt die untere Werkfläche, fährt mit.

- Kleine PTZ-Kamera (4K, motorisch schwenk-/neigbar, Auto-Tracking) hängt an einem Winkel unter der oberen Hauptplatte, rechts hinten.
- Schaut schräg von hinten oben auf die ganze untere Werkfläche: Hände, Platinen, Router, Werkstücke – für Meetings, Reparatur-Doku, Tutorials.
- Je höher die Platte, desto mehr sieht sie (bei 1,30 m ca. 1,2 m Bildbreite). Im Sitzen steckt sie im Schlitz hinten – dort ist keine untere Platte, also keine Kollision.
- Ein USB-C-Kabel zum Kabelkanal; Bild geht auf die unteren Monitore bzw. ins Meeting (Schritt 76).

## Teile / betroffene IDs

| ID |
|---|
| `kamera-unten` |

Lage und Maße: Konstanten oben im Code + Hinweis-Punkte (Details).

## Offene Fragen / Annahmen

- PTZ-Kamera (schwenkbar) angenommen statt fester Webcam – so kann sie jeder Stelle der Werkfläche folgen. Oder lieber fest + Weitwinkel?
- Lage X 860 / Z 1110 (direkt hinter dem Schlitz-Rand, rechts neben der Lochwand-Mitte) angenommen.
