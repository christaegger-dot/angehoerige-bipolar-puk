# Unabhängige Gegenprüfung: Visualisierung, Bedienung und Code

**Datum:** 16. Dezember 2026  
**Projekt:** `christaegger-dot/angehoerige-bipolar-puk`, React/Vite  
**Ausgangspunkt:** `b3eeecd474731c27dd74605ea1c95bdce52aa127`  
**Gegenstand:** aktueller Arbeitsstand nach Profilwechsel 2026.10.2 und die Korrekturen dieser Prüfrunde.  
**Rolle:** unabhängige Quell- und Didaktikprüfung; Website-Korrekturen durch die umsetzende Hauptsitzung. Dieses Review hat nur seine beiden Berichte und das gesondert beauftragte Browser-Prüfskript erstellt.

## Ergebnis und Reichweite

Die Gegenprüfung bestätigte drei wesentliche Probleme im Ausgangsstand: berechnete Werte und Rangfolgen im Säulen-Check trotz reflektierender Zweckbestimmung, sehr kleine SVG-Beschriftungen sowie eine unzureichende Unterscheidbarkeit der fiktiven Belastungslinien. Hinzu kamen gleichrangig gestaltete Ergebnislinks des Einstiegsnavigators und fehlende programmatische Zustandsangaben seiner unabhängigen Belastungsverlauf-Modusbuttons. Diese Punkte wurden an die umsetzende Sitzung gemeldet und anschliessend im geänderten Quellcode erneut geprüft.

Im bearbeiteten Stand sind die Säulen-Punktwerte, Ergebnisbalken und automatische Rangfolge entfernt. Modul 3, Modul 5 und Belastungsverlauf verwenden lesbar skalierende HTML-Beschriftungen; das Aspekte-Werkzeug hat keine kleinen zentralen SVG-Texte mehr. Der Belastungsverlauf besitzt eine sichtbare Legende und drei verschiedene Linienmuster. Der Navigator fragt ausdrücklich nach dem Wunsch nach Beratung und bietet je Ergebnis einen vorrangig gestalteten Einstieg mit ergänzenden Alternativen. Die Belastungsverlauf-Modusbuttons erhalten `aria-pressed`.

**Diese Feststellungen sind zunächst eine Quellcode-Gegenprüfung, noch keine gerenderte Sichtfreigabe.** In dieser Review-Umgebung konnte kein verwendbarer Browser für die lokale Vorschau gestartet werden. Der reguläre Chromium-Download scheiterte an einer Zugriffsbeschränkung. Der Cloudbrowser erreichte die lokale Vorschau nicht; danach blockierte seine URL-Sicherheitsrichtlinie den Zugriff auf die Fehlerseite. Diese Grenzen wurden nicht umgangen. Die Erstfassung enthielt deshalb keine lokale Bildsichtung. Anschliessend bereitgestellte echte CI-Bilder wurden unabhängig gesichtet; Ergebnisse und neu bestätigte Layoutbefunde stehen in Abschnitt 7. Screenreader-Prüfungen wurden weiterhin nicht ausgeführt.

Für den CI-Lauf wurde `scripts/audit-figures.mjs` geschrieben und statisch geprüft. Der erste Figurenlauf lieferte Bilder und zeigte zugleich einen zu früh messenden Schriftvergrösserungsnachweis. Dieser Messablauf wird korrigiert, ohne Prüfschwellen zu senken; sein neuer Lauf steht noch aus. Reale Assistenztechnik und Laienverständlichkeit bleiben eigenständige Nachweise. Eine fachliche Freigabe oder Produktionsfreigabe wird mit diesem Bericht nicht erteilt.

## 1. Geprüfter Umfang

Gelesen und in die Beurteilung einbezogen wurden README, Prüfbericht, Profilwechsel-Dokumentation, bisheriger Visualisierungsplan, die Modul- und Seitenkomponenten, Figuren, Werkzeuge, zentrale CSS-Regeln, Navigation, Hosting-Regeln und Release-Gates. Die zugehörigen Hauptdateien sind:

- `src/modul1.jsx` bis `src/modul7.jsx`, `src/module-guidance.jsx`, `src/eisberg.jsx` und die dekorativen Illustrationen;
- `src/home.jsx`, `src/module.jsx`, `src/werkzeuge.jsx`, `src/unterstuetzung.jsx`, `src/schweigepflicht.jsx`, `src/impressum-datenschutz.jsx`, `src/barrierefreiheit.jsx`;
- `src/werkzeuge-tools.jsx`, `src/triage-flow.jsx`, `src/tool-overlay.jsx` und Speicher-/Navigationshilfen;
- `src/styles.css`, `src/design-tokens.css`, `src/puk-website.css`, `src/reflow.css`, `src/tool-reflow.css`;
- `src/routes.js`, `src/anchor-scroll.js`, `src/toc-current.js`, `src/use-browser-navigation.js`, `netlify.toml` und die vorhandenen Audit-Skripte.

