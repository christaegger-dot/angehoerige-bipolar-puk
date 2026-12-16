# Fachliche Gegenprüfung · 16. Dezember 2026

## Ergebnis und Reichweite

Die gelesenen medizinischen und psychosozialen Texte unterscheiden überwiegend sorgfältig zwischen Orientierung, persönlichen Erfahrungen, klinischer Einschätzung und wissenschaftlicher Wirksamkeit. In den gezielt geprüften Arzneimittelhinweisen wurde kein schwerwiegender sachlicher Fehler festgestellt. Die Hinweise zu Lithium, Lamotrigin und Valproat sind mit den unten bezeichneten amtlichen Empfehlungen vereinbar. Angehörige werden weder für die Erkrankung verantwortlich gemacht noch zu Medikamentenentscheidungen oder einer alleinigen Überwachung verpflichtet.

Korrekturbedarf besteht bei einzelnen Gesprächs- und Sicherheitssätzen, der früheren Punkteauswertung des Säulen-Checks, einem veralteten nationalen Hilfsangebot sowie einigen Angaben zu Kontaktwegen und Quellenständen. Die konkreten Befunde stehen in Abschnitt 3. Die Begutachtung ist eine unabhängige, KI-gestützte fachliche Gegenprüfung mit externem Quellenabgleich. Sie ist keine persönliche klinische, juristische oder institutionelle Freigabe.

**Ausgangsstand:** Repository `christaegger-dot/angehoerige-bipolar-puk`, Commit `b3eeecd474731c27dd74605ea1c95bdce52aa127`. Die Berichtserstellung läuft parallel zur Umsetzung durch die bauende Sitzung. Befunde beziehen sich auf diesen Ausgangsstand, sofern ausdrücklich ein inzwischen geänderter Arbeitsstand genannt wird. Die erneute Prüfung der umgesetzten Korrekturen wird in Abschnitt 7 ergänzt.

Die dokumentierten Fachstellenentscheide bleiben der Rahmen: keine Wiederherstellung von `/notfall`, keine Telefonnummernlisten, keine zusätzliche externe juristische Freigabepflicht. Die Entscheidung vom 6. Oktober 2026 in `_dev/FREIGABE-SCHWEIGEPFLICHT.md` wurde gelesen. Aktuelle amtliche Quellen werden trotzdem überprüft. Das sind unterschiedliche Aufgaben.

## 1. Tatsächlich gelesener Umfang und Methode

Vollständig inhaltlich gelesen wurden die sieben Module (`src/modul1.jsx` bis `src/modul7.jsx`), `src/schweigepflicht.jsx`, `src/crisis-content.js`, `src/unterstuetzung.jsx` einschliesslich der sechs Handouts sowie `src/evidence-data.js`. Die Lektüre erfasste die Texte, Datenobjekte, Beispiele, Hinweise und Quellenbeschreibungen; sie ersetzt keine Prüfung sämtlicher visueller Zustände.

Zusätzlich gelesen wurden `README.md`, `PRUEFBERICHT.md`, `_dev/PROFILWECHSEL-2026-10-2.md`, der aktuelle Entscheidungsabschnitt des Schweigepflicht-Dossiers, die Startseite, `src/site-config.js`, die sichtbaren Modul- und Werkzeugbeschreibungen in `src/site-content.js` sowie `src/impressum-datenschutz.jsx`. In `src/werkzeuge-tools.jsx` wurden die Texte und Auswertungen von «Meine Belastung wahrnehmen», Krisenplan und Säulen-Check gezielt gelesen. Die übrigen sechs Werkzeuge wurden in dieser Fachprüfung nicht vollständig in allen Zuständen durchgeprüft.

Die externe Prüfung erfolgte am **16.12.2026**. Vorrang hatten WHO, NICE, Swissmedic, BAG, SECO, Stadt und Kanton Zürich, das aktuelle PUK-Formular und die Angebotsseiten der jeweiligen Organisationen. Bei Forschungsaussagen wurden ausgewählte Originalpublikationen beziehungsweise deren auf PubMed bereitgestellte Abstracts abgeglichen. Nicht alle im Quellenregister enthaltenen Publikationen wurden erneut im Volltext bewertet. Die alten Lesestatus in `evidence-data.js` sind keine Behauptung, dass diese gesamte Lektüre heute wiederholt wurde.

Bei NICE waren einzelne direkte Seitenabrufe blockiert. Die unten genannten Empfehlungen wurden über die indexierten offiziellen NICE-Seiten und offiziellen PDF-Auszüge gelesen. PubMed lieferte bei mehreren direkten Aufrufen eine Browserprüfseite; die recherchierten Originalabstracts waren über die indexierten PubMed-Ergebnisse zugänglich. Diese Zugriffsarten werden im Quellenregister offengelegt. Es wurden keine persönlichen Gesundheitsdaten der Nutzerin abgefragt.

**Grenze zum Gesamtprüfbericht:** Alle 14 ausdrücklich benannten Wortlautänderungen wurden geprüft; Abschnitt 4 dokumentiert zusätzlich 37 zentrale fachliche Aussagen. Das ist keine nachträgliche Behauptung von fünf separaten Etappenprüfungen mit je 20 Aussagen. Die reine CSS-Umstellung und die umfassende technische Datenschutzprüfung gehören nicht zu diesem Bericht. Die vorhandenen Anforderungen an reale Screenreader-Prüfung und redaktionelle Freigabe werden dadurch nicht automatisch erfüllt.

## 2. Alle 14 Wortlautänderungen des Fachstellen-Profils

