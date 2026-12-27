# Schritt 29: Airbrush-/Spray-Kammer

## Erklärung des Nutzers (wortgetreu, 10.12.)

> Dann soll auch noch die untere Hälfte komplett beleuchtet sein […] weil das da unten wird meine Bastelecke sein. Da
> werde ich ja alles machen. Da werde ich auch so eine Airspray-Kammer kleine aufbauen, wo ich dann airbrushen kann oder
> sowas oder Spraycans nutzen kann. Oder basteln kann oder hämmern kann oder Chemie machen kann.

(11.12.: „alles andere nochmal machen, was ich genannt habe, was du noch nicht gemacht hast“)

## Maße (mm)

| ID | Lage |
|---|---|
| `airbrush-kammer` | X −840…−420, Z 1420…1790 auf der unteren Platte (Y 650), aufgebaut 400 hoch, gefaltet 40 |
| `airbrush-abluft` | Schlauch Ø 80 links raus (Y 740) und im Schlitz an der Außenkante (X −950, Z 1450) nach unten; nur aufgebaut |

Regler `kammer` (0–100 %) und `absaugung` (aus/an). Höhe im Modell = min(gewünscht, Platz unter der oberen Platte).

## Offene Fragen / Annahmen

- Lage, Größe, faltbare Bauweise angenommen (die obere Platte deckt die untere komplett ab).
- Abluft-Ziel offen.

## Korrektur 12.12. (Überlappungs-Prüfung mit `npm run kollision`)

- Kammer beginnt bei X −795 statt −840 (Kollision mit dem Seiten-Turm). Abluft-Schlauch bleibt bei Z 1450 – zum Öffnen der Turm-Schubladen kurz abziehen.