Die aktuelle Site hat 14 Routen, sieben Module, neun Werkzeuge und sechs Handouts. Die sieben Module umfassen 62 Hauptabschnitte. Deren jeweilige Darstellungsentscheidung steht vollständig in `Visualisierungsplan-2026-12-16.md`. Nicht jeder Abschnitt benötigt eine Grafik. Insbesondere rechtliche Bedingungen, Gesprächsbeispiele und persönliche Beziehungsentscheidungen sind mit gegliedertem Text oft genauer darstellbar.

Die Fachprüfung von medizinischen, rechtlichen und aktuellen operativen Aussagen liegt im parallelen Bericht `Fachpruefung.md`; sprachliche und inhaltliche Kohärenz in `Sprache-und-Kohaerenz.md`. Dieser Bericht ersetzt diese Prüfungen nicht.

## 2. Befunde und Gegenprüfung der Korrekturen

### V01 — Säulen-Ergebnis berechnete eine scheinbare Bewertung

**Priorität:** hoch für die Übereinstimmung mit dem geltenden Profil und der Zweckbestimmung.

Im Ausgangscode besass jede Antwort einen Zahlenwert. Je Bereich wurden zwei Antworten summiert, auf einen Maximalwert bezogen, als unterschiedlich hohe Balken angezeigt und anhand von Minimum und Maximum als Bereiche mit mehr oder weniger Raum eingeordnet. Die Einschränkung «kein gemessener Wert» änderte nichts daran, dass die Anwendung tatsächlich einen selbst entwickelten Score und eine Rangfolge berechnete. Auch die Anordnung als tragende Säulen konnte dem Ergebnis mehr Messcharakter geben, als fachlich begründet war.

**Korrektur im Source gegengeprüft:** Antwortoptionen enthalten keine Score-Werte mehr. Gespeichert werden nur Indizes der tatsächlich gewählten Antworten. Im Ergebnis stehen vier betitelte HTML-Gruppen mit Frage und unverändertem Antworttext. Es gibt keine Summenbildung, Balkenhöhe, Minimum-/Maximum-Auswahl oder automatisch hervorgehobene schwächste Säule. Erst die Nutzerperson kann freiwillig einen Schwerpunkt wählen. Der anschliessende Text bezieht sich ausdrücklich auf diese eigene Wahl.

Das ist didaktisch angemessen: Die Zusammenstellung hilft beim Erinnern und Besprechen, ohne unterschiedliche Lebensbereiche miteinander zu verrechnen. Ein gut erlebter Bereich wird nicht als rechnerischer Ausgleich für einen belasteten Bereich dargestellt. Die Einleitung erklärt sowohl die fehlende diagnostische Aussage als auch das Verwerfen der Eingaben beim Schliessen oder Neuladen.

**Noch nachzuweisen:** Reflow der langen Ergebnisfragen bei 320/360 px und 200 % Schrift, vollständige Wiedergabe der acht ausgewählten Texte, Fokus und Vorlesereihenfolge. Das neue Prüfskript vergleicht die angeklickten Antworttexte mit allen acht Ergebnisantworten; es prüft zusätzlich Ergebniszustände ohne und mit selbst gewähltem Schwerpunkt. Eine echte Screenreader-Prüfung bleibt offen.

### V02 — Sichtbare SVG-Kleinschrift in zentralen Erklärbildern

**Priorität:** hoch für Lesbarkeit und vergrösserbare Beschriftungen.

Modul 3 und Modul 5 sowie das Belastungsverlauf- und Aspekte-Werkzeug verwendeten Texte mit kleinen SVG-Schriftwerten, teilweise 8 bis 11 Einheiten. Durch ein verkleinertes `viewBox`-Bild kann die effektive Bildschirmgrösse noch weiter sinken. Die vorhandenen vollständigen HTML-Textfassungen sind wichtig, lösen aber das Problem der kleinen, weiterhin sichtbaren Bildbeschriftungen nicht.

**Korrektur im Source gegengeprüft:**

| Ort | Umgesetzte Darstellung | Bedeutung der Änderung |
|---|---|---|
| Modul 3, `m3-zwei-linien` | Vier HTML-Phasenbezeichnungen, HTML-Legende der beiden Linien, normaler Hinweis auf den verbleibenden Versatz. | Wesentliche Wörter wachsen und umbrechen unabhängig von der Kurve. Keine SVG-Texte mehr. |
| Modul 5, `m5-loyalitaetsknoten` | Zwei HTML-Beschriftungen oberhalb, Konfliktaussage unterhalb; rechter Pfad zusätzlich gestrichelt. | Bedürfnisse sind auch ohne Farbe zuzuordnen. Keine winzige Bildunterschrift innerhalb des Knotens. |
| Belastungsverlauf | HTML-Richtungshinweise, sichtbare Legende und HTML-Ziffern. | Zeitrichtung und Bedeutung sind ohne Entziffern kleiner Achsenwörter verständlich. |
| Aspekte-Werkzeug | Zentrale HTML-Beschriftung; auf schmalem Raum entfallen die redundanten Mittelwörter zugunsten der vier lesbaren Schaltflächen. | Die Bedeutung steht weiterhin in Einleitung, Auswahl und Detailtext. Keine SVG-Kleinschrift. |

