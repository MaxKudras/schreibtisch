# Schritt 76 (Aufgabe 78): 2 Monitore unten (an der Lochwand)

## Erklärung des Nutzers (wortgetreu, Sprachnachricht 11.12.)

> „Und ebenso will ich dann noch einen Monitor haben unten, dass ich dann auch im Meeting teilnehmen kann und arbeiten kann … Ich will sogar 2 Monitore unten haben. Weil zum Beispiel sitze ich gerade an der unteren Tischplatte und arbeite … an meinem Homelab, an einem Router oder so was für die Arbeit, und muss was konfigurieren. Das habe ich auf einem Display offen. Und im Meeting habe ich auf dem anderen Display dann offen, weil ich eine Direktverbindung mit dem Router habe und beim anderen halt ja normal Display sehe. … (Rückfrage, wohin:) wie würdest du es am besten planen und wie“

## Was gebaut wird

Zwei flache 15,6″-Monitore oben in der Mitte der SKÅDIS-Wand: links direkte Konsole (Router/Server), rechts Meeting bzw. PC. Fahren mit der Platte mit.

- 2 × 15,6″ (357 × 224 × 9 mm, USB-C) an einer Alu-Schiene, die in die Lochwand eingehängt ist – direkt nebeneinander (6 mm Fuge).
- Links: direkte Verbindung zum Gerät, an dem du arbeitest (z. B. Router per Konsolenkabel/USB-Seriell-Adapter oder ein Mini-PC). Rechts: dein PC über den KVM – Meeting, Doku, Browser.
- Die Tischhöhe stellt die Monitorhöhe ein: bei ca. 1,30 m sind sie für dich an der unteren Platte genau auf Augenhöhe, und die Lochwand ist ganz frei.
- Kein Kollisionsrisiko: die Monitore sind nur 1,3 cm dick und hängen im 15-cm-Schlitz hinter der unteren Platte (wie die Lochwand selbst).
- Lochwand neu sortiert: Stiftebecher nach links unten, beide Tastaturen hintereinander auf einen Doppelhaken unter die Monitore, Mäuse/Klett/Kabelbinder/ESP-Kästen eine Reihe tiefer.
- Die Kamera unten (Schritt 75) liefert das Bild der Werkfläche ins Meeting – siehe rechter Monitor.

## Teile / betroffene IDs

| ID |
|---|
| `monitore-unten` |

Lage und Maße: Konstanten oben im Code + Hinweis-Punkte (Details).

## Offene Fragen / Annahmen

- Größe 15,6″ angenommen: größer geht nur, wenn Werkzeug/Tastaturen von der Lochwand runter müssen (siehe Plan in der Info).
- Linker Monitor als direkter Anschluss angenommen (USB-C/HDMI-Umschalter am Monitor). Soll stattdessen ein kleiner Konsolen-PC (Raspberry Pi) fest dran?
- Monitore in der Mitte, leicht nach rechts versetzt (Paar-Mitte X 110), weil links die Schrauben-Kästen hängen.

## Warum so (Plan, Antwort auf „wie würdest du es am besten planen“)

Unter der oberen Platte ist im Sitzen nur 4 cm Luft – alles, was bei jeder Höhe funktionieren muss, kann nur
(a) im 15-cm-Schlitz hinten an der Lochwand hängen oder (b) außerhalb der unteren Platte sein.

| Variante | Vorteil | Nachteil |
|---|---|---|
| **A) 2 × 15,6″ flach an der Lochwand (gebaut)** | fährt mit, nie Kollision, Höhe = Tischhöhe (bei ~1,30 m Augenhöhe), einer abnehmbar zum Rack | eher klein |
| B) 2 × 24″ an der Lochwand | groß | verdeckt fast die ganze obere Lochwand → Werkzeug/Tastaturen müssen weg |
| C) 24″ an Schwenkarmen rechts | groß, Lochwand bleibt | braucht Kollisionsschutz, Arme stehen im Weg |

Empfehlung A; Upgrade-Pfad: 2 × 17,3″ passt, wenn die Schrauben-Kästen 5 cm nach links rücken.
