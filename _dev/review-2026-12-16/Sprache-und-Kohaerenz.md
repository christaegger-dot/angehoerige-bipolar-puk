# Sprach- und Kohärenzprüfung W2/S

**Prüfdatum:** 16. Dezember 2026  
**Prüfsitzung:** unabhängige Gegenprüfung `/root/language_coherence`  
**Ausgangsstand:** `main`, Commit `b3eeecd474731c27dd74605ea1c95bdce52aa127`  
**Status dieses Registers:** Erstprüfung und unabhängige Umsetzungsgegenprüfung der 19 Befunde abgeschlossen. Die Feststellungen und Zeilenangaben im ursprünglichen Befundregister beziehen sich auf den Ausgangscommit. Der überprüfte Arbeitsstand und die einzelnen Umsetzungsnachweise sind im Schlussabschnitt dokumentiert. Dies ist keine institutionelle Freigabe.

## Auftrag, Methode und Grenzen

Geprüft wurden die sichtbaren Texte und die aus dem Quellcode nachvollziehbaren Textzustände auf Schweizer Rechtschreibung, verständliche Angehörigensprache, Anrede, Redundanz, logische Übergänge, selbstbestimmte Nutzung und die sprachlichen Folgen des Profilwechsels. Grundlage waren `README.md`, `PRUEFBERICHT.md` und `_dev/PROFILWECHSEL-2026-10-2.md`. Die Prüfung erfolgte unabhängig von der Sitzung, die die Korrekturen umsetzt; diese Prüfsitzung hat keine Website-Dateien verändert.

Vollständig gelesen wurden `src/home.jsx`, `src/triage-flow.jsx`, `src/module.jsx`, alle sieben Dateien `src/modul1.jsx` bis `src/modul7.jsx`, `src/werkzeuge-tools.jsx`, `src/unterstuetzung.jsx` mit allen sechs Handouts, `src/crisis-content.js`, `src/schweigepflicht.jsx`, `src/impressum-datenschutz.jsx`, `src/barrierefreiheit.jsx`, `src/site-content.js` und `src/site-config.js`. Ergänzend wurden die gemeinsamen Texte in `src/module-guidance.jsx`, `src/shared.jsx`, `src/werkzeuge.jsx` und `src/tool-overlay.jsx` sowie die vom Profilwechsel betroffenen 404- und Metabeschreibungen geprüft. Gezielte Textsuchen dienten dem Abgleich wiederholter Formulierungen; sie ersetzen die vollständige Lektüre nicht.

Ausdrücklich beibehalten werden die Projektentscheide: E-Mail als Kontaktweg der Fachstelle, keine veröffentlichten Telefonnummern, keine Krisenseite und keine Notfallkarte, flüchtige Werkzeug-Eingaben ohne Entwurfsspeicherung, keine automatische Diagnostik, Triage oder Score-Berechnung. Die verbindlichen Wortlaute in `SITE.responsibility` und `SITE.disclaimer` werden durch diese Sprachprüfung nicht neu festgelegt. Ein allgemeiner Verweis auf die zuständige Sanität oder Polizei ist innerhalb dieses Profils möglich; die Frage nach einem individuell vereinbarten Behandlungskontakt ist ebenfalls möglich.

Diese Prüfung ist eine redaktionelle Gegenprüfung. Sie behauptet weder eine institutionelle fachliche Freigabe noch eine Rechtsprüfung, eine vollständige externe Quellenverifikation oder eine Verständlichkeitsprüfung mit Angehörigen. Klinisch relevante Präzisierungen S04–S06 wurden der parallel arbeitenden Fachprüfung vorgelegt und von ihr als sinnvolle Präzisierungen bestätigt; die fachliche Quellenarbeit wird in deren eigenem Bericht dokumentiert. Eine frühere Entscheidung gegen eine zusätzliche externe Rechtsfreigabe wird hier nicht als neue Freigabehürde eingeführt.

## Gesamtbefund

Die Website hat bereits eine weitgehend tragfähige, entlastende Sprache. Sie unterscheidet Beobachtungen von Diagnosen, Angehörigenberatung von der Behandlung der betroffenen Person und freiwillige Unterstützung von Kontrollaufgaben. Schuldgefühle werden nicht als Beweis tatsächlicher Schuld behandelt; Rückfälle werden nicht auf ein Versagen der Angehörigen zurückgeführt. Auch lange stabile Phasen, unterschiedliche Belastung und die Eigenständigkeit erwachsener Betroffener kommen vor.

Die wichtigsten offenen Punkte sind konkret begrenzbar: Reste des früheren Telefon- und Notfallkartenprofils, eine nicht zum Profil passende Punkteauswertung im Säulen-Check, gleichrangige Hauptaktionen im Navigator sowie einzelne Formulierungen, die Gespräche als Durchsetzen, Belastung als Voraussetzung für Unterstützung oder eine ruhige Gesprächszeit als pauschale Wartepflicht erscheinen lassen können. Dafür sind gezielte Korrekturen ausreichend. Eine grundlegende Neufassung der sieben Module ist aus dieser Prüfung nicht begründet.

## Befundregister