Die neuen CSS-Regeln nutzen vorhandene Schrift-Tokens, Umbruch und skalierende Geometrie. Für die Linien sind nicht mitschrumpfende Strichstärken vorgesehen. Das reduziert ein konkretes Problem; ob Abstände, Mehrzeiligkeit und optische Zuordnung in allen geprüften Breiten gelungen sind, müssen die Bilder zeigen.

### V03 — Belastungslinien waren vorwiegend farblich und ungleich stark erkennbar

**Priorität:** hoch für die Bedeutung der Grafik, mittel für die technische Umsetzung.

Im Ausgangszustand waren A und B beide durchgezogen. Beim Einblenden weiterer Verläufe wurde A stark transparent. Eine zusätzliche blasse Krankheitskurve konnte den Eindruck eines festen Zusammenhangs von Episoden und eigener Kraft fördern. Alte Kommentare im Code bezeichneten die beiden Hauptverläufe weiterhin als Verlauf ohne beziehungsweise mit Unterstützung, obwohl sichtbarer Text bereits drei fiktive Beispiele erklärte.

**Korrektur im Source gegengeprüft:** A bleibt vollständig sichtbar und durchgezogen; B ist gestrichelt, C gepunktet. Eine HTML-Legende nennt sowohl Bedeutung als auch Linienart. Die zusätzliche Krankheits-Hintergrundlinie und die irreführenden alten Kausal-Kommentare sind entfernt. Der Text erläutert fiktive Beispiele ohne Messwerte oder belegte Therapiewirkung. Richtung und fehlender Zeitmassstab stehen sichtbar neben der Grafik. Für Forced Colors sind Systemfarben vorgesehen.

**Noch nachzuweisen:** tatsächlich unterschiedliche Linienmuster und Konturen in normaler und erzwungener Farbansicht; keine Kollision der grösser werdenden Ziffern; verständliche Zuordnung der nummerierten Erfahrungen. Die drei auswählbaren Erfahrungen sind keine Entwicklungsstufen. Diese Grenze muss die spätere Laienprüfung bestätigen.

### V04 — Navigation vermittelte die Hierarchie des nächsten Schritts nicht klar

**Priorität:** mittel.

Der Einstiegsnavigator konnte zwei oder drei gleich gestaltete Ergebnislinks anbieten. Eine Frage nach Erschöpfung «bis an die Grenzen» brachte zudem eine gesundheitlich bewertende Formulierung in einen reinen Inhaltsnavigator.

**Korrektur im Source gegengeprüft:** Die Frage lautet nun «Möchten Sie jetzt Beratung oder Entlastung für sich finden?». Das Ergebnis enthält genau einen hervorgehobenen Link mit `data-primary-next-step="true"`; weitere Wege sind als «Weitere Möglichkeiten» getrennt und weniger dominant gestaltet. Zurückgehen, Antworten ändern und neu beginnen bleiben möglich.

Die Inhalte bleiben nach Wunsch erreichbar. Dies ist keine automatische Risikobeurteilung. Der erste Link ist eine redaktionelle Priorisierung der gewählten Informationsrichtung, keine medizinische Empfehlung aus einem Score. Die alten technischen Namen wie `triage-flow.jsx` allein ändern den sichtbaren Zweck nicht; entscheidend sind Fragen, Reaktionen und Ergebnistext.

### V05 — Moduswechsel im Belastungsverlauf hatte keinen mitgeteilten Auswahlzustand

**Priorität:** mittel.

Die beiden Modusbuttons hatten zunächst nur eine optische `is-active`-Klasse. Assistenztechnik konnte daraus den aktiven Modus nicht verlässlich ablesen.

**Korrektur im Source gegengeprüft:** Beide Buttons besitzen nun passend zu `showSupport` ein boolesches `aria-pressed`. Die bestehenden nummerierten Erfahrungsschaltflächen besitzen ebenfalls einen Auswahlzustand. Das neue Browser-Skript überprüft die beiden Moduszustände getrennt und bedient die zweite Erfahrung mit Enter.

Dies bestätigt die beabsichtigte Semantik im Source. Eine Aussage zur tatsächlichen Ansage in VoiceOver oder NVDA folgt daraus noch nicht.

### V06 — Andere SVG-Beschriftungen bleiben separat zu beobachten

**Priorität:** offener Messpunkt, kein ohne Messung behaupteter Fehler.

