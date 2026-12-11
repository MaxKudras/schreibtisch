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
