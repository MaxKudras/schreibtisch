# Schritt 78 (Aufgabe 82): Kontrollzentrum 2.0 (kompakt, neben der Tastatur)

## Erklärung des Nutzers (wortgetreu, Sprachnachricht 11.12.)

> „das kontreollzentrumm muss um einiger mehr köpfe regler usw haben und um einiges kompackter und overengenierter design und dort wo es gerade ist gefällt mir nicht.“

## Was gebaut wird

Neues Pult, nur 26 × 19 cm, schräg, links direkt neben der Tastatur: 8 Motor-Fader, 8 Drehregler, 12 LCD-Tasten, Display, Joystick, 3 Schutzkappen-Schalter, Not-Aus, 3 Höhen-Tasten.

- Viel dichter gepackt als vorher (56 × 16 cm → 26 × 19 cm) und 15° zu dir geneigt – alles mit der linken Hand, ohne hinzuschauen (Fader fühlbar, Rasterung).
- Vorne 8 motorisierte Fader (fahren selbst, wenn eine Szene wechselt): Licht, Monitorlicht, Ambiente, Künstlerlicht, Kameralicht, Mikro, Musik, Master – antippen schaltet um.
- Mitte 8 Endlos-Drehregler mit LED-Ring (Höhe fein, Helligkeit, Farbtemperatur, Lüfter, Drucker-Temperatur, Lautstärken, Zoom).
- Hinten links 12 LCD-Tasten (Szenen + KVM-Rechner), Mitte OLED-Display (Status), 3 Kipp-Schalter mit roter Schutzkappe (Homelab, Drucker, Alles aus), Joystick für die Kamera unten, 2 große Drehknöpfe.
- Rechts: Not-Aus für den Tischmotor + 3 Höhen-Tasten (Sitzen / Stehen / Max).
- Vom Seitenteil weg: dort ist jetzt wieder Platz (z. B. Getränke, Ablage).

## Teile / betroffene IDs

| ID |
|---|
| `kontrollzentrum` |
| `freie-flaeche` |

Lage und Maße: Konstanten oben im Code + Hinweis-Punkte (Details).

## Offene Fragen / Annahmen

- Lage links neben der Tastatur angenommen (verdeckt nichts, linke Hand). Lieber rechts neben der Maus?
- Belegung der Fader/Regler/Tasten angenommen – frei programmierbar (z. B. Home Assistant + Bitfocus Companion).