Die Hypervigilanzfigur nutzt SVG-Schrift mit 28 Einheiten, das Reservoir 36, die vier Stützen Ziffern mit 40. Diese Werte sind grösser als die entfernte Kleinschrift; sie sind dennoch nicht identisch mit effektiven CSS-Pixeln auf dem Bildschirm. Sie wachsen zudem nicht mit einer reinen HTML-Schriftvergrösserung.

Aus Seitenrand, Figurenrändern, Innenabstand und `viewBox` ergibt sich bei 320 px eine **Quellcode-Prognose** von ungefähr 16,8 px für Hypervigilanz, 17,8 px für das Reservoir und 16,3 px für die Stützenziffern. Grundlage sind 280 px Modul-Innenbreite, teilweise negative Figurenränder und die jeweiligen Stage-Paddings. Das ist ausdrücklich keine Browsermessung. Die genauen Werte werden durch `getScreenCTM()` im neuen Audit ermittelt.

Die sichtbaren HTML-Textfassungen nennen alle Begriffe und ihre Bedeutung. Falls der Bildtest trotzdem kleine Schrift, ungünstige Umbrüche oder Zuordnungsprobleme zeigt, ist dieselbe HTML-Label-Lösung wie in Modul 3 und 5 angemessen. Ein notwendiger weiterer Umbau wird nicht allein aus den nominalen Schriftwerten behauptet.

### V07 — Historischer Visualisierungsplan passte nicht mehr zum aktuellen Profil

**Priorität:** mittel für die Vermeidung späterer Fehlkorrekturen.

Der bisherige Plan bezog sich unter anderem auf `/notfall`, Telefonnummern und Krisenflächen. Er enthielt falsche heutige Abschnittszuordnungen und erfasste die Inhalte nicht vollständig je Abschnitt. Würde er unverändert als Umsetzungsgrundlage benutzt, könnte er bewusst entfernte Elemente wieder einführen.

**Korrektur durch dieses Review:** `Visualisierungsplan-2026-12-16.md` ersetzt seine operative Verwendung. Er kennzeichnet den alten Plan ausdrücklich als historisch und erfasst alle 62 Modulabschnitte, die übrigen sieben Routen, neun Werkzeuge und sechs Handouts. Für jeden Abschnitt ist eine passende Darstellung oder die begründete Entscheidung für Text dokumentiert. Die nicht fortlaufende, aber bestehende Ankerreihenfolge in Modul 6 bleibt erhalten.

## 3. Weitere Codebeobachtungen

### Sichtbare Textalternativen und Herkunft

Alle sechs zentralen Modulfiguren verwenden eine sichtbare `FigureText`-Beschreibung, die über `aria-describedby` zugeordnet ist. Die Texte erklären Inhalt und Grenzen, nicht nur die allgemeine Stimmung des Bildes. Die Herkunft wird als eigene didaktische Darstellung mit ausstehender fachlicher Freigabe angegeben. Decorative Zeichnungen haben keine zusätzliche fachliche Beweisfunktion.

Bei den Bildmetaphern bleiben besondere Interpretationsrisiken: Eine untere Eisbergfläche darf kein Ausmass behaupten; das Reservoir darf keine Dringlichkeitsskala werden; vier Stützen garantieren keine Belastbarkeit; eine Annäherung zweier Linien darf kein Beziehungsziel erzwingen. Diese Grenzen werden im Text beschrieben. Ihre tatsächliche Verständlichkeit verlangt eine Prüfung mit Angehörigen.

### Fokus und Navigation

Die gemeinsame Dialoghülle besitzt einen Namen, modale Semantik, Escape-Behandlung, Tastatur-Fokusbegrenzung und eine vorgesehene Fokusrückgabe. Abschnittssprünge berücksichtigen die tatsächlich gemessene Höhe der kleinen mitlaufenden Modulnavigation und fokussieren die Zielüberschrift. Die Browsernavigation behandelt Lesepositionen getrennt von Werkzeugeingaben. Es ergab sich im Source kein konkreter Anlass, diese Mechanismen neu zu entwerfen.

Diese positive Quellbeobachtung wird nicht als erfolgreicher echter Tastatur- oder Screenreader-Lauf ausgegeben. Die vorhandenen Browserprüfungen müssen für den neuen Build erneut laufen. Manuelle Kontrolle soll insbesondere Dialog-Rückkehr, Statusansagen und die Lesereihenfolge der neu eingefügten Legenden einschliessen.

Die Inhaltsverzeichnis-Markierung enthält eine Funktionsprüfung für native CSS-Unterstützung und einen Klassen-Fallback. Eine Minifier-Warnung zu `:target-current` ist allein kein ausreichender Grund, den Selektor ohne Prüfung umzuschreiben. In diesem Review wurde daraus kein unbelegter Browserfehler abgeleitet.

### Reflow und Schrift

