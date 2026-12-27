# Die offenen B-Punkte einfach erklärt (Stand 12.12.)

Fundstelle der Original-Kurzfassung: `docs/abgleich-chatgpt.md`, **Teil B**, die angegebene Zeile.
Antworte einfach mit „B6 ja, B12 nein …“. Nichts davon ist gebaut.

Aufwand: 🟢 klein (ein Teil/Bild) · 🟡 mittel (mehrere Teile oder Elektronik) · 🔴 groß (Software/Umbau) · 📄 = nur Software, im 3D-Modell nicht sichtbar.

| # | Was ist das? | Beispiel aus deinem Alltag | Aufwand | Fundstelle |
|---|---|---|---|---|
| **B6** | Das Dashboard (Schritt 58, großer Bildschirm-Inhalt) bekommt oben eine **Leiste mit Ansichten**: Main, Smart Home, Homelab, Projekte, Gesundheit, Finanzen, Kreativ, Inventar, Sicherheit, Automatisierung. Es läuft auf einem eigenen Mini-Rechner (z. B. Raspberry Pi), also auch wenn der PC aus ist. | Du kommst rein, PC ist aus – der Leisten-Monitor zeigt trotzdem Termine, Temperatur und ob das Backup lief. Antippen „Homelab“ → Server-Status. | 🟢 Bild im Modell, 📄 Software | Zeile 163 |
| **B7** | Am Getränke-Tablett ein **3. Glas + eine Teedose** (Korrektur zu Schritt 54). | Besuch da oder Tee + Wasser gleichzeitig. | 🟢 | Zeile 166 |
| **B12** | Die **untere Platte** (Werkstatt) bekommt sichtbare **Steckdosen, USB und Netzwerk** (z. B. eine Leiste an der Vorderkante oder ein Einbau-Modul). Bisher hängt dort Strom nur indirekt. | Lötkolben, Dremel, Router zum Konfigurieren unten einstecken, ohne Kabel von oben runterzuziehen. | 🟢 | Zeile 171 |
| **B22** | Eine **Kamera bzw. ein Handy-Halter**, der auf das Whiteboard zeigt. Foto → eine KI liest die Notizen und macht daraus Aufgaben/To-dos. | Du skizzierst am Whiteboard einen Plan, drückst eine Taste – die Aufgaben stehen danach in deiner Aufgaben-App. | 🟢 Halter, 📄 KI-Teil | Zeile 185 |
| **B31** | **Workspace-Profile**: eine Taste stellt alles auf einmal ein – Tischhöhe, Licht, welcher PC auf welchem Monitor (KVM), Musik. Profile: IT, Gaming, Malen, Werkstatt, Abend. Ähnlich wie die 7 Modus-Tasten (Schritt 84), aber zusätzlich mit Tischhöhe + Monitor-Belegung. | „Malen“ drücken → Tisch auf 95 cm, Künstlerlicht an, Monitore zeigen Referenzbilder, ruhige Musik. | 📄 (Tasten gibt es schon) | Zeile 200 |
| **B32** | **Makro-Tasten** auf dem Stream Deck für Abläufe mit mehreren Schritten: Homelab-Wartung, Feierabend, Arbeitsbeginn, Backup. Unterschied zu B31: B31 = Umgebung einstellen, B32 = Arbeitsabläufe starten. | „Feierabend“: speichert alles, startet Backup, fährt Tisch runter, Licht warm, PC in 10 min aus. | 📄 | Zeile 201 |
| **B34** | Jedes Kabel bekommt eine **Nummer** (Fähnchen „CAB-0001“) und es gibt ein kleines **Patchpanel** am Tisch (eine Leiste mit nummerierten Netzwerk-Buchsen), auf der alle Netzwerkkabel ankommen. | Ein Gerät spinnt → du siehst am Fähnchen sofort, welches Kabel zu welchem Switch-Port geht. | 🟢 Patchpanel | Zeile 205 |
| **B35** | **Inventar**: jede Schublade/Box hat eine ID + QR-Code; eine Liste (Homelab-App) weiß, was wo liegt. Optional leuchtet die Schublade, wenn du danach suchst. (= Zukunftsplan O1 + O5) | Suche „Lötzinn“ → „T7“, und die LED an T7 blinkt. | 🟡 (LEDs) + 📄 | Zeile 206 |
| **B36** | **Schublade auf = Licht an**: in jeder Schublade ein Magnetkontakt + LED-Streifen. | Abends in die dunkle Schublade greifen – sie ist von innen beleuchtet. | 🟡 | Zeile 207 |
| **B37** | **NFC-Tags** (kleine Aufkleber) an Malbereich, Werkstatt, Whiteboard, Dock, Projektlager. Handy dranhalten löst einen Modus aus. | Handy an den Aufkleber der Werkstatt → Werkstatt-Licht + Absaugung an. | 🟢 Aufkleber, 📄 | Zeile 208 |
| **B38** | **Workspace-Agent**: ein KI-Assistent im Homelab, der den Tisch und das Smart Home bedienen kann („mach Malen-Modus“, „wann lief das letzte Backup?“). Kritische Dinge (z. B. Server neu starten) nur nach deiner Bestätigung. | Du sagst „Ich gehe ins Meeting“ → Licht, Kamera, Mikro, Tür-LED stellen sich ein. | 🔴 📄 | Zeile 211 |
| **B39** | **Audio**: Kopfhörer-Verstärker bzw. Audio-Interface fest am Tisch, eine Mikro-Stumm-Taste im Pult, Akustik-Paneele an der Wand. | Besserer Klang im Kopfhörer, sofort stumm im Meeting, weniger Hall in Aufnahmen. | 🟡 | Zeile 212 |
| **B40** | Ein **eigener Modul-Standard**: alle selbst gedruckten Halter haben dieselbe Befestigung (gleiche Schienenbreite, gleiches Raster) an der Magnetschiene. Wird als kleines Datenblatt festgehalten. | Neuer Halter für eine Schere → passt sofort an jede Stelle der Schiene, ohne neu zu messen. | 🟢 nur Doku | Zeile 215 |
| **B42** | **57″-Ultrawide** statt 49″ (du wolltest „größer als 49“) + Monitor-Stange/Arm dafür auslegen. | Mehr Platz nebeneinander. | 🟡 | Zeile 217 |
| **B44** | Die **4 Zonen** (IT / Büro / Kreativ / Werkstatt) im Modell farbig markieren, je Zone eigenes Licht, Strom, Stauraum. Die Verteilung ist schon so – es wäre nur eine Anzeige. | Auf einen Blick sehen, welche Ecke wofür ist. | 🟢 nur Anzeige | Zeile 219 |