| Nr. | Änderung / Ort | Fachliches Ergebnis | Begründung / Quelle |
| --- | --- | --- | --- |
| 1 | `SUICIDE_SAFETY`: unmittelbare Gefahr → Sanität | Im festgelegten Profilrahmen vertretbar. | Zuständigkeit bleibt eindeutig; professionelle Hilfe wird sofort verlangt. Keine Umleitung zur E-Mail-Beratung. Q02, Q03; zusätzlicher schweizerischer Zuständigkeitsrahmen in `SITE.responsibility`. |
| 2 | Bedrohung → Abstand und Polizei | Vertretbar. | Eigenschutz wird ausdrücklich vor Begleitung gestellt. Die Formulierung setzt eine Bedrohung voraus, nicht allein eine psychiatrische Diagnose. Q14. |
| 3 | Unsichere Fahrt → Sanität | Vertretbar. | Kein Rat zu einem gefährlichen privaten Transport. Das eigene Entscheiden über medizinische Dringlichkeit wird bei Unsicherheit durch professionelle Unterstützung ergänzt. Q03. |
| 4 | DL-04 «Was hilft»: unmittelbare Gefahr → Sanität | Vertretbar. | Konsistent mit dem vorhergehenden Sicherheitsabsatz. Der benachbarte Ausdruck «Hilfeübergabe organisieren» sollte vereinfacht werden, siehe F10. |
| 5 | DL-05 Psychose: Polizei oder Sanität als Stellen | Vertretbar. | Steht im Abschnitt zum Eigenschutz. Die Psychose wird im Handout nicht pauschal mit Gefährlichkeit gleichgesetzt. |
| 6 | DL-01 «Fachstelle anrufen» → «sich melden» | Bestätigt. | Passt zum angebotenen E-Mail-Kontakt und zur Beratung nach Vereinbarung. Q08. Dieselbe verbliebene Formulierung in Modul 1 ebenfalls angleichen, F06. |
| 7 | Modul 1 Beratungsabschnitt → E-Mail | Bestätigt. | Adresse, Kostenfreiheit und Zugang für Angehörige sind auf der aktuellen PUK-Seite belegt. Q08. |
| 8 | Modul 1 Schluss → E-Mail | Bestätigt. | Kein eigener Behandlungskontakt der erkrankten Person erforderlich. Q08. |
| 9 | Modul 2 Elternabschnitt → E-Mail | Bestätigt. | Eltern gehören ausdrücklich zur Zielgruppe; auch andere nahe Bezugspersonen sind angesprochen. Q08. |
| 10 | Unterstützungs-FAQ «bevor ich mich melde» | Bestätigt. | Erzeugt keine Pflicht zu einer vorbereiteten Diagnose oder fertigen Frage. Passt zum beschriebenen Beratungsauftrag. Q08. |
| 11 | Selbsttest: Telefonnummer → E-Mail, «werktags» bleibt | Präzisierung empfohlen, F06. | Die offizielle PUK-Seite belegt Telefonzeiten und vereinbarte Gespräche, keine Antwortfrist für E-Mail. |
| 12 | Krisenplan: Telefonnummer → E-Mail, «werktags» bleibt | Präzisierung empfohlen, F06. | Der Fusszeilenkontakt ist Angehörigenberatung. Keine Zusage einer zeitnahen Krisenreaktion durch das Postfach formulieren. |
| 13 | Fehlerseite → Standardwortlaut | Keine medizinische Aussage. | Als Weg zur Startseite sachlich unproblematisch. Routen- und Darstellungsfunktion werden technisch geprüft. |
| 14 | Meta-/Open-Graph-Beschreibung ohne «Notfallweg» | Fachlich konsistent. | Beschreibt die vorhandenen Materialien ohne einen entfernten Zugang zu versprechen. Technische Metadatenprüfung liegt bei der bauenden Sitzung. |

Die fünf dokumentierten Stellen des Standardverweises in Modul 3, Modul 6, Modul 7 und den beiden Handouts passen inhaltlich zu den vorangehenden akuten Handlungsanleitungen. Am Ende eines vollständig geöffneten Handouts ist der Verweis fachlich nachvollziehbar; Auffindbarkeit, Druckreihenfolge und Zugänglichkeit sind gesondert visuell und technisch zu prüfen. Bei den Medikamentenwarnzeichen in Modul 1 ist bereits konkrete medizinische Hilfe genannt. Ein zusätzlicher gleichlautender Krisenblock ist für diese Fachprüfung nicht erforderlich. Modul 2 behandelt die Belastung durch Suizidangst, nicht eine akute Notfallanleitung.

## 3. Befunde und minimale Korrekturen

Priorität **P2** bezeichnet hier eine sinnvolle inhaltliche Korrektur vor Abschluss dieses Prüfumfangs, **P3** eine kleinere Präzisierung. Es wurde kein P0- oder P1-Arzneimittel- beziehungsweise Notfallfehler nachgewiesen. Gleiche Befunde der sprachlichen Gegenprüfung werden nicht als zusätzliche unabhängige Mängel gezählt.

### F01 · P2 · Säulen-Check: nicht validierte Punktwerte und Rangfolge

**Ort:** Ausgangsstand `src/werkzeuge-tools.jsx`, Funktion `SaeulenCheckTool`, insbesondere Summenberechnung und Ergebnisdarstellung.

Die ursprüngliche Fassung verrechnet Antworten zu vier Werten von 0 bis 6, zeichnet proportional hohe Balken und ermittelt die niedrigste und höchste «Säule». Das widerspricht der Aussage, lediglich individuelle Erfahrungen nebeneinanderzustellen, und kann trotz Hinweis auf fehlende Validierung eine vergleichende Messgenauigkeit nahelegen. Unterschiedliche Antwortkategorien lassen sich daraus nicht wissenschaftlich zu Ressourcenwerten zusammenfassen. Dieser Befund ergibt sich aus dem vorgefundenen Code und dem festgelegten Profil; es wird keine klinische Validität unterstellt oder nachträglich widerlegt.

**Minimaler Änderungsauftrag:** Punktwerte, Summen, Balkenhöhen und automatische Rangfolge entfernen. Eigene Antworten nach den vier Bereichen gruppiert anzeigen; freiwillig einen Bereich für die weitere Reflexion wählen lassen. Eine Belastung darf nicht durch eine gute Antwort in einem anderen Bereich rechnerisch aufgehoben werden. Die allgemeine Grenze «keine Diagnose oder Messung der gesundheitlichen Stabilität» beibehalten. Die bauende Sitzung hat während der Prüfung bereits eine entsprechende Fassung vorgelegt; Endprüfung in Abschnitt 7.

### F02 · P2 · Verletzungen ansprechen: Freiwilligkeit und Sicherheit

**Ort:** Modul 3, Abschnitt «Verletzungen ansprechen» nach dem vorausgehenden Abschnitt über Gewalt; im Ausgangsstand um Zeile 329.

Der Rat, in einem ruhigen Moment über Verletzungen zu sprechen, enthält unmittelbar nach dem Gewaltthema noch keine Sicherheitsbedingung. Ein ruhiger Zeitpunkt allein begründet keine sichere Gesprächssituation. Die kantonalen Schutzangebote behandeln Sicherheit und Schutz von Kindern als eigenständiges Anliegen. Q14.

**Minimaler Ersatz:** «Wenn Sie sich durch Handlungen in einer Episode verletzt fühlen und dies ansprechen möchten, wählen Sie einen ruhigen Moment, in dem Sie sich sicher fühlen. Bei Bedarf können Sie professionelle Begleitung nutzen.» Der bestehende Gewaltabschnitt und Standardverweis bleiben bestehen. Es braucht keinen zusätzlichen Krisenblock.