Der Quellcode enthält sinnvolle Grundmassnahmen: `min-width: 0`, umbrechende Links und Texte, in rem definierte Schrift-Tokens sowie Container-Regeln für Eisberg und Aspekte-Werkzeug. Letztere wechseln bei wenig verfügbarem Raum von räumlich positionierten Begriffen zu normalen Reihen. Diese Umstellung berücksichtigt sowohl geringe Breite als auch relativ grössere Schrift.

Die neuen Figurenlabels verwenden dieselbe Textlogik. Eine erhöhte Zeilenzahl bei 200 % ist dabei zulässig und erwartbar. Horizontale Überläufe, abgeschnittene Wörter, überdeckte Beschriftungen und unklare Zuordnung wären tatsächliche Fehler. Ob sie auftreten, wird nicht aus CSS allein sicher abgeleitet.

### Routen und HTTP-Regeln

`src/routes.js` listet 14 reale Routen. Die nicht gefundene Seite ist ausdrücklich kein zusätzlicher Inhaltsweg. Unbekannte clientseitige Adressen werden nicht stillschweigend als Startseite behandelt. Alte Impressums- und Datenschutzadressen führen zum passenden Abschnitt der zusammengeführten Seite.

`netlify.toml` sieht Status 200 für die bekannten App-Routen, Status 301 für die beiden alten Rechtsadressen und einen 404-Fallback auf `/404.html` für übrige Pfade vor. Die Startseite wird durch `index.html` bedient. Die Regeln und der Kommentar verweisen auf einen gesonderten Routentest. Das ist eine Quellprüfung der beabsichtigten Konfiguration; eine Vite-Vorschau kann weder die Netlify-Statuscodes noch das Verhalten des späteren Live-Deployments beweisen.

### Speicher und Release-Gates

Die geprüften Änderungen führen keine Speicherung persönlicher Antworten ein. Der Säulen-Check verbleibt in React-Zustand; Hinweise zum Schliessen und Neuladen sind sichtbar. Vorhandene Löschmöglichkeiten für historische Krisenplan- und Kommunikationsentwürfe werden nicht mit dem Löschen von Zwischenablage, Druck oder exportierten PDFs gleichgesetzt.

Das Release-Evidence-Skript verlangt reale Screenreader-Nachweise und ein dokumentiertes fachliches Freigabedatum. Der Produktionsbuild ruft die Evidence-Prüfung auf. Diese Grenzen sind beizubehalten. Ein erfolgreiches automatisiertes Audit, eine heutige Review-Datei oder eine von einem Agenten geschriebene Bewertung darf nicht als Ersatzdatum oder erfundener Screenreader-Nachweis eingetragen werden.

## 4. Neues Browser-Prüfskript

Datei: `scripts/audit-figures.mjs`. Es baut die Website nicht selbst, sondern prüft den vorhandenen `dist`-Stand. Ein Hash vor und nach dem Lauf belegt, ob sich diese Grundlage während des Audits verändert hat. Die Vite-Vorschau läuft als eigener Prozess auf Port 4535 mit `--strictPort`. Ein zufällig bereits laufender Server genügt nicht als Startnachweis. `BROWSER_EXECUTABLE_PATH` wird unterstützt; ansonsten werden vorhandenes Playwright-Chromium oder ein vorhandener Systembrowser genutzt.

| Prüfung | Tatsächlicher Umfang |
|---|---|
| Modulfiguren | Eisberg, Hypervigilanz, zwei Linien, Reservoir, Loyalitätsknoten und vier Stützen. |
| Veränderte Werkzeuge | Belastungsverlauf in zwei Modi; Aspekte-Werkzeug in Erfahrungs- und Hilfeansicht; Säulen-Ergebnis ohne und mit selbst gewählter Priorität. |
| Breiten und Schrift | 320, 360, 768 und 1440 CSS-Pixel, je 100 und 200 %. Jeder Zustand wird frisch aufgebaut; danach echte Vergrösserung aller berechneten HTML-Schriftgrade. |
| Forced Colors | Chromium-Emulation bei 360 px und beiden Schriftgrössen. Berechnete Konturen, Farben und Linienmuster werden protokolliert. |
| Geometrie | Horizontale Dokument-/Regionbreite, SVG-Rahmen und Textbereiche mit überstehenden oder horizontal beschnittenen Teilen. Vertikales Scrollen ist erlaubt. |
| Beschriftungen | Projektuntergrenze 13 px beziehungsweise 26 px nach Verdopplung; keine SVG-Texte in reparierten Darstellungen; effektive SVG-Schriftgrösse der verbleibenden Bilder als Beobachtung. |
| Textgleichwertigkeit | Sichtbare, zugeordnete Textfassungen bei allen sechs Modulfiguren. Das Skript prüft deren Vorhandensein und Zuordnung, nicht die sprachliche oder fachliche Vollständigkeit. |
| Zustände | `aria-pressed`, tatsächlich gewählte Aspekte, Registerkartenwechsel mit Tastatur, unveränderte acht Originalantworten im Säulen-Ergebnis. |
| Bilder | Figuren als Ausschnitt mit Bildunterschrift/Textfassung; Werkzeuge als reale Dialogansichten an benannten Scrollpositionen. Keine künstlich entfernte Höhenbegrenzung und keine langen Vollseitenbilder. |
| Ergebnis | `qa/output/figures/figures.json` und PNG-Dateien im gleichen Verzeichnis; Fehler, Beobachtungen und erfolgreiche Einzelprüfungen getrennt. |

