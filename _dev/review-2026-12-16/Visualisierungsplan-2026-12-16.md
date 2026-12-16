# Visualisierungsplan für die aktuelle Website

**Stand: 16. Dezember 2026.** Gegenstand ist das React-Projekt `angehoerige-bipolar-puk`, Ausgangsstand `b3eeecd474731c27dd74605ea1c95bdce52aa127`, mit den in dieser Prüfrunde bearbeiteten Beschriftungen und Werkzeugen. Das geltende Fachstellen-Profil ist 2026.10.2 auf Basis des PUK-Website-Profils 1.10.1. Dieser Plan erfasst alle **62 Hauptabschnitte der sieben Module**, die sieben weiteren Routen, die neun Werkzeuge und die sechs Handouts.

Dieser Plan ersetzt für die aktuelle Website die operative Verwendung von `_dev/PUK-VISUALISIERUNGSPLAN.md`. Das Dokument vom Oktober bleibt eine **historische Planung**. Seine Krisenseite `/notfall`, Krisenkarten und Telefonnummern, die getrennten Rechtsseiten sowie einzelne alte Abschnittszuordnungen gehören nicht zum heutigen Aufbau. «Annäherung» ist die aktuelle Bildphase in Modul 3; «Reparatur» aus der alten Planung wird nicht wieder eingeführt. Unterstützung und Ressourcen sind eine eigene Seite und kein achtes Modul.

**Prüfstatus:** Zuordnung, didaktische Funktion und Umsetzung wurden anhand des Quellcodes geprüft. Das separate Prüfskript `scripts/audit-figures.mjs` liefert Browsermessungen und Bildausschnitte. Deren tatsächliche Ergebnisse sind im [Umsetzungs- und Prüfbericht](Umsetzung-und-Pruefung.md) dokumentiert. Die unabhängige Bildsichtung erfolgte in zwei Durchgängen mit 16 und 12 ausgewählten Aufnahmen. Reale Screenreader-Tests und eine Erprobung mit Angehörigen sind damit nicht ersetzt. Dieser Plan ist keine fachliche oder institutionelle Freigabe.

**Ergebnis der Bildsichtung:** Die Aufnahmen aus CI-Lauf 49730628912 führten zu gezielten Verbesserungen für schmale Ansichten mit 200 % Schrift. Die Aufnahmen aus CI-Lauf 49733272961 bestätigen deren Umsetzung: lesbare, nummerierte Phasennamen in Modul 3, einspaltige Knotenlegende, freie Verlaufslinien, volle Breite für Legendentexte und Detail-Tabs sowie genügend Platz im Säulen-Radiolabel. Der Schriftmessung wurden stabile Layoutzustände und die native Sichtbarkeit eingeklappter Inhalte zugrunde gelegt; die Grenzwerte bleiben unverändert. Messartefakte, tatsächliche Layoutbefunde und deren Gegenprüfung stehen in `Visualisierung-und-Code.md`, Abschnitte 7 und 8.

## 1. Entscheidungen für die Darstellung

Eine Grafik wird dort eingesetzt, wo sie einen Zusammenhang verständlicher macht: sichtbare und verborgene Belastungen, gleichzeitig gebundene Aufmerksamkeit, unterschiedliche Erfahrungen, innere Konflikte oder mögliche Ressourcen. Für Gespräche, konkrete Handlungen, rechtliche Bedingungen und individuelle Entscheidungen sind gegliederter Text, Beispiele und ausfüllbare Felder meist genauer.

1. **Zuerst die Aussage.** Jede Darstellung beantwortet eine konkrete Frage. Eine dekorative Illustration ist davon getrennt und trägt keine unverzichtbare Information.
2. **Sichtbare Beschriftungen gehören in HTML.** In den überarbeiteten Figuren von Modul 3 und 5 und im Belastungsverlauf stehen Legende, Bildabschnitte und Hinweise ausserhalb des SVG. Sie wachsen mit der Schrift und können umbrechen. Eine Textfassung allein gleicht unlesbar kleine Bildbeschriftungen nicht aus.
3. **Bedeutung bleibt ohne Farbe erhalten.** Unterschiedliche Linien sind zusätzlich durchgezogen, gestrichelt oder gepunktet. Listen, klare Wörter und die Position unterstützen die Zuordnung. Forced Colors erhält die Konturen und Linienmuster.
4. **Modelle bleiben Modelle.** Kurven sind fiktiv, Flächen und Füllhöhen keine Messwerte, Beispiele keine Prognosen. Es gibt keine automatisch abgeleitete Dringlichkeit, Rangfolge oder Empfehlung aus Punktwerten.
5. **Die Person wählt.** Der Einstiegsnavigator fragt nach Informations- und Unterstützungswünschen. Reflexionswerkzeuge zeigen eigene Antworten und freiwillig gewählte Schwerpunkte. Handlungsanweisungen in akut gefährlichen Situationen werden fachlich geprüft und mit dem geltenden Zuständigkeitsverweis versehen; daraus entsteht kein automatisches Triage-Werkzeug.
6. **Bilder stehen neben vollständigem Text.** Die sechs Modulfiguren haben eine sichtbare Textfassung mit Beschreibung, Aussage und Grenze. Ein- und Ausblenden ist zum Verstehen nicht nötig.
7. **Kleine Bildschirme sind ein regulärer Anwendungsfall.** Vier Breiten, echte Schriftvergrösserung und Forced Colors gehören zur technischen Nachprüfung. Die Projektuntergrenze von 13 px für HTML-Beschriftungen bedeutet bei 200 % mindestens 26 px. Das ist eine projektspezifische Prüfschwelle, keine pauschale WCAG-Mindestschriftgrösse.

### Bedeutung der Umsetzungsangaben

**Beibehalten** bedeutet: Die Darstellungsform passt zur Aufgabe; die technische und menschliche Prüfung bleibt erforderlich. **Überarbeitet** bezeichnet konkret in dieser Runde geänderten Quellcode. **Optional** ist ein begründeter Vorschlag, kein zusätzliches Freigabehindernis. **Prüfen** nennt einen offenen Nachweis und behauptet keinen Fehler ohne Messung.

## 2. Gemeinsamer Aufbau der sieben Module