**Meine Empfehlung**, falls du nur wenige willst: **B12** (Strom unten – praktisch sofort spürbar), **B36** (Licht in Schubladen),
**B35** (Inventar, später), **B40** (kostet nichts). Rein Software und erst später: B31/B32/B38.

---

# C) 3D-Drucker aus dem Beinraum – ausführlich

**Fundstelle:** Schritt 21 (`src/steps/21-3d-drucker.js`, Konstante `P` in Zeile 6): Der Bambu Lab P1S steht auf einem Bodenauszug
bei **X −600…−211**, also **24 cm im Beinraum** (der Beinraum beginnt bei X −450). Der linke Schrank wurde dafür 15 cm schmaler.

**Warum überhaupt raus?** Links unten stoßen deine Füße/Knie an den Drucker, und beim Drucken ist er laut und warm direkt neben dir.

| Möglichkeit | Was passiert | + | − |
|---|---|---|---|
| **C1 – Tausch mit dem Projektlager** ⭐ | Drucker kommt **unter das untere Seitenteil** (dort ist 49 cm Höhe frei, der P1S braucht 46,6 cm; Grundfläche 39 × 39 cm passt). Der Projektlager-Wagen (Schritt 88) zieht dafür auf den Boden neben das neue Sideboard (Schritt 93). | Beinraum links 24 cm breiter, Schrank links kann wieder volle Breite bekommen; Drucker bleibt am Tisch und auf Auszug | Drucker steht in der Whiteboard-/Künstler-Ecke (Geräusch dort); Abluft nach hinten nötig |
| **C2 – eigener Drucker-Schrank außerhalb** | Belüfteter Schrank (z. B. 50 × 60 × 60 cm) neben dem Sideboard oder rechts im Raum. | Lärm + Geruch weg vom Arbeitsplatz, Platz für Filament-Trockner/AMS | weitere Möbel im Raum, Laufweg |
| **C3 – so lassen** | Bleibt im Beinraum auf dem Auszug. | kein Umbau | 24 cm weniger Beinfreiheit links |

**Empfehlung:** C1 – sag „C1 ja“, dann baue ich es als eigenen Schritt (PC-Test aus Schritt 94 bleibt davon unberührt).