**Lokal tatsächlich erfolgreich:** `node --check scripts/audit-figures.mjs` und ESLint für dieses Skript, einschliesslich der anschliessenden Messkorrektur. Ein lokaler Browserlauf dieses Skripts war weiterhin nicht möglich. Der externe erste CI-Figurenlauf ist in Abschnitt 7 dokumentiert. Die Hauptsitzung berichtete separat für den Ausgangsstand erfolgreiche Lint-/Build-Prüfungen und 338 bestandene Tests mit Coverage; diese Mitteilung wird nicht als eigener gerenderter Nachweis dieses Reviews umetikettiert. Die nach Änderungen gültigen Gesamtzahlen und CI-Artefakte werden von der Hauptsitzung dokumentiert.

## 5. Offene Nachweise und gezielte nächste Prüfung

1. **CI-Browserlauf und Sichtung:** Skript auf dem neuen Build ausführen. Fehler und Beobachtungen beurteilen, insbesondere 320/360 px mit 200 % Schrift und Forced Colors. Ergebnisse nur mit passendem Commit/Buildhash übernehmen. Die Zahlen der HTML- und SVG-Schrift getrennt lesen.
2. **Manuelle Betrachtung der neuen Figuren:** Sind die vier Phasen in Modul 3 zuzuordnen? Bleiben im Knoten beide Bedürfnisse gleich gut lesbar? Sind die drei Belastungslinien ohne Farbe unterscheidbar? Überdecken vergrösserte Ziffern wichtige Kurvenbereiche? Reflow allein beantwortet diese Fragen nicht.
3. **Reale Assistenztechnik:** VoiceOver und NVDA mit dokumentierten Versionen und konkreten Aufgaben. Legenden dürfen nicht unverständlich doppelt oder in falscher Reihenfolge ausgegeben werden. Fokus, Status und Dialogende prüfen.
4. **Laienverständlichkeit:** Angehörige sollen die Aussage der sechs zentralen Figuren und der beiden Verlauf-/Aspekte-Werkzeuge in eigenen Worten wiedergeben. Besonders auf vermeintliche Werte, Ursachen, Entwicklungsstufen, Schuldzuweisung und einen daraus abgeleiteten Handlungsdruck achten.
5. **Betrieb:** Netlify-404 und alte Rechtsadressen am passenden neuen Deployment prüfen. Der Stand einer alten oder geschützten Live-Version ist kein Nachweis für den neuen Build.

Diese offenen Punkte sind präzise Prüfgrenzen. Sie sind kein Anlass, bereits autorisierte Quellkorrekturen oder den neuen Visualisierungsplan unvollendet zu lassen. Die hier überprüften Codeänderungen beseitigen die festgestellten Ursachen im Source; ihre gerenderte Wirkung und die echten menschlichen Freigaben bleiben nachzuweisen.

## 6. Nachweise dieses Reviews

- Der Abschnittsplan steht vollständig in `Visualisierungsplan-2026-12-16.md`.
- Das reproduzierbare zusätzliche Browserwerkzeug ist `scripts/audit-figures.mjs`.
- Bestandsregeln und offene Stufen stehen in `PRUEFBERICHT.md` und `_dev/PROFILWECHSEL-2026-10-2.md`.
- Website-Befunde beziehen sich auf die in diesem Bericht benannten lokalen Quelldateien und die von der Hauptsitzung eingearbeiteten Änderungen.
- Zum Zeitpunkt der Erstfassung lagen aus dieser Review-Umgebung keine erfolgreichen Website-Screenshots vor. Die später extern erzeugten CI-Bilder sind in Abschnitt 7 mit ihrer Herkunft ergänzt. Screenreader-Protokolle und Laienprüfungen fehlen weiterhin.

## 7. Nachtrag: tatsächliche CI-Bildsichtung und Messkorrektur

### Herkunft und Ergebnis des ersten Figurenlaufs

Der GitHub-CI-Lauf **49730628912** lieferte `figures.json` und 120 PNG-Dateien unter `qa/output/ci-49730628912/figures/`. Gemäss JSON lief Chromium 153.0.8010.12 am 16. Dezember 2026 von 06:02:44 bis 06:05:37 UTC. Der Build-Fingerprint vor und nach dem Lauf war identisch: `36c193bc87ed2c484834e794f6bb2b84215e6f3a9e561e116756602e0664ac80` bei 41 Dateien.