**Korrektur** bezeichnet einen nachweisbaren Widerspruch, eine sprachlich relevante Lücke oder einen sachlich zu weit reichenden Wortlaut. **Präzisierung** bezeichnet eine kleine, begründete Verbesserung, ohne dass der gesamte Abschnitt als falsch bewertet wird. Rein optionale Glättungen stehen in einem eigenen Abschnitt. Alle Vorschläge sind konkrete redaktionelle Arbeitsvorschläge, keine schon erfolgten Änderungen.

### Profil, Navigation und Kontakt

| ID | Einordnung / Fundstelle | Original und Befund | Konkrete Korrektur |
| --- | --- | --- | --- |
| S01 | Korrektur · `src/modul1.jsx`, Abschnitt s1, Zeile 97 | «Die Fachstelle anrufen — auch wenn Sie noch nicht wissen, was Sie fragen sollen». Die parallele Handoutfassung wurde bereits auf «melden» umgestellt; der hier angebotene Fachstellenkontakt ist E-Mail. | «Sich bei der Fachstelle melden — auch wenn Sie noch nicht wissen, was Sie fragen sollen». Den telefonischen Kontakt zum Behandlungsteam an anderen Stellen deshalb nicht pauschal streichen. |
| S02 | Korrektur · `src/triage-flow.jsx`, `recommendationFor`, Zeilen 66–86; Ergebnis, 192–200 | Nach neuer Diagnose stehen zwei, bei «Sowohl als auch» drei gleich formatierte Ergebnislinks. Der dokumentierte Profilpunkt verlangt pro Zustand einen primären nächsten Schritt. | Einen ersten Einstieg ausdrücklich als Hauptaktion ausgeben und weitere Möglichkeiten als nachgeordnete Textlinks kennzeichnen. Zum Beispiel Hauptaktion «Mit Modul 1 beginnen», danach «Wenn Sie zuerst Beratung möchten: Beratung und Entlastung». Die freie Wahl bleibt erhalten. |
| S03 | Präzisierung · `src/triage-flow.jsx`, q2, Zeile 25 | «Sind Sie gerade so erschöpft oder überfordert, dass Sie an Ihre Grenzen kommen?» Die nachfolgende Verzweigung zur Beratung bindet das Angebot sprachlich an eine Belastungsschwelle. Andere Seiten erlauben Beratung schon bei Unsicherheit. | «Möchten Sie jetzt Beratung oder Entlastung finden?» mit passenden Wahlmöglichkeiten. Damit fragt der Navigator nach dem gewünschten Einstieg und bewertet nicht, ob genügend Belastung vorliegt. |
| S13 | Präzisierung · `src/werkzeuge-tools.jsx`, Selbstreflexion, Zeile 231; Krisenplan, 409 | «Fachstelle Angehörigenarbeit PUK · werktags · kostenlos» beziehungsweise «… E-Mail … · werktags». Nach dem Wegfall der Telefonnummer ist unklar, ob «werktags» Sendezeiten, Bearbeitungszeiten oder Erreichbarkeit meint. | «Fachstelle Angehörigenarbeit PUK · kostenlos und vertraulich» beziehungsweise «Beratung für Angehörige: Fachstelle Angehörigenarbeit PUK · [E-Mail].» Keine Antwortfristen oder ständig besetzte Mailbox behaupten. |
| S18 | Präzisierung · `src/unterstuetzung.jsx`, Angebotsliste, Zeile 641; Kontaktüberschrift, 721 | «Telefonisch, per Mail oder im persönlichen Gespräch» sowie «Wenn Sie direkt mit der Fachstelle sprechen möchten.» Tatsächlich verlinkt ist der E-Mail-Erstkontakt. Die anderen Beratungsformen sind damit nicht widerlegt; der konkrete Einstieg bleibt jedoch unscharf. | Angebotsbeschreibung: «Beratung speziell für Angehörige psychisch erkrankter Menschen. Schreiben Sie uns per E-Mail, um Ihr Anliegen zu schildern.» Überschrift: «Wenn Sie Kontakt zur Fachstelle aufnehmen möchten.» |
| S19 | Präzisierung · `src/unterstuetzung.jsx`, Angebotsliste, Zeile 642 | «Pro Mente Sana — Beratungstelefon» öffnet eine Website und keine Telefonfunktion. Dies ist ein ausdrücklich offener Punkt des Profilwechselprotokolls. | «Pro Mente Sana — Beratung». Die verlinkte Organisation und die Beschreibung der Rechtsberatung bleiben erhalten. Aktuelle Angebots- und Öffnungszeitangaben sind eine Quellenfrage; aus dem neuen Link allein keine neuen Zeiten ableiten. |
| S16 | Korrektur · `src/barrierefreiheit.jsx`, «Druckfassungen», Zeile 38 | «Für die Notfallkarte gibt es eine kompakte Druckfassung zum Falten.» Eine solche Karte wurde mit dem Profilwechsel entfernt. | Diesen letzten Satz streichen. Die unmittelbar vorher genannten tatsächlich vorhandenen Druckfassungen bleiben stehen. |

### Entlastende Sprache und sichere Gesprächslogik