| Einheit | Zweck und Darstellung | Konkrete Kontrolle |
|---|---|---|
| Modulkopf | Nummer, klarer Titel, Einleitung und Leseorientierung. Die kleine Illustration unterstützt Wiedererkennung. | Titel und Einstieg bleiben als Text verständlich; die Illustration erhält keine diagnostische Bedeutung. |
| Kurzeinstieg | Zentrale Aussagen und ein erreichbarer erster Schritt in HTML. | Kein Zwang, das ganze Modul vor dem nächsten Schritt zu lesen. Links benennen ihr Ziel. |
| Inhaltsverzeichnis | Abschnittsüberschriften als echte Links; aktuelle Position wird angezeigt. | Ziele behalten ihre IDs. Nach Sprung ist die Überschrift sichtbar und fokussierbar; die kleine mitlaufende Modulnavigation verdeckt sie nicht. |
| Beispiele | Als fiktive redaktionelle Beispiele gekennzeichnet. | Keine vermeintlich echte Patientengeschichte und keine Aussage «so ist es bei allen». |
| Zentrale Figuren | Titel, Grafik, sichtbare Beschriftung, vollständige Textfassung und Herkunftshinweis. | Beschriftungen und Textfassung bleiben bei Vergrösserung zugänglich; Entwurfsstatus wird nicht als Freigabe ausgegeben. |
| Schlussabschnitt | Wenige Kernaussagen und Anschluss an das passende Werkzeug, weitere Informationen oder eigene Beratung. | Keine neue Fachinformation ausschliesslich in einer Schlussgrafik. |
| Quellen | Nachvollziehbare Herkunft und Geltungsgrenzen. | Ein Beleg für ein Fachprogramm ist kein Wirksamkeitsbeleg für dieses Website-Werkzeug. |

## 3. Modul 1 — Die bipolare Störung verstehen

Route `/module/1`; Quelle `src/modul1.jsx`. Ein zusätzliches dominantes Bild ist hier nicht erforderlich. Die Aufgabe ist begriffliche Orientierung, nicht die visuelle Einordnung einer Person.

| Abschnitt | Aussage und passende Darstellung | Entscheidung, Grenze und nächster Schritt |
|---|---|---|
| `s1` Wenn die Diagnose gerade neu ist | Kurze Orientierung, Hinweise nebeneinander und drei Gesprächsfragen. | **Beibehalten.** Die Person soll einen überschaubaren Anfang finden. Kontakt zur Fachstelle per E-Mail; kein aus dem Navigator abgeleiteter Handlungsdruck. |
| `s2` Was Ihnen beim Verstehen helfen kann | Gegliederte Einführung in hilfreiche Sichtweisen. | **Beibehalten.** Ein Prozesspfeil würde eine vorgeschriebene Lern- oder Bewältigungsfolge suggerieren. |
| `s3` Bipolar ist mehr als Hoch und Tief | Begriffsabsatz mit hervorgehobener Kernaussage. | **Beibehalten.** Keine einfache Stimmungssinuskurve als Definition. Individuelle Verläufe werden im folgenden Text erklärt. |
| `s4` Wie sich Episoden im Alltag zeigen | Klar getrennte Beschreibungen von Manie, Hypomanie, Depression, Psychose und stabilen Phasen. | **Beibehalten.** Merkmale sind keine Checkliste zur Eigendiagnose. Eine Tabelle wäre nur als redaktionelle Zusammenfassung der vorhandenen Aussagen sinnvoll, ohne Punktwerte und ohne fehlende Merkmale als Ausschlusskriterien. |
| `s5` Bipolar I und Bipolar II | Zwei parallel strukturierte Begriffserklärungen. | **Optional:** kompakter HTML-Vergleich derselben Informationen, falls Nutzertests häufige Verwechslungen zeigen. Keine Rangordnung «schwerer/leichter» durch Grösse, Farbe oder Balken. |
| `s6` Wenn Verläufe nicht sauber in Phasen passen | Unterüberschriften für gemischte, gereizte und wechselnde Erfahrungen. | **Beibehalten.** Gemischte Symptome nicht als schnelles Hin-und-her zwischen zwei Punkten zeichnen. Das vorhandene Phasenwerkzeug verwendet für gleichzeitige Symptome getrennte Linien. |
| `s7` Was das für Angehörige bedeutet | Kurzer Perspektivwechsel in Fliesstext. | **Beibehalten.** Der Bezug zur eigenen Situation entsteht über Fragen und Verweise auf Modul 2. Keine Schweregradskala. |
| `s8` Behandlung: Möglichkeiten und Schwierigkeiten | Behandlungsformen, Schwierigkeiten und Gesprächsanlässe nach Themen gliedern. | **Beibehalten.** Kein automatisch erzeugter Behandlungsbaum. Diagnose, Auswahl und Änderung einer Behandlung bleiben fachliche Aufgaben. |
| `s9` Was Sie jetzt tun können | Nummerierte, konkrete Schritte und passende Links. | **Beibehalten.** Die Nummerierung ordnet die Lektüre, sie ist keine zwingende medizinische Reihenfolge. Ein einzelner machbarer Schritt genügt als Einstieg. |
| `s10` Worauf es ankommt | Kernaussagen, Anschluss zu Modul 2 und passenden Werkzeugen. | **Beibehalten.** Keine zusätzliche Grafik, die Bekanntes wiederholt. |

## 4. Modul 2 — Die eigene Belastung verstehen

Route `/module/2`; Quelle `src/modul2.jsx`, Geometrie des Eisbergs in `src/eisberg.jsx`.

| Abschnitt | Aussage und passende Darstellung | Entscheidung, Grenze und nächster Schritt |
|---|---|---|
| `s1` Was Angehörige belasten kann | Belastungserfahrungen in Alltagssprache, als offene Auswahl. | **Beibehalten.** Keine Anzahl erfüllter Merkmale und keine Sammelskala. |
| `s2` Der Belastungs-Eisberg | Figur `m2-eisberg`: sichtbare und möglicherweise verborgene Erfahrungen an einer Wasserlinie. | **Beibehalten und prüfen.** HTML-Wörter umbrechen bei wenig Platz. Flächen, Wortgrössen und Positionen bilden weder Häufigkeit noch Schwere ab. Die vollständige Textfassung nennt alle Begriffe. Anschluss: interaktives Eisberg-Modell für eigene Auswahl. |
| `s3` Hypervigilanz — erhöhte Wachsamkeit verstehen | Figur `m2-hypervigilanz`: eine Person und sechs Alltagssignale; Verbindungen zeigen gleichzeitig gebundene Aufmerksamkeit. | **Beibehalten und prüfen.** Keine Kontrollanweisung. Tür, Anruf, Zeit, Medikation, Schlaf und Tonfall müssen auch auf kleinen Bildschirmen lesbar sein. Verbliebene SVG-Schrift wird im Audit mit effektiver Bildschirmgrösse protokolliert; bei zu kleiner Schrift HTML-Beschriftungen verwenden. |
| `s4` Beobachten, begleiten, loslassen — wo ist die Grenze? | Vergleich von vereinbarter Begleitung und belastender Kontrolle, mit Beispielen. | **Beibehalten.** Unterschiede mit Überschriften und Wörtern kennzeichnen; eine grün-rote Ampel würde die jeweils nötige Absprache verkürzen. |
| `s5` Wenn Sie Elternteil eines erwachsenen Kindes sind | Beziehungsbezogene Erläuterung und Fragen zu Verantwortung und Selbstbestimmung. | **Beibehalten.** Kein Lebensalter- oder Zuständigkeitsdiagramm, das rechtliche Befugnisse aus der Elternrolle ableitet. |
| `s6` Was Suizidangst mit Ihnen macht | Klar gegliederter Text zur eigenen Angst und zum Unterstützungsbedarf. | **Beibehalten.** Keine Risikoberechnung, keine Skala zum Ausschluss einer Gefahr. Für konkrete Gesprächs- und Schutzschritte gezielt auf das fachlich geprüfte Material verweisen. Dies ist der heutige Abschnitt `s6`, nicht die alte Planposition `s5`. |
| `s7` Was Sie jetzt tun können | Kurze Liste praktisch wählbarer Schritte. | **Beibehalten.** Eigene Belastung benennen, Absprachen und Unterstützung suchen; Auswahl bleibt bei der Person. |
| `s8` Worauf es ankommt | Verdichtung der Angehörigenperspektive mit weiterführenden Links. | **Beibehalten.** Eine neue Grafik würde die beiden bereits erklärten Metaphern wiederholen. |

