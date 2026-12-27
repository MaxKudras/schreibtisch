# Schritt 33 (Aufgabe 30): Klapp-Schubladen unter der oberen Seitenplatte

## Erklärung des Nutzers (wortgetreu)

> Okay, einen Punkt sehe ich, den du vergessen hast zu machen. Ich wollte über den oberen Tisch, nicht über den oberen
> Tisch, bei den oberen Tischplatten, außer bei diesem bewegbaren Malerbereich, bei der oberen Tischplatte, bei der
> Seitenplatte, da wollte ich haben, dass da drunter, wenn ich meinen Tisch hochfahre, ich unten in dem Bereich habe,
> wo Hohlraum ist unter den Tischplatten, der nicht genutzt wird und auch nicht von dem Modulenbereich genutzt wird,
> den will ich nutzen für Schubladen. So, dass wenn ich sie, löse, irgendwas mache, dass sie dann so ein bisschen
> runterfallen und dann im 45 Grad Winkel so hängen und ich sie dann hoch wieder klappen kann, damit sie wieder zu sind.

## Was im Hohlraum der oberen Seitenplatte (X −1000…−400, Z 1800…2800) schon belegt ist

| Bereich | belegt durch |
|---|---|
| Z 2000…2500 | Zeichenbrett + Verlängerung („bewegbarer Malerbereich“ – ausgenommen) |
| Z 2470…2530 | Konsole der vorderen Säule |
| Z 2560…2800 | Klappfach 4 (Schritt 11) |
| X −1000…−880 | Träger, LED-Leiste, Whiteboard/SKÅDIS/Künstler-Zubehör an der Außenkante |
| X −420…−400 | Blende Innenkante mit Magnetschiene + Snack-Modul (außen) |

→ Frei bleibt **Z 1810…1990, X −870…−425** (unter dem festen 20-cm-Stück an der Hauptplatte).

## Abgeleitete Teile & Maße (mm, U = Unterkante Blende = Tischhöhe − 60)

| ID | Teil | Lage / Größe | Quelle |
|---|---|---|---|
| `schublade-1` | Klapp-Schublade außen | X −870…−650, Z 1810…1990, Y U+3…U+36 (220 × 33 × 180) | „Hohlraum … Schubladen“ |
| `schublade-2` | Klapp-Schublade innen | X −645…−425, sonst wie oben | dito |
| (in den Gruppen) | Scharnier an der Außenkante (−X), Push-Verriegelung + 2 Fangbänder an der Innenkante | | „lösen … runterfallen … 45° hängen“ |

Bewegung (Regler `schubladen` 0…100 %): 0–25 % = Schublade fällt 25 mm gerade nach unten (aus dem Hohlraum),
25–100 % = sie kippt um das Scharnier an der Außenkante bis **45°**, Öffnung zeigt zur Person (+X).
Ist der Tisch zu niedrig, stoppt sie auf der unteren Platte (Winkel wird aus dem Platz berechnet) –
voll 45° ab ca. 89 cm Tischhöhe.

## Änderungen an bestehenden Teilen

- keine

## Offene Fragen / Annahmen

- „Hohlraum“ = der 4-cm-Hohlraum hinter der Blende (wie bei den Klappfächern) → Schubladen 3,3 cm hoch.
- Frei ist nur das feste 20-cm-Stück an der Hauptplatte → 2 Schubladen à 22 × 18 cm (Anzahl/Teilung angenommen).
- Scharnier außen, die Innenkante fällt runter → Öffnung zeigt zu dir. Die äußere Schublade ist am besten erreichbar, wenn die innere zu ist.
- Mechanik: Push-to-open-Verriegelung + Fangband (stoppt bei 45°) – angenommen.

## Abnahme-Kriterien

- [ ] Zwei flache Schubladen unter dem festen Stück der oberen Seitenplatte, nicht unter Zeichenbrett/Klappfach/Modulen.
- [ ] Antippen: fallen etwas runter, hängen dann 45° schräg; nochmal antippen: zu.
- [ ] Bei niedrigem Tisch keine Kollision mit der unteren Platte.

## Korrektur 11.12. – überall, wo Platz ist

> Und ebenso diese Schubladen unter der höhenverstellbaren Tischplatte. Da wollte ich, dass du sie überall machst, bis auf
> dort, wo ich das für meine Gemälde hochklappen kann und sowas, das nicht. Aber sonst überall, wo ich Platz habe, will ich
> solche so Kasten haben.

| ID | Lage (X, Z) | Kipprichtung | darunter (Anschlag) |
|---|---|---|---|
| `kippschublade-h1` | −870…−790, 1160…1550 | Scharnier hinten, Vorderkante zu dir | untere Platte 650 |
| `kippschublade-h2` | −710…−385, 1160…1550 | dito | Airbrush-Kammer 690 |
| `kippschublade-h3` | −375…−50, 1160…1550 | dito | Schneidmatte |
| `kippschublade-h4` | 50…355, 1160…1550 | dito | Metallplatte |
| `kippschublade-h5` | 365…660, 1160…1550 | dito | untere Platte |
| `kippschublade-h6` | 740…940, 1160…1435 | dito (vor der Müll-Röhre) | Müll-Einwurf |
| `kippschublade-s1` | −860…−785, 1810…1990 | Scharnier außen, Innenkante zu dir | untere Platte |
| `kippschublade-s2` | −715…−425, 1810…1990 | dito | untere Platte |

Lücken: Konsolen/Träger (X −780…−720 und 670…730), Kabel-Säule (X −40…40), Müll-Röhre (X 795…905, Z 1445…1555),
Kabelkanal hinten (bis Z 1150), Klappfächer vorne (ab Z 1560), Zeichenbrett (Z 2000…2500), Klappfach 4, Kameralicht-Klemme.
Regler heißt jetzt `kippschubladen` (vorher `schubladen` – kollidierte mit dem Schrank-Regler aus Schritt 20), IDs `kippschublade-…`.

## Korrektur 11.12. (Nutzer)

- Nummern **K1–K8** unten auf dem Boden (von unten lesbar) und an der Vorderkante. K1 entfällt ab Schritt 72 (dort hängt der Schubladen-Turm).
