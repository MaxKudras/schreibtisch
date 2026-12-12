# Schritt 77 (Aufgabe 79): Geräte-Stapel: Switch + Hub auf der Dockingstation

## Erklärung des Nutzers (wortgetreu, Sprachnachricht 11.12.)

> „Pack die ethernet switch auf die dockingstation und die switch.“

## Was gebaut wird

Ethernet-Switch und USB-Hub liegen jetzt übereinander auf der Dockingstation – ein kompakter Turm hinter der Tastatur, alle Anschlüsse zu dir.

- Unten Dockingstation, darauf der 8-Port-Switch, oben der USB-Hub – je 4 mm Gummi-Abstand für die Wärme.
- Ein schmaler Alu-Rahmen links/rechts hält den Stapel, ein Klettband bündelt die Kabel nach hinten.
- Alle Ports zeigen weiter zu dir; die Fläche davor (ca. 30 × 10 cm) ist frei.

## Teile / betroffene IDs

| ID |
|---|
| `ethernet-switch` |
| `usb-hub` |
| `geraete-stapel` |

Lage und Maße: Konstanten oben im Code + Hinweis-Punkte (Details).

## Offene Fragen / Annahmen

- „auf die Dockingstation und die Switch“ als Stapel Dock → Switch → USB-Hub verstanden. Gemeint war vielleicht nur Switch auf Dock?

## Korrektur 12.12. (Überlappungs-Prüfung mit `npm run kollision`)

- Dockingstation X 230…460 und um 80 mm nach rechts versetzt (Platz für den Center-Lautsprecher).
