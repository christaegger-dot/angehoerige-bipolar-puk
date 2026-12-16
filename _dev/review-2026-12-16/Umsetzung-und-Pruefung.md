# Gegenprüfung und Umsetzung · 16. Dezember 2026

**Projekt:** `christaegger-dot/angehoerige-bipolar-puk`  
**Ausgangspunkt:** `b3eeecd474731c27dd74605ea1c95bdce52aa127`  
**Arbeitsbranch:** `review/bipolar-gegenpruefung-2026-12-16`  
**Abschlussstand:** Die gezielte fachliche, sprachliche, didaktische und visuelle Gegenprüfung samt bestätigten Korrekturen ist abgeschlossen. Der vollständige CI-Lauf einschliesslich Figuren- und Druckprüfung besteht. Die Änderungen liegen in [PR #76](https://github.com/christaegger-dot/angehoerige-bipolar-puk/pull/76). Die bestehenden menschlichen Screenreader- und fachlichen Freigabeschritte bleiben offen; keine Produktionsfreigabe.

## Auftrag und Prüfumfang

Gezielte fachliche, sprachliche, didaktische und visuelle Gegenprüfung der aktuellen Website im Fachstellen-Profil 2026.10.2. Drei unabhängige Prüfsitzungen haben ihre Befunde getrennt dokumentiert; die koordinierende Sitzung hat die Website bearbeitet. Dies ist keine institutionelle PUK-Freigabe und kein nachträglich ausgefülltes menschliches Screenreaderprotokoll.

- [Fachliche Gegenprüfung](Fachpruefung.md): sieben Module, sechs Handouts, Schweigepflicht, Krisentexte und Quellenregister; 14 geänderte Profilformulierungen sowie 37 zentrale Aussagen mit Quellenumfang.
- [Sprache und Kohärenz](Sprache-und-Kohaerenz.md): sichtbare Inhalte aller 14 Routen, neun Werkzeuge und sechs Handouts; 19 konkrete Befunde.
- [Visualisierung und Code](Visualisierung-und-Code.md): Quellprüfung der Darstellungen, Interaktionen und Grenzen der verfügbaren Laufzeit.
- [Aktueller Visualisierungsplan](Visualisierungsplan-2026-12-16.md): alle 62 Modulabschnitte, weitere Seiten, Werkzeuge und Handouts.

## Abschliessender technischer Nachweis

Der [CI-Lauf 49734877056](https://github.com/christaegger-dot/angehoerige-bipolar-puk/actions/runs/49734877056) am [Commit 416dfd37bddd58d0c082fd14cb86b7ecbdd6c9b5](https://github.com/christaegger-dot/angehoerige-bipolar-puk/commit/416dfd37bddd58d0c082fd14cb86b7ecbdd6c9b5) ist vollständig erfolgreich. Nachfolgende Änderungen dieser Prüfrunde ergänzen ausschliesslich die Dokumentation; Anwendung und Prüfscripts bleiben auf diesem geprüften Stand.

| Prüfung | Ergebnis |
| --- | --- |
| Funktionsprüfungen mit Coverage-Gate | 349 Tests in 36 Dateien bestanden |
| Tests des Release-Nachweisvalidators | 23 von 23 bestanden |
| Website im Browser | 782 von 782 bestanden |
| Interaktion der neun Werkzeuge | 225 von 225 bestanden |
| Figuren und ausgewählte Werkzeugzustände | 703 von 703 bestanden, keine Fehler |
| Druckausgaben und Handouts | 71 von 71 bestanden |
| ESLint und Produktionsbuild | bestanden |
| Abhängigkeitsprüfung | keine bekannten Schwachstellen gemeldet |

Die Figurenprüfung umfasst zwölf Zielzustände in zehn Kombinationen aus 320/360/768/1440 CSS-Pixeln, 100/200 % HTML-Schriftvergrösserung und emulierten erzwungenen Farben. Sämtliche 60 unabhängigen Nachweise der Schriftverdopplung bestehen. Die zusätzlich protokollierten 24 Beobachtungen dokumentieren berechnete Farb- und Linieneigenschaften bei erzwungenen Farben; sie sind keine Fehlerliste.

Die unabhängige visuelle Gegenprüfung betrachtete zunächst 16 ausgewählte Aufnahmen und nach der Korrektur zwölf weitere. Sie bestätigt die beseitigten Wortzerstückelungen, die freien Verlaufslinien, lesbare Legenden und Auswahlfelder. Die koordinierende Sitzung prüfte die korrigierten Ansichten von Modul 3, Modul 5 und dem Belastungsverlauf zusätzlich. Es handelt sich um eine KI-gestützte Sichtung tatsächlicher Browserbilder, keine Erprobung mit Angehörigen oder reale Assistenztechnik.

Der lokale vollständige Build und beide abschliessenden CI-Builds stimmen über alle 41 Dateien überein: SHA-256 `5494689a52a6aafa8567d07267f2d37878541bafc002092cdd5baf7547f946a1`. Der zugehörige Release-Fingerprint lautet `917efabe095efdbbf3c30814d0bb95619aaceb4bf0a195024bab28598cd94f8e`. Die begrenzte technische Datenschutzprüfung besteht für diesen Inhalt. Der vollständige Produktionsnachweis bleibt wegen der tatsächlich noch fehlenden menschlichen Screenreader-Prüfungen und des leeren fachlichen Freigabedatums negativ.

## Bestätigte Korrekturen

1. **Säulen-Check:** Punktwerte, Summen, Balkenhöhen und automatische Rangfolge entfallen. Acht eigene Antworten stehen in vier Bereichen nebeneinander. Eine gewünschte Vertiefung wird freiwillig selbst gewählt und beim Neustart gelöscht.
2. **Eigene Belastung wahrnehmen:** Alle Fragen erlauben «Keine der Antworten passt für mich»; die letzte Frage enthält eine unbelastete Antwort. Es entsteht keine Einstufung aus der Ausweichantwort.
3. **Einstiegsnavigation:** Beratung wird nach dem Wunsch nach Unterstützung angeboten. Jeder Ergebniszustand hat einen primären nächsten Schritt und nachgeordnete Alternativen; Antworten bleiben korrigierbar.
4. **Gespräch und Schutz:** Freiwilligkeit und Sicherheit beim Ansprechen von Verletzungen, sofortiger Schutz bei Gefährdung unabhängig von einer langfristigen Beziehungsentscheidung, keine unbegründete Entwarnung im Gesprächsskript. Konkrete Beobachtungen dienen dem Verständlichmachen; die Gesprächsbereitschaft ersetzt starre Wartezeiten nach Episoden.
5. **Kontakt und Angebote:** E-Mail-Einstieg zur Fachstelle, keine unbelegte E-Mail-Reaktionszeit; Stand by You Schweiz, direkte Pro-Mente-Sana-Beratung und präziser EQUILIBRIUM-Eintrag. Der regionale Name VASK Zürich bleibt erhalten.
6. **Amtliche Orientierung:** Dienstjahr beim Betreuungsurlaub; gezielt aktualisierte BAG-, SECO-, Vorsorgeauftrag- und PUK-Formularnotizen. Das Vorsorge-Merkblatt bleibt als Ausgabe 2014 erkennbar. Die frühere Recherchebasis wird nicht pauschal auf Dezember umdatiert.
7. **Erklärende Darstellungen:** Vergrösserbare HTML-Beschriftungen bei den zwei Linien, dem Loyalitätsknoten und dem Belastungsverlauf sowie im Zentrum der vier Aspekte. Die fiktiven Belastungsverläufe unterscheiden sich zusätzlich durch Linienarten. Die Langbeschreibungen bleiben sichtbar.
8. **Transparenz:** Impressum beschreibt den geschützten Entwurf; Barrierefreiheitserklärung verspricht keine entfernte Notfallkarte und keine erledigten menschlichen Tests. Bearbeitungsdaten der geänderten Seiten und Materialien sind aktualisiert.

Die sieben Module wurden nicht grundlegend neu geschrieben. Originale Zuständigkeitsverweise und die festgelegten Kontaktwege bleiben die fachliche Grundlage. Die ausführlichen Prüfregister enthalten Originale, Korrekturen, Quellen und Grenzen.

## Tatsächlich ausgeführte lokale Prüfungen

- Ausgangsstand: 338 Tests in 36 Dateien, Lint und Build erfolgreich.
- Geänderter Stand: 349 Tests in 36 Dateien erfolgreich; bestehende Coverage-Schwellen bestanden (Statements 91,30 %, Branches 87,31 %, Functions 91,40 %, Lines 93,41 %).
- 23 Tests des Release-Nachweisvalidators erfolgreich.
- ESLint und Vite-Produktionsbuild erfolgreich. Der vorhandene Minifier-Hinweis zu `:target-current` ist kein neuer Laufzeitbefund.
- Neue Funktionsfälle prüfen die unverrechnete Antwortdarstellung, freiwillige Bereichswahl, Zurücksetzen, neutrale Antworten und alle neun Endpfade des Einstiegs.

Eine erste Gesamtprüfung meldete zwei veraltete Erwartungen an Namen und Adressen der Anbieter. Diese wurden nach dem Quellenabgleich auf die tatsächlich gewünschten Angebote aktualisiert; der anschliessende Gesamtprüflauf bestand.

## Browserumgebung und Aussagegrenzen

Die Arbeitsumgebung stellt keinen ausführbaren Chromium-Browser bereit. Die Installation über Playwright war mit HTTP 403 blockiert; die Cloud-Browserumgebung konnte den lokalen Vorschauport nicht erreichen. Deshalb werden Browserergebnisse aus dieser Umgebung nicht behauptet.

Die GitHub-CI hat die gebaute Anwendung, alle Werkzeuge, ausgewählte Figuren und Druckausgaben tatsächlich geprüft. Der ergänzte Befehl `npm run audit:figures` speichert Messwerte und Bildschirmaufnahmen; die unabhängige Sichtung ist oben dokumentiert. Automatische Geometrieprüfung und KI-gestützte Bildsichtung begründen keine vollständige Barrierefreiheitskonformität, reale Geräteprüfung, Screenreader-Freigabe oder Verständlichkeitsprüfung mit Angehörigen. Die Druckprüfung betrifft erzeugte PDF-Ausgaben; ein physischer Probedruck wird nicht behauptet.

## Weiterhin offene Freigabeschritte

- Tatsächlich ausgeführte menschliche Screenreader-Prüfungen mit VoiceOver/Safari und NVDA/Firefox oder Chrome, einschliesslich der dokumentierten Szenarien.
- Fachliche Freigabe durch die zuständige Fachstelle; `editorial.approvedOn` bleibt leer.
- Abschliessender Produktionsaudit und bewusste Veröffentlichung der freigegebenen Fassung. Die geschützte bisherige Netlify-Veröffentlichung wird mit diesem Arbeitsbranch nicht automatisch als aktualisiert ausgegeben.

Die gezielte Quellenprüfung ist keine neu eingeführte externe juristische Freigabepflicht. Eine spätere Erprobung mit Angehörigen bleibt getrennt von der KI-gestützten sprachlichen und didaktischen Gegenprüfung.

## Historischer Prüfverlauf: Abhängigkeiten und erster CI-Lauf

Die folgenden Abschnitte bewahren die beobachteten Zwischenstände. Die damals offenen technischen Nachprüfungen sind mit dem oben genannten erfolgreichen Abschlusslauf erledigt.

Der erste [CI-Lauf 49730166693](https://github.com/christaegger-dot/angehoerige-bipolar-puk/actions/runs/49730166693) bestand Lint, 349 Tests, Release-Validator und Build. Die bestehende Abhängigkeitsprüfung stoppte anschliessend wegen inzwischen veröffentlichter Advisories; Browser- und Druckprüfungen wurden in diesem Lauf deshalb nicht ausgeführt.

`npm audit fix --ignore-scripts` aktualisierte ausschliesslich vier aufgelöste Einträge in `package-lock.json`, ohne Hauptversionswechsel und ohne Änderung von `package.json`:

| Paket | Vorher | Nachher |
| --- | --- | --- |
| cross-spawn | 7.0.6 | 7.1.2 |
| minimatch | 11.0.9 | 11.0.13 |
| semver, über make-dir | 7.8.5 | 7.8.6 |
| semver | 6.3.1 | 6.3.2 |

Primärbelege: [cross-spawn](https://github.com/advisories/GHSA-w3gc-668g-rf8f), [minimatch](https://github.com/advisories/GHSA-3924-r96c-gp9w), [node-semver](https://github.com/advisories/GHSA-rfgr-cjwv-66j6). Die Warnungen betreffen Entwicklungsabhängigkeiten; es wurde kein Angriff auf die bereitgestellte Website beobachtet oder behauptet. Der anschliessende npm-Audit meldete null bekannte Schwachstellen. Der Browserlauf wird mit diesem korrigierten Lockfile wiederholt.

## Zweiter Browserlauf und gezielte Nachbesserung

Der [CI-Lauf 49730628912](https://github.com/christaegger-dot/angehoerige-bipolar-puk/actions/runs/49730628912) bestand die lokalen Prüfschritte erneut sowie **782 Website- und 225 Werkzeugprüfungen** im Browser. Der zusätzliche Figurenlauf meldete 67 Fehler in 703 Prüfungen; die nachfolgende Druckprüfung wurde dadurch noch nicht ausgeführt.

Die unabhängige Betrachtung von 16 ausgewählten Bildschirmaufnahmen trennte zwei Befundarten:

- Die sofortige Schriftmessung lief teilweise vor dem Abschluss kurzer CSS-Transitions. Dadurch passten gemeldete Schriftgrössen und Positionen nicht zur späteren Bildschirmaufnahme. Das Skript wartet jetzt auf stabile Geometrie und prüft die Verdopplung gegen eine eigene Baseline; die Schwellen bleiben unverändert.
- Tatsächlich zu enge Beschriftungen in Modul 3, Modul 5, den Details des Aspekte-Werkzeugs und der freiwilligen Säulen-Auswahl wurden für schmale relative Breiten neu angeordnet. Beim Belastungsverlauf verdecken grosse Kreisziffern jetzt nicht mehr die Linien; die nummerierten Auswahltasten bleiben zugänglich. Legenden geben langen Beschriftungen die volle Breite.

Lint und Build des nachgebesserten Stands sind erfolgreich. Der Freigabenachweis wurde mit dem neu gebauten Inhalt abgeglichen: Die begrenzte technische Datenschutzprüfung besteht; die tatsächlichen menschlichen Screenreader-Läufe und das Datum der fachlichen Freigabe bleiben offen. Der erneute Browser- und Drucklauf ist vor dem Abschluss noch auszuwerten.

## Dritter Browserlauf: Layoutkorrekturen bestätigt, Sichtbarkeitsprüfung präzisiert

Der [CI-Lauf 49733272961](https://github.com/christaegger-dot/angehoerige-bipolar-puk/actions/runs/49733272961) bestand wiederum 782 Website- und 225 Werkzeugprüfungen. Im Figurenlauf bestanden sämtliche Prüfungen der Beschriftungsgrösse, des horizontalen Umbruchs, der Textfassungen und der Linientypen. Die 30 verbliebenen Fehlermeldungen betrafen ausschliesslich den seitenweiten Vergrösserungsnachweis: Text unter geschlossenen `details`-Elementen besitzt teilweise weiterhin Layout-Rechtecke, obwohl nur die `summary` sichtbar ist. Der Prüfer berücksichtigt deshalb jetzt die tatsächliche Sichtbarkeit geschlossener Details und protokolliert deren ausgeblendete Inhalte getrennt. Sichtbare Zusammenfassungen und alle Figureninhalte bleiben in der Prüfung.

Die neuen Aufnahmen zeigen bei 360 px und 200 % die vollständig lesbaren Phasennamen und Bedürfnisbezeichnungen sowie freie Verlaufslinien ohne überlagernde Zahlen. Der vollständige lokale Build und der CI-Build haben denselben SHA-256-Inhaltshash `5494689a52a6aafa8567d07267f2d37878541bafc002092cdd5baf7547f946a1` über 41 Dateien; die technische Datenschutzbindung betrifft somit denselben Anwendungsinhalt.

Die Druckprüfung wird künftig nach jedem erfolgreichen Build auch dann ausgeführt, wenn ein vorheriger Browseraudit einen Befund meldet. Ein fehlgeschlagener Audit bleibt ein fehlgeschlagener CI-Lauf; keine Freigabebedingung wird abgeschwächt. Damit bleibt die unabhängige Druckkontrolle nicht erneut wegen eines Messproblems ohne Ergebnis.
