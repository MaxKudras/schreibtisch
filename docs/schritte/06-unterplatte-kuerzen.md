# Schritt 6 (Aufgabe 1): Untere Platte hinten um 3/8 gekürzt

## Erklärung des Nutzers (wortgetreu)

> auch 3/8 der hinteren Seite des der zweiten Platte, die Seitenplatte meine ich damit. Auch die soll bei der unteren
> Platte 3/8 weg, der ganzen Platte von hinten nach weg sein. Sodass ich bei der großen Platte unten ungefähr so Pi mal
> Daumen 50 cm Nutzfläche habe und bei der kleinen Seitenplatte unten so ungefähr Pi mal Daumen 40 cm übrig hätte.

## Auslegung

- Hauptteil: Tiefe 80 cm, 3/8 = 30 cm hinten (Wandseite) weg → **50 cm** Nutztiefe ✔ („ungefähr 50 cm“).
- Seitenteil: Breite 60 cm, 3/8 = 22,5 cm weg → **37,5 cm** ✔ („ungefähr 40 cm“). „Hinten“ beim Seitenteil =
  die Seite weg vom Sitzenden = **Außenkante links** (X = −1000). (3/8 der Länge 120 cm würde 75 cm übrig lassen –
  passt nicht zu „40 cm“.)
- Der bisherige 10-cm-Ausschnitt für die Traverse (Schritt 5) geht im neuen 30-cm-Ausschnitt auf.

## Teile & Maße (mm)

| ID | Teil | neu | vorher | Quelle |
|---|---|---|---|---|
| `unterplatte` | Hauptteil | X −1000…1000, **Z 1300…1800** (500 tief) | Z 1100…1800 | 3/8 von 800 = 300 ab Z 1000 |
| `unterplatte` | Seitenteil | **X −775…−400** (375 breit), Z 1800…3000 | X −1000…−400 | 3/8 von 600 = 225 ab X −1000 |
| Löcher | unverändert | 110 × 90 um die Säulen | | |

Kontur (X, Z): (−1000,1300) → (1000,1300) → (1000,1800) → (−400,1800) → (−400,3000) → (−775,3000) → (−775,1800) → (−1000,1800).

## Folgen / Konflikte

- Loch der vorderen Säule (X −755…−645) liegt jetzt nur **20 mm** von der neuen Außenkante (−775) entfernt → dünner Steg.
- **Boxen ragen über die Platte hinaus:** Boxen unter dem Hauptteil Z 1000…1800 → 30 cm stehen hinten über;
  Box unter dem Seitenteil X −950…−450 → 17,5 cm stehen links über. Die Füße (Z 1050…1750) wären bei
  einer auf 50 cm gekürzten Box nicht mehr verdeckt. → **NICHT geändert, Frage an den Nutzer** (Boxen sind ohnehin ❓, Aufgabe 15).
- Der frei gewordene Streifen hinten (30 cm) ist genau der Platz für alles, was später von der oberen Platte nach
  unten hängt (Kabel, Müllröhre, SKÅDIS) – Aufgaben 3, 7, 13.

## Abnahme-Kriterien

- [ ] Untere Platte Hauptteil 50 cm tief (Vorderkante unverändert bei Z 1800).
- [ ] Seitenteil unten 37,5 cm breit, Innenkante unverändert bei X −400.
- [ ] Säulen laufen weiterhin frei durch die Löcher.
