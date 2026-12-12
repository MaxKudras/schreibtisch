# Schritt 82 (Aufgabe 80): Lautsprecher umgestellt

## Erklärung des Nutzers (wortgetreu, Sprachnachricht 11.12.)

> „ebenso gtefällt mir die lage des mittleren lautsprechers noch nicht. er ist biregndwie im weg. und die seiten alutsprecher sollen weiter nach hinten.“

## Was gebaut wird

Center-Lautsprecher von der Platte genommen (Phantom-Mitte), Satelliten 68 mm weiter nach hinten.

- Der Center vor dem Leisten-Monitor ist weg – die Fläche zwischen Tastatur und Monitoren ist frei.
- Die Mitte kommt jetzt als „Phantom-Center“ aus beiden Satelliten (DSP im Subwoofer-Verstärker). Am Schreibtisch sitzt man genau im Dreieck – das klingt so sogar sauberer.
- Satelliten 68 mm weiter nach hinten: Z 1172–1282 (vorher 1240–1350), direkt hinter der Kabelklappe. Links bleibt er auf Ebene 0 des Eck-Regals.
- Subwoofer bleibt auf dem Boden.

## Teile / betroffene IDs

| ID |
|---|
| `lautsprecher` |

Lage und Maße: Konstanten oben im Code + Hinweis-Punkte (Details).

## Offene Fragen / Annahmen

- Center ganz weg (Phantom-Mitte) angenommen. Alternative: schmale Soundbar UNTER dem Ultrawide, dann müsste der Leisten-Monitor 6 cm nach vorne – lieber so?
- Satelliten gerade nach vorne (nicht eingedreht), damit der rechte nicht unter den Hochkant-Monitor ragt.

## Korrektur 12.12. (Überlappungs-Prüfung mit `npm run kollision`)

- Bezugswerte angepasst an Korrektur Schritt 46: Satelliten vorher Z 1195…1305, Center 22 × 6 × 8 cm bei Z 1318…1398; freier Streifen X −110…110. Seiten-Lautsprecher jetzt 23 mm (statt 68 mm) weiter hinten als vorher.