## 5. Modul 3 — Wie Beziehungen unter Druck geraten

Route `/module/3`; Quelle `src/modul3.jsx`.

| Abschnitt | Aussage und passende Darstellung | Entscheidung, Grenze und nächster Schritt |
|---|---|---|
| `s1` Wenn Aufgaben die Beziehung bestimmen | Fiktives Beispiel und einordnender Text. | **Beibehalten.** Erfahrungen können sich wiedererkennen lassen, ohne dass ein typischer Verlauf behauptet wird. |
| `s2` Wenn Verantwortung die Beziehung verändert | Figur `m3-zwei-linien`: erkrankte und angehörige Person können unterschiedliche Erfahrungen machen. | **Überarbeitet.** Vier Bildphasen als nummerierte, umbrechende HTML-Liste; Wörter bleiben bei Vergrösserung zusammen. Durchgezogene und gestrichelte Linie mit sichtbarer Legende; Hinweis auf den bleibenden Versatz. Fiktives Bild, keine Messung, Prognose oder vorgeschriebene Phasenfolge. Diese Figur steht in `s2`, nicht in `s1`. |
| `s3` Welche Bereiche unter Druck geraten können | Vier HTML-Abschnitte: Vertrauen, Nähe, Leichtigkeit, Gegenseitigkeit. | **Beibehalten.** Keine Radarfläche oder Punktbewertung: Das würde vier unterschiedliche Lebensbereiche scheinbar vergleichbar machen. |
| `s4` Was Episoden in Beziehungen hinterlassen | Unterabschnitte und Beziehungsbeispiele, einschliesslich veränderter Nähe. | **Beibehalten.** Keine zwangsläufige Abfolge von Episode, Verletzung und Versöhnung. |
| `s5` Was selten ausgesprochen wird | Klar getrennte Themen und konkrete Schutzperspektive bei Gewalt. | **Beibehalten.** Gewalt nicht in einer symmetrischen Konfliktgrafik verharmlosen. Nach akuten Schutzanweisungen bleibt der geltende Zuständigkeitsverweis im Fliesstext. |
| `s6` Was Sie jetzt tun können | Praktische Schritte und Gesprächsfragen. | **Beibehalten.** Anschluss an den Kommunikations-Trainer; keine visuelle Pflicht zur Annäherung. |
| `s7` Worauf es ankommt | Zusammenfassung und Wahl des nächsten Inhalts. | **Beibehalten.** Beziehungsgestaltung ist eine persönliche Entscheidung, kein Kurvenendpunkt. |

## 6. Modul 4 — Wenn die Kraft nachlässt

Route `/module/4`; Quelle `src/modul4.jsx`.

| Abschnitt | Aussage und passende Darstellung | Entscheidung, Grenze und nächster Schritt |
|---|---|---|
| `s1` Da und doch nicht da — Trauer ohne klaren Abschied | Erfahrungsbezogener Text und fiktives Beispiel. | **Beibehalten.** Keine Stufenleiter der Trauer; verschiedene Gefühle können nebeneinander bestehen. |
| `s2` Wie sich Belastung über die Zeit verändern kann | Figur `m4-reservoir`: ein fiktiver Füllstand als Bild für eigene Kräfte. | **Beibehalten und besonders auf Interpretation prüfen.** Fünf beschreibende Wörter sind keine geprüften Schwellen. Textfassung und Bildunterschrift nennen diese Grenze. Beschriftungsgrösse im Browser messen. Wenn Personen die Bereiche als Test auslegen, die Stufengrenzen vereinfachen; keine individuellen Werte einzeichnen. |
| `s3` Was Sie körperlich, in Ihren Gefühlen und im Alltag bemerken | Drei klar betitelte Gruppen. | **Beibehalten.** Beobachtungen geben keine Ursache vor und ergeben zusammen keinen Belastungsscore. |
| `s4` Rücksicht, Rückzug und eigene Bedürfnisse | Erläuterung verschiedener Motive und Möglichkeiten. | **Beibehalten.** Gegensätze nicht als starres Entweder-oder zeichnen. |
| `s5` Was auf der Strecke bleibt | Benannte Lebensbereiche und offene Reflexionsfragen. | **Beibehalten.** Kein Tortendiagramm mit erfundenen Zeit- oder Lebensanteilen. |
| `s6` Wenn Kinder mitbetroffen sind | Alters- und situationsnahe Formulierungsbeispiele, Unterstützung und Betreuung als konkrete Themen. | **Beibehalten.** Keine Entwicklungskurve und kein Bild, das Kindern Verantwortung für die erkrankte Person zuweist. Gesprächsbeispiele auch ohne Farben zuordnen. |
| `s7` Eigene Lage und nächste Schritte | Fünf praktische Schritte, passend gegliederte Hilfswege. | **Beibehalten.** Für die nächste Handlung sind erreichbare Kontakte und eine Aufgabe hilfreicher als ein zusammenfassender Erschöpfungswert. |
| `s8` Worauf es ankommt | Zusammenfassung und Anschluss an Unterstützung. | **Beibehalten.** Das Reservoir dient dem Gespräch, nicht einer Freigabe «alles in Ordnung». |

## 7. Modul 5 — Loyalitätskonflikte

Route `/module/5`; Quelle `src/modul5.jsx`.

