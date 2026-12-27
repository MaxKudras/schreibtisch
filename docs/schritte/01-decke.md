# Schritt 1: Deckenhöhe 2,50 m

## Erklärung des Nutzers (wortgetreu)

> Ja, ich möchte eine Deckenhöhe nochmal machen von 2,5 Metern.

## Abgeleitete Teile & Maße

| ID (stabil) | Teil | Breite X | Höhe Y | Tiefe Z | Position | Material | Quelle |
|---|---|---|---|---|---|---|---|
| `decke` | Zimmerdecke (Unterseite) | 4000 | – | 3000 | Unterkante Y = 2500, X −2000…2000, Z 0…3000 | decke | „Deckenhöhe … 2,5 Metern“; Fläche = Bühne aus Schritt 0 |
| `wand` | Wand hinter dem Tisch | 4000 | **2500** (vorher 2600) | 100 | from [-2000, 0, -100] | wand | geändert, damit sie an der Decke endet |
| Maß `mass-deckenhoehe` | Boden → Decke | – | 2500 | – | an der Wand links (X = −1900) | – | |

## Änderungen an bestehenden Teilen

- `wand` – Höhe 2600 → 2500 mm (endet an der Decke).

## Darstellung

- Die Decke ist nur von unten sichtbar (einseitige Fläche, wirft keinen Schatten),
  damit die Ansicht „Oben“ weiter in den Raum schaut.

## Offene Fragen / Annahmen

- Raumbreite/-tiefe weiterhin unbekannt (Fläche der Decke = Bühne).

## Abnahme-Kriterien

- [ ] Maßlinie Boden → Decke zeigt 2500 mm.
- [ ] Wand endet genau an der Decke.
- [ ] Ansicht „Oben“ zeigt weiterhin den Raum von oben.
