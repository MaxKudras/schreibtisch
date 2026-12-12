# Schritt 17 (Aufgabe 12): Regal an der festen Leiste + Pflanzen

## Erklärung des Nutzers (wortgetreu)

> Ja, ebenso will ich noch ein paar coole Pflanzen bei mir auf dem Tisch haben. Ich habe ja gesagt, 5 cm der oberen
> Platte sollen fest bleiben. Diese 5% sollen so Stäbe haben, an dem auch ein Regal verbunden ist. Dieses Regal, so ein
> Wandregal meine ich mäßig, so dass ich da so ein paar Ebenen habe, wo ich Sachen hinpacken kann und so coole Sachen,
> vielleicht ein paar Edelsteine, ein paar Edelmetalle wie Gold, Platin, Silber oder sowas, irgendwas Cooles aus der
> Biologie, Chemie, Wissenschaft, Physik, Pflanzen.

## Teile & Maße (mm)

| ID | Teil | Lage | Quelle |
|---|---|---|---|
| `regal-staebe` | 4 Stäbe Ø 20, 1000 hoch | auf der festen Leiste (Z 1015…1035), X ±900, ±450 | „5 % sollen so Stäbe haben“ |
| `regal` | 3 Böden 1900 × 18 × 220, nach hinten zur Wand auskragend | Z 780…1000, Y H+350 / H+650 / H+950 | „Wandregal … ein paar Ebenen“ – Maße angenommen |
| `regal-deko` | Edelsteine, Gold-/Silberbarren, Erlenmeyerkolben, Pflanzen | auf den Böden | „Edelsteine, Edelmetalle … Wissenschaft … Pflanzen“ |
| `pflanze-tisch` | Pflanze im Topf | festes hinteres Stück des Seitenteils, X −700, Z 2650 | „Pflanzen bei mir auf dem Tisch“ |

Regal fährt mit der Platte (Stäbe auf der Leiste). Folge: Kabelklappe nur noch bis 90° (sonst stößt sie an Stäbe/Monitorstange).

## Offene Fragen / Annahmen

- Oberkante Regal = H + 1000 → wie die Monitore: über ca. 150 cm Tischhöhe stößt es an die Decke.
- Breite, Tiefe, Anzahl Böden angenommen.

## Korrektur 11.12. (Nutzer)

> „… die Regale, die dahinter sind, sollen kleinere Höhenabstände haben und es soll noch eine extra Ebene kommen. Aber machst die Höhenabstände nur ein bisschen kleiner. Und wir machen eine extra Ebene hinzu.“

| Was | Vorher | Jetzt |
|---|---|---|
| Böden (über der Platte) | 350 / 650 / 950 | 170 / 430 / 690 / 950 |
| Abstand | 300 mm | 260 mm |
| Oberster Boden | H + 950 | unverändert (Decke wie vorher) |
| Neuer Boden (unten) | – | Fachbücher, Laborjournale, 2 Schachteln (Annahme) |
| Efeutute (Schritt 51) | unter Boden 350 | hängt unter dem untersten Boden |

## Korrektur 12.12. (Überlappungs-Prüfung mit `npm run kollision`)

- Efeutute-Ranke läuft erst nach vorne über die Kante, dann nach unten (X ≈ 95, rechts neben der Monitor-Stange) – vorher schnitt sie die Stange.
