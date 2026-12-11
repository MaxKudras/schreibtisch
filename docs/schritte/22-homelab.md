# Schritt 22 (Aufgabe 17): Homelab im Schrank unter dem Seitenteil

## Erklärung des Nutzers (wortgetreu)

> Dann kommt bei der L-Seite, bei dieser schwarzen Box, da soll mein Homelab reinkommen. Da ist so ein Custom Mini-Rack
> mit halt allen Geräten drin und ja. So, dass ich es von außen sehen kann, aber es trotzdem hinter einer, ich sag mal,
> Glaswand ist. Damit es von der Lautstärke nicht stört.

## Teile & Maße (mm)

| ID | Teil | Lage | Quelle |
|---|---|---|---|
| `box-vorne` | Korpus 600 × 610 × 500 (Rückwand Außenkante, Seiten, Boden), innen Akustikschaum 20 mm | X −1000…−400, Z 2300…2800 | „schwarze Box … L-Seite“ |
| `homelab-glas` | Glastür (Rahmen + Glas) an der Front zur Person am Seitenteil | X −418…−400 | „hinter einer Glaswand“ |
| `homelab-rack` | 10"-Mini-Rack 9 HE, 280 × 445 × 260 | X −690…−430, Z 2360…2640, Y 48…493 | „Custom Mini-Rack“ |
| `homelab-geraete` | Patchpanel, Switch, 2 Mini-PCs, NAS, USV (Platzhalter) | im Rack | „allen Geräten“ |
| `homelab-luefter` | leiser Lüfter mit Schalldämpfer-Kanal oben hinten | | Annahme (Wärme) |

## Offene Fragen / Annahmen

- 10"-Rack mit 9 HE angenommen; welche Geräte genau?
- Glas + Schaum dämmt, staut aber Wärme → Lüfter mit gedämpftem Luftkanal angenommen (Vorschlag).

## Korrektur 11.12.

> […] dass die schwarze Box 40 cm groß ist, in dem das Mini-Rack ist. Und das Mini-Rack soll ganz links an der in der
> schwarzen Box sein und rechts davon sollen Schubladen und so sein.

Rückfragen: „Breite 40, Tiefe bleibt 60“; links = zum Tischende vorne.

| ID | jetzt |
|---|---|
| `box-vorne` | X −1000…−400, Z 2400…2800 (40 cm Front, 60 tief) |
| `homelab-rack` | links: Z 2505…2782, X −935…−675 – **hinter der Säule** (Säule X −645…−555, Z 2465…2535 steht mitten in der Front) |
| `homelab-glas` | Glastür nur vor dem Rack, Z 2500…2800 |
| `homelab-schublade-1…4` | rechts: Z 2420…2498 (8 cm breit), 15 cm tief bis zur Säule |
| `homelab-trenn` | Trennwand zwischen Schubladen und Glasbereich |
| `homelab-luefter` | jetzt hinten rechts hinter der Säule (Ø 80) |

## Korrektur 11.12. (Folge der Säulen-Korrektur in Schritt 6)

Säule Seitenteil jetzt X −750 (hinten im Schrank) → Rack X −690…−430 direkt hinter dem Glas, Z 2522…2780;
Schubladen + Trennwand reichen bis X −690 (29 cm tief statt 14 cm).
