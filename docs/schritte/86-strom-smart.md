# Schritt 86 (Aufgabe 92): Strom: einzeln schaltbar + Kabel-Aufroller

## Erklärung des Nutzers (wortgetreu, Sprachnachricht 11.12.)

> „Einzeln schaltbare Steckdosen. Aufrollbare Ladekabel. B10/B11 mache (Steckdosen einzeln + Gruppen, Server/NAS/Drucker geordnet herunterfahren, Kabel-Aufroller Vorderkante).“

## Was gebaut wird

Smarte Steckdosenleisten oben (8×) und unten (6×): jede Dose einzeln schaltbar, in Gruppen. Server, NAS und Drucker nur geordnet aus. Dazu 3 aufrollbare Ladekabel vorne.

- Oben im Kabelkanal (unter der Kabelklappe): 8 einzeln schaltbare Dosen + USB-C/USB-A, je Dose LED (grün = an).
- Unten hinten rechts auf der unteren Platte: 6 Dosen für die Werkstatt (Lötstation, Heißluft, Werkzeug-Akkus, Dremel, 3D-Drucker, Server/NAS).
- Gruppen (Regler im Panel + Antippen der Dose): Monitore, Ladegeräte, Licht, Werkstatt. „Alles aus“ schaltet nur diese Gruppen.
- PC, Smart Home, 3D-Drucker und Server/NAS sind „fest“ (gelber Ring): kein hartes Abschalten – nur geordnet herunterfahren (USV/Home Assistant), sonst gehen Daten oder Drucke kaputt.
- 3 Kabel-Aufroller im Hohlraum vorne rechts (USB-C 100 W, USB-C, Lightning/Uhr): rausziehen, kurzer Zug → rollt sich wieder ein. Regler „Ladekabel“ zeigt das ausgezogene Kabel.

## Teile / betroffene IDs

| ID |
|---|
| `kabel-aufroller` |

Lage und Maße: Konstanten oben im Code + Hinweis-Punkte (Details).

## Offene Fragen / Annahmen

- Belegung der Dosen angenommen – welche Geräte hast du genau?
- Aufroller-Lage vorne rechts (zwischen Klappfach F2 und F3) angenommen.

## Korrektur 12.12. (Überlappungs-Prüfung mit `npm run kollision`)

- Kabel-Aufroller: Kabel tritt unter der Vorderkante aus (Austritt Y H−61, Z 1788). Untere smarte Leiste 36 mm versenkt (kollidierte bei Sitzhöhe mit den Kippschubladen).