| ID | Einordnung / Fundstelle | Original und Befund | Konkrete Korrektur |
| --- | --- | --- | --- |
| S04 | Präzisierung mit fachlichem Bezug · `src/modul3.jsx`, s6 «Über Verletzungen sprechen», Zeile 329 | «Wenn Sie sich durch Handlungen in einer Episode verletzt fühlen, dürfen Sie dies ansprechen. Wählen Sie einen geeigneten ruhigen Moment …» Direkt zuvor werden sexuelle Grenzüberschreitungen und Gewalt behandelt. Ein ruhiger Moment allein ist keine ausreichende Bedingung für ein gewolltes und sicheres Gespräch. | «Wenn Sie dies möchten und sich dabei sicher fühlen, können Sie über Verletzungen sprechen. Wählen Sie einen geeigneten ruhigen Moment; bei Bedarf können Sie professionelle Begleitung nutzen.» Eigene Beratung ist auch unabhängig von einem gemeinsamen Gespräch möglich. |
| S05 | Präzisierung mit fachlichem Bezug · `src/modul5.jsx`, s8, Zeile 325; s9, 351 | «Sie können sich Zeit nehmen …» und «Eine Antwort muss nicht sofort feststehen.» Diese Entlastung ist sinnvoll, steht aber auch neben Gewalt und Sicherheitsfragen. Der Unterschied zwischen einer langfristigen Beziehungsentscheidung und sofortigem Schutz fehlt an dieser Stelle. | Einen knappen Satz im laufenden Text ergänzen, zum Beispiel: «Wenn Ihre Sicherheit oder die eines Kindes gefährdet ist, hat Schutz Vorrang; holen Sie dafür sofort geeignete Hilfe.» Keine neue Krisenseite und keinen zusätzlichen Notfallblock anlegen. Den vorhandenen Standardverweis nach den Projektregeln verwenden. |
| S06 | Korrektur mit fachlichem Bezug · `src/modul6.jsx`, `GespraechsSkript`, Zeile 32 | «Es ist nicht dringend.» Im nächsten Satz werden nächtliches Wachsein und wenig Essen seit drei Wochen genannt. Der Gesprächseinstieg kann eine Dringlichkeit nicht zuverlässig ausschliessen. | Den entwarnenden Satz ersetzen, zum Beispiel: «Hast du heute Abend zehn Minuten? Ich möchte über meine Sorgen sprechen.» Die Dringlichkeit wird damit nicht aus dem Gesprächsbeispiel abgeleitet. |
| S07 | Korrektur · `src/modul6.jsx`, s3, Zeile 302 | «Beobachtungen lassen sich schwerer abstreiten als Bewertungen.» Das Gesprächsziel verschiebt sich vom verständlichen Mitteilen zum Durchsetzen gegenüber der anderen Person. | «Konkrete Beobachtungen machen verständlicher, was Ihnen aufgefallen ist, ohne den Grund schon festzulegen.» |
| S08 | Präzisierung · `src/modul6.jsx`, s4, Zeile 325; `src/werkzeuge-tools.jsx`, Kommunikations-Trainer, Zeile 1155 | «… nicht direkt nach einer Episode» beziehungsweise «Wählen Sie einen ruhigen Moment, nicht direkt nach einer Episode oder im Stress.» Der Zeitpunkt wird pauschal ausgeschlossen, während Modul 7 bereits zwischen notwendiger Nachsorge und freiwilliger späterer Verarbeitung unterscheidet. | «Wählen Sie einen Zeitpunkt, an dem beide ausreichend Ruhe, Zeit und Kraft haben.» Die individuelle Gesprächsbereitschaft benennen; notwendige Unterstützung nicht von einer festgelegten Wartezeit abhängig machen. |
| S09 | Präzisierung · `src/modul6.jsx`, Zusammenfassung s10, Zeile 527 | «Vorbereitung entlastet später konkret — … helfen bei den nächsten Schritten …» Dies ist verbindlicher als der übrige Text, der Nutzen und Möglichkeiten bedingt beschreibt. | «Vorbereitung kann Orientierung geben — Krisenplan, geklärte Schweigepflicht und finanzielle Vorkehrungen können bei den nächsten Schritten helfen, wenn sich die Situation verschlechtert.» |
| S12 | Präzisierung · `src/werkzeuge-tools.jsx`, `KRISENPLAN_FELDER`, Feld `nichthilft`, Zeile 323 | «— Schweigen aus Angst» wird pauschal als nicht hilfreich vorgegeben. An anderen Stellen werden ein Gesprächsabbruch, Abstand oder der Verzicht auf direkte Konfrontation ausdrücklich erlaubt. | Diese Beispielzeile ersetzen durch «— Druck, sofort über alles sprechen zu müssen». Dadurch bleibt die Frage nach belastenden Umgangsweisen konkret, ohne angstbedingtes Schweigen zu bewerten. |
| S17 | Sprachliche Präzisierung, fachlicher Gegencheck angefragt · `src/unterstuetzung.jsx`, Handout DL-04, Zeile 106 | «Nur bleiben, solange Ihre eigene Sicherheit gewährleistet ist; Hilfeübergabe organisieren.» «Hilfeübergabe» ist im Angehörigentext unklar und kann eine umfassende Koordinationspflicht nahelegen. | «Bleiben Sie nur, solange Sie sich dabei nicht selbst gefährden, und holen Sie professionelle Hilfe.» Der ausführliche gemeinsame Sicherheitstext steht unmittelbar davor. Exakte Schlussfassung mit der Fachprüfung abstimmen. |