| Abschnitt | Aussage und passende Darstellung | Entscheidung, Grenze und nächster Schritt |
|---|---|---|
| `s1` Wenn Sie hin- und hergerissen sind | Mehrere ausdrücklich fiktive Stimmen. | **Beibehalten.** Unterschiedliche Gedanken nebeneinander, keine allgemeine innere Stimme aller Angehörigen. |
| `s2` Zwischen Verpflichtung und Selbstschutz | Figur `m5-loyalitaetsknoten`: zwei berechtigte Bedürfnisse treffen in einem Knoten zusammen. | **Überarbeitet.** Verpflichtung und Selbstschutz als HTML-Paar über der Grafik, bei wenig relativer Breite untereinander. Konfliktaussage darunter; zusätzlich gestrichelte Selbstschutzlinie, beide Muster in der Textfassung benannt. Keine richtige Seite, keine Empfehlung zum Bleiben oder Gehen. |
| `s3` Vier mögliche Aspekte der Belastung | Vier eigenständige Aspekte: Schuldgefühle, zusätzliche Verantwortung, Erschöpfung und Kritik. | **Beibehalten.** Kein geschlossener Pfeilkreislauf und keine Behauptung, Angehörige verursachten Rückfälle. Das Werkzeug «Wenn Belastung Gespräche verändert» erlaubt freie Auswahl. |
| `s4` Wenn wiederholt nach Bestätigung gefragt wird | Situationsbeschreibung und mögliche Gesprächsantwort. | **Beibehalten.** Eine Schleife würde einen Mechanismus behaupten, der für die konkrete Person nicht festgestellt ist. |
| `s5` Warum Grenzen setzen so schwer fällt | Vier erläuterte Hürden; ergänzende Beobachtungen zu wenig Raum, Ärger und körperlichen Beschwerden. | **Beibehalten.** Nicht als Eskalationsstufen ordnen. Körperliche Beschwerden nicht grafisch auf einen Loyalitätskonflikt zurückführen. |
| `s6` Wenn Vorurteile auch Sie treffen | Beispiele für Stigma und Möglichkeiten des Umgangs. | **Beibehalten.** Keine feste Kette von Stigma über Rückzug zu Erkrankung. |
| `s7` Loyalitätskonflikte in unterschiedlichen Beziehungen | Nach Beziehung getrennte Beispiele, einschliesslich Freundschaft. | **Beibehalten.** Kein Beziehungsranking; die Beispiele erweitern die Perspektive. |
| `s8` Bleiben, Abstand nehmen oder gehen | Drei mögliche Richtungen und Gegenüberstellung belastender Annahmen mit offeneren Sichtweisen. | **Beibehalten.** Kein Entscheidungsbaum, der anhand weniger Antworten ein Beziehungsergebnis auswählt. Konkrete Sicherheitsinformationen bleiben als Text erkennbar. |
| `s9` Eine grosse Entscheidung vorbereiten | Vier Fragen, danach praktische, rechtliche und finanzielle Gesichtspunkte. | **Beibehalten.** Die Fragen vorbereiten ein Gespräch, sie liefern keinen Entscheidungswert. Persönliche und fachliche Beratung als nächste Möglichkeiten. |
| `s10` Worauf es ankommt | Kernaussagen zu Grenzen und eigener Entscheidung. | **Beibehalten.** Kein grafischer Zielzustand «Knoten gelöst», der eine einfache Lösung verspricht. |

## 8. Modul 6 — Was Sie konkret tun können

Route `/module/6`; Quelle `src/modul6.jsx`. Die vorhandene Abfolge lautet **s1, s2, s3, s4, s5, s8, s6, s7, s9, s10**. Sie folgt der Lesereihenfolge; stabile vorhandene Links bleiben erhalten. Eine Umnummerierung nur aus optischen Gründen würde gespeicherte Verweise beschädigen.

| Abschnitt | Aussage und passende Darstellung | Entscheidung, Grenze und nächster Schritt |
|---|---|---|
| `s1` Was in belastenden Situationen zuerst hilft | Drei beschriftete Handlungsfelder: vorbereiten, Anspannung verringern, Unterstützung vereinbaren. | **Beibehalten.** Die Felder sind Orientierung, keine automatische Einteilung in Dringlichkeitsstufen. |
| `s2` Absprachen in ruhigen Phasen vorbereiten | Vier Fragen zur Krisenplanvorbereitung und Themen zu Schweigepflicht und Finanzen. | **Beibehalten.** Der vollständige Krisenplan ist das zentrale Formular. Keine zweite konkurrierende Vorlage. Finanzielle Vorkehrungen sind keine pauschale Verfügungsbefugnis über andere Personen. Unteranker `finanzen` erhalten. |
| `s3` Wenn Substanzkonsum eine Rolle spielt | Erklärender Text und Fragen für ein fachliches Gespräch. | **Beibehalten.** Keine Kurve, die aus Konsum eine Episode vorhersagt. |
| `s4` Kommunikation in der stabilen Phase | Gesprächsbeispiel in fünf klar beschrifteten Schritten mit jeweiliger Begründung. | **Beibehalten.** Die Reihenfolge unterstützt die Vorbereitung. Wörter sind Vorschläge, keine Garantie für eine bestimmte Reaktion. Anschluss: Kommunikations-Trainer. |
| `s5` Kontakt in belastenden Phasen | Kurze, konkrete Sprechweisen und Gegenbeispiele. | **Beibehalten.** Gegensätze über Überschrift und Wortlaut unterscheiden. Keine Rot-Grün-Wertung allein und keine Aufforderung, Gespräche trotz Gefahr fortzusetzen. |
| `s8` Grenzen, die tragen statt eskalieren | Beispiele, mit denen die eigene Grenze und ein möglicher nächster Schritt formuliert werden. | **Beibehalten.** Kein Bild verspricht, dass eine richtig formulierte Grenze Eskalation sicher verhindert. |
| `s6` Wenn Krankheitseinsicht fehlt oder Behandlung scheitert | Unterschiedliche Situationen getrennt erklären, Einflussmöglichkeiten und Grenzen benennen. | **Beibehalten.** Kein vereinfachter Zwangsmassnahmen-Entscheidungsbaum. Behandlung und rechtliche Voraussetzungen benötigen fachliche Einschätzung. |
| `s7` «Sie hat die Medikamente abgesetzt» — was Sie tun können | Konkrete Gesprächs- und Kontaktmöglichkeiten; Schutzinformationen separat lesbar. | **Beibehalten.** Keine Darstellung einer selbstständigen Dosierungs- oder Medikationsentscheidung. Nach akuten Handlungsanweisungen gilt der Standardverweis. |
| `s9` Wenn es zur Klinikeinweisung kommt | Vorher, während des Aufenthalts und Übergang nach Hause als zeitlich geordnete Themen. | **Beibehalten.** Hier unterstützt eine chronologische Gliederung die tatsächliche Aufgabe. Kein Versprechen bestimmter Befugnisse oder Abläufe. |
| `s10` Worauf es ankommt | Kurze Handlungsorientierung und Verbindung zur längerfristigen Perspektive. | **Beibehalten.** Nächster Schritt ist eine konkrete Absprache oder passende Unterstützung, kein automatisch erzeugtes Ergebnis. |

## 9. Modul 7 — Langfristige Tragfähigkeit