### F03 · P2 · Abstand oder Trennung: Zeit zum Nachdenken von Schutzbedarf unterscheiden

**Ort:** Modul 5, Abschnitte zu Abstand, Bleiben oder Trennung, vor allem s8/s9.

Die mehrfachen Einladungen, sich Zeit zu nehmen, sind für persönliche Entscheidungen sinnvoll. In unmittelbarer Nachbarschaft werden aber auch Sicherheit und Gewalt angesprochen. Der Text sollte erkennen lassen, dass die endgültige Beziehungsentscheidung warten kann, ein notwendiger Schutzschritt hingegen nicht. Q14.

**Minimaler Zusatz im laufenden Absatz:** «Wenn Ihre Sicherheit oder die eines Kindes gefährdet ist, hat Schutz Vorrang. Holen Sie dafür sofort geeignete Hilfe.» Keine Handlungsanweisung zu einer bestimmten Beziehungsentscheidung ergänzen. Die sprachliche Prüfung schlägt dieselbe Abgrenzung vor.

### F04 · P2 · Gesprächsskript: unbegründete Entwarnung

**Ort:** Modul 6, Gesprächsskript, erster Satz im Ausgangsstand Zeile 32; direkt danach drei Wochen veränderter Schlaf und wenig Essen.

«Es ist nicht dringend» erklärt eine Situation ohne fachliche Einschätzung für nicht dringlich. Das ist für die Funktion eines Gesprächsbeispiels unnötig. Aus den wenigen Beobachtungen lässt sich weder eine akute Gefahr noch eine Entwarnung ableiten. Der übrige Text empfiehlt bereits eine fachliche Einordnung solcher Veränderungen. Q01, Q02.

**Minimaler Ersatz:** «Hast du heute Abend zehn Minuten? Ich möchte mit dir über etwas sprechen, das mir Sorgen macht.» Die nachfolgende konkrete Beobachtung beibehalten. Keine Diagnose hinzufügen.

### F05 · P2 · Veralteter nationaler Hilfsanbieter

**Ort:** `src/unterstuetzung.jsx`, Ressourcenkarte 04, Ausgangsstand Zeile 644.

Der nationale Dachverband heisst seit Anfang 2024 **Stand by You Schweiz**. Die offizielle alte Website kündigt ihre Ablösung an; die aktuelle Organisationsseite bestätigt den neuen Namen. Die ausgeschriebene historische Bezeichnung mit «schizophrenie- und psychisch Kranken» ist hier zudem veraltet. Q12. Die regionale Organisation **VASK Zürich** verwendet ihren Namen weiterhin; diese Nennung nicht automatisch ersetzen. Q13.

**Minimaler Ersatz:** Titel «Stand by You Schweiz»; Beschreibung «Information, Austausch und Unterstützung für Angehörige und Vertraute von Menschen mit psychischen Erkrankungen; mit regionalen Angeboten.»; Link `https://stand-by-you.ch/`; sichtbarer Domaintext `stand-by-you.ch`. Keine Telefonnummer oder kurzfristige Antwortzusage ergänzen.

### F06 · P3 · Kontaktweg zur Fachstelle genauer formulieren

**Orte:** verbliebenes «Die Fachstelle anrufen» in Modul 1, Ausgangsstand Zeile 97; E-Mail-Zeilen in Selbsttest und Krisenplan.

Die Fachstelle bietet telefonische Beratung an. «Anrufen» ist daher keine falsche Aussage über ihr Angebot, passt aber nicht zum auf dieser Website gewählten E-Mail-Einstieg. «Werktags» neben einer E-Mail-Adresse ist kein belegter E-Mail-Servicelevel. Q08.

**Minimal:** «Sich bei der Fachstelle melden — auch wenn Sie noch nicht wissen, was Sie fragen sollen». Bei den beiden Werkzeugen «werktags» streichen oder durch «Beratung nach Vereinbarung» ersetzen. Kostenfreiheit und Kontaktadresse beibehalten. Aus der E-Mail-Adresse keine akute Versorgungszuständigkeit ableiten.

### F07 · P3 · Pro Mente Sana und EQUILIBRIUM genauer beschreiben

**Ort:** Ressourcenliste, Karten 02 und 03.

Die offizielle Angebotsseite von Pro Mente Sana belegt kostenlose psychosoziale und rechtliche Beratung für Betroffene und Nahestehende sowie unterschiedliche Zugangsformen. Die aktuelle Karte bezeichnet nur ein «Beratungstelefon» und führt zur Startseite. Q15.

**Vorschlag:** Titel «Pro Mente Sana — psychosoziale und rechtliche Beratung»; Text «Kostenlose Beratung für Betroffene und Nahestehende, unter anderem zu passenden Hilfen, Patientenrechten und Erwachsenenschutz.»; direkte Adresse `https://promentesana.ch/angebote/beratung/beratung-fuer-betroffene-nahestehende`. Keine Öffnungszeiten oder E-Mail-Antwortfristen übernehmen.

EQUILIBRIUM bezeichnet sich selbst als Verein zur Bewältigung von Depressionen und bietet Gruppen für Betroffene und Angehörige. Die geprüfte Seite bestätigt keine Dachverbandsfunktion für sämtliche schweizerischen Selbsthilfegruppen zu affektiven Störungen. Q16. **Präziser:** «Verein zur Bewältigung von Depressionen mit Selbsthilfegruppen und Austausch für Betroffene und Angehörige.» Das ist eine Genauigkeitskorrektur des Anbieterporträts, kein Ausschluss bipolar betroffener Menschen.

### F08 · P3 · Bezugszeitraum beim Betreuungsurlaub präzisieren

**Ort:** Modul 4, «Betreuungsurlaub und Arbeitszeiten klären», Ausgangsstand Zeile 290.

Die gegenwärtige allgemeine Darstellung ist mit Art. 329h OR vereinbar. Die SECO-Information erläutert die Zehntagesgrenze als **Dienstjahr**. Q10. Die bestehende Begrenzung auf privatrechtliche Arbeitsverhältnisse sowie der Hinweis auf Sonderfälle und Personalabteilung sind sachgerecht.

**Minimal:** «grundsätzlich zehn Tage pro Dienstjahr» statt «pro Jahr». Keine pauschale Zusage für jede Partnerschaft ergänzen: SECO nennt bei unverheirateten Lebenspartnerschaften besondere Voraussetzungen. Der vorhandene Einzelfallhinweis sollte bestehen bleiben.

