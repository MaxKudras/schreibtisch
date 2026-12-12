# Schritt 63 (Aufgabe 60): Luftqualität: Sensor + Luftreiniger

## Erklärung des Nutzers (wortgetreu)

> Hauptplatte: Monitore, Tastatur/Maus, großes Mauspad, Handgelenkauflage, mehr Monitorlicht, eine verstellbare, bewegliche Arbeitsleuchte, die man auf einen Punkt richten kann, Stream Deck, ein separates Smart-Home-Dashboard-Gerät (zusätzlich zu Smart Mirror usw.), Ethernet-Switch auf dem Tisch, USB-Hub mit USB-C, eine Wireless-Charging-Fläche. Seitenplatte für Kunst, Dokumente und Organisation: Dokumentenhalter mit mehreren Etagen für aktive Dokumente (Arzt-Formular, Steuer, Versicherung …), evtl. Drucker (noch offen), Schreibwaren (Kugelschreiber, Bleistifte, Marker, Lineale, Radiergummi, Post-its, Notizblöcke), ein Mini-Regal für Schreibwaren und geordnete Ablage, nur 2–3 Stifte auf dem Tisch, der Rest woanders. Wohlfühlbereich: Licht, Pflanzen, Wasser, Luftqualität, Gesundheit. (sinngemäß aus der Sprachnachricht vom 11.12.)

Davon dieser Schritt: „Luftqualität (Wohlfühlbereich)“

## Was gebaut wird

- Sensor mit Anzeige oben auf dem Mini-Regal – im Blick vom Seitenteil und vom Hauptplatz; meldet Werte auch ans Smart Home (Lüften-Erinnerung).
- Luftreiniger (HEPA + Aktivkohle) rechts neben dem Tisch: filtert Feinstaub vom 3D-Drucker und Dämpfe von Airbrush/Löten.
- Leuchtring zeigt die Luftqualität (grün = gut).

## Teile (mm)

| ID | Teil |
|---|---|
| `luftsensor` | Luftqualitäts-Sensor |
| `luftreiniger` | Luftreiniger (HEPA + Aktivkohle) |

Lage und Maße: Konstanten oben im Code + Hinweis-Punkte (Details); Maßlinien: `mass-reiniger`.

## Änderungen an bestehenden Teilen

- keine

## Offene Fragen / Annahmen

- Luftreiniger-Größe angenommen; reicht einer, oder zusätzlich eine Absaugung direkt an der Airbrush-Kammer?

## Korrektur 12.12. (Überlappungs-Prüfung mit `npm run kollision`)

- Sensor bei Y H+596, Z 2738 (vorher Überlappung mit dem Mini-Regal).
