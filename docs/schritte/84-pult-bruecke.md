# Schritt 84 (Aufgabe 90): Bedienpult: Hebel, Fingerabdruck, Schlüssel, Modi

## Erklärung des Nutzers (wortgetreu, Sprachnachricht 11.12.)

> „Pult fehlt noch Hebelschalter/Fingerabdruckleser/Schlüsselschalter. B1–B3 mache (Hebel-Leiste je Raum motorisiert, Fingerabdruck, Schlüssel, Jalousie + Temperatur, 7 Modus-Tasten).“

## Was gebaut wird

Hinter dem Kontrollzentrum ein steilerer Aufsatz (26 × 16 cm): 7 motorisierte Licht-Hebel je Raum, Fingerabdruckleser, Schlüsselschalter, Regler für Jalousie und Temperatur, 7 Modus-Tasten.

- 7 Hebel = 7 Bereiche: Schreibtisch, Wohnzimmer, TV, Bibliothek, Leseecke, Pflanzen, Schlafzimmer. Hebel oben = Licht an. Die Hebel sind motorisiert: schaltet jemand per App oder Wandschalter, fahren sie von selbst mit (Zustand kommt aus Home Assistant zurück).
- 7 Modus-Tasten: Fokus, Abend, Schlaf, Arbeit, Kreativ, Gaming, Abwesend – die aktive leuchtet; jede stellt mehrere Hebel auf einmal (Schlaf/Abwesend = alles aus bis auf Schlafzimmer).
- Fingerabdruckleser und Schlüsselschalter schalten die „Freigabe“ frei (geschützte Funktionen wie die Kipp-Schalter mit Schutzkappe); grüne LED = frei.
- Drehregler Jalousie (0–100 %) und Temperatur (16–26 °C) mit kleinem Display.
- Alles antippbar; die Werte stehen auch als Regler im Panel.

## Teile / betroffene IDs

| ID |
|---|
| `pult-bruecke` |

Lage und Maße: Konstanten oben im Code + Hinweis-Punkte (Details).

## Offene Fragen / Annahmen

- Räume/Bereiche und was jeder Modus schaltet sind angenommen – deine Liste?
- Zweites Raum-Licht je Bereich (z. B. Wohnzimmer hat ~20 Lampen) läuft über die Gruppe – einzelne Lampen am Dashboard/Stream Deck.
