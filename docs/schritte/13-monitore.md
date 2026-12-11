# Schritt 13 (Aufgabe 8): Monitore

## Erklärung des Nutzers (wortgetreu)

> Ja, auf der oberen Platte möchte ich da möchte ich ein Ultra-Wide, irgendwas mit 50 Inch, also das, was über 49 Inch
> war von Samsung, dieses Ultra-Wide-Monitor will ich haben. Als mein Main-Monitor. […] mein Ultrawide-Monitor als
> Hauptmonitor, über dem will ich meinen zweiten Monitor haben, das soll auch ein großer Monitor sein. Ja, ich weiß aber
> noch nicht, was für einer […] vielleicht kein Ultrawide, sondern was anderes. […] Dann will ich noch einen
> Seitenmonitor haben, welcher länglich nach oben gehen soll. Er soll vertikal stehen, nicht horizontal. Und dann noch
> ein schmaler, langer Monitor unter meinem Ultrawide-Monitor, wo ich dann so Kleinigkeiten habe, wo ich vielleicht
> Musik oder so schnell ändern will. Oder vielleicht mal Discord aufhabe […] Oder Dokumente, die ich halt öffnen will.

## Abgeleitete Teile & Maße (mm, H = Oberkante obere Platte)

| ID | Teil | Maße | Lage | Quelle |
|---|---|---|---|---|
| `monitor-stange` | Monitorstange an der festen Leiste | 50 × 1000 × 40 | X −25…25, Z 1005…1045, ab H | Annahme (feste 5-cm-Leiste) |
| `monitor-ultrawide` | Samsung Odyssey 49″, 1800R gekrümmt | 1195 × 362 (Gehäuse) | Unterkante H + 170, Mitte Z 1200 | Herstellermaß |
| `monitor-oben` | zweiter großer Monitor | 712 × 400 (Platzhalter 32″) | über dem Ultrawide | Modell offen → Platzhalter |
| `monitor-vertikal` | Seitenmonitor hochkant | 340 × 600 (Platzhalter 27″) | rechts, X 640…980, zur Person gedreht | Seite offen → Platzhalter |
| `monitor-leiste` | schmaler, langer Monitor | 700 × 130 (Platzhalter) | unter dem Ultrawide, Unterkante H + 25 | Modell offen → Platzhalter |
| `monitor-arme` | Arme Stange → Monitore | | | Annahme |

## Konflikt

Oberkante des oberen Monitors = H + 960. Decke 2500 → **über ca. 154 cm Tischhöhe stoßen die Monitore an die Decke**
(bei Max 200 cm wären es 2,96 m). → Frage an den Nutzer.

## Offene Fragen / Annahmen

- Halterung (Stange an der festen Leiste) angenommen.
- Modelle von oberem, vertikalem und Leisten-Monitor offen (rosa Platzhalter); Seite des vertikalen Monitors (rechts) angenommen.

## Korrektur 11.12. (Feinschliff, Nutzer)

> „Der obere Monitor soll nach vorne gekippt sein. Leicht. … damit es halt nach unten guckt … Ebenso soll das untere Display auch ein bisschen mehr angewinkelt sein … Vielleicht 45 Grad … mein Main-Monitor tiefer gepackt werden … die Monitore sollen enger nebeneinander sein, dass der Gap … so klein wie nur möglich ist … dass die Monitore nicht so hoch gehen“

- Ultrawide tiefer: Unterkante H+118 (Platz für die Leiste darunter).
- Leiste 700 × 130 mm, 45° angewinkelt (Bildschirm schaut schräg nach oben zum Nutzer), Mitte H+64, Z 1265.
- Oberer 40″ direkt über dem Ultrawide: Spalt 12 mm, 10° nach vorne gekippt (schaut nach unten). Oberkante ≈ H+898 (vorher ≈ H+980).
- Hochkant-Monitor rechts enger an den Ultrawide: X 768, Z 1375 (Spalt ≈ 15 mm).
- Monitorlicht (Schritt 16), Leuchten-/Licht-Positionen (Schritt 30) und KVM-Bild (Schritt 69) folgen der neuen Lage.
- Annahmen: Kippwinkel oben 10°, Spalt 12 mm.

## Korrektur 11.12. (3) – Regler für jeden Monitor (Nutzer)

> „mache, dass ich die Monitore selber die Höhe anpassen kann, um dir zu sagen, welche Höhe ich für jeden Monitor haben will. Ich kann um 1 mm verschieben. Und den Seitenmonitor will ich mm für mm näher an den Odyssey schieben, bis er perfekt ist.“

| Regler | Bedeutung | Start | Bereich |
|---|---|---|---|
| `mon_uw` | Ultrawide: Unterkante über der Platte | 118 | 60…400 mm |
| `mon_oben` | Oberer Monitor: Abstand über dem Ultrawide | 12 | 0…300 mm |
| `mon_leiste` | Leiste: Mitte über der Platte | 64 | 56…300 mm |
| `mon_vert` | Seitenmonitor: Unterkante über der Platte | 118 | 0…400 mm |
| `mon_vert_x` | Seitenmonitor seitlich (kleiner = näher am Odyssey) | 768 | 700…950 mm |

Schrittweite überall 1 mm. Alles, was an den Monitoren hängt (Webcam, Monitorlicht, Bias-Licht, KVM-Bilder), folgt den Reglern.
