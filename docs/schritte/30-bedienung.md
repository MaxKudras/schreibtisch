# Schritt 30: Bedienung – alles antippbar, Licht-Szenen

## Erklärung des Nutzers (wortgetreu, 11.12.)

> Und wenn du das alles gemacht hast, möchte ich, dass du alles interaktiv machst. Alles, was ich bewegen, steuern kann,
> öffnen kann, verstellen kann und sowas will ich auch verstellen können. Jetzt nicht übertrieben. Ich möchte jetzt nicht,
> dass jeder Knopf in meinem Control-Panel richtig ist. Er funktioniert aber, ja.

Dazu aus Aufgabe 10/11 (10.12.): Szenen-Knöpfe (Gaming, Lesen, TV), großer Alles-Aus-Knopf, Leuchte „überall passend,
wo ich will“, Monitorlicht mit separatem Drehregler (Helligkeit).

## Umsetzung

| Was | wie |
|---|---|
| Viewer | Teil antippen → zugehöriger Regler schaltet um (mit kurzer Bewegung); Meldung unten im Bild. Regler bekommen `klick: [Teil-IDs / Präfixe]`, Knöpfe `userData.aktion`. |
| Antippbar | Handschalter (75 → 110 → 200 cm), Kabelklappe, Zeichenbrett, Verlängerung, Klappfächer, Schubladen/Schränke/Mülltür, Drucker, Keil-Auszüge, Homelab-Glastür (neu: Regler 0–100°), Airbrush-Kammer, Abluft (Absaugung), Leuchte/LED-Leisten (Szenen), Monitorlicht + Drehregler |
| Kontrollzentrum | 4 Szenen, Alles aus, Hebel Sitzen/Max, Drehregler Tischhöhe/Monitorlicht, Kippschalter Licht/Monitorlicht/Absaugung/LED, Schieber Licht/Lüftung |
| Stream Deck | 16 Tasten belegt (siehe Schritt) |
| `licht` | 0 Aus, 1 Arbeit (warm), 2 Gaming (lila), 3 Lesen (Leuchte hell), 4 TV (blau gedimmt) – echte Lichtquellen |
| `monitorlicht` | 0–100 % |
| `lampe_x`, `lampe_z` | Leuchte frei auf der Hauptplatte verschiebbar |

## Korrektur 11.12. (Nutzer)

> „die Stehlampe, die ich so schwenken kann … ein bisschen verschoben werden. Auch in der Ecke bleiben“

- Fuß der Schwenkleuchte: Startwert X −920 / Z 1240 (vorher −850 / 1180) – bleibt in der Ecke, Platz für den Turm-Rand.

## Korrektur 11.12. (2)

- Schwenkleuchte steht jetzt bei X −570 / Z 1230 (rechts neben dem neuen Eck-Regal, hinten links), weil das Regal die Ecke belegt.
