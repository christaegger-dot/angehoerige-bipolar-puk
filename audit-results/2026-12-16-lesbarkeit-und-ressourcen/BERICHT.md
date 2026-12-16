# Lesbarkeit und Ressourcenreflexion · Delta-Prüfung vom 16. Dezember 2026

**Die beauftragte technische Überarbeitung ist umgesetzt und im beschriebenen Umfang unabhängig nachgeprüft. Es bleibt kein bestätigter Fehler dieses Deltas offen.** Die vollständige fachliche und institutionelle Freigabe der Website ist damit nicht erteilt. Ausgangspunkt ist `b3eeecd474731c27dd74605ea1c95bdce52aa127` nach PR #75.

## Was sich für die Lesenden ändert

Die Beschriftungen der betroffenen Figuren stehen als HTML neben den SVG-Formen und wachsen mit der Schrift. Das betrifft die Module 2, 3, 4, 5 und 7, die Einstiegsillustration von Modul 5 sowie die Werkzeuge zu Gesprächsbelastung und Belastungsverlauf. Alle 37 bisherigen SVG-`text`-Elemente sind aus dem JSX entfernt. Die Kurven, Formen, vorhandenen vollständigen Textfassungen, Fiktionshinweise und Modellgrenzen bleiben erhalten.

78 gezielt ausgewählte Schriftgrössen-Deklarationen in 77 Selektoren verwenden die vorhandene Leseschrift von 21 px, unter 760 px 19 px. Erklärungen, längere Listen, Antworten und Bildunterschriften sind eingeschlossen. Kurze Bedienlabels und Quellenmetadaten behalten ihre eigenen Textrollen.

Der Säulen-Check zeigt die acht gewählten Antworten unter den zugehörigen Fragen in vier Bereichen. Punktwerte, Summen, Balken und Rangfolgen sind entfernt. Der unabhängige Quellvergleich bestätigt: alle acht Fragen, 32 Antwortoptionen und vier Bereichenamen sind wortgleich erhalten. Die neuen kurzen Ergebnis- und Zuordnungstexte sind im Visualisierungsplan wörtlich als redaktionelle Entwürfe dokumentiert.

## Tatsächlich ausgeführte Prüfung

| Prüfung | Ergebnis |
| --- | --- |
| ESLint und Build | Bestanden; nach der einzigen Farbkorrektur erneut gebaut. Die vorbestehende Build-Warnung zu `:target-current` bleibt. |
| Funktionssuite | 340 Tests in 36 Dateien bestanden. |
| Werkzeugprüfung im Browser | 225 Prüfungen ohne Befund; darunter zwölf Prüfungen zu fehlender Persistenz, fehlender Wiederherstellung und bestätigter Altbestandslöschung. |
| Druckprüfung | 71 von 71 Prüfungen bestanden. |
| Vollständiger Website-Browserlauf | 782 Prüfungen; ein Kontrastbefund beim neuen Reservoir-Label «Schmal». |
| Gezielter Nachtest nach Farbkorrektur | Acht Ansichten bei 320/360/768/1440 px, jeweils normale und 200-Prozent-Schrift: Kontrast bestanden, keine Axe-Verstösse, abgeschnittenen Labels oder seitlichen Überläufe. |
| Unabhängiger Code-Review | Keine blockierende Regression; Inhaltserhalt und richtige Antwortzuordnung bestätigt. Eigener Komponentenlauf bestätigt alle acht Fokuswechsel, Ergebnisfokus, Neustart, Modulnavigation und Fokusrückkehr. |
| Unabhängige Sichtprüfung | Geänderte Modulfiguren, vier Ergebnisabschnitte, Belastungslegende/-marker und Gesprächsbelastungswerkzeug bei 360 px und 200 Prozent Schrift lesbar. Zusätzliche Desktop-Zuordnung von M2/M4 und M3 bei 320 px geprüft. |

Die Implementierung stammt aus der Sitzung `bipolar_status`. Die Sitzungen `gate_fix` und `website_status` haben den jeweiligen Prüfstand unabhängig geprüft und den Anwendungscode nicht verändert. Der geprüfte `src`-Diff hat SHA-256 `422de732895b8fa5e442c24cc14387ce1824dff5eed2dfbf0b5d224f1e7a181e`.

### Behobener Befund und präzise Prüfgrenzen

Das Reservoir-Label erreichte zunächst 4,28:1. Es verwendet jetzt den vorhandenen dunkleren Token `--accent-on-sand`; der achtteilige Nachtest bestätigt die Korrektur. Der ursprüngliche Vollbericht bleibt unverändert. Es wird kein erneuter kompletter 782er-Lauf nach dieser einen Farbänderung behauptet.