### F09 · P3 · Quellenstand nicht weiterhin als ungelesen ausweisen

**Orte:** `evidence-data.js`: `confidentiality`, `mandate`, `work`; Schweigepflichtseite, «Amtliche Informationen und Formular».

Die amtliche BAG-Seite, das Stadt-Zürcher Merkblatt zum Vorsorgeauftrag und die SECO-FAQ wurden jetzt gelesen. Das PUK-Formular Version 2026 wurde erneut vollständig abgeglichen. Q07–Q11. Die bisherigen offenen Notizen können für genau diesen Umfang aktualisiert werden. Die ältere kantonale Patientenrechtsbroschüre und der Leitfaden von 2012 werden dadurch nicht automatisch zu einem vollständig aktuellen Rechtsnachweis.

**Möglicher sichtbarer Ersatz:** «Das PUK-Formular Version 2026 und die BAG-Information zum Berufs- oder Arztgeheimnis wurden am 16. Dezember 2026 erneut abgeglichen. Die kantonale Broschüre ist die Ausgabe November 2018; ihr Abruf bestätigt keine unveränderte Gesetzeslage.»

**Quellennotizen:** BAG: Grundsatz, Einwilligung, Ausnahmen und minderjährige Personen gelesen. Vorsorgeauftrag: Form, Eintritt der Urteilsunfähigkeit und KESB-Validierung gelesen. SECO: Geltungsbereich und Betreuungsurlaub gelesen. Kein umfassend aktualisiertes Gesetzesgutachten oder institutionelles Prüfsiegel behaupten. Die noch nicht neu gelesene Zürcher Berufsgeheimnis-Webseite nicht als geprüft ausweisen.

### F10 · P2 · Handout: professionelle Unterstützung konkret nennen

**Ort:** DL-04 «Umgang mit Suizidgedanken», `unterstuetzung.jsx`, Ausgangsstand Zeile 106.

«Hilfeübergabe organisieren» ist für Angehörige unklar und kann eine Koordinationspflicht nahelegen. Der zentrale Sicherheitsabsatz ist bereits klarer. Q03; dies ist vor allem eine Konsistenz- und Verständlichkeitskorrektur.

**Minimaler Ersatz:** «Bleiben Sie nur, solange Sie sich dabei nicht selbst gefährden, und holen Sie professionelle Hilfe.» Die vorausgehenden konkreten Zuständigkeiten bei unmittelbarer Gefahr bleiben erhalten. Keine alleinige Verantwortung oder Dauerwache formulieren.

### F11 · Betriebsbefund ausserhalb des medizinischen Prüfumfangs

Das Impressum beschreibt den Zugang als «ohne Anmeldung erreichbar». Der durch die koordinierende Sitzung am 16.12.2026 gelesene Netlify-Stand war dagegen für alle Besucher durch SSO geschützt. Diese Differenz zwischen beschriebenem und beobachtetem Betrieb wurde der bauenden Sitzung gemeldet. In dieser Fachprüfung wurde keine Zugriffskontrolle geändert und die Netlify-Abfrage nicht nochmals selbst ausgeführt. Eine Korrektur des Impressumstextes muss sich am tatsächlich gewählten Betriebszustand orientieren.

## 4. Register zentraler fachlicher Aussagen

«Bestätigt» bedeutet Vereinbarkeit der sichtbaren Aussage mit dem bezeichneten Beleg und der angegebenen Prüftiefe, nicht Vollständigkeit einer Fachleitlinie.