### Reflexion, Datenbeschreibung und Rechtschreibung

| ID | Einordnung / Fundstelle | Original und Befund | Konkrete Korrektur |
| --- | --- | --- | --- |
| S10 | Korrektur · `src/modul5.jsx`, Inhaltsverzeichnis, Zeile 153; s5, Zeile 272 | «Warum Grenzen schwer fallen» / «Warum Grenzen setzen so schwer fällt». Im gemeinten Sinn ist «schwerfallen» zusammenzuschreiben; die Überschrift ist zudem unnötig schwer zu lesen. | Inhaltsverzeichnis: «Warum Grenzen schwerfallen». Überschrift: «Warum es so schwerfällt, Grenzen zu setzen». |
| S11 | Korrektur der Auswahlmöglichkeit · `src/werkzeuge-tools.jsx`, fünfte Frage von «Meine Belastung wahrnehmen», Zeilen 157–163 | Zur inneren Verfassung werden ausschliesslich belastungsbezogene Antworten angeboten; die mildeste lautet «Belastet, aber im Gleichgewicht». Eine nicht belastete Person kann keine passende Selbstaussage wählen. Das passt nicht zur offen formulierten Zielgruppe und zur Anerkennung wenig belasteter Angehöriger in Modul 2. | Eine neutrale Möglichkeit «Mir geht es überwiegend gut» ergänzen. Zusätzlich «Keine der Antworten passt für mich» oder eine Möglichkeit zum Überspringen vorsehen, sinnvollerweise bei allen Reflexionsfragen. Keine Punktzahl oder neue Einstufung daraus ableiten. |
| S14 | Korrektur des Profilwiderspruchs · `src/werkzeuge-tools.jsx`, `SAEULEN_DEF` und `SaeulenTool`, Zeilen 426–664 | Die Antworten erhalten Werte von 0 bis 3; diese werden je Bereich summiert. Das Ergebnis zeigt `x/6`, Balkenhöhen sowie automatisch ermittelte Bereiche mit «weniger» und «mehr Raum». Die Erläuterung «keine klinische Auswertung» beseitigt den ausdrücklich ausgeschlossenen Score nicht. | Punktwerte, Summen, daraus abgeleitete Balkenhöhen und Rangfolgen entfernen. Stattdessen die gewählten Antworten unter den vier Bereichen wörtlich wiedergeben. Die Nutzerin oder der Nutzer entscheidet selbst: «Was möchten Sie bewahren, und wo wünschen Sie Unterstützung?» |
| S15 | Präzisierung · `src/werkzeuge-tools.jsx`, Säulen-Check, Zeile 579 | «… findet anonym im Browser statt.» Die Datenschutzerklärung erläutert gleichzeitig technische Verbindungsdaten beim Hosting. Die beabsichtigte Zusicherung betrifft die Werkzeugantworten, nicht jede Form der Website-Nutzung. | Präzise beschreiben: «Ihre Antworten bleiben nur im geöffneten Werkzeug und werden nicht übermittelt. Beim Schliessen oder Neuladen gehen sie verloren.» Keine vollständige Anonymität behaupten. |

## Optionale Glättungen ohne Freigabehürde

Diese Stellen sind keine eigenständigen Muss-Korrekturen. Sie können bei ohnehin geöffneten Abschnitten mitgeführt werden; sie rechtfertigen keinen erneuten Vollumbau.

| Stelle | Beobachtung | Mögliche Glättung |
| --- | --- | --- |
| `src/modul5.jsx`, s6, Zeilen 306–307 | Zwei unmittelbar aufeinanderfolgende Beispiele enden mit demselben Satz «Vielleicht fühlen Sie sich dadurch mit Ihrer Erfahrung nicht ernst genommen.» | Die Erklärung einmal nach beiden Beispielen bündeln oder beim zweiten Beispiel konkreter formulieren. |
| `src/modul7.jsx`, Zeile 99 | «… können Sie oft am schnellsten daran erinnern …» führt einen unnötigen Vergleich verschiedener Ressourcen ein. | «… können Sie daran erinnern …». |
| `src/modul6.jsx`, s4, Zeile 317 | «… die in einer Krise nicht besprochen werden können» ist kategorischer als nötig. | «… die während einer Krise schwer zu besprechen sind». |
| `src/modul6.jsx`, s4, Zeile 327 | «… das erhöht die Verbindlichkeit für beide Seiten» kann stärker klingen als die rein praktische Funktion einer schriftlichen Absprache. | «… damit beide später nachlesen können, was vereinbart wurde». Die rechtlichen Grenzen werden im Modul bereits korrekt separat erläutert. |
| `src/modul6.jsx`, s10, Zeilen 528 und 532 | Die Zusammenfassung verkürzt den differenzierten Haupttext zu «Manie und Depression brauchen unterschiedliche Sprache» und «Ein Klinikaufenthalt ist kein Scheitern». | «Sprache an die Situation anpassen» sowie «Ein Klinikaufenthalt beweist kein persönliches Scheitern». Keine neuen Wirkversprechen ergänzen. |
| `src/unterstuetzung.jsx`, DL-01, Titel Zeile 16 und Karte Zeile 514 | «Erste Orientierung als Angehörige» und «Erste Orientierung als Angehörige*r» bezeichnen dasselbe Material unterschiedlich. | Beide zu «Erste Orientierung für Angehörige» vereinheitlichen. Die übrige Website verwendet überwiegend neutrale Anreden oder ausgeschriebene Rollen. |

