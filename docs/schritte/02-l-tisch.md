# Schritt 2: Höhenverstellbarer L-Tisch (Walnuss, schwarzes Gestell)

## Erklärung des Nutzers (wortgetreu)

> Und dann möchte ich noch, dass du einen höhenverstellbaren Tisch da hinstellst. Den, der nicht
> unbedingt animiert sein muss, aber wo ich die Höhe des Tisches mit Angabe von der Höhe an der Seite
> verändern kann und das dann in Realtime sich ändert.

Antworten auf Rückfragen:
- Plattengröße: „L tisch hauptplatte 200*80 und der kleine part 60tief 120 breit“
- Höhenbereich: „50-200“ (cm)
- Position: „Mittig 1 m von der wand“
- Material: „Walnuss holz schwarzes gestell“
- L-Seite: **Links** (aus Sicht des Sitzenden)
- L-Form: **„120 zusätzlich nach vorne“** – der kleine Teil schließt an der Vorderkante der
  Hauptplatte an und ragt 120 cm weiter nach vorne; 60 cm breit.
- Plattendicke / Start: **40 mm, Start 75 cm**
- Gestell: **3 Säulen** – 2 unter der Hauptplatte, 1 unter dem Ende des Seitenteils.

## Regler

| Name | Bedeutung | Bereich | Start | Einheit in der UI |
|---|---|---|---|---|
| `tischhoehe` (H) | Oberkante der Platte über dem Boden | 500–2000 mm | 750 mm | cm |

Alle Höhen unten hängen von H ab.

## Abgeleitete Teile & Maße (mm)

| ID | Teil | Breite X | Höhe Y | Tiefe Z | from (links/unten/hinten) | Material | Quelle |
|---|---|---|---|---|---|---|---|
| `platte-haupt` | Hauptplatte | 2000 | 40 | 800 | [-1000, H−40, 1000] | walnuss | 200×80, mittig, 1 m von der Wand, 40 mm |
| `platte-seite` | Seitenteil links | 600 | 40 | 1200 | [-1000, H−40, 1800] | walnuss | 60 breit, 120 nach vorne ab Vorderkante, links |
| `traeger-haupt` | Längsträger unter Hauptplatte | 1900 | 30 | 60 | [-950, H−70, 1370] | stahl_schwarz | Annahme |
| `traeger-seite` | Träger unter Seitenteil | 60 | 30 | 1520 | [-730, H−70, 1430] | stahl_schwarz | Annahme |
| `konsole-links` | Querkonsole Säule links | 60 | 30 | 700 | [-730, H−70, 1050] | stahl_schwarz | Annahme |
| `konsole-rechts` | Querkonsole Säule rechts | 60 | 30 | 700 | [670, H−70, 1050] | stahl_schwarz | Annahme |
| `konsole-vorne` | Querkonsole Säule vorne | 560 | 30 | 60 | [-980, H−70, 2670] | stahl_schwarz | Annahme |
| `saeule-links` | Hubsäule (3-fach Teleskop) | 90 | H−100 | 70 | Mitte X −700, Z 1400, von Y 30 bis H−70 | stahl_schwarz | 3 Säulen; Lage Annahme |
| `saeule-rechts` | Hubsäule | 90 | H−100 | 70 | Mitte X +700, Z 1400 | stahl_schwarz | Annahme |
| `saeule-vorne` | Hubsäule unter Seitenteil-Ende | 90 | H−100 | 70 | Mitte X −700, Z 2700 | stahl_schwarz | „1 unter dem Ende des Seitenteils“ |
| `fuss-links` | Fuß | 70 | 30 | 700 | [-735, 0, 1050] | stahl_schwarz | Annahme |
| `fuss-rechts` | Fuß | 70 | 30 | 700 | [665, 0, 1050] | stahl_schwarz | Annahme |
| `fuss-vorne` | Fuß (quer) | 560 | 30 | 70 | [-980, 0, 2665] | stahl_schwarz | Annahme |

Teleskop-Stufen je Säule (Länge L = H − 100, ab Y = 30): außen 90×70 von 0 bis 0,42 L, Mitte 80×60
von 0,28 L bis 0,72 L, innen 70×50 von 0,58 L bis L (Stufen stecken sichtbar ineinander).

## Änderungen an bestehenden Teilen (Bühne)

- `boden` 3000 → 4500 mm tief, `decke` ebenso – der Tisch reicht bis Z = 3000, sonst endet der Boden genau an der Tischkante.

## Offene Fragen / Annahmen

- Gestell-Details (Säulenquerschnitt 90×70, Lage der Säulen, Fußlänge 700/560, Träger 30×60) sind angenommen.
- Höhenbereich 50–200 cm wie gewünscht. Hinweis: übliche Gestelle schaffen ca. 62–128 cm;
  unter ~60 cm passt eine 3-fach-Säule real nicht mehr unter die Platte.
- Wo sitzt der Handschalter / die Steuerung? (noch nicht modelliert)

## Abnahme-Kriterien

- [ ] Hauptplatte 2000 × 800, Hinterkante 1000 mm vor der Wand, mittig (X −1000…1000).
- [ ] Seitenteil links, 600 breit, von Z 1800 bis 3000.
- [ ] Regler „Tischhöhe“ 50–200 cm, Start 75 cm; Ändern bewegt Platte + Gestell sofort, Füße bleiben am Boden.
- [ ] Maßlinie Tischhöhe zeigt den eingestellten Wert.