| Nr. | Aussage / Fundort | Bewertung | Beleg und Grenze |
| --- | --- | --- | --- |
| 01 | Bipolar I und II unterscheiden; keine frühere Manie bei II, M1 | Bestätigt. | Q01, Symptome/Typen. Keine vollständigen ICD-Diagnosekriterien aus der Faktenseite abgeleitet. |
| 02 | Nicht aus einem einzelnen Verhalten diagnostizieren; Verlauf und andere Ursachen berücksichtigen, M1 | Bestätigt. | Q02, 1.3.2–1.3.3. |
| 03 | Neue starke Verwirrung medizinisch abklären, M1 | Sicherheitsorientierung sachgerecht. | Q02, Differenzialdiagnose und körperliche Ursachen; keine eigene Ferndiagnose. |
| 04 | Weniger Schlafbedarf von blosser Schlaflosigkeit unterscheiden, M1 / DL-06 | Bestätigt als Orientierung. | Q01, Symptome; das Material macht daraus keine Diagnose. |
| 05 | Psychotische Symptome sprechen gegen die Einordnung als Hypomanie, M1 | Fachlich vereinbar. | Q02 und im Register genannte Bipolar-II-Übersicht; deren gesamter diagnostischer Volltext wurde heute nicht neu geprüft. |
| 06 | Behandlung phasenbezogen und gemeinsam mit Fachpersonen planen, M1 | Bestätigt. | Q01/Q02; keine Arzneimittelauswahl durch Angehörige. |
| 07 | Lithium: Spiegel sowie Nieren-, Schilddrüsen- und Kalziumkontrollen, M1 | Bestätigt. | Q02, 1.10.14–1.10.24. Keine pauschalen individuellen Intervalle im Website-Text. |
| 08 | Lithium: Erbrechen, Durchfall oder akute Erkrankung ärztlich besprechen, M1 | Bestätigt. | Q02, 1.10.17. |
| 09 | Auffälliger Tremor, Gangunsicherheit oder Verwirrung unter Lithium rasch abklären, M1 | Bestätigt. | Q02, 1.10.24. Kein Abwarten auf einen Routinekontrolltermin empfohlen. |
| 10 | Antipsychotika: Gewicht, Blutdruck, Glukose und Lipide berücksichtigen, M1 | Bestätigt. | Q02, 1.10.5/1.10.8; konkrete Behandlungsplanung bleibt fachlich. |
| 11 | Neuer Hautausschlag unter Lamotrigin sofort ärztlich beurteilen, M1 | Bestätigt. | Q02, 1.10.37. Der allgemeine Rat, Medikamente nicht selbst zu ändern, hebt die ausdrückliche Sofortabklärung nicht auf. |
| 12 | Valproat bei bipolarer Störung in der Schwangerschaft kontraindiziert, M1 | Bestätigt. | Q04, Leitfaden S. 4–5; schweizerischer Arzneimittelrahmen, nicht britische Verordnungsregeln. |
| 13 | Verhütung und frühzeitige fachärztliche Planung unter Valproat, M1 | Bestätigt. | Q04/Q05; kein selbstständiges Absetzen. |
| 14 | Vorsichtsmassnahmen bei männlichen Valproatpatienten einschliesslich Dreimonatsfrist und jährlicher Kontrolle, M1 | Bestätigt. | Q06 vollständig gelesen; mögliche Forschungsunsicherheit hebt regulatorische Massnahmen nicht auf. |
| 15 | Neue Aktivierung unter Antidepressiva fachlich besprechen; keine pauschale Selbstentscheidung, M1 | Bestätigt. | Q01/Q02. Kein generelles Verbot jeder depressiven Behandlungsoption behauptet. |
| 16 | Angehörige sollen nach Absetzen keine eigenständige Wiedereindosierung oder heimliche Gabe veranlassen, M6 | Sachgerecht. | Q02, Behandlung und Absetzen fachlich begleiten; keine individuell geplante Verordnung ersetzt. |
| 17 | Erholung ist möglich; Rückfälle bleiben möglich, M1/M7 | Bestätigt. | Q01, Behandlung/Recovery. Keine Krisenfreiheit versprochen. |
| 18 | Familien- und Angehörigenprogramme sind vom Lesen dieser Website zu unterscheiden, M1/Unterstützung | Bestätigt. | Q17–Q20: unterschiedliche Programme, Zielgrössen und Ergebnisse; eigene Website wurde nicht auf Wirksamkeit getestet. |
| 19 | Angehörigen-Psychoedukation kann Wissen und kurzfristige Belastung verbessern; keine dauerhafte Garantie | Bestätigt. | Q18, Originalabstract; kleine heterogene Studien und begrenzte Langzeitbefunde. |
| 20 | REACT zeigte im primären 24-Wochen-Endpunkt keinen signifikanten Vorteil gegenüber Ressourcenverzeichnis | Bestätigt. | Q20, Originalabstract. Kein Beweis allgemeiner Wirkungslosigkeit digitaler Hilfen. |
| 21 | Expressed Emotion beschreibt Gruppenassoziationen, keine Angehörigenschuld, M2/M6 | Bestätigt. | Q21, sieben heterogene Studien, vorläufige Assoziation; kein Beleg für einen festen eigenen Kreislauf. |
| 22 | Lithium ist keine individuelle Garantie gegen Suizid, M2 | Bestätigt. | Q22, Originalabstract; fehlende Signifikanz beweist ebenso wenig Wirkungslosigkeit. |
| 23 | Direktes Fragen nach Suizidgedanken ist nicht nachweislich schädlich, DL-04 | Angemessen begrenzt. | Q23; untersuchte Selbstberichte/Interviews, keine Garantie für das einzelne Angehörigengespräch. |
| 24 | Kein genannter Plan bedeutet nicht automatisch fehlenden Hilfebedarf, DL-04 | Sachgerechte Sicherheitsgrenze. | Q03; individuelle fachliche Einschätzung statt einer einzelnen Frage als Entwarnung. |
| 25 | Sicherheitsplanung gemeinsam, mit erreichbaren Kontakten und ohne Zwang erstellen, M6/Krisenplan | Bestätigt. | Q03, 1.11.7–1.11.8. Ein leerer Vordruck ersetzt keine konkrete Versorgungsabsprache. |
| 26 | Nach Suizid-/Selbstverletzungskrise bei fortbestehenden Sicherheitsbedenken zeitnahe Nachsorge, M7 | Bestätigt. | Q03, 1.10.1–1.10.2. Die britische 48-Stunden-Vorgabe wird nicht als Schweizer Leistungszusage übernommen. |
| 27 | Keine Pflicht zur alleinigen Dauerwache oder zum gewaltsamen Entfernen von Gegenständen, DL-04/Krisenplan | Sachgerecht. | Q03, kooperative Planung; Eigenschutz im bestehenden Text. F10 vereinfacht die Handlungsformulierung. |
| 28 | Gewaltschutz ist unabhängig von Diagnose und Beziehung zulässig, M3/M5 | Bestätigt; lokale Präzisierungen F02/F03. | Q14, Schutzunterkünfte und Opferberatung. |
| 29 | Eltern-/Angehörigenberatung auch unabhängig von Patiententeilnahme, M1/M2/Schweigepflicht | Bestätigt. | Q08; eigener vertraulicher Beratungsauftrag. |
| 30 | Kinder altersgerecht informieren, nicht für Erkrankung oder Behandlung verantwortlich machen, M4 | Sachgerecht. | Keine starre Altersdiagnostik oder Schutzgarantie im Text. Forschungsnotizen werden auf heterogene Familienkontexte begrenzt. |
| 31 | Familienprogramme garantieren keine Prävention oder klinische Besserung jedes Kindes, M4 | Bestätigt. | Q24, Originalstudie CHIMPS: primärer 18-Monats-Endpunkt nicht statistisch überlegen. |
| 32 | Bankvollmacht, Krisenvereinbarung und Vorsorgeauftrag haben verschiedene Rechtswirkungen, M6 | Bestätigt im begrenzten Orientierungsumfang. | Q09; kein Zugriff allein wegen einer Manie. Bankvertragsbedingungen wurden nicht individuell geprüft. |
| 33 | Vorsorgeauftrag erfordert gesetzliche Voraussetzungen und KESB-Prüfung, M6 / `FINANCIAL_SAFETY` | Bestätigt. | Q09, Form und Validierung; keine vollständige Prüfung aller ZGB-Vertretungstatbestände. |
| 34 | Auskunft grundsätzlich mit Einwilligung, gesetzliche Ausnahmen bleiben bestehen, Schweigepflicht | Bestätigt. | Q07. Diagnose allein ersetzt keine situationsbezogene Urteilsfähigkeitsprüfung. |
| 35 | PUK-Entbindung erlaubt Auskünfte in beide Richtungen, keine medizinische Entscheidungsbefugnis; bis Widerruf | Bestätigt. | Q11, vollständig gelesenes einseitiges Formular Version 2026. |
| 36 | Angaben von Angehörigen können dokumentiert werden; Vertraulichkeit gegenüber Patienten nicht versprechen | Vorsichtige Orientierung beibehalten. | Historischer Beleg bleibt als solcher markiert; aktuelle vollständige Einsichtsrechtsprüfung heute nicht durchgeführt. Q07/Q11 bestätigen keine pauschale Geheimhaltungszusage. |
| 37 | Betreuungsurlaub, Selbsthilfe und Opferberatung als unterschiedliche Entlastungswege, M4/Unterstützung | Angebote bzw. Rahmen bestätigt; F05/F07/F08 präzisieren. | Q10, Q12–Q16, Q25. Individueller Leistungsanspruch und konkrete freie Gruppenplätze wurden nicht erhoben. |