## Geprüfte positive Punkte und Struktur

### Logischer Verlauf und Einstieg

Die sieben Module bilden einen nachvollziehbaren Verlauf: Erkrankung verstehen → eigene Belastung wahrnehmen → Beziehung verstehen → Erschöpfung und eigene Bedürfnisse → Loyalität und Grenzen → konkrete Vorbereitung und Gespräche → langfristiges Leben und Ressourcen. Die Vorwärts- und Rückwärtsverweise folgen diesem Verlauf. Zugleich erlauben Übersicht, Kurzüberblicke und Werkzeuge einen Einstieg ohne vollständiges Durcharbeiten. Überschrift und Navigationskurztitel dürfen sich ergänzen: Beispielsweise ist «Zwischen Treue und Selbstschutz» im Modul mit dem Übersichtstitel «Loyalitätskonflikte» vereinbar.

Die IDs der Abschnitte in Modul 6 folgen nicht durchgehend ihrer sichtbaren Reihenfolge; das Inhaltsverzeichnis entspricht jedoch dem sichtbaren Ablauf. Daraus ergibt sich kein sprachlicher Navigationsfehler. Die sechs Handouts sind inhaltlich als kurze Anwendungshilfen erkennbar; ihr Rückweg zu Vertiefung oder Beratung ist sinnvoll. Die technische Existenz und Bedienbarkeit aller Links ist Gegenstand der gesonderten technischen Prüfung.

### Erkrankung, Behandlung und Angehörigenrolle

- **Modul 1:** Wissensvermittlung wird nicht als Kontrolle des Verlaufs ausgegeben. Diagnose, Medikamentenbeurteilung und medizinische Kontrollen werden Fachpersonen zugeordnet. Widerspruch wird nicht automatisch als fehlende Krankheitseinsicht interpretiert; Gereiztheit wird nicht mit Gewalt gleichgesetzt. Die Einordnung von Bipolar-II vermeidet eine allgemeine Gleichsetzung mit «mild». Programmevidenz wird von der Wirkung dieser Website getrennt.
- **Modul 2:** Auch Angehörige mit wenig Belastung und langen stabilen Zeiten werden angesprochen. Eine Punktzahl ist keine Voraussetzung für Unterstützung. Das Besprechen früher Veränderungen wird von dauernder Überwachung unterschieden. Die Elternrolle bei erwachsenen Betroffenen begründet keine automatische Auskunfts- oder Entscheidungsbefugnis.
- **Modul 3:** Beziehungserfahrungen werden nicht verallgemeinert; der Schwerpunkt auf Partnerschaften wird offengelegt und andere Beziehungen werden einbezogen. Verletzungen werden durch die Erkrankung nicht entwertet. Gemeinsame Zeit und Intimität setzen beiderseitigen Wunsch voraus. Sicherheit und eigene Unterstützung werden ausdrücklich genannt.
- **Modul 4:** Erschöpfung wird ernst genommen, ohne aus der Darstellung eine Diagnose abzuleiten. Die Bilder und Verläufe sind als Veranschaulichung erkennbar. Kinder werden nicht zu erwachsenen Betreuungspersonen gemacht. Erreichbare Erwachsene und Entlastung werden konkret benannt.
- **Modul 5:** Das eigene Reflexionsmodell wird von der Forschung zu Expressed Emotion unterschieden. Es wird keine Rückfallschuld aus Angehörigenverhalten hergeleitet. Bleiben, Abstand oder Trennung werden als eigene Entscheidungen behandelt; Rechts- und Finanzfragen werden an passende Beratung verwiesen.
- **Modul 6:** Krisenplan und private Absprachen schaffen keine automatische Vertretungsbefugnis. Medikamentöse Behandlung und die fachliche Beurteilung fehlender Einsicht bleiben beim Behandlungsteam. Angehörige müssen Versorgung und Sicherheit nicht allein organisieren. Der bestehende Text zu akuter Gefährdung hebt bereits hervor, dass notwendige Hilfe nicht bis zu einem ruhigen Gespräch warten soll.
- **Modul 7:** Persönliche Recovery wird nicht zur Pflicht auf Wachstum oder positive Deutung. Nachsorge und das spätere gemeinsame Verarbeiten werden unterschieden. Gesprächszeitpunkt und Beteiligung sind freiwillig. Wiederauftretende Episoden werden nicht als persönliches Versagen dargestellt; Behandlungsverantwortung wird fachlich zugeordnet.

### Werkzeuge und Beispiele

Die Fallbeispiele und Ich-Sätze werden ausdrücklich als fiktive redaktionelle Anregungen bezeichnet. Die Kurven sind fiktiv und keine Messung individueller Verläufe. Das Eisberg- und das Beziehungsmodell werden nicht als Diagnostik ausgewiesen. Die vier Beziehungsaspekte sind keine zwingende Abfolge. Die Ausnahme hierzu ist der in S14 dokumentierte tatsächliche Score im Säulen-Check.

