# Unabhängige Gegenprüfung: Visualisierung, Bedienung und Code

**Datum:** 16. Dezember 2026  
**Projekt:** `christaegger-dot/angehoerige-bipolar-puk`, React/Vite  
**Ausgangspunkt:** `b3eeecd474731c27dd74605ea1c95bdce52aa127`  
**Gegenstand:** aktueller Arbeitsstand nach Profilwechsel 2026.10.2 und die Korrekturen dieser Prüfrunde.  
**Rolle:** unabhängige Quell- und Didaktikprüfung; Website-Korrekturen durch die umsetzende Hauptsitzung. Dieses Review hat nur seine beiden Berichte und das gesondert beauftragte Browser-Prüfskript erstellt.

## Ergebnis und Reichweite

Die Gegenprüfung bestätigte drei wesentliche Probleme im Ausgangsstand: berechnete Werte und Rangfolgen im Säulen-Check trotz reflektierender Zweckbestimmung, sehr kleine SVG-Beschriftungen sowie eine unzureichende Unterscheidbarkeit der fiktiven Belastungslinien. Hinzu kamen gleichrangig gestaltete Ergebnislinks des Einstiegsnavigators und fehlende programmatische Zustandsangaben seiner unabhängigen Belastungsverlauf-Modusbuttons. Diese Punkte wurden an die umsetzende Sitzung gemeldet und anschliessend im geänderten Quellcode erneut geprüft.

Im bearbeiteten Stand sind die Säulen-Punktwerte, Ergebnisbalken und automatische Rangfolge entfernt. Modul 3, Modul 5 und Belastungsverlauf verwenden lesbar skalierende HTML-Beschriftungen; das Aspekte-Werkzeug hat keine kleinen zentralen SVG-Texte mehr. Der Belastungsverlauf besitzt eine sichtbare Legende und drei verschiedene Linienmuster. Der Navigator fragt ausdrücklich nach dem Wunsch nach Beratung und bietet je Ergebnis einen vorrangig gestalteten Einstieg mit ergänzenden Alternativen. Die Belastungsverlauf-Modusbuttons erhalten `aria-pressed`.

**Diese Feststellungen sind eine Quellcode-Gegenprüfung, noch keine gerenderte Sichtfreigabe.** In dieser Review-Umgebung konnte kein verwendbarer Browser für die lokale Vorschau gestartet werden. Der reguläre Chromium-Download scheiterte an einer Zugriffsbeschränkung. Der Cloudbrowser erreichte die lokale Vorschau nicht; danach blockierte seine URL-Sicherheitsrichtlinie den Zugriff auf die Fehlerseite. Diese Grenzen wurden nicht umgangen. Es wurden hier keine Bilder der Website gesehen, keine Screenreader-Prüfungen ausgeführt und keine bestandenen Browsermessungen erfunden.

Für den nachfolgenden CI-Lauf wurde `scripts/audit-figures.mjs` geschrieben und statisch geprüft. Erst das Ergebnis dieses Laufs und die Sichtung seiner Bilder ergänzen die vorliegende Quellprüfung. Reale Assistenztechnik und Laienverständlichkeit bleiben weitere eigenständige Nachweise. Eine fachliche Freigabe oder Produktionsfreigabe wird mit diesem Bericht nicht erteilt.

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

**Lokal tatsächlich erfolgreich:** `node --check scripts/audit-figures.mjs` und ESLint für dieses Skript. Ein Browserlauf dieses Skripts wurde hier noch nicht erfolgreich ausgeführt. Die Hauptsitzung berichtete separat für den Ausgangsstand erfolgreiche Lint-/Build-Prüfungen und 338 bestandene Tests mit Coverage; diese Mitteilung wird nicht als eigener gerenderter Nachweis dieses Reviews umetikettiert. Die nach Änderungen gültigen Gesamtzahlen und CI-Artefakte werden von der Hauptsitzung dokumentiert.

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
- Zum Zeitpunkt dieser Erstfassung liegen aus dieser Review-Umgebung keine erfolgreichen Website-Screenshots, Screenreader-Protokolle oder Laienprüfungen vor. Spätere CI-Ergebnisse sind mit ihrer tatsächlichen Herkunft zu ergänzen.