Route `/module/7`; Quelle `src/modul7.jsx`.

| Abschnitt | Aussage und passende Darstellung | Entscheidung, Grenze und nächster Schritt |
|---|---|---|
| `s1` Wie die lange Strecke tragfähiger werden kann | Realistische Einleitung ohne Erfolgsversprechen. | **Beibehalten.** Keine stetig ansteigende Genesungs- oder Lernkurve. |
| `s2` Nach einer belastenden Phase | Nachsorge, Gespräch nach einer Krise und fiktive Formulierungsbeispiele. | **Beibehalten.** Nachsorge ist eine konkrete Vereinbarung. Das Gespräch ist kein verpflichtender letzter Schritt einer Krisenkurve. |
| `s3` Selbstfürsorge über Zeit pflegen | Kurzfristige Erholung und längerfristige Entlastung im gegliederten Text unterscheiden. | **Beibehalten.** Kein Verhältnisdiagramm, das eine richtige Menge Selbstfürsorge vorgibt. |
| `s4` Was langfristig trägt | Figur `m7-stuetzen`: vier mögliche Ressourcen, nummeriert und in HTML erklärt. | **Beibehalten und prüfen.** Körper, Beziehungen, eigene Welt, fachlicher Halt sind keine Mindestzahl, Stabilitätsformel oder Rangfolge. Zeit, Geld, Betreuung und verfügbare Angebote werden berücksichtigt. Anschluss: scorefreier Säulen-Check. |
| `s5` Die eigene Welt zurückholen | Persönliche Interessen und soziale Kontakte mit konkreten Einstiegsideen. | **Beibehalten.** Eine Auswahl genügt; kein vollständig auszufüllendes Lebensrad. |
| `s6` Trialog und Zusammenarbeit | Drei Perspektiven im Text mit eigenen Aufgaben, Grenzen und Gesprächsfragen. | **Beibehalten.** Eine zusätzliche Grafik wäre nur dann hilfreich, wenn Gleichwertigkeit der Perspektiven und unterschiedliche Zuständigkeiten klar bleiben. Kein hierarchischer Stammbaum. |
| `s7` Was Zeit anders macht | Mögliche Erfahrungen und Beziehungsveränderungen offen beschreiben. | **Beibehalten.** Keine Jahresachse mit erwarteten Bewältigungsstufen. |
| `s8` Mögliche persönliche Veränderungen | Verschiedene mögliche Veränderungen und vier Anregungen. | **Beibehalten.** Wachstum ist keine Pflicht und keine Rechtfertigung von Leid. Ein späteres Wiederauftreten wird nicht als persönlicher Rückschritt kodiert. |
| `s9` Worauf es ankommt | Zusammenfassung, Ressourcen und passende Anschlussangebote. | **Beibehalten.** Schluss ohne grafisches Idealbild, das reale Einschränkungen ausblendet. |

## 10. Startseite und Übersichten

### Route `/` — Startseite

Quelle `src/home.jsx`, Navigator `src/triage-flow.jsx`.

| Abschnitt | Darstellung und Zweck | Umsetzung und Prüfung |
|---|---|---|
| Kopf / Titel | Klarer Titel, kurze Orientierung, redaktionelle Illustration. | Illustration dekorativ; die Hauptaussage steht vollständig im Text. |
| `triage` Den passenden Einstieg finden | Kurzer Navigator mit einzelnen Fragen und rückgängig machbarer Auswahl. | **Überarbeitet:** Beratung nach Wunsch erfragen; im Ergebnis ein visuell vorrangiger Einstieg, weitere Links als Alternativen. Keine Einstufung gesundheitlicher Dringlichkeit. Rückwärtsnavigation und Fokus nach Antwort prüfen. |
| Wählen Sie den Zugang, der gerade passt | Drei eigenständige Wege zu Modulen, Werkzeugen und Unterstützung. | Kein Ablaufdiagramm nötig. Die Person kann direkt wählen. |
| Fiktives Startseitenbeispiel / `quote-start-01` | Kurze erzählerische Identifikation, begleitende Illustration. | Als fiktiv erkennbar; die Bildszene trägt keine zusätzlichen Tatsachen. |
| Werkzeuge direkt ausprobieren | Drei Karten mit Zweck und Handlung. | Die ganze Karte ist ein klar benannter Einstieg. Keine Darstellung als wissenschaftlich validierter Test. |
| Auch ohne vorbereitete Fragen | Einladung zur eigenen Beratung, E-Mail als konkrete Handlung. | Der Fachstellenkontakt entspricht dem geltenden Profil. Keine behauptete akute Erreichbarkeit. |

### Route `/module` — Module

Quelle `src/module.jsx`.

| Abschnitt | Darstellung und Zweck | Umsetzung und Prüfung |
|---|---|---|
| Kopf | Sieben Module als selbst wählbarer Lesestoff erklären. | Die Liste vermittelt keine Pflicht, alle Module nacheinander zu absolvieren. |
| Sieben Moduleinträge | Nummer, Titel, Kurzbeschreibung, dekorative Illustration und Ziel. | Titel und Nummer stimmen mit der Route überein. Illustrationen ersetzen keine verständlichen Linktexte. |
| Unterstützung und Ressourcen | Eigenständiger Anschluss ausserhalb der nummerierten Module. | Nicht als «Modul 8» ausgeben; Darstellungsname und Route bleiben konsistent. |
| Welcher Einstieg passt zu Ihrer Frage? | Hinweis auf den Navigator als freiwillige Orientierung. | Direktzugang zu allen Modulen bleibt erreichbar. |

### Route `/werkzeuge` — Werkzeuge im Überblick

Quellen `src/werkzeuge.jsx`, `src/site-content.js`.

| Abschnitt | Darstellung und Zweck | Umsetzung und Prüfung |
|---|---|---|
| Kopf und Zwecknavigation | Vier verständliche Nutzungsziele als Textlinks. | Zielanker erhalten; Nutzerinnen und Nutzer müssen die interne Werkzeugkennung nicht kennen. |
| Lieber lesen als klicken | Sichtbarer Zugang zu den sieben Modulen. | Inhalt muss nicht ausschliesslich interaktiv erschlossen werden. |
| Eingaben und frühere Entwürfe | Konkreter Hinweis zur zeitlich begrenzten Speicherung und separate Löschaktion. | Aktuelle Eingaben sind nur im Arbeitsspeicher. Löschung alter Kopien ist keine Löschung exportierter Dateien. |
| `tools-verstehen` | Phasenverlauf, Eisberg und Belastungsverlauf. | Modelle erklären Zusammenhänge, sie klassifizieren keine Nutzerperson. |
| `tools-eigene-situation` | Eigene Belastung wahrnehmen, Säulen-Check und Erfahrungen bei belasteten Gesprächen. | Eigene Antworten bleiben von einer fachlichen Bewertung unterscheidbar. |
| `tools-vorbereiten` | Krisenplan und Kommunikations-Trainer. | Praktische Felder mit Kopieren/Drucken; keine Datenübermittlung durch Ausfüllen. |
| `tools-pause` | Freiwillige Atemübung. | Abbruch jederzeit; keine Wirksamkeitsgarantie oder Pflicht zur Animation. |