Der Lauf meldete **703 Prüfungen und 67 Fehler**: 60 sofortige Schriftvergrösserungsnachweise, fünf Messungen einer noch 13 px grossen Creditzeile und zwei horizontale Eisberg-Messungen bei 360 px/200 %. Diese Zahlen werden nicht als erfolgreiches Audit dargestellt. Die allgemeineren Website- und Werkzeugprüfungen liefen nach Mitteilung der Hauptsitzung erfolgreich; das ersetzt die Prüfung der abweichenden Figurenbefunde nicht.

### M01 — Messung erfolgte während sehr kurzer CSS-Transitions

Die JSON-Messung des Eisbergs meldet bei 360/200 mehrere links herausragende Wörter, darunter «Erschöpfung» mit etwa −100 px linker Kante. Das danach erzeugte PNG zeigt dieselben Begriffe geordnet und vollständig innerhalb der Figur. Die im JSON als 13 px erfasste Creditzeile ist im PNG deutlich vergrössert. Bei Hypervigilanz zeigt sich dieselbe Differenz für die Creditzeile.

Der relevante gemeinsame CSS-Code setzt bei reduzierter Bewegung auf allen Elementen eine Transitiondauer von 0,01 ms. Ohne ausdrücklich begrenzte Transitioneigenschaft kann auch eine Schrift- oder Positionsänderung kurzzeitig in einem Übergang stehen. Der Helper prüfte die berechneten Schriftgrössen unmittelbar nach dem Schreiben der neuen Werte. Der bisherige Screenshot-Aufruf stellte endliche Animationen dagegen mit `animations: 'disabled'` fertig. Damit konnten JSON und Bild verschiedene Zustände derselben Änderung erfassen. Die hohen, über sämtliche 200%-Zustände systematischen Sofortfehler und die anschliessend korrekten Bilder stützen diese Erklärung.

**Gezielte Korrektur nur im Prüfskript:** Vor der Vergrösserung werden unabhängig Elementidentitäten und Originalschriftgrössen festgehalten. Der gemeinsame `resizeHtmlText`-Helper wird weiterhin genau einmal ausgeführt. Danach wartet das Skript auf tatsächliches Ende endlicher Animationen/Transitions, einschliesslich neu ausgelöster Container-Neuberechnungen und zweier ruhiger Frame-Pässe. Erst dann vergleicht es dieselben Elemente mit exakt dem doppelten Ausgangswert. Toleranz von 0,1 px, Mindestschriftgrade und Reflowgrenzen bleiben unverändert. Neu hinzugekommene sichtbare Elemente ohne Baseline werden nicht stillschweigend als geprüft ausgegeben. Die Sofortmessung bleibt zusätzlich im JSON unter `immediateHelperMeasurement` erhalten.

**Status:** Die Ursache ist im Source und im Unterschied zwischen JSON und PNG nachvollziehbar; der korrigierte Nachlauf muss bestätigen, welche Fehler damit tatsächlich entfallen. Daraus wird noch kein bestandener Nachlauf abgeleitet. Allein wegen der bisherigen Credit-/Eisberg-Messungen wurde keine Website-CSS-Regel geändert.

### M02 — Lange Figurenbilder enthielten eine versetzte mobile Navigation

Die ursprünglichen vollständigen Locator-Screenshots der langen Modulfiguren zeigen die mitlaufende Modulnavigation mitten in der exportierten Figur. Das Bild kombiniert dabei ein Element, das höher als der Viewport ist, mit dem zum Aufnahmezeitpunkt sichtbaren sticky Element. Diese Position ist kein Nachweis, dass die Navigation dauerhaft an genau dieser Stelle im Bildinhalt steht.

Das Prüfskript nimmt nun aufeinanderfolgende echte Viewport-Ausschnitte der Figur unterhalb der sichtbaren Navigation auf und dokumentiert Ausschnitt und Scrollposition. Weder CSS noch die Navigation werden dafür ausgeblendet; Figur und Text werden nicht künstlich verkleinert. Die Aufnahmen erzwingen auch kein vorzeitiges Fertigstellen von Animationen mehr. Ihre Inhalte stammen aus demselben stabilisierten Zustand wie die Messungen.

### V08 — Bestätigte Wortzerstückelung bei Modul 3 und 5

Die Bilder `m3-zwei-linien-360-200-normal.png` und `m5-loyalitaetsknoten-360-200-normal.png` zeigen eine tatsächliche Layoutschwäche trotz grosserer Schrift: Die vier starren Phasenspalten teilen «Ruhe» in «Ruh/e», «Druck» in «Druc/k» und «Annäherung» in mehrere kurze Bruchstücke. Im Knoten werden die Hauptwörter ebenfalls mitten im Wort geteilt.

