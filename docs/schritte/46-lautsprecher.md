# Schritt 46 (Aufgabe 43): Lautsprecher 3.1

## Erklärung des Nutzers (wortgetreu)

> Usb hub, dockingstation, ladestation fur alle meine gerate oder handy, handyhalterung, platz fur meine monitor brille( wird von einen totenkopf getragen sollange ich es nicht trage ein headset halter auf dem tisch, Controller halter auf dem tisch, USV, lautsprecher 3.1 soround sound, mikrofon, webcam, kameralicht viele anderen coole oder atmospahr oder overengenierte oder einfach richtig gute lichter ein bauen die alles besser machen, aelbe mit pflanzen und deko, farbechtes lich fur kunstler ecke, licht in den schranken, bereich fur eine wasserkarafafe mit glasern und sirupe

Davon dieser Schritt: „lautsprecher 3.1 soround sound“

## Was gebaut wird

- 2 Satelliten (10 × 16 × 11 cm) links und rechts hinten auf der oberen Platte, zu dir gerichtet – fahren mit, bleiben auf Ohrhöhe.
- Center (42 × 6 × 9 cm) flach vor dem Leisten-Monitor, unter dem Ultrawide.
- Subwoofer (20 × 30 × 22 cm) auf dem Boden hinten im Beinraum (neben der USV).
- Verstärker ist im Subwoofer; Kabel über die Kabel-Säule.

## Teile (mm)

| ID | Teil |
|---|---|
| `lautsprecher` | Lautsprecher 3.1 (L, C, R + Subwoofer) |

Lage und Maße: Konstanten oben im Code + Hinweis-Punkte (Details); Maßlinien: `mass-ls-abstand`, `mass-sub`.

## Änderungen an bestehenden Teilen

- keine

## Offene Fragen / Annahmen

- 3.1 = links + Mitte + rechts + Subwoofer. Für echten Surround bräuchte man zusätzlich 2 Lautsprecher hinter dir (5.1) – willst du das?
- Größen angenommen; der rechte Satellit steht 1 cm unter dem hochkant-Monitor.

## Korrektur 12.12. (Überlappungs-Prüfung mit `npm run kollision`)

- Satelliten Z 1195…1305 (statt ab 1240); Center schmaler: 22 × 6 × 8 cm bei X −110…110, Z 1318…1398 – vorher überlappte er mit dem Geräte-Stapel (USB-Hub/Switch/Dock).