## 11. Die neun Werkzeuge und ihre Zustände

Quelle `src/werkzeuge-tools.jsx`; gemeinsame Dialoghülle `src/tool-overlay.jsx`. Für alle gilt: sichtbarer Titel, verständlicher Zweck, Schliessen mit Tastatur, logischer Fokus und Rückkehr zum auslösenden Element. Hinweise zu Eingaben und Exporten dürfen im Dialog nicht verschwinden.

| Werkzeug / Zustände | Geeignete Darstellung | Grenze, Textgleichwertigkeit und Prüfung |
|---|---|---|
| Eigene Belastung wahrnehmen (`selbsttest`): Einführung, fünf Fragen, eigene Antworten | Eine Frage pro Schritt; anschliessend eigene Antworten mit Reflexionsimpuls. | Keine Gesamtzahl oder diagnostische Zone. Fortschritt benennt beantwortete Fragen, keinen Gesundheitswert. Alle Antwortmöglichkeiten per Tastatur. |
| Bipolarer Phasenverlauf (`phasenverlauf`): vier auswählbare Ansichten | Fiktive Linien mit HTML-Legende, erläuterndem Text und benannten Registerkarten. Bei gemischten Symptomen zwei gleichzeitige Linien. | Keine Diagnose aus einer Kurvenform. Ober-/Unterrichtung und fehlender Zeitmassstab werden erklärt. Auswahl muss auch per Pfeiltasten, Home und End funktionieren. |
| Eisberg-Modell (`eisberg`): Einführung, Begriffe ansehen, markieren, Übersicht | HTML-Begriffe über und unter der Wasserlinie; bei wenig Platz als Gruppen. Ergebnis zeigt nur die selbst markierten Begriffe. | Keine Gewichtung nach Wortgrösse, keine unterstellte verborgene Ursache. Eine Auswahl kann geändert werden. |
| Krisenplan (`krisenplan`): Felder, Drucken, Löschen | Beschriftete Formfelder, gegliederte persönliche Absprachen und ein klarer Export. | Persönliche Angaben bleiben im aktuellen Werkzeug. Ein ausgefüllter Plan ist keine akute Risikobeurteilung. Zuständigkeiten und Ausweichkontakte werden vereinbart. |
| Kommunikations-Trainer (`kommunikation`): Anlass, Beobachtung, Wirkung, Bitte, gegebenenfalls Grenze, Entwurf | Schrittweise Eingabe und ein zusammenhängendes, bearbeitbares Gesprächsskript. | Vorschlag für die eigene Vorbereitung; keine Garantie für das Verhalten der anderen Person. Kopieren/Drucken erzeugen separate Kopien. |
| Säulen-Check (`saeulen`): Einführung, acht Fragen, Ergebnis, freiwilliger Schwerpunkt | **Überarbeitet:** vier HTML-Gruppen mit den acht Originalantworten; freiwillige eigene Wahl eines Bereichs. | Keine berechneten Balken, Punkte, stärkste oder schwächste Säule. Der Schwerpunkt wird nicht aus Antworten abgeleitet. Ergebnis ohne Auswahl und nach eigener Auswahl prüfen. |
| Wenn Belastung Gespräche verändert (`ee`): vier Aspekte, Erfahrung/Hilfe | **Überarbeitet:** frei anwählbare HTML-Schaltflächen, bei wenig Platz untereinander; zentrale HTML-Beschriftung statt SVG-Kleinschrift. | Kein gerichteter Kreislauf, keine Schuldzuweisung, keine Rückfallprognose. Markierter Aspekt und aktive Textansicht sind programmatisch erkennbar. |
| Belastungsverlauf (`belastungsverlauf`): ein Beispiel/mehrere Beispiele, drei auswählbare Erfahrungen | **Überarbeitet:** A durchgezogen, B gestrichelt, C gepunktet, gleichwertig sichtbar; HTML-Legende und Richtungshinweise. Die nummerierten Auswahltasten bleiben immer zugänglich; redundante Zahlen über der Kurve entfallen bei wenig relativer Breite, damit die Linien frei bleiben. | Fiktive verfügbare Kraft, kein Zeitmassstab, keine nachgewiesene Therapiewirkung. Die Krankheits-Hintergrundkurve entfällt. Modus und Erfahrung werden als Schaltflächenzustand mitgeteilt. |
| Atemübung (`atem`): Einführung, Atemfolge, Abbruch/Ende | Animation als freiwillige Orientierung mit denselben Handlungen im Text. | Keine notwendige Interpretation von Kreisgrösse oder Farbe. Reduzierte Bewegung respektieren, Abbruch fokussierbar, keine erzwungene Fortsetzung. |

## 12. Unterstützung, Material und Kontakt

Route `/unterstuetzung`; Quelle `src/unterstuetzung.jsx`.

| Abschnitt | Darstellung und Zweck | Umsetzung und Prüfung |
|---|---|---|
| Kopf | Drei direkte Wege zu Hilfe, Material und Kontakt. | Keine Krisenkarte und kein alter `/notfall`-Einstieg. |
| `hilfe` Wenn Sie zuerst Unterstützung brauchen | Angebotsformen als benannte Liste; Kontaktstellen als Zeilen mit Ziel und Kontaktweg. | Familienbehandlung, Angehörigen-Psychoedukation, eigene Beratung und Selbsthilfe nicht als gleichwertig belegte Behandlungen darstellen. Die fachliche Aktualisierung der Stellen ist Teil W1. Keine Landkarte nötig: Zuständigkeit und Anliegen entscheiden. |
| `material` Wenn Sie etwas Konkretes zum Mitnehmen brauchen | Sechs Handouts als Dokumente, Krisenplan als Werkzeug. | Unterschiedliche Aktionen ausdrücklich benennen. Ein öffnender Handout-Dialog ist kein bereits gespeicherter PDF-Download. |
| `kontakt` Wenn Sie direkt mit der Fachstelle sprechen möchten | Adresse und E-Mail-Handlung in lesbarem Text. | Kein bildförmig eingebrannter Kontakt. Erwartungen an Beratung und Zuständigkeit bleiben klar. |
| `fragen` Häufige Fragen | Je Frage eine Schaltfläche und ein zugehöriger aufklappbarer Text. | Zustand `aria-expanded`, versteckte Inhalte tatsächlich ausgeblendet, zusätzliche Links sinnvoll beschriftet. Für Antworten sind keine Icons allein nötig. |

### Handouts in der Materialsektion