Diese Befunde sind keine Überlauf-Messartefakte und werden durch einen bestandenen Reflowtest nicht widerlegt. An die umsetzende Sitzung ging die konkrete Korrektur: die M3-Phasen bei wenig relativem Platz als native nummerierte, normal umbrechende Folge anordnen; M5 bei wenig Platz als einspaltige Legende mit klar benannten Linienmustern darstellen. Die inhaltliche Textfassung bleibt bestehen. Die nachfolgende Bildprüfung muss die Wirkung bestätigen.

### V09 — Belastungsverlauf: Linien gut unterscheidbar, Marker und Legende bei 200 % zu eng

Gesichtet wurden die Chart- und Legendenansichten des mehrfachen Verlaufs bei 360/200, die Forced-Colors-Chartansicht sowie der Chart bei 1440/100. Die drei Muster sind auch in der Schwarz-Weiss-Ansicht unterscheidbar; die normal grosse Desktopdarstellung erklärt die Zuordnung klar. Bei 360/200 verdecken die stark mitvergrösserten Zahlenkreise jedoch einen erheblichen Teil der kleinen Kurvenfläche. Daneben verkürzt das links neben dem Legendentext stehende Muster die verfügbare Zeilenbreite; «durchgezogen» wird als «durchgezoge/n» getrennt.

Die gezielte Korrektur betrifft nur den engen Container: redundante nicht interaktive Kreisziffern aus der Kurvenfläche nehmen, die vorhandenen nummerierten Auswahlbuttons beibehalten und im Wortlaut ausdrücklich auf diese verweisen; Legendenmuster oberhalb des Texts anordnen, damit die volle Zeilenbreite nutzbar bleibt. Kurven, Bedeutungen und Schriftvergrösserung bleiben unverändert.

### V10 — Aspekte-Werkzeug: gute Auswahlbuttons, zu enge Detail-Tabs

Die vier Aspekte sind bei 360/200 gut untereinander angeordnet. Die Reihenfolge und die Beschriftungen bleiben auch in Forced Colors sichtbar. Die anschliessenden zwei Detail-Tabs stehen dagegen weiterhin in schmalen Spalten. Die Bilder zeigen «Mögli/che Erfah/rung» sowie «Was helf/en kann». Bei normaler Schrift ist die Ansicht lesbar, bei 200 % unnötig mühsam.

An die umsetzende Sitzung ging die begrenzte Korrektur, die Tabs bei wenig relativem Platz in voller Breite umbrechen zu lassen und die seitlichen Innenabstände des schmalen Detailbereichs zu verringern. Tastaturbedienung, Auswahlzustand und Aktivmarkierung ohne Farbe müssen dabei erhalten bleiben. Die Schriftgrade werden nicht verkleinert, um den Test zu bestehen.

### V11 — Säulen-Ergebnis bestätigt; kleines Platzproblem im freiwilligen Radiolabel

Die gesichteten ersten und letzten Antwortgruppen sowie die freiwillige Wahl in normaler und erzwungener Farbansicht bestätigen das scorefreie Ergebnis: Fragen und Originalantworten sind klar voneinander getrennt; es gibt keine Balken oder Rangfolge. Die freiwillige Wahl «Beziehungen» ist als eigene Auswahl sichtbar. In der 360/200-Ansicht zerlegt der Platzbedarf von Radiobutton, Abstand und Innenrand dieses Wort in «Beziehung/en», während es in der anschliessenden Statuszeile ungeteilt passt.

Hier genügt eine kleine Verringerung von Abstand und Innenrand des Radiolabels im engen Container. Die übrige Darstellung wird nicht anhand hypothetischer weiterer Probleme ausgeweitet. Lange deutsche Antwortwörter können bei sehr grosser Schrift umbrechen; ein einzelner Umbruch ist nicht automatisch ein technischer Fehler.

### Tatsächlich gemessene verbleibende SVG-Schriftgrössen

Die Quellprognosen aus V06 wurden durch den ersten CI-Lauf bei 320 px und normaler Schrift bestätigt: Hypervigilanz **16,8 px**, Reservoir **17,78 px**, Stützenziffern **16,27 px** effektive Schriftgrösse. Das JSON enthält keine Beobachtung unter der Projektgrenze von 13 px. Diese SVG-Schriften wachsen weiterhin nicht wie HTML-Text mit; die sichtbaren HTML-Textfassungen bleiben daher wesentlich. Die Werte allein sind keine Laienverständlichkeitserklärung.

### Stand nach dieser Sichtung

Die echte Bildsichtung hat gezielte zusätzliche Layoutbefunde erbracht und zugleich gezeigt, warum der erste Messablauf korrigiert werden muss. Website-Korrekturen werden von der Hauptsitzung umgesetzt; dieses Review ändert ausschliesslich das Audit-Skript und seine Dokumentation. Der nächste Lauf ist eine konkrete Nachprüfung der genannten Fehlerursachen. Die fachliche Freigabe, reale Assistenztechnik und Prüfung mit Angehörigen werden dadurch weiterhin nicht ersetzt.