## 5. Was bewusst nicht als Mangel gewertet wird

Die Telefonnummern wurden aufgrund des ausdrücklich gewählten Fachstellen-Profils entfernt. Das wird nicht zum Anlass genommen, die früheren Krisenkacheln oder Nummernlisten neu aufzubauen. Die verbleibenden Hinweise nennen bei Gefahr weiterhin professionelle Stellen und berücksichtigen den Eigenschutz.

Die Arzneimitteltexte sind Informationen für Angehörige, keine vollständigen Fachinformationen. Es besteht deshalb kein Anlass, Dosierungen, einen individuellen Absetzplan oder sämtliche Wechselwirkungen nachzutragen. Die untersuchten Lithium- und Lamotriginwarnzeichen sind konkret genug, um professionelle Abklärung anzuregen. Aus einem Suchtreffer zu Hautreaktionen wurde insbesondere keine neue eigenständige Absetzanweisung abgeleitet.

Fiktive Fallbeispiele sind als solche gekennzeichnet. Grenzen, Trauer, Ambivalenz, Loyalität und Erholung werden überwiegend als mögliche Erfahrungen beschrieben. Das Fehlen einer Erkrankungsgeschichte oder bestimmter Gefühle wird nicht als Defizit ausgelegt. Unterschiedliche Beziehungen und Lebensformen bleiben sichtbar. Aus den gelesenen Texten folgt weder ein Versprechen, dass richtige Kommunikation Episoden verhindert, noch die Behauptung, alle Angehörigen durchliefen dieselbe Entwicklung.

## 6. Externes Quellenregister

Alle Abrufe: 16.12.2026. Die zusammenfassenden Aussagen im Bericht sind paraphrasiert; es werden keine längeren wörtlichen Passagen der externen Quellen übernommen.