| Kennung und Titel | Darstellungsentscheidung | Prüfziel |
|---|---|---|
| DL-01 Erste Orientierung als Angehörige | Kurze Überschriften, erste Schritte, Gesprächsfragen. | Auch gedruckt mit vollständigem Titel, Herkunft und geeignetem nächsten Schritt verständlich. |
| DL-04 Umgang mit Suizidgedanken | Direkte Gesprächsformulierungen und klar getrennte Schutzschritte. | Kein vereinfachter Risiko-Entscheidungsbaum; akute Anweisungen und Zuständigkeitsverweis fachlich nachprüfen. |
| DL-05 Umgang mit Psychose / Wahn | Beispiele hilfreicher und unhilfreicher Reaktionen mit eigener Sicherheit. | Kein Bild, das Wahrnehmungserlebnisse bestätigt oder eine eigenständige Diagnose nahelegt. |
| DL-06 Umgang mit Manie | Beobachtungen, Gespräch und gemeinsam vorzubereitende Schutzschritte. | Beispiele nicht als Checkliste mit Schwellenwert verwenden. |
| DL-07 Umgang mit Depression | Begleitmöglichkeiten und eigene Grenzen nach Themen. | Keine Aktivitätsleiter mit behauptetem Behandlungserfolg. |
| DL-08 Fragen für das Arztgespräch | Nach Themen geordnete Fragen zum Auswählen. | Keine Pflicht, alles abzuarbeiten; Platz und Lesereihenfolge bei Druck/PDF prüfen. |
| DL-09 Krisenplan | Verweist auf das vorhandene Werkzeug; kein siebtes Handout. | Eine Quelle für die Planvorlage verhindert widersprüchliche Fassungen. |

## 13. Schweigepflicht

Route `/schweigepflicht`; Quelle `src/schweigepflicht.jsx`. Bedingungen und Grenzen werden als Text erklärt. Ein automatischer «Darf ich Auskunft erhalten?»-Baum wäre für die rechtliche und individuelle Situation zu grob.

| Abschnitt | Darstellungsentscheidung | Prüfziel und nächster Schritt |
|---|---|---|
| Der Grundsatz | Kurzer Grundsatz und konkret unterschiedene Situationen. | Informationen geben, allgemeine Informationen erhalten und personenbezogene Auskunft nicht vermischen. |
| Wer kann einwilligen? | Voraussetzungen und individuelle Entscheidung erläutern. | Kein aus Alter, Verwandtschaft oder Diagnose abgeleitetes Ampelergebnis. |
| Was eine Entbindung ermöglicht | Umfang, Personen und Grenzen in lesbarer Liste. | Kein Symbol suggeriert eine unbegrenzte Vollmacht. |
| Wie Sie das Gespräch vorbereiten können | Praktische Gesprächsfragen und Unterlagen. | Ein konkreter nächster Gesprächsschritt statt abstraktem Rechtsdiagramm. |
| Wenn keine Entbindung vorliegt | Möglichkeiten und Grenzen getrennt erklären. | Informationen entgegennehmen ist nicht dasselbe wie Auskunft erteilen. |
| Eigene Beratung und nächste Schritte | Wege zur Beratung für die eigene Situation. | E-Mail-Kontakt sichtbar; Entbindung nicht als Voraussetzung für eigene Beratung darstellen. |
| Amtliche Informationen und Formular | Aussagekräftige externe Links mit Quellenbezeichnung. | Offiziellen Informationsstand in W1 prüfen; keine neue, früher ausdrücklich verworfene Sonderfreigabe erfinden. |

## 14. Impressum, Datenschutz und Barrierefreiheit

### Route `/impressum-datenschutz`

Quelle `src/impressum-datenschutz.jsx`. Zwei rechtliche Hauptabschnitte mit sichtbaren Unterüberschriften sind hier zweckmässiger als Illustrationen.

| Abschnitt | Darstellungsentscheidung | Prüfziel |
|---|---|---|
| Einstieg und Navigation | Links zu `#impressum` und `#datenschutz`. | Direkter Sprung und Fokus funktionieren auch nach alten Linkadressen. |
| Impressum: Trägerschaft | Benannter Rechtsträger als Text. | Keine Logo-Grafik als alleiniger Herkunftsnachweis. |
| Inhaltliche Verantwortung | Zuständigkeit und redaktioneller Status. | Entwurf nicht durch das heutige Prüfdatum zur Fachfreigabe erklären. |
| Kontakt | Lesbare E-Mail-Adresse und passende Aktion. | Zuständigkeitsgrenzen konsistent zur gesamten Website. |
| Haftungsausschluss | Kurzer, konkreter Text. | Nicht als klinische Sicherheitserklärung missverständlich. |
| Urheberrecht | Herkunft und Nutzungsbedingungen als Text. | Auch Abbildungen und fiktive Beispiele sachlich einordnen. |
| Datenschutz: Ansprechstelle | Konkreter Kontakt. | Wer eine Frage bearbeitet, muss verständlich bleiben. |
| Verbindungsdaten beim Aufruf | Hosting und technisch übertragene Angaben beschreiben. | Nicht behaupten, es gebe wegen fehlender Tracker keinerlei Datenverarbeitung. |
| Interaktive Werkzeuge | Arbeitsspeicher, Schliessen, Neuladen und Exporte erklären. | Eine Tabelle wäre optional; der konkrete Hinweis muss beim Werkzeug zusätzlich sichtbar sein. |
| Leseposition und Navigation | Technische Navigation von persönlichen Eingaben unterscheiden. | Speicherfreie Werkzeuge nicht mit tatsächlich verwendeter Browser-History verwechseln. |
| Suchmaschinen, Schriften/Bilder, externe Links | Je Funktion ein knapper Unterabschnitt. | Externe Links sind eine bewusste Navigation; keine unbemerkte Übertragung durch Diagrammbilder. |
| Was wir nicht tun | Tatsächlich nicht eingesetzte Verfahren benennen. | Aussagen mit dem aktuellen Code und Hosting abgleichen. |
| E-Mail-Kontakt | Nutzung und Grenzen des Kontaktwegs beschreiben. | Kein irreführendes Datenschutzschloss-Icon als Garantie. |
| Ihre Rechte | Praktische Kontaktmöglichkeit, gut gegliederter Text. | Verständliche Ausübung der Rechte; Rechtsprüfung W1 getrennt halten. |
| Änderungen | Aktualisierungsinformation. | Versionsdatum und fachliche Freigabe sind unterschiedliche Angaben. |

### Route `/barrierefreiheit`

Quelle `src/barrierefreiheit.jsx`.