Zwei hohe Element-Screenshots enthielten die bestehende fixierte Navigation innerhalb des Aufnahmeausschnitts. Korrekt gescrollte Viewport-Aufnahmen bestätigen, dass daraus keine neue Überdeckung der Figuren folgt. Unmittelbare Messwerte des Schriftvergrösserungs-Helfers enthielten vorübergehende Übergangswerte; die sichtgeprüften Labels sind 34 statt 17 px und die Ergebnis-Lesetexte 38 statt 19 px gross. Lange Wörter umbrechen bei dieser starken Vergrösserung teilweise grob, ohne den geprüften Inhalt abzuschneiden.

## Technischer Datenschutznachweis

Der Säulen-Check hält die gewählten Antworttexte statt numerischer Bewertungen im vorhandenen flüchtigen Komponenten-Zustand. Speicher-, Lösch-, Export- und Übermittlungswege bleiben unverändert. Der unabhängige Vergleich und die vorhandenen aktuellen Datenschutzprüfungen stützen den erneuten Abgleich der bestehenden begrenzten Entscheidung. Acht Website-Prüfungen auf externe Laufzeitanfragen und vier Speicherprüfungen bestanden. Der Werkzeugaudit ist keine vollständige Netzwerk-Payload-Aufzeichnung.

Nach den Werkzeugprüfungen änderte sich im Anwendungscode nur die Reservoir-Textfarbe. Der Endstand wurde erneut abgeglichen. Das technische Prüfdatum und die Versionsbindung werden deshalb mit Begründung in `_dev/DATENSCHUTZ-ENTSCHEID-2026-10-06.md` aktualisiert. Der Umfang der technischen Entscheidung, das Datum des Dateninventars, die institutionellen Ausschlüsse und die Prüfregeln bleiben erhalten.

Die abschliessende Nachweisprüfung am neu erzeugten Build bestätigt die technische Datenschutzbindung ohne Fehler. Die Gesamtprüfung bleibt erwartungsgemäss nicht bestanden: fachliches Freigabedatum fehlt, reale Screenreader-Läufe fehlen. Es wird weder ein grüner Gesamt-Releasecheck noch eine Veröffentlichung behauptet.

## Ergänzung nach dem ersten GitHub-Prüflauf: Abhängigkeiten

Der erste GitHub-Lauf zu PR #77 bestand Lint, 340 Tests mit Coverage, 23 Tests des Release-Nachweisprüfers und den Build. Danach stoppte `npm audit` wegen bekannter Schwachstellen in Entwicklungswerkzeugen. Der lokale Abgleich bestätigte drei betroffene Paketnamen. Vier Lockfileeinträge wurden kompatibel aktualisiert: `cross-spawn` 7.0.6 → 7.1.2, `minimatch` 11.0.9 → 11.0.13 sowie `semver` 6.3.1 → 6.3.2 und 7.8.5 → 7.8.6.

Der getrennte Review bestätigt ausschliesslich Änderungen von `version`, `resolved` und `integrity` in diesen vier Einträgen. Paketbestand, Elternbereiche, Manifest, Anwendungscode und Produktionsabhängigkeiten bleiben gleich. Alle vier Pakete gehören zu Entwicklungswerkzeugen; Downloadadressen und Integritätswerte wurden unabhängig gegen die Registry geprüft.

Nach dem Update bestehen `npm audit` mit **0 Schwachstellen aller Stufen**, Lint, erneut 340 Tests mit Coverage und der Build. Der unabhängige Vergleich ergibt **41 von 41 Builddateien bytegleich** vor und nach der reinen Lockfileänderung. Daher gelten die bereits geprüfte Darstellung und der Datenfluss weiter. Anschliessend wird nur die technische Nachweisdatei neu gebunden: Der Build-Inhaltshash bleibt gleich, der Quellhash berücksichtigt das aktualisierte Lockfile. Details und offizielle Advisory-Quellen stehen in den Tabellen dieses Ordners. Branchschutz, Audit-Schwellen und Release-Prüfregeln bleiben unverändert.

## Was weiterhin offen bleibt

Diese Delta-Prüfung ersetzt weder die vollständigen unabhängigen Prüfstufen nach dem Profilwechsel noch eine fachliche Freigabe. `editorial.approvedOn` bleibt leer; tatsächliche VoiceOver-/NVDA-Läufe und die menschliche Schlussprüfung sind weiterhin ausstehend. Die Release-Prüfung muss diese fehlenden Nachweise weiterhin zurückweisen. Keine Freigabe wird durch einen künstlichen Statuswechsel hergestellt.

Geprüft wurde lokal mit Chromium 158 unter Linux. Keine Live-Veröffentlichung, kein weiterer Browser und kein echtes Hilfsmittel wurden durch diese Prüfung bestätigt. Rohbilder, Testskripte und lokale Laufberichte bleiben ausserhalb des versionierten Prüfberichts. Die sechs Dateien dieses Ordners halten Umfang, Stand, Befund, Tests und Quellen dauerhaft fest.