| ID | Primärquelle / Link | Tatsächlich gelesener Teil |
| --- | --- | --- |
| Q01 | [WHO: Bipolar disorder, 11.09.2026](https://www.who.int/news-room/fact-sheets/detail/bipolar-disorder/) | Faktenseite, insbesondere Symptome/Typen, Faktoren, Behandlung und psychosoziale Unterstützung. Keine Übernahme neuer Prävalenz- oder Mortalitätszahlen nötig. |
| Q02 | [NICE CG185: Recommendations](https://www.nice.org.uk/guidance/cg185/chapter/Recommendations) | Gezielte offizielle Such-/PDF-Auszüge: 1.3.2–1.3.5, 1.10.5/1.10.8, 1.10.14–1.10.24 sowie 1.10.37–1.10.39. Direkter Gesamtseitenabruf teilweise blockiert. |
| Q03 | [NICE NG225: Recommendations](https://www.nice.org.uk/guidance/ng225/chapter/recommendations) | Offizielle indexierte Abschnitte 1.1.1–1.1.2, 1.4.1, 1.5.17, 1.7.1, 1.10.1–1.10.2, 1.11.7–1.11.8. Keine vollständige Leitlinien-Neubewertung. |
| Q04 | [Swissmedic: Valproat-Leitfaden für Gesundheitsberufe](https://www.swissmedic.ch/dam/swissmedic/de/dokumente/marktueberwachung/dhpc_hpc/valproat-leitfaden.pdf.download.pdf/Valproate_HCP_Guide_DE_.pdf) | Einleitung und Voraussetzungen vor Verschreibung, besonders gedruckte S. 4–5 / PDF-Seite 3. Amtlich publiziertes Risikomaterial. |
| Q05 | [Swissmedic: Valproat-Patientinnenbroschüre](https://www.swissmedic.ch/dam/swissmedic/de/dokumente/marktueberwachung/dhpc_hpc/valproat-patientenbroschuere-empfaengnisverhuetung-schwangerschaft.pdf.download.pdf/Valproate_Patient_Female_Brochure_DE_.pdf) | Einleitende Informationen und Kernhinweise zu Verhütung, Planung, Schwangerschaft und nicht eigenständig absetzen; keine behauptete Komplettlektüre aller neun PDF-Seiten. |
| Q06 | [Swissmedic: Valproat-Patientenbroschüre für zeugungsfähige Männer](https://www.swissmedic.ch/dam/swissmedic/de/dokumente/marktueberwachung/dhpc_hpc/valproat-patientenbroschuere-maennliche-zeugungsfaehige-patienten.pdf.download.pdf/Valproate_Patient_Male_Brochure_DE_20250930%20final.pdf) | Drei PDF-Seiten vollständig. Interne Fassung 09/2025; Bereitstellung auf der Swissmedic-Seite am 20.05.2026 ist nicht das Datum einer neuen Studie. |
| Q07 | [BAG: Berufs- oder Arztgeheimnis](https://www.bag.admin.ch/de/berufs-oder-arztgeheimnis) | Amtliche Informationsseite vollständig, einschliesslich Angehörige und Minderjährige. Keine umfassende kantonale Rechtsprüfung. |
| Q08 | [PUK: Informationen für Angehörige](https://www.pukzh.ch/patienten-angehoerige/informationen-fuer-angehoerige/) | Zugang, Umfang, Terminvereinbarung, Kostenfreiheit, Kontakt und Eigenständigkeit der Angehörigenberatung. |
| Q09 | [Stadt Zürich: Merkblatt Vorsorgeauftrag](https://www.stadt-zuerich.ch/content/dam/web/de/lebenslagen/kindes-und-erwachsenenschutz/dokumente/vorsorge-auftrag-merkblatt.pdf) | Form, Aufbewahrung, Wirksamkeit, KESB-Validierung und Schutzmechanismen, besonders PDF-Seiten 1–3. Kein neues Prüfsiegel für alle Rechtsbereiche. |
| Q10 | [SECO: Freizeit und Feiertage](https://www.seco.admin.ch/de/faq-freizeit-und-feiertage) | Geltungsrahmen und Betreuungsurlaub, einschliesslich Dienstjahr und Voraussetzungen bei Lebenspartnerschaft. |
| Q11 | [PUK: Entbindung von Schweigepflicht und Amtsgeheimnis](https://www.pukzh.ch/patienten-angehoerige/anfrage-patientendokumentation/anspruch-drittpersonen/entbindung-berufs-und-amtsgeheimnis/) | Tatsächlich ausgeliefertes einseitiges PDF, Version 2026, vollständig. |
| Q12 | [Stand by You Schweiz: Organisation](https://stand-by-you.ch/organisation/) und [frühere VASK-Schweiz-Seite](https://www.vask.ch/de/) | Umbenennung, regionale Organisationen und bestehende Ablösung der alten Website. Die aktuelle Seite war ohne `www` direkt abrufbar. |
| Q13 | [VASK Zürich: Über uns](https://www.vaskzuerich.ch/de/Ueber-uns) | Indexierter offizieller Seiteninhalt zu Name, Zielgruppe, Angeboten und historischer Namensänderung. |
| Q14 | [Kanton Zürich: Opferberatung](https://www.zh.ch/de/sicherheit-justiz/opferhilfe/opferberatung.html), [Schutzunterkünfte](https://www.zh.ch/de/sicherheit-justiz/opferhilfe/schutzunterkuenfte.html), [barrierefreie Opferhilfeinformation](https://www.zh.ch/de-gs/sicherheit-justiz/opferhilfe.html) | Amtliche Angebots- und Zugangsinformationen, Schutz für Kinder, kostenlose vertrauliche Beratung und keine Anzeige als Voraussetzung. Telefonnummern werden nicht übernommen. |
| Q15 | [Pro Mente Sana: Beratung für Betroffene und Nahestehende](https://promentesana.ch/angebote/beratung/beratung-fuer-betroffene-nahestehende) | Offizieller aktueller Angebotsinhalt; psychosoziale/rechtliche Beratung und Zugangsformen. Keine Antwortfristen in die Website übernehmen. |
| Q16 | [EQUILIBRIUM: Selbsthilfe](https://www.depressionen.ch/selbsthilfe) | Direkte vollständige Angebotsseite; Selbsthilfe für Betroffene und Angehörige, Vereinsbezeichnung. |
| Q17 | [WHO: Psychosocial interventions for carers, 2023](https://www.who.int/teams/mental-health-and-substance-use/treatment-care/mental-health-gap-action-programme/evidence-centre/psychosis-and-bipolar-disorders/psychosocial-interventions-for-carers-of-persons-with-psychosis-or-bipolar-disorder) | Offizielle Empfehlung: bedingt, moderate Evidenzsicherheit. Das vollständige verlinkte Evidenzprofil wurde nicht neu gelesen. |
| Q18 | [Baruch et al. 2018, PMID 29747136](https://pubmed.ncbi.nlm.nih.gov/29747136/) | Originalabstract über indexierten PubMed-Inhalt; neun Studien, Ergebnis- und Limitationsabschnitt. |
| Q19 | [Umer et al. 2026, DOI 10.1111/bdi.70135](https://onlinelibrary.wiley.com/doi/10.1111/bdi.70135) | Originalabstract und gezielte Ergebnisse/Limitierungen über Verlagsseite; heute keine vollständige neue Einzelstudienbewertung. |
| Q20 | [Lobban et al. 2020: REACT](https://link.springer.com/article/10.1186/s12888-020-02545-9) | Verlagsseite, Abstract mit primärem Endpunkt und Vergleichsgruppe. |
| Q21 | [Tong et al. 2026, PMID 42416178](https://pubmed.ncbi.nlm.nih.gov/42416178/) | Vollständiger Originalabstract über indexierten PubMed-Inhalt; bibliografischer Abgleich mit Verlags-PDF. |
| Q22 | [Wang et al. 2025, PMID 40441661](https://pubmed.ncbi.nlm.nih.gov/40441661/) | Originalabstract mit randomisierten Studien, Ergebnissen und methodischen Grenzen. |
| Q23 | [Polihronis et al. 2022, PMID 32715986](https://pubmed.ncbi.nlm.nih.gov/32715986/) | Originalabstract über PubMed und [Forschungsinstitut CHEO](https://www.cheoresearch.ca/research/projects/whats-the-harm-in-asking-a-systematic-review-and-meta-analysis-on-the-risks-of-asking-about-suicide-related-behaviors-and-self-harm-with-quality-appraisal/). |
| Q24 | [Paumen et al. 2026: CHIMPS](https://link.springer.com/article/10.1186/s13034-026-01174-6) | Originalabstract sowie gezielte Original-PDF-Auszüge zu primärem Endpunkt, Methoden und Schlussfolgerung. Keine vollständige neue Risikobewertung aller Outcomes. |
| Q25 | [Selbsthilfe Zürich: Gruppenliste](https://www.selbsthilfezuerich.ch/shzh/de/selbsthilfe-gesucht/gruppenliste.html) und [PUK: Selbsthilfe Zürich](https://www.pukzh.ch/patienten-angehoerige/weitere-dienstleistungen/selbsthilfe-zuerich/) | Offizielle Listen-/Vermittlungsinformationen; bipolarer Angehörigenbereich vorhanden, keine Platzgarantie. |

## 7. Gegenprüfung nach Umsetzung

**Abgeschlossen am 16.12.2026 für die Befunde F01–F11.** Die von der bauenden Sitzung geänderten Passagen wurden erneut unabhängig gelesen und mit den jeweiligen Korrekturzielen abgeglichen. Im geprüften Umsetzungsstand bleibt keiner dieser Befunde offen. Es wurde kein neuer fachlicher Fehler in diesen Änderungen festgestellt.

| Befund | Tatsächlich beobachtete Umsetzung | Gegenprüfung |
| --- | --- | --- |
| F01 | Im Säulen-Check fehlen Punktwerte in den Antwortoptionen, Summierung, automatische Extremwerte, Rangfolge und Ergebnisbalken. Gespeichert werden Auswahlindizes; alle acht Antworten werden mit ihrem ursprünglichen Frageindex den vier Bereichen zugeordnet. Der freiwillige Schwerpunkt wird erst durch die nutzende Person gewählt und beim Neustart zurückgesetzt. | Geschlossen. Einstieg, Auswertung und Code stimmen fachlich überein. Eine gute Antwort verrechnet keine Belastung in einem anderen Bereich. Die Begrenzung auf Reflexion ohne gesundheitliche Entwarnung bleibt sichtbar. |
| F02 | Modul 3 knüpft das Ansprechen von Verletzungen an den eigenen Wunsch und einen Moment, in dem die Person sich sicher fühlt. Professionelle Begleitung bleibt möglich. | Geschlossen. Keine pauschale Gesprächspflicht nach Gewalt. |
| F03 | Modul 5 ergänzt im Absatz zu Abstand und Trennung den Vorrang von Schutz bei Gefährdung der eigenen Person oder eines Kindes und das sofortige Holen geeigneter Hilfe. | Geschlossen. Zeit für eine persönliche Entscheidung wird von akutem Schutzbedarf unterschieden. |
| F04 | Das Gesprächsskript in Modul 6 spricht die eigene Sorge an. Die Behauptung «Es ist nicht dringend» ist entfernt. | Geschlossen. Keine neue Diagnose oder Dringlichkeitseinstufung hinzugefügt. |
| F05 | Ressourcenkarte 04 nennt Stand by You Schweiz, die frühere Bezeichnung nur zur Einordnung und einen aktuellen offiziellen Link. VASK Zürich bleibt in Modul 4 als regionale Organisation bestehen. | Geschlossen. Name, Beschreibung und Zieladresse passen zu Q12/Q13. |
| F06 | Modul 1 verwendet «sich bei der Fachstelle melden». Selbsttest und Krisenplan nennen zur E-Mail-Adresse «kostenlos und vertraulich»; «werktags» entfällt. | Geschlossen. Kein unbelegter E-Mail-Servicelevel oder akuter Versorgungsauftrag hinzugefügt. |
| F07 | Pro Mente Sana wird als psychosoziale und rechtliche Beratung mit direkter Angebotsadresse beschrieben. EQUILIBRIUM wird als Verein zur Bewältigung von Depressionen mit Selbsthilfegruppen und Austausch bezeichnet und direkt zur Selbsthilfeseite verlinkt. | Geschlossen. Die Anbieterporträts bleiben innerhalb der gelesenen offiziellen Angebotsbeschreibung. |
| F08 | Modul 4 nennt «zehn Tage pro Dienstjahr» und behält Geltungsbereich, Sonderfälle und Klärung mit der Personalabteilung bei. | Geschlossen. Keine pauschale Leistungszusage für jeden Einzelfall. |
| F09 | BAG, SECO und Vorsorgeauftrag erhalten begrenzte Prüfnotizen mit Datum. Das Stadt-Zürcher Merkblatt ist ausdrücklich als Dokument vom 23. Juni 2014 gekennzeichnet. Schweigepflichtseite nennt den erneuten PUK-/BAG-Abgleich und grenzt die nicht erneut geprüfte kantonale Webseite sowie die Broschüre von 2018 ab. | Geschlossen. Das Datum des Merkblatts wurde in dessen letzter PDF-Zeile nochmals direkt bestätigt (Q09). Kein aktuelles Gesamtgutachten oder institutionelles Prüfsiegel behauptet. |
| F10 | DL-04 fordert dazu auf, nur bei eigener Sicherheit zu bleiben, professionelle Hilfe zu holen und Beobachtungen sowie Unterstützungsbedarf zu schildern. Die konkrete Zuständigkeit bei unmittelbarer Gefahr folgt weiterhin im selben Abschnitt. | Geschlossen. «Hilfeübergabe organisieren» ist entfernt; die Formulierung legt keine alleinige Koordination nahe. |
| F11 | Das Impressum bezeichnet die Website als Entwurf mit beschränktem Zugang; die frühere Aussage zum Zugriff ohne Anmeldung ist entfernt. | Textlicher Betriebswiderspruch geschlossen. Keine erneute Live-Abfrage oder Veränderung des Netlify-Zugangsschutzes durch diese Prüfsitzung. |

### Prüfverfahren und verbleibende Grenzen

Gelesen wurden die Änderungen gegenüber dem Ausgangscommit sowie die vollständigen Frage-, Antwort- und Ergebnisabschnitte des umgebauten Säulen-Checks. Eine gezielte Suche bestätigte, dass die alten Summen-/Rangfolgenvariablen und Ergebnisbalken sowie die beanstandeten Formulierungen an den geprüften Stellen entfernt sind. Die ergänzten Werkzeugtests wurden inhaltlich gelesen: Sie berücksichtigen widersprüchliche Antworten, freiwillige Schwerpunktwahl und Rücksetzung. Ihre Ausführung und die übrigen automatisierten Tests dokumentiert die bauende Sitzung; hier wird kein eigener Testlauf behauptet.

Die Gegenprüfung erweitert die ursprüngliche fachliche Reichweite nicht auf alle Interaktionszustände, sämtliche Datenschutzfragen, eine vollständige aktuelle Rechtsprüfung oder eine reale Screenreader-Prüfung. Die geänderten Arzneimittelhinweise waren nicht Gegenstand einer neuen Dosierungs- oder Verordnungsberatung. Die dokumentierten Profilentscheide bleiben erhalten. `src/site-config.js` enthält weiterhin `editorial.approvedOn: null`; es wurde keine persönliche oder institutionelle Freigabe gesetzt.

### Eindeutiger Umsetzungsstand

Geprüft wurde der Arbeitsstand auf Ausgangscommit `b3eeecd474731c27dd74605ea1c95bdce52aa127`. Die folgenden SHA-256-Werte bezeichnen die gelesenen Dateien zum Abschluss dieser Gegenprüfung. Spätere Änderungen an den betroffenen Aussagen sind durch diesen Vermerk nicht automatisch abgedeckt.

| Datei | SHA-256 |
| --- | --- |
| `src/modul1.jsx` | `23cf0f9d490c6bc80a421ae00eae825048a9682ad2eb0ea58f982f1381f57d38` |
| `src/modul3.jsx` | `598d25d3fb03ba4438d423b316eeb1fabf8808ddcb2b39021d02be712a248931` |
| `src/modul4.jsx` | `3ad221692935dda3c750a389253bf5a770b6f7be7c262208b7759b6fefa5044d` |
| `src/modul5.jsx` | `5323895887d869718896a4140b84fa4930dbeebde0f8226f6c7d914a63364245` |
| `src/modul6.jsx` | `443bdce84c9ac85b62a5dda18870a74ec5f57b983e88f359c2e470ff2a840468` |
| `src/werkzeuge-tools.jsx` | `f94265f52eba19f80676366ab951722943a2ce0d77d91a11572563c280caac58` |
| `src/unterstuetzung.jsx` | `1e3cb7b93b7a3d157b1548abd986df70c08ad3ef3764cec9bb0c30517480d6b7` |
| `src/evidence-data.js` | `5980247c28acc49f44903a86e2c52395c69ff5a0ec68d249fe73ac4ffd4ceb58` |
| `src/schweigepflicht.jsx` | `2572d3bcaf7cbf7f882d1a3d1c4802d6fc0cf55c6cedce5dffed16efb959a7ad` |
| `src/impressum-datenschutz.jsx` | `e4e3bdac62d9524364d1f92a39123a63604f7c97862da848ff25c09f3a418f0a` |
| `src/site-config.js` | `774a44f1751e48fa741c61356d122d0323f4ede15f6a9f7acde4b58ec90bd1ea` |
