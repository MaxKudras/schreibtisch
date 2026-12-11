# Schritt 69 (Aufgabe 68): KVM-Matrix: jeder Monitor, jeder Rechner

## Erklärung des Nutzers (wortgetreu, Sprachnachricht 11.12.)

> „Computerserver und KVM-System … Du möchtest nicht nur zwischen verschiedenen PCs wechseln, sondern deine gesamten Monitore-Landschaft frei konfigurieren können. Angeschlossene Systeme: Haupt-PC mit Windows, Laptop, Linux-Rechner, Workload-Server, Management-Server, Home-Lab-Server, Netzwerkgeräte, Router, Switch. Individuelle Monitorzuordnung: welche Rechner auf welchem Monitor, ob alle Monitore mit einem Rechner verbunden sind, ob jeder Monitor einen eigenen Rechner zeigt, ob zwei Betriebssysteme parallel laufen … Beispiel: Ultrawide Windows PC, unterer Monitor Linux, oberer Monitor Workload Server, seitlicher Monitor Direktverbindung zu einer Switch. Das will ich alles über eine Maus und Tastatur steuern können … und ich möchte auch direkten Serverzugriff, dass ich Server direkt ohne Weboberfläche an den Monitor angeschlossen nutzen kann.“

## Was gebaut wird

- Matrix 16 × 4 (DisplayPort/HDMI + USB) liegt auf dem untersten Regalboden hinter dem Ultrawide – fährt mit, kurze Monitorkabel; Quellen kommen über die Kabel-Säule.
- Angeschlossen: Windows-PC (4 Ausgänge), Laptop (über das Dock), Linux-Rechner, Workload-Server, Management-Server, Homelab-Server und ein Konsolen-Server für Router + Switch (serielle Konsole). 5 Eingänge frei.
- Jeder Monitor frei zuordenbar: alle an einem Rechner, jeder Monitor ein eigener Rechner, zwei Betriebssysteme parallel – umschalten per Stream-Deck-Seite „KVM“ oder Tastenkürzel.
- Eine Tastatur + Maus für alles: Maus über die Monitorkante schieben → Eingabe springt zum Rechner auf diesem Monitor.
- Direkter Serverzugriff ohne Weboberfläche: die Server hängen mit echtem Bildausgang + USB an der Matrix (BIOS, Textkonsole, Notfall).
- Regler „KVM-Profil“ (oder Monitore antippen) zeigt 4 Beispiele; jeder Monitor trägt unten links ein Schild mit seiner Quelle.

## Teile (mm)

| ID | Teil |
|---|---|
| `kvm-anzeige` | KVM-Belegung: ${p.name} |
| `kvm-matrix` | KVM-Matrix 16 × 4 + Konsolen-Server |

Lage und Maße: Konstanten oben im Code + Hinweis-Punkte (Details).

## Änderungen an bestehenden Teilen

- keine

## Offene Fragen / Annahmen

- Welche Geräte sind real vorhanden? Annahme: Workload/Management/Homelab = Mini-PCs bzw. NAS im Homelab-Rack, Linux-Rechner = eigener Mini-PC.
- Matrix-Modell offen (16 × 4 mit USB + „Maus über die Kante“-Umschaltung). Bei 4K/5K2K auf allen Monitoren auf DP 1.4/HDMI 2.1 achten.
- Alternative ohne Hardware für Teile davon: Software-KVM (Input Leap) für Tastatur/Maus.