Der Kommunikations-Trainer grenzt sich von Situationen ab, in denen ein geplantes Gespräch nicht angemessen ist, und erlaubt Grenzen, die sich auf eigenes Handeln beziehen. Die Atemübung erlaubt Unterbrechen und einen eigenen angenehmen Rhythmus. Die Werkzeuge versprechen keine verlässliche klinische Wirkung. Die Aufforderung, einen kleinen nächsten Schritt zu wählen, ist meist mit Wahlfreiheit verbunden.

### Kontakt, Zuständigkeit und Datenschutz

Die E-Mail-Adresse der Fachstelle wird als eigener Beratungszugang angeboten; Angehörigenberatung wird von der Mitteilung von Beobachtungen an ein Behandlungsteam unterschieden. Die Schweigepflichtseite erklärt Einwilligung, Urteilsfähigkeit, Auskunft, medizinische Entscheidung und Dokumentation als verschiedene Fragen. Sie behauptet keine automatischen Rechte aus Verwandtschaft. Das verlinkte Formular wird mit seinem tatsächlichen begrenzten Zweck beschrieben; offene Quellenprüfungen werden benannt.

Im Impressum sind Angebot, Absenderin, Verantwortung und Kontakt logisch gegliedert. Der Datenschutzzusatz zu externen Links ist verständlich. Die Werkzeug-Datenschutzhinweise unterscheiden aktuelle flüchtige Eingaben, frühere Browserentwürfe, Zwischenablage, Druck/PDF und eine gesonderte E-Mail-Anfrage. «Entwurf löschen» wird nicht als Löschung externer Kopien dargestellt. Die Präzision dieser Hinweise ist besser als das pauschale «anonym» im Säulen-Check und sollte dort übernommen werden.

Die Barrierefreiheitserklärung behauptet keine vollständige externe Konformitätsprüfung. Die redaktionelle Fusszeile bleibt mit `approvedOn: null` erkennbar ein Entwurf; diese Gegenprüfung rechtfertigt keinen Eintrag eines fachlichen Freigabedatums.

## Prüfung der nach dem Profilwechsel geänderten Wörter

| Wortlautgruppe aus dem Profilprotokoll | Sprachlicher Befund |
| --- | --- |
| Nummern durch «Sanität» bzw. «Polizei» ersetzt; Zuständigkeitsverweis in Handouts | Die Sätze sind grammatisch verständlich; Bedrohung, eigene Sicherheit und fachliche Hilfe bleiben erkennbar. Es entsteht kein Auftrag, gefährliche Gegenstände gegen Widerstand wegzunehmen. Die klinische Angemessenheit und die tatsächliche Erreichbarkeit sind nicht allein durch diese Sprachprüfung belegt. |
| «Sich bei der Fachstelle melden» und «bevor ich mich melde» | Verständlich und passend zum E-Mail-Kontakt. Die noch abweichende Modulstelle ist S01. |
| E-Mail statt Fachstellennummer in Modul 1 und Modul 2 | Die Funktion als Zugang zu eigener Beratung bleibt verständlich. Keine neue Antwortgeschwindigkeit behauptet. |
| «werktags» neben der E-Mail | Präzisierung erforderlich; siehe S13. |
| Formularfrage «Wen rufen wir wann an — Sie, die Notfallnummer, die Klinik?» | Als Frage an ein Behandlungsteam sinnvoll und mit dem Profil vereinbar. Sie veröffentlicht selbst keine Telefonnummer und klärt die individuelle Zuständigkeit. Keine pauschale Streichung. |
| «Vorschlag» und «Weniger hilfreich» bei Gesprächsbeispielen | Die Wörter kennzeichnen Beispiele verständlicher und zurückhaltender als eine absolute Richtig/Falsch-Wertung. Die umgebenden Texte erhalten Freiwilligkeit, Sicherheit und Anpassbarkeit. |
| Name des Logo-Links, 404-Text und Metabeschreibung | Der Logo-Link kündigt den Weg zur Startseite dieser Website an. Der 404-Text nennt einen verständlichen nächsten Schritt. Die Metabeschreibung entspricht sieben Modulen, neun Werkzeugen und Handouts und verspricht keinen nicht mehr vorhandenen Notfallweg. |
| Zusammenführung «Impressum und Datenschutz»; Einleitung und «Links auf andere Websites» | Gliederung und kurze Übergänge sind verständlich. Aus der sprachlichen Prüfung folgt keine rechtliche Freigabe. |

## Nicht belegt oder menschlich zu klären

