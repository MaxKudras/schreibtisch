# Schritt 72 (Aufgabe 74): Eck-Regal + Schubladen-Turm (fährt mit)

## Erklärung des Nutzers (wortgetreu, Sprachnachricht 11.12.)

> „Turm: teile es auf, dass der Schubladen-Turm und die Schubladen-Regale separat sind. Die Regale sollen dort, wo sie waren, auf den Tisch gepackt werden. Zurzeit ist der Turm, wo in Zukunft die Wand hinkommt, also kein Platz dort. Der Schubladen-Turm-Part muss umgebaut werden, da es noch nicht das ist, was ich wollte. Ich wollte viele kleine Schubladen haben, die sollen genau unter dem Regal-Turm sein, nur auf der Unterseite des Tisches. Unter ihm soll dann nichts im Weg sein, damit er sich mit dem Tisch bewegen kann. (Korrektur 11.12.; ursprünglich: … diesen Bereich will ich nutzen, um dort unten kleine Schubladen, Organisationsdinger … darüber Regale … coole Sachen … beides an der oberen Tischplatte befestigt …)“

## Was gebaut wird

Hinten links auf der Platte ein offenes Regal (Ladestation, Totenkopf, Getränke, Deko); genau darunter an der Unterseite ein Turm mit 12 kleinen Schubladen. Beides fährt mit.

- Regal 35 × 25 cm auf der Platte hinten links (vorher stand dort das Laufband; links außen kommt später die Wand hin).
- Ebene 0 (Platte): Ladestation + linker Lautsprecher. Ebene 1 (30 cm): Getränke-Tablett. Ebene 2 (62 cm): Totenkopf mit Brille, Edelsteine, Laborglas. Oben (88 cm): Geode, Pflanze, Mikroskop, Gold/Silber.
- Darunter an der Unterseite der Platte: Schubladen-Turm 11,5 × 25 cm, 60 cm hoch, 12 kleine Schubladen (je 5 cm) zu dir hin – antippen öffnet sie.
- Damit er mitfahren kann, ist darunter alles frei: untere Platte dort 10 × 26 cm ausgeschnitten, linker Schrank hinten auf die Schubladen-Tiefe gekürzt (Bein läuft jetzt frei dahinter), Klapp-Schublade K1 entfällt.
- Schwenkleuchte steht jetzt rechts neben dem Regal (X −570, Z 1230) – weiter hinten links in der Ecke.

## Teile / betroffene IDs

| ID |
|---|
| `unterplatte` |
| `magnetschiene-unten` |
| `schrank-links` |
| `schranklicht` |
| `kippschublade-h1` |
| `eck-regal` |
| `ladestation` |
| `totenkopf` |
| `getraenke-ecke` |
| `eck-regal-deko` |
| `schubladen-turm` |
| `turm-schublade-N` |

Lage und Maße: Konstanten oben im Code + Hinweis-Punkte (Details).

## Offene Fragen / Annahmen

- Der Turm ist nur 11,5 cm breit: rechts davon steht das linke Tischbein (X −797), links die Lochwand-Seite/Whiteboard. Breiter geht nur, wenn das Bein woanders hin kommt.
- Inhalt der 12 Schubladen angenommen (Handcreme, Batterien, Putztücher …) – was soll rein?
- Regal 35 × 25 cm, 88 cm hoch angenommen. Bei Tischhöhe 200 cm stößt die Deko an die Decke (wie die Monitore).
- Unterste Schublade in Höhe der unteren Platte (65 cm) lässt sich nur halb öffnen (Airbrush-Kammer davor).

## Korrektur 12.12. (Überlappungs-Prüfung mit `npm run kollision`)

- Magnetschiene an der Kante Z 1150 um die Kabel-Wirbelsäule herum geteilt (X bis −765 / ab −675). Turm-Schubladen, die unter die Oberkante der unteren Platte reichen, öffnen nicht (Hinweis-Detail erklärt das). Geode 16 mm höher.