| Abschnitt | Darstellungsentscheidung | Prüfziel |
|---|---|---|
| Stand der Barrierefreiheit | Transparente Statusaussage im Text. | Kein Vollkonformitätsabzeichen ohne entsprechende Prüfung. |
| Was umgesetzt ist | Nachprüfbare Funktionen als Liste. | Quellenprüfung, automatische Prüfung und echte Bedienprüfung unterscheiden. |
| Bekannte Einschränkungen | Konkrete Einschränkungen und offene Nachweise. | Fehlende reale Screenreader-Prüfung weiter ausdrücklich offen. |
| Rückmeldung und Kontakt | Verständliche E-Mail-Handlung mit hilfreichen Angaben zum Fehlerbericht. | Die Meldung selbst ist ohne zusätzliches Formularhindernis möglich. |
| Beratung und Unterstützung bei Zugangsproblemen | Alternative Beratung als konkrete Möglichkeit. | Beratung ersetzt keine Korrektur eines technischen Zugangsproblems. |

## 15. Navigation, Fehlerzustände und historische Adressen

| Zustand | Darstellung und Entscheidung | Nachweis |
|---|---|---|
| Unbekannte Route / 404 | Klarer Hinweis und ein eindeutiger Weg zur Startseite; kein dekoratives Suchlabyrinth. | `src/routes.js`, Fehleransicht und `netlify.toml`; HTTP-Status erst auf dem neuen Deployment prüfen. Eine Vite-Vorschau beweist keine Netlify-404-Regel. |
| Alte `/impressum`- und `/datenschutz`-Adresse | Weiterleitung zum passenden Abschnitt der zusammengeführten Seite. | Serverregel und clientseitiges Routing getrennt prüfen; Fragmentziele und Fokus erhalten. |
| Alter `/notfall`-Pfad | Historisch entfernte Seite; nicht als aktiver Menüpunkt oder Diagrammziel rekonstruieren. | Diese Planung führt den alten Pfad ausschliesslich als historischen Bezug. |
| Fehler beim Laden eines Werkzeugs | Benannter Fehler, erneut laden oder Dialog schliessen. | Keine diagnostische Interpretation; Dialogfokus und Rückkehr erhalten. |
| Fehlgeschlagenes Kopieren/Löschen | Konkreter Status, was funktioniert hat und was nicht. | Nicht pauschal «erledigt» melden; exportierte Kopien getrennt benennen. |

## 16. Technische und menschliche Abnahme dieses Plans

### Technische Nachweise

Das neue Skript `scripts/audit-figures.mjs` prüft den bereits gebauten Stand in einer eigenen Vite-Vorschau. Die sechs Modulfiguren und die Zustände der drei veränderten Werkzeuge werden bei 320, 360, 768 und 1440 CSS-Pixeln jeweils mit 100 und 200 % HTML-Schrift geprüft. Eine zweite Reihe emuliert Forced Colors bei 360 px. Je Zustand wird eine frische Seite geöffnet und erst der vollständige Zielzustand aufgebaut; danach vergrössert `resizeHtmlText` alle berechneten HTML-Schriften. Dadurch werden dynamische Ergebnisfelder berücksichtigt und Grössen nicht versehentlich mehrfach verdoppelt.

Das JSON hält Schriftgrade, horizontale Geometrie, sichtbare Textfassungen, effektive SVG-Schriftgrössen, Linienmuster, Moduszustände, Laufzeitfehler und Build-Fingerprints fest. Bildausschnitte bei 360/1440 und Forced Colors dienen der nachfolgenden Sichtprüfung. Die Modalausschnitte zeigen reale Scrollpositionen und verändern nicht die Dialoghöhe. Ein grünes Skriptergebnis belegt seine einzelnen Messungen, keine Verständlichkeit, vollständige Barrierefreiheit oder fachliche Qualität.

Die übrigen bestehenden Prüfungen bleiben zuständig für allgemeine Navigation, Fokusführung, 44-px-Ziele, Axe-Befunde, Druck, Speicherverhalten und Release-Nachweise. Nicht gemessene 404- und Weiterleitungsregeln auf Netlify werden nach dem passenden Deployment geprüft.

### Prüfung mit Angehörigen und Fachpersonen

Bei der anschliessenden Laienprüfung sind pro Darstellung drei kurze Aufgaben ausreichend präzise: «Was zeigt das Bild?», «Was kann man daraus nicht ablesen?» und «Welcher nächste Schritt wäre für Sie möglich?». Die Prüfung soll auch eine schmale Ansicht und vergrösserte Schrift einschliessen. Besonders zu beobachten sind:

- Wird beim Eisberg aus der unteren Fläche fälschlich ein Anteil oder Schweregrad abgeleitet?
- Wird Hypervigilanz als verständliche Erfahrung statt als Überwachungsauftrag gelesen?
- Werden die beiden Linien in Modul 3 als verschiedene Erfahrungen statt als vorgeschriebene Beziehungsentwicklung verstanden?
- Werden beim Reservoir und den vier Stützen versehentlich persönliche Messwerte, Schwellen oder eine garantierte Sicherheit angenommen?
- Bleiben beim Loyalitätsknoten beide Bedürfnisse legitim, ohne Handlungsdruck zum Bleiben oder Gehen?
- Wird im Belastungsverlauf die Möglichkeit unterschiedlicher Entwicklungen verstanden, ohne eine nachgewiesene Wirkung von Unterstützung aus den Kurven abzuleiten?
- Erkennt die Person im Säulen-Ergebnis ihre eigenen Antworten und ihre selbst gewählte Priorität, ohne eine verdeckte Bewertung zu vermuten?

Reale VoiceOver-/NVDA-Prüfungen betreffen zusätzlich Reihenfolge und Wiederholungen der Figurentexte, Fokuswechsel, Dialogschliessen, registerartige Ansichten und Statusmeldungen. Diese Ergebnisse werden mit Datum, Version, Prüfperson und konkreten Beobachtungen dokumentiert. Das dafür vorgesehene Release-Gate bleibt bis zum echten Nachweis offen.

## 17. Quellen und Geltungsbereich

Dieser Plan beruht auf dem Code der genannten Seiten, `src/module-guidance.jsx`, `src/werkzeuge-tools.jsx`, `src/tool-overlay.jsx`, `src/triage-flow.jsx`, `src/reflow.css`, `src/tool-reflow.css`, `src/puk-website.css`, `src/design-tokens.css`, `src/routes.js`, `netlify.toml`, `README.md`, `PRUEFBERICHT.md` und `_dev/PROFILWECHSEL-2026-10-2.md`. Medizinische, rechtliche und operative Fachquellen werden im parallelen Bericht `Fachpruefung.md` bewertet; sprachliche und inhaltliche Gesamtkohärenz in `Sprache-und-Kohaerenz.md`.

Eine gestalterische Entscheidung in diesem Dokument ist eine begründete Empfehlung oder Quellcodebeobachtung. Sie ist kein erfundener Studienbefund. Dieses Dokument erklärt auch keine gesperrte oder nicht erreichbare Vorschau zur erfolgreich geprüften Website.