1. **Verständlichkeit unter Belastung:** Die Sätze wurden redaktionell gelesen, nicht mit Angehörigen erprobt. Ob Auswahlfragen, Begriffspaare und lange Vertiefungen in der tatsächlichen Nutzung entlasten, braucht bei Bedarf Rückmeldungen der Zielgruppe.
2. **Reale Beratungsorganisation:** E-Mail-Antwortzeiten, konkrete Öffnungszeiten, interne Dokumentation und Datenschutzzuständigkeit lassen sich nicht aus der Wortwahl bestätigen. Solche Angaben nur nach verlässlicher Quelle oder vorhandener Fachstellenbestätigung ändern. Sie werden hier nicht erfunden.
3. **Redaktionsdaten:** Mehrere Seiten und Materialkarten tragen «Oktober 2026». Die bauende Sitzung muss bei inhaltlich bearbeiteten Bereichen den tatsächlichen redaktionellen Stand nachvollziehbar halten. Ein heutiges Bearbeitungsdatum ist keine fachliche Freigabe. Unveränderte alte Quellen dürfen weiterhin ihre ursprünglichen Einzelprüfdaten tragen.
4. **Zugangsbehauptung im Impressum:** «Ohne Anmeldung erreichbar» beschreibt das vorgesehene Angebot. Ob diese Aussage für die tatsächlich veröffentlichte Adresse gilt, muss der Deployment-Abgleich prüfen; eine derzeit geschützte Prüfumgebung ist sprachlich davon zu unterscheiden. Diese Prüfsitzung hat kein öffentliches Deployment geöffnet.
5. **Technik und Hilfsmittel:** Die Prüfung von Tastatur, Fokus, Umbruch, realen Bildschirmlesern und Druckausgabe wird nicht durch die Quelltextlektüre ersetzt. Bereits offene reale Hilfsmittelprüfungen bleiben offen.

## Umsetzungsgegenprüfung

**Durchgeführt am 16. Dezember 2026, nach Rückmeldung der bauenden Sitzung.** Geprüft wurde der lokale Arbeitsstand oberhalb des Ausgangscommits `b3eeecd`. Die prüfende Sitzung hat ausschliesslich dieses Register ergänzt und keine Website-Datei geändert.

Die Gegenprüfung bestand aus der erneuten Lektüre aller 19 betroffenen Stellen, ihrer Nachbarabsätze und der geänderten Ergebnislogik in Navigator und Reflexionswerkzeugen. Der Diff diente dazu, zusätzliche Textänderungen mitzulesen. Ergänzend wurde nach den beanstandeten alten Formulierungen sowie den entfernten Score-Bestandteilen gesucht; diese Suche lieferte in den produktiven JSX-/JS-Dateien keine Treffer. Tests wurden in dieser Prüfsitzung nicht ausgeführt. Ein Browserdurchlauf, ein echter Screenreader-Test und eine externe Quellenprüfung werden dadurch nicht behauptet.

### Einzelergebnisse

| ID | Ergebnis | Nachweis im überprüften Arbeitsstand |
| --- | --- | --- |
| S01 | Erledigt | Modul 1 verwendet nun «Sich bei der Fachstelle melden». Das passt zur benachbarten E-Mail-Adresse und zur Handoutfassung. |
| S02 | Erledigt auf Text- und Codeebene | Das Ergebnis gibt genau den ersten Einstiegslink als Hauptaktion aus. Weitere Links stehen gesondert unter «Weitere Möglichkeiten». Die unveränderten Textnotizen erlauben weiterhin freie Wahl. Die visuelle Ausprägung wird in der gesonderten Sichtprüfung bewertet. |
| S03 | Erledigt | Frage 2 lautet «Möchten Sie jetzt Beratung oder Entlastung für sich finden?». Die Antwort entscheidet über den gewünschten Inhalt, ohne eine Erschöpfungsschwelle vorauszusetzen. |
| S04 | Erledigt | Modul 3 verbindet das Ansprechen einer Verletzung jetzt mit «… und dies ansprechen möchten» sowie einem Moment, «in dem Sie sich sicher fühlen». Die eigene Sicherheit und die optionale professionelle Begleitung passen zum vorausgehenden Gewaltabschnitt. |
| S05 | Erledigt | Direkt nach der Entlastung bei Beziehungsentscheidungen steht der Vorrang von Schutz bei Gefährdung der eigenen Sicherheit oder der eines Kindes samt sofortiger Hilfe. Die späteren Reflexionsfragen setzen diesen Grundsatz nicht ausser Kraft. |
| S06 | Erledigt | Der Gesprächseinstieg benennt Sorgen: «Ich möchte mit dir über etwas sprechen, das mir Sorgen macht.» Die unbelegte Entwarnung «Es ist nicht dringend» wurde entfernt. |
| S07 | Erledigt | Die Erklärung zu konkreten Beobachtungen benennt Verständlichkeit und offenes Einordnen. Der Satz über schwerer abzustreitende Aussagen ist entfernt. |
| S08 | Erledigt in beiden Fassungen | Modul 6 und Kommunikations-Trainer nennen ausreichend Ruhe, Zeit und Kraft beider Personen. Die pauschale Warteformel nach einer Episode ist entfernt. |
| S09 | Erledigt | Überschrift und Erläuterung sind bedingt formuliert: «Vorbereitung kann Orientierung geben» und «… können bei den nächsten Schritten helfen». |
| S10 | Erledigt | Inhaltsverzeichnis: «Warum Grenzen schwerfallen». Abschnittstitel: «Warum es so schwerfällt, Grenzen zu setzen». |
| S11 | Erledigt | Die fünfte Frage enthält «Mir geht es überwiegend gut». Alle fünf Fragen bieten zusätzlich «Keine der Antworten passt für mich». Die Ergebnisliste gibt die gewählten Aussagen wörtlich wieder; die Ergänzung erzeugt keine Punktzahl. |
| S12 | Erledigt | Der Krisenplan nennt nun «Druck, sofort über alles sprechen zu müssen». Angstbedingtes Schweigen wird nicht mehr pauschal als falsches Verhalten vorgegeben. |
| S13 | Erledigt an beiden Stellen | Beide Fachstellenhinweise verwenden «kostenlos und vertraulich». Das unklare «werktags» neben der E-Mail-Adresse ist entfernt; es wurde keine Antwortfrist hinzugefügt. |
| S14 | Erledigt auf Text- und Codeebene | Score-Werte, Summierung, Balkenergebnis und automatisch ermittelte Rangfolge sind entfernt. Die Ergebnisse geben die Antworten unter den vier Bereichen wieder. Ein freiwillig gewählter Schwerpunkt wird als eigene Auswahl wiederholt. Die sichtbare Formulierung entspricht damit der neuen Logik. |
| S15 | Erledigt | Das Säulen-Intro sagt präzise: «Ihre Antworten bleiben nur im geöffneten Werkzeug und werden nicht übermittelt. Beim Schliessen oder Neuladen gehen sie verloren.» Der pauschale Anonymitätsbegriff und die zwischenzeitliche technische Formulierung zum Arbeitsspeicher sind entfernt. |
| S16 | Erledigt | Die Barrierefreiheitserklärung verspricht keine entfernte Notfallkarte mehr. Die tatsächlich vorgesehenen anderen Druckfassungen bleiben benannt. |
| S17 | Sprachlich erledigt | DL-04 fordert professionelle Hilfe und das Schildern eigener Beobachtungen sowie des eigenen Unterstützungsbedarfs. «Hilfeübergabe organisieren» ist entfernt. Der neue Wortlaut verlangt keine eigenständige Festlegung der medizinisch nötigen Intervention; der gemeinsame Sicherheitstext bleibt erhalten. |
| S18 | Erledigt | Angebotsbeschreibung und Kontaktüberschrift passen zum E-Mail-Erstkontakt. Der Absatz erlaubt weiterhin Kontakt auch bei Unsicherheit über den eigenen Unterstützungsbedarf. |
| S19 | Erledigt | Der Weblink heisst nun «Pro Mente Sana — psychosoziale und rechtliche Beratung». Die Kontaktmöglichkeiten werden auf der verlinkten Angebotsseite angekündigt. Prüfung der aktuellen Angebotsangaben und URL ist Teil des gesonderten Quellenabgleichs. |

