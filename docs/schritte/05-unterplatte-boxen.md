# Schritt 5: Feste untere Platte, Boxen um die Beine, 3 Modi

## Erklärung des Nutzers (wortgetreu)

> Jetzt kommen wir zum komplizierteren Part. Denn ich möchte dass, wenn ich den Tisch hochfahre, dass ich dann 2 Tische
> habe. […] Ich will einen höhenverstellbaren Tisch haben und einen nicht höhenverstellbaren Tisch. Der höhenverstellbare
> Tisch ist die obere Platte, der nicht höhenverstellbare Tisch ist die untere Platte. Auf dem höhenverstellbaren Tisch sind
> meine Monitore und all das. […] Und dann, wenn ich die Tischplatte hochfahre, dann ich werde 3 Hauptmodis haben. […]
> 1 ist meine höhenverstellbare Platte Sitzposition. 2 ist […] die Stehposition, damit ich an der höheren Platte arbeiten
> kann. Die Stehposition ist auch dafür da, dass ich vielleicht an den Kabeln oder sowas unter der Platte was mache, oder da
> kann ich schon die untere Platte ein bisschen nutzen, doch dann nervt die obere Platte noch. Oder dann die letzte Position,
> wo ich sie so weit nach oben packe wie nur möglich, damit ich die untere Platte so gut wie möglich nutzen kann. […]
> Die untere Platte hat für jeden Bein des höhenverstellbaren Tisches ein Loch. Damit ist sehr leicht, damit die
> höhenverstellbare Platte durch die untere Platte hoch und runter gehen kann. Unter der zweiten Platte, die nicht
> höhenverstellbar ist, möchte ich um die jeweils eine Box haben um die Beine, die auch die komplette Füße abdecken. Und von
> vorne, wo man sieht, soll dann diese Box so 50 cm sein. […] Auf diesen Boxen steht dann auch die obere Platte. Damit dann
> die obere Platte nicht irgendwo rumfliegt, sondern etwas hat, was im Boden ist.

> […] unter der Haupttischplatte sind 2 Beine, dessen Boxen genau gleich sein sollen. Und das Seitenteil hat nur ein Bein,
> dessen Box halt ein bisschen kleiner ist.

Antworten auf Rückfragen:
- „50 cm von vorne“ = **Breite 50 cm**
- Untere Platte: **gleiche L-Form wie oben**
- Modi: **Sitz 75 / Steh 110 / Max 200 cm**
- Material: **Walnuss-Platte 40 mm + schwarze Boxen**
- Höhe untere Platte (Oberkante): **„Mach erstmal 65, mehr kommt gleich“**
- Box-Tiefe: **ganze Plattentiefe**
- Hinten abgeschnitten für die Traverse (aus Schritt 4)

## Abgeleitete Teile & Maße (mm)

| ID | Teil | Maße | Lage | Material | Quelle |
|---|---|---|---|---|---|
| `unterplatte` | feste untere Platte, L-Form | 40 dick | Y 610…650; Hauptteil X −1000…1000, Z **1100**…1800; Seitenteil X −1000…−400, Z 1800…3000 | walnuss | „gleiche L-Form“, „65“, „40 mm“ |
| ↳ Ausschnitt hinten | Streifen für die Traverse | 2000 × 100 | Z 1000…1100 fehlt | – | „hinteren Part … abschneiden“; 100 mm = Traverse 50 + 2 × 25 Luft (Annahme) |
| ↳ 3 Löcher | je Säule | 110 × 90 | um Säulenmitte (−700/1400), (700/1400), (−700/2700) | – | „für jedes Bein ein Loch“; 10 mm Luft (Annahme) |
| `box-links` | Box um Bein + Fuß | 500 × 610 × 800 | X −950…−450, Z 1000…1800, Y 0…610 | kunststoff_schwarz | „50 cm“, „ganze Plattentiefe“, mittig ums Bein |
| `box-rechts` | dito, gleich | 500 × 610 × 800 | X 450…950, Z 1000…1800 | kunststoff_schwarz | „genau gleich“ |
| `box-vorne` | Box Seitenteil, kleiner | 500 × 610 × 600 | X −950…−450, Z 2400…3000 | kunststoff_schwarz | „ein bisschen kleiner“ → 60 statt 80 tief (Annahme) |
| `fuss-vorne` | Fuß jetzt längs | 70 × 30 × 560 | X −735…−665, Z 2420…2980 | stahl_schwarz | passt in die kleinere Box (Annahme) |

Box-Höhe = Unterkante untere Platte = 650 − 40 = 610.

## Regler / Modi

`tischhoehe` neu: **min 715** (Blende der oberen Platte 5 mm über der unteren Platte: 650 + 60 + 5), max 2000.
Modi-Knöpfe: Sitzen 750 · Stehen 1100 · Max 2000.

## Offene Fragen / Annahmen

- „Auf diesen Boxen steht dann auch die obere Platte“: umgesetzt als – die Füße der Hubsäulen stehen in den Boxen auf dem
  Boden, die untere Platte liegt auf den Boxen. Richtig verstanden?
- Kleinere Box unter dem Seitenteil: 50 × 60 cm (statt 50 × 80) angenommen; der vordere Fuß dafür längs gedreht und 56 cm.
- Ausschnitt hinten 10 cm, Löcher mit 1 cm Luft um die Säulen – angenommen.
- Beinfreiheit unter der unteren Platte beim Sitzen: nur 61 cm (Box-Höhe) – Höhe der unteren Platte will der Nutzer noch genauer festlegen.
- Boxen: Material/Farbe „schwarz“ – Werkstoff offen (hier schwarzer Kunststoff/lackiert).

## Abnahme-Kriterien

- [ ] Untere Platte 650 mm Oberkante, L-Form, hinten 100 mm Ausschnitt, 3 Löcher, Säulen laufen frei hindurch.
- [ ] 3 Boxen 50 cm breit, verdecken Füße komplett; die beiden unter der Hauptplatte identisch.
- [ ] Modi-Knöpfe Sitzen/Stehen/Max fahren die obere Platte auf 75/110/200 cm; tiefster Punkt 71,5 cm ohne Kollision.
