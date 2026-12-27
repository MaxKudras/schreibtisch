# Schritt 27: Alle Monitore richtig eingezeichnet

## Erklärung des Nutzers (wortgetreu, 11.12.)

> Ebenso möchte ich, dass du auch alle Monitore, die genannt habe, auch einzeichnest und auch drin hast.

Genannt (Aufgabe 8): Samsung 49″ Ultrawide (Hauptmonitor); darüber „auch ein großer Monitor … cooler, schöner, großer
Monitor … kein Ultrawide“; Seitenmonitor „länglich nach oben … vertikal“; „schmaler, langer Monitor unter meinem
Ultrawide“ (Musik, Discord, Einstellungen, Dokumente).

| ID | Modell (Annahme) | Maße |
|---|---|---|
| `monitor-ultrawide` | Samsung Odyssey 49″ 1800R | 1195 × 362 (+ Bild) |
| `monitor-oben` | 32″ 4K 16:9 | 712 × 420 |
| `monitor-leiste` | Bar-Display ~28″ | 700 × 130, 12° geneigt |
| `monitor-vertikal` | 27″ hochkant | 340 × 600, 25° gedreht |

## Korrektur 11.12. (Nutzer)

> „Der obere Monitor, der soll noch ein bisschen größer werden … Der obere Monitor, da sind so Sachen wie YouTube, irgendwelche Videos, Dokumentation, Tutorials, zusätzliche Arbeitsfenster, Monitoring. Beim unteren, länglicheren Monitor, da habe ich vielleicht Musik, Cheat Sheets, Legenden, Statusanzeigen, kleine Programme … Dann habe ich meinen seitlichen Monitor, da habe ich vielleicht Discord, Monitoring, Fortschrittsanzeichen, Hintergrundprogramme, Statusinformation, permanente Kommunikation.“

| Was | Vorher | Jetzt |
|---|---|---|
| Oberer Monitor | 32″ 16:9, 712 × 420 mm | 40″ 21:9 (5K2K), 948 × 420 mm (Annahme) – gleiche Höhe, Decke/Monitorlicht unverändert |
| Inhalt oben | Smart-Home-Dashboard | Tutorial-Video, Dokumentation, Monitoring |
| Inhalt Leiste | Musik, Discord, System | Musik, Cheat Sheet, Legende, Status |
| Inhalt seitlich | Code-Editor | Discord, Status & Fortschritt, Monitoring |
| `OBEN.b` (Schritt 13) | 712 | 948 |

## Korrektur 11.12. (Feinschliff, Nutzer)

> „Der obere Monitor soll nach vorne gekippt sein. Leicht. … damit es halt nach unten guckt … Ebenso soll das untere Display auch ein bisschen mehr angewinkelt sein … Vielleicht 45 Grad … mein Main-Monitor tiefer gepackt werden … die Monitore sollen enger nebeneinander sein, dass der Gap … so klein wie nur möglich ist … dass die Monitore nicht so hoch gehen“

- Ultrawide tiefer: Unterkante H+118 (Platz für die Leiste darunter).
- Leiste 700 × 130 mm, 45° angewinkelt (Bildschirm schaut schräg nach oben zum Nutzer), Mitte H+64, Z 1265.
- Oberer 40″ direkt über dem Ultrawide: Spalt 12 mm, 10° nach vorne gekippt (schaut nach unten). Oberkante ≈ H+898 (vorher ≈ H+980).
- Hochkant-Monitor rechts enger an den Ultrawide: X 768, Z 1375 (Spalt ≈ 15 mm).
- Monitorlicht (Schritt 16), Leuchten-/Licht-Positionen (Schritt 30) und KVM-Bild (Schritt 69) folgen der neuen Lage.
- Annahmen: Kippwinkel oben 10°, Spalt 12 mm.