### Weitere mitgelesene Änderungen

Die neuen HTML-Legenden in Modul 3, Modul 5 und beim Belastungsverlauf wurden sprachlich gegengelesen. Sie benennen Linien und Bildrichtungen verständlich und erhalten die Unterscheidung zwischen fiktivem Beispiel, individuellen Erfahrungen und einer Prognose. Die Liniendarstellung wurde in dieser Sitzung nicht im Browser kontrolliert.

Die neu formulierten Einschränkungen der Barrierefreiheitserklärung unterscheiden automatisierte Prüfungen, noch ausstehende reale Hilfsmittelprüfungen und externe Konformitätsbewertung. Die korrigierte Einleitung des Impressums beschreibt den derzeit beschränkten Zugang als Entwurf, ohne ein persönliches Anwendungsprofil zu behaupten. Die Formulierung zur erneuten Quellenprüfung auf der Schweigepflichtseite unterscheidet neue Einzelprüfungen und weiterhin nicht erneut geprüfte Quellen. Die ergänzte Präzisierung «Dienstjahr» in Modul 4 ist sprachlich eindeutig; ihre rechtliche Verifikation liegt bei der Fachprüfung.

Die optionalen Glättungen wurden bewusst nicht zu zusätzlichen Pflichtkorrekturen gemacht. Ihr Fortbestehen stellt keinen offenen Befund aus S01–S19 dar.

### Schluss des redaktionellen Prüfumfangs

**Alle 19 registrierten Korrektur- und Präzisierungsbefunde sind in der gegengelesenen Umsetzung erledigt.** Es wurde in diesen Änderungen kein neuer konkreter sprachlicher oder inhaltlich-logischer Widerspruch festgestellt. Die vorgesehenen Projektentscheide zu Kontaktweg, Zuständigkeit, Speichern und automatischen Bewertungen wurden erhalten.

**Datumsnachtrag erledigt, am 16. Dezember 2026 gegengeprüft:** Der Handoutfuss und die Materialkarten unter «Unterstützung», beide Standangaben in «Impressum und Datenschutz» sowie der redaktionelle Stand der Schweigepflichtseite nennen nun «16. Dezember 2026». Die Recherchebasis bleibt «5. Oktober 2026». Die institutionellen Angaben `reviewedBy` und `reviewedAt` sowie `approvedOn: null` sind gegenüber dem Ausgangscommit unverändert. Damit ist auch der separat gemeldete Datumsrest abgeschlossen; Bearbeitungsstand, Quellenbasis und fachliche Freigabe bleiben unterscheidbar.

Die Gegenprüfung ergibt **keine** Aussage zur Freigabe für ein öffentliches Deployment, zur institutionellen Genehmigung, zum Erleben der Zielgruppe oder zu einem real durchgeführten Screenreader-Test. `SITE.editorial.approvedOn` darf nicht allein aufgrund dieser redaktionellen Gegenprüfung gesetzt werden.
