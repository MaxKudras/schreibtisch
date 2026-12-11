# Schritt 7 (Aufgabe 2): Hintere Leiste mit Kabelklappe + Steckdosen (obere Hauptplatte)

## Erklärung des Nutzers (wortgetreu)

> Ich möchte auch, dass du bei der oberen Tischplatte beim oberen Tisch bei der Haupttischplatte nochmal eine minimale
> Kabelführung, dass da die Kabel lang führen und vielleicht auch, vielleicht 1-2 Steckdosen vielleicht da oben. Oder
> eine Steckdose oder so, weil vielleicht die Kabel nicht lang genug sind von oben. […] Die hinterste Reihe der oberen
> Platte […] Die letzten 5 cm sollen fest sein, der Platten, der oberen Platten meine ich. Aber was speziell ist, dass
> nach diesen 5% 10% kommt, die man aufklappen soll, die ich aufklappen kann. Diese klappe ich Richtung Wand auf, so
> dass ich, wenn ich am Schreibtisch sehe, es weg von mir aufklappe und dann kann ich da Sachen in der Steckdose und
> sowas schließen. Und ja, dann kann ich das da wieder zuklappen und dann führen dort die Kabel hin.

## Abgeleitete Teile & Maße (mm, H = Oberkante obere Platte)

| ID | Teil | Maße | Lage | Material | Quelle |
|---|---|---|---|---|---|
| `platte-haupt` | Hauptplatte, jetzt mit Aussparung für die Klappe | 20 dick | fest: Z 1000…1050 (ganze Breite) + Z 1150…1800 + Enden X ±950…±1000 | walnuss | „letzten 5 cm fest“ |
| `kabelklappe` | Klappe | 1900 × 20 × 100 | X −950…950, Z 1050…1150; Scharnier an Z 1050 oben, klappt Richtung Wand | walnuss | „danach 10 … aufklappen … Richtung Wand“ |
| `kabelkanal` | Kanal unter der Klappe | 1350 × 38 × 70 | X −700…650, Y H−58…H−20, Z 1075…1145 | stahl_schwarz | Annahme (zwischen den Konsolen, im 40-mm-Hohlraum) |
| `steckdose-1/-2` | Einbausteckdosen | 50 × 25 × 50 | Mitte X −50 / +50, Z 1110, im Kanal | kunststoff_weiss | „1-2 Steckdosen“ – 2 angenommen |

Regler `klappe` 0–90° (Start 0), beim Öffnen des Schritts 90° offen. (Ursprünglich 110°; begrenzt, weil die Klappe sonst an die Monitorstange auf der festen Leiste stößt – Schritt 13/17.)

## Offene Fragen / Annahmen

- „5 cm“ und „10 %“ als 5 cm fest + 10 cm Klappe gelesen.
- Nur Hauptplatte („bei der Haupttischplatte“); Seitenteil folgt bei Bedarf (weniger Kabel).
- Kanal nur 38 mm tief (Hohlraum 40 mm, bei tiefster Stellung 7 mm über der unteren Platte) – reicht für flache Einbausteckdosen.
- Lage der Steckdosen (Mitte) angenommen.

## Abnahme-Kriterien

- [x] Klappe öffnet Richtung Wand, bei jeder Tischhöhe kollisionsfrei.
- [x] Kanal kollidiert weder mit Traverse noch Konsolen noch unterer Platte (71,5 cm).
