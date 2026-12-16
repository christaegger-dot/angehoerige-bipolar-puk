# Datenschutzentscheidung · Website Bipolar & Angehörige

6. Oktober 2026 · Technische Produktentscheidung im ausdrücklichen Auftrag der Projektverantwortlichen.

## Entscheidung

Die derzeitige Anwendung wird für ihren **technischen Datenumgang** akzeptiert: keine Browser-Persistenz neuer Werkzeugeingaben, keine Wiederherstellung alter Entwürfe, keine Übermittlung der Eingaben durch die Website und kein Tracking. Die vorhandene freiwillige Altbestandslöschung bleibt erhalten.

Diese Entscheidung stammt aus einer KI-gestützten technischen Prüfung und der ausdrücklich delegierten Produktentscheidung. Sie ist keine unterschriebene institutionelle Rechtsfreigabe der PUK, keine Gesamtfreigabe für Hostingverträge und keine abschliessende rechtliche Beurteilung internationaler Datenbearbeitung. Der Produktionsrelease bleibt bis zum erforderlichen realen Screenreader-Nachweis blockiert.

## Was mit „Datenschutzfreigabe“ gemeint war

Das Websiteprofil verlangt eine Datenschutzprüfung, bevor sensible Eingaben im Browser gespeichert werden. Die aktuelle Anwendung bietet eine solche Speicherung gerade nicht mehr an. Ihr einziger Zugriff auf alte Browserentwürfe ist das Entfernen bekannter Schlüssel nach ausdrücklicher Bestätigung.

Der mitgelieferte automatische Prüfer unterscheidet dies nicht: Schon ein Wort wie localStorage in einem Kommentar oder Test löst den Speicher-Gate aus. Der rote Bericht war daher kein Beleg für ein neues Speicherleck. Er verlangte einen geprüften und akzeptierten Datenumgang, der bisher nur als vorbereitete Bestandsaufnahme dokumentiert war.

Nach der konkreten Prüfung und dem ausdrücklichen Nutzerauftrag erhält website-data-policy.json den Status approved mit einer eng begrenzten technicalAcceptance. Reviewer, Entscheidungsgrundlage, Grenzen und Bindung an den geprüften App-/Buildstand werden explizit erfasst. Eine institutionelle Freigabe und die Gesamtproduktionsfreigabe werden weiterhin nicht behauptet.

## Geprüfter Datenfluss und verbindliche Regeln

| Bereich | Tatsächliches Verhalten / Entscheidung |
|---|---|
| Krisenplan und Kommunikations-Trainer | Aktuelle Angaben nur im flüchtigen Komponenten-Zustand; keine Speicherung und keine Wiederherstellung nach Schliessen oder Neuladen. |
| Übrige Werkzeuge | Auswahl und Ergebnisse nur im geöffneten Werkzeug; keine neue Browser-Persistenz. |
| Historische Entwürfe | Die Schlüssel puk-krisenplan-v1 und puk-kommunikation-v1 können aus älteren Versionen vorhanden sein. Der Anwendungscode liest ihre Inhalte nicht. |
| Löschung | Nach Bestätigung versucht die Anwendung beide Kopien des betroffenen Schlüssels zu entfernen. Abbrechen erhält sie; Fehler werden als unvollständige Löschung gemeldet. Andere Schlüssel bleiben erhalten. |
| Weitere Tabs / ältere Fassungen | Sitzungs-Kopien anderer Tabs und noch offene ältere Website-Versionen sind gesondert zu bereinigen bzw. zu schliessen. Darauf weist die Website hin. |
| Netzwerk | Werkzeugeingaben werden weder an die PUK noch an den Hostingdienst oder einen anderen Anwendungsserver gesendet. Quellen-/Kontaktlinks öffnen erst nach Auswahl. |
| Tracking und Laufzeitressourcen | Keine anwendungseigenen Analytics, Tracking-Cookies oder externen Laufzeit-CDNs. Fonts und Assets sind lokal. |
| Exporte | Kopieren und Drucken erfolgen nur durch Nutzeraktion. Zwischenablage, Dateien, Ausdrucke und OS-Verläufe sind zusätzliche Kopien; die Website kann sie nicht durch „Entwurf löschen“ entfernen. Die sichtbaren Hinweise benennen dies. |
| Verbindungsdaten | Beim Seitenaufruf verarbeitet der Hostingdienst technische Verbindungsdaten. Diese werden in der Datenschutzerklärung gesondert erklärt und nicht mit Eingaben zusammengeführt. |

Die Anwendung darf ohne neue Prüfung keine Persistenz, Analytics, Formularübermittlung oder neue externe Laufzeitverbindungen ergänzen. Änderungen am geprüften Stand machen die technische Acceptance und die Screenreader-Nachweise im Release-Prüfer ungültig, bis sie erneut abgeglichen sind.

## Nachweisgrundlage

- Quellprüfung von src/storage.js, src/werkzeuge-tools.jsx, src/werkzeuge.jsx, src/unterstuetzung.jsx und src/datenschutz.jsx.
- Bestehende sinnvolle Regressionstests: src/test/storage.test.js und src/test/werkzeuge-page.test.jsx; sie prüfen auch Abbruch, blockierten Speicherzugriff, unabhängige Löschversuche und Erhalt anderer Schlüssel.
- Browserprüfung des gebauten Stands mit synthetischen Angaben: tatsächliche Speicheroperationen, GET-Ressourcen ohne Übermittlung von Eingaben, Schliessen/Wiederöffnen, native Zwischenablage, verweigerte Kopie und bestätigte Löschung.
- Reproduzierbarer projektinterner Werkzeugaudit: npm run audit:tools. Er dokumentiert seine Grenzen; kein echter VoiceOver-/NVDA-Test und kein Nachweis eines physischen Druckverlaufs.
- Unabhängiger Abgleich des Originalprofils und des unveränderten kanonischen Regex: Speicherpflicht und Lösch-/Testfälle unterscheiden sich. Die Originalregeln und ihre SHA256 bleiben unverändert.
- Maschinenlesbarer Standbezug: technicalAcceptance.releaseFingerprint in public/website-data-policy.json. Er umfasst App-Quellen und den ausgelieferten Build; die beiden Nachweisdateien sind ausgenommen, damit ihr Eintragen keine Selbstinvalidierung erzeugt.

Die Prüfprotokolle werden lokal unter /workspace/cloud-setup/p1-2026-10-06 und in CI unter qa/output aufbewahrt. Sie enthalten ausschliesslich synthetische Testwerte. Dieser Bericht enthält keine privaten Werkzeugeingaben.

### Erneuter Abgleich nach den P2-Korrekturen

Die P2-Fassung vom 6. Oktober ergänzt die browserseitige Druckausgabe von Seiten und Kommunikationsentwürfen sowie eine kompakte, unausgefüllte Notfallkarte. Das sind nutzergesteuerte lokale Exporte, keine Übermittlung und keine neue Browser-Persistenz. Kommunikations-Eingaben bleiben React-Text; auch längere Werte werden ohne HTML-Interpretation gedruckt. Die sichtbaren Hinweise und die Datenpolicy benennen PDF-Dateien, Ausdrucke, Druckwarteschlangen und Geräteprotokolle als zusätzliche Kopien, die „Entwurf löschen“ nicht entfernt.

Der erneute Quellabgleich und die Browserprüfung des neu gebauten Stands bestätigen den bisherigen begrenzten Datenumgang. Speicher- und Netzwerkproben verwenden ausschliesslich synthetische Werte; der Druckaudit prüft vollständige Textausgabe und die Trennung vom Hintergrund der Website. Die technische Acceptance wird deshalb erneut an den aktuellen App-/Build-Fingerprint gebunden. Die noch nicht ausgeführten menschlichen Screenreader-Läufe erhalten denselben neuen Prüfstand, bleiben aber ausdrücklich offen.

P2-Prüfprotokolle: /workspace/cloud-setup/p2-2026-10-06 sowie der reproduzierbare projektinterne `npm run audit:print`. Keine Aussage über physische Drucker, Druckserver, Zwischenablage-Synchronisierung oder reale Hilfsmittel wird daraus abgeleitet.

### Abgleich nach der Schweigepflicht-Projektentscheidung

Die anschliessende Änderung vom 6. Oktober betrifft im Anwendungscode ausschliesslich den Orientierungshinweis auf der Schweigepflichtseite. Der Quellvergleich mit dem gemergten P2-Stand bestätigt, dass Datenfluss, Speicherung, Löschung und Exporte unverändert sind. Die bestehende begrenzte technische Entscheidung wird deshalb an den neu erzeugten App-/Build-Fingerprint gebunden; damit wird keine neue Browserprüfung behauptet. Auch die vorbereiteten Screenreader-Läufe erhalten den neuen Prüfstand und bleiben nicht ausgeführt. Die aufgehobene externe Schweigepflichtfreigabe ist keine Änderung des technischen Datenschutzumfangs und keine institutionelle Zustimmung.

### Erneuter Abgleich nach den P3-Korrekturen

Die P3-Fassung ergänzt mobile Navigation und die Korrektur eigener Antworten im Startassistenten. Diese Auswahlen bleiben ausschliesslich im Komponenten-Zustand. Unterstützung lädt den bestehenden Krisenplan erst bei Auswahl; die ausgegliederte Eisberg-Grafik und der neue Build-Pfad verändern keine Eingabeverarbeitung. An Speicher-, Lösch- oder Übermittlungslogik wurde nichts ergänzt. Der Quellvergleich, die 225 Werkzeugchecks und die erneuten Browserprüfungen bestätigen weiterhin den begrenzten technischen Datenumgang; die 72 PDF-Prüfungen bestätigen die Ausgabe, keine Kontrolle externer Kopien.

Die technische Acceptance wird an diesen neuen App-/Build-Fingerprint gebunden. Die vorbereiteten menschlichen Screenreader-Läufe erhalten denselben Prüfstand und bleiben ausdrücklich nicht ausgeführt. Der separate amtliche Quellen-/Formularabgleich ist keine institutionelle Datenschutz- oder Rechtsfreigabe.

### Abgleich nach den ergänzenden Navigations- und Darstellungsfixes

Die ergänzende Fassung vom 6. Oktober stellt nach interner Zurück-/Vorwärtsnavigation die Leseposition wieder her. Dafür enthält `history.state.__pukNavigation` eine lokale Verlaufseintragskennung und zwei numerische Pixelpositionen. Werkzeug-Eingaben, Antworten im Startassistenten, Namen oder Kontaktdaten werden dort nicht abgelegt. Weitere bestehende History-State-Felder werden erhalten. Die Zuordnung der Positionen im laufenden Dokument liegt in einer flüchtigen Map; der Browser kann den eigenen Tab-Verlauf bei Sitzungswiederherstellung erhalten. Datenschutzerklärung und maschinenlesbare Datenpolicy benennen diesen Umfang getrennt von den weiterhin ungespeicherten Werkzeug-Entwürfen.

Die Korrekturen an Inhaltsverzeichnissen, aktiver Seitensemantik, Diagrammbeschriftungen und Dialog-Feldsichtbarkeit ergänzen weder Übermittlung noch Werkzeug-Persistenz. Die technische Entscheidung bezieht sich nach Quellabgleich und den ergänzenden Browserprüfungen auf diesen neuen Datenumfang. Die Acceptance und die vorbereiteten menschlichen Screenreader-Läufe werden an den neuen App-/Build-Fingerprint gebunden; die menschlichen Läufe bleiben nicht ausgeführt.

### Abgleich nach Abhängigkeitsaktualisierung und Brotkrumen-Auszeichnung (26. November 2026)

Die Fassung vom 26. November aktualisiert Entwicklungs- und Build-Abhängigkeiten (unter anderem Vite 8.4.0, Vitest 4.1.12) und zeichnet auf den sieben Moduldetailseiten und der Schweigepflichtseite den letzten Brotkrumen mit `aria-current="page"` samt Unterstreichung aus. Der Quellvergleich mit dem gemergten Stand `d661008` zeigt im Anwendungscode ausschliesslich dieses Attribut und eine CSS-Regel. An Eingabeverarbeitung, Speicher-, Lösch-, Export- oder Übermittlungslogik wurde nichts geändert; die Laufzeitabhängigkeiten `react` und `react-dom` sind unverändert.

Am neu gebauten Stand bestanden die 225 Werkzeugchecks einschliesslich der Speicher- und Netzwerkproben mit synthetischen Werten, die 697 Website-Browserchecks, die 72 PDF-Prüfungen und der kanonische PUK-Audit im Entwurfsmodus. Die begrenzte technische Acceptance wird deshalb im ausdrücklichen Auftrag der Projektverantwortlichen an den neuen App-/Build-Fingerprint gebunden. Die vorbereiteten menschlichen Screenreader-Läufe erhalten denselben Prüfstand und bleiben ausdrücklich nicht ausgeführt.

### Abgleich nach der Brotkrumen-Navigation (26. November 2026, zweiter Durchgang)

Die Nachkorrektur vom selben Tag macht den Brotkrumen der sieben Moduldetailseiten und der Schweigepflichtseite zu einer benannten Navigation (`<nav aria-label="Brotkrumen">`); der letzte Eintrag ist ein Link auf die aktuelle Seite mit `aria-current="page"`. Der Quellvergleich mit dem gemergten Stand `7f64e5d` zeigt im Anwendungscode ausschliesslich diese Auszeichnung und einen CSS-Kommentar. Der neue Link ruft die bestehende interne Navigation auf dieselbe Seite auf; nach `_dev/NAVIGATION-UND-DARSTELLUNG-2026-10-06.md` entsteht dabei kein neuer Verlaufseintrag. Eingabeverarbeitung, Speicher-, Lösch-, Export- und Übermittlungslogik sind unverändert.

Am neu gebauten Stand bestanden erneut die 225 Werkzeugchecks, die 697 Website-Browserchecks, die 72 PDF-Prüfungen und der kanonische PUK-Audit im Entwurfsmodus. Die begrenzte technische Acceptance wird deshalb im Auftrag der Projektverantwortlichen an den neuen App-/Build-Fingerprint gebunden; die vorbereiteten Screenreader-Läufe erhalten denselben Prüfstand und bleiben nicht ausgeführt. Das Prüfdatum der Acceptance (`technicalAcceptance.reviewedAt`) ist der 26. November 2026. Das Datum der Datenpolicy selbst (`reviewedAt` auf oberster Ebene) bleibt der 7. Oktober 2026, weil Inventar und Datenschutzerklärung («Stand: Oktober 2026») seither nicht geändert wurden.

### Abgleich nach der Listenstruktur des Brotkrumens (26. November 2026, dritter Durchgang)

Die dritte Anpassung vom selben Tag zeichnet den Brotkrumen der sieben Moduldetailseiten, der Schweigepflichtseite und der Notfallseite als geordnete Liste aus (`<nav aria-label="Brotkrumen"><ol><li>…`). Die Schrägstriche stehen nicht mehr als Text im Markup, sondern werden per CSS mit leerem Alternativtext erzeugt; Brotkrumen-Links sind bei Hover und Tastaturfokus unterstrichen. Der Quellvergleich mit dem gemergten Stand `eab3968` zeigt im Anwendungscode ausschliesslich diese Auszeichnung und die zugehörigen CSS-Regeln. Eingabeverarbeitung, Speicher-, Lösch-, Export- und Übermittlungslogik sind unverändert; auf der Notfallseite sind Rufnummern und `tel:`-Links unberührt.

Am neu gebauten Stand bestanden erneut die 225 Werkzeugchecks, die 697 Website-Browserchecks, die 72 PDF-Prüfungen und der kanonische PUK-Audit im Entwurfsmodus. Die begrenzte technische Acceptance wird im ausdrücklichen Auftrag der Projektverantwortlichen an den neuen App-/Build-Fingerprint gebunden; die vorbereiteten Screenreader-Läufe erhalten denselben Prüfstand und bleiben nicht ausgeführt.

### Abgleich nach Korrektur der Notfallseite und zweier Hilfe-Links (26. November 2026, vierter Durchgang)

Die vierte Anpassung vom selben Tag setzt auf der Notfallseite die Kästen «Erster Schritt», «Vermeiden» und «Wenn akut» in Lesegrösse und trennt lange Wörter in den Rufnummern-Kacheln nach Silben (`hyphens: auto`). Auf der Seite «Unterstützung» verweisen die Einträge EQUILIBRIUM und Selbsthilfe Zürich neu auf `https://www.depressionen.ch/` und `https://www.selbsthilfezuerich.ch/`; die Projektverantwortliche hat beide Adressen am 26. November 2026 bestätigt. Der Quellvergleich mit dem gemergten Stand `2787eb3` zeigt im Anwendungscode ausschliesslich diese CSS-Regeln und die zwei Linkadressen samt angezeigtem Domainnamen. Beide Links öffnen wie bisher erst nach einem Klick in einem neuen Tab mit `rel="noopener noreferrer"`; die Website selbst lädt weiterhin nichts von Dritten. Eingabeverarbeitung, Speicher-, Lösch-, Export- und Übermittlungslogik sind unverändert, ebenso Rufnummern und `tel:`-Links.

Am neu gebauten Stand bestanden erneut die 225 Werkzeugchecks, die nun 698 Website-Browserchecks (einschliesslich der Prüfung auf externe Laufzeitanfragen), die 72 PDF-Prüfungen und der kanonische PUK-Audit im Entwurfsmodus. Die begrenzte technische Acceptance wird im ausdrücklichen Auftrag der Projektverantwortlichen an den neuen App-/Build-Fingerprint gebunden; die vorbereiteten Screenreader-Läufe erhalten denselben Prüfstand und bleiben nicht ausgeführt.

### Abgleich nach den übrigen Korrekturen der Seitenprüfung (26. November 2026, fünfter Durchgang)

Die fünfte Anpassung vom selben Tag setzt die übrigen Befunde der Seitenprüfung um (Übersicht in `_dev/NAVIGATION-UND-DARSTELLUNG-2026-10-06.md`). Datenschutzrelevant geprüft wurden:

- **Seite für unbekannte Adressen** (`src/not-found.jsx`): zeigt nur vier interne Links. Die unbekannte Adresse bleibt in der Adresszeile und wird nicht gespeichert oder übermittelt.
- **Abschnittsmarkierung im Inhaltsverzeichnis** (`src/toc-current.js`): liest die Scrollposition im geöffneten Dokument und setzt `aria-current` und eine CSS-Klasse. Kein Speicher, keine Übermittlung.
- **Telefonnummern in Modul 1 und 2** sind `tel:`-Links auf die bereits genannte Nummer der Fachstelle; ein Anruf entsteht erst durch Antippen.
- **Kopf der HTML-Datei:** Zwei lokale Schriftdateien werden vorgeladen. Die Open-Graph-Angaben enthalten Adressen der eigenen Website als Text; der Browser ruft sie beim Seitenaufruf nicht ab. `public/social-preview.png` ist ein statisches Abbild des Kopfs der Startseite ohne personenbezogene Inhalte.
- **Übrige Änderungen** sind CSS-Regeln, eine umgestellte Linkgruppe auf der Startseite und der Wortlaut «Frage 1 von höchstens 4».

Eingabeverarbeitung, Speicher-, Lösch-, Export- und Übermittlungslogik sind unverändert; die Hinweise zu Speicherung und Löschung stehen unverändert vor den Werkzeugen und in den Dialogen. Am neu gebauten Stand bestanden die 225 Werkzeugchecks, die nun 700 Website-Browserchecks einschliesslich der Prüfung auf externe Laufzeitanfragen, die 72 PDF-Prüfungen und der kanonische PUK-Audit im Entwurfsmodus. Die begrenzte technische Acceptance wird wie in den vorangehenden Durchgängen an den neuen App-/Build-Fingerprint gebunden; die vorbereiteten Screenreader-Läufe erhalten denselben Prüfstand und bleiben nicht ausgeführt.

### Abgleich nach dem Wechsel auf das Fachstellen-Profil 2026.10.2 (26. November 2026, sechster Durchgang)

Die sechste Anpassung vom selben Tag setzt die erste Etappe des Profilwechsels um (Entscheide der Fachstelle und alle geänderten Wortlaute in `_dev/PROFILWECHSEL-2026-10-2.md`). Die Fachstelle hat der neuen Bindung am 26. November 2026 zugestimmt. Datenschutzrelevant geprüft wurden:

- **Absenderzeile im Kopf jeder Seite** (`SenderLine` in `src/shared.jsx`): Text und ein `mailto:`-Link auf die bereits genannte Adresse der Fachstelle. Eine E-Mail entsteht erst, wenn jemand sie im eigenen Mailprogramm schreibt und sendet; die Website überträgt dabei nichts. Der Abschnitt «Kontaktaufnahme per E-Mail» der Datenschutzseite beschreibt diesen Weg unverändert.
- **E-Mail-Adresse statt Telefonnummer** in Modul 1 und 2, im Selbsttest, im Krisenplan, im Handout «Erste Orientierung», auf der Startseite und in der Liste «Hilfe»: dieselbe Adresse, derselbe `mailto:`-Link. Sämtliche `tel:`-Links sind entfallen.
- **Entfernt:** die Seite «SOS Krise», die Krisenleiste, die Notfallkarte fürs Portemonnaie samt ihrer Druckkarte und die Quelle «PUK Zürich: Notfallkontakte». Dabei entfällt kein Speicher- oder Löschmechanismus; die Notfallkarte war eine unausgefüllte Druckvorlage ohne Eingabe im Browser. Der Eintrag `support-handout-print` der Datenpolicy gilt für die verbleibenden sechs Handouts unverändert.
- **Zuständigkeitsverweis, Hinweis und Verweis im Text** (`src/site-config.js`): statischer Text ohne Link.
- **Seite «Nicht gefunden»:** statt vier interner Links noch einer.
- **Übrige Änderungen** sind CSS (Textfarbe, Radius der Buttons, Absenderzeile, Fusszeile, Telefon-Kopf, entfernte Regeln der Krisenteile) und das neu erzeugte Vorschaubild `public/social-preview.png`, das jetzt die Absenderzeile mit der E-Mail-Adresse der Fachstelle zeigt und keine personenbezogenen Inhalte enthält.

Eingabeverarbeitung, Speicher-, Lösch-, Export- und Übermittlungslogik sind unverändert; die Hinweise zu Speicherung und Löschung stehen unverändert vor den Werkzeugen und in den Dialogen. Am neu gebauten Stand bestanden die 225 Werkzeugchecks, die nun 716 Website-Browserchecks einschliesslich der Prüfung auf externe Laufzeitanfragen, die 71 PDF-Prüfungen und der kanonische PUK-Audit im Entwurfsmodus. Die begrenzte technische Acceptance wird wie in den vorangehenden Durchgängen an den neuen Fingerprint gebunden (`sourceSha256` `9d3788c156534080d06a6913e22d7227f583864305e1bbb5d11176063df7cbf1`, `buildSha256` `a8b04fe4e6268089721041a0ec003845e4e1e328ae64d9474bfbefce633b0020`, `sha256` `ffda27a067f851727178ecb2632a84b658104900fdab24631c6caa0873021bee`).

Die Screenreader-Vorlage `website-screenreader-test.json` ist neu erzeugt, weil sich ihr Umfang geändert hat: 15 statt 16 Routen, 6 statt 7 Handouts, und das Szenario `crisis-contact-links` ist durch `sender-line-and-responsibility-referral` ersetzt. Die bisherige Vorlage enthielt keine Ergebnisse; alle Einträge stehen weiter auf `pending`.

### Abgleich nach der Umstellung der Schriftgrade (26. November 2026, siebter Durchgang)

Die siebte Anpassung vom selben Tag setzt die zweite Etappe des Profilwechsels um (Schriftgrade aus der Skala des Profils; Einzelheiten in `_dev/PROFILWECHSEL-2026-10-2.md`, Abschnitt «Etappe 2»). Die Fachstelle hat der neuen Bindung am 26. November 2026 zugestimmt. Datenschutzrelevant geprüft wurden:

- **Zwei Weblinks** in der Liste «Hilfe»: Pro Mente Sana (`https://promentesana.ch/`) und Opferhilfe Zürich (`https://www.zh.ch/de/sicherheit-justiz/opferhilfe.html`), beide von der Fachstelle bestätigt, beide mit `target="_blank"` und `rel="noopener noreferrer"`. Die Website ruft diese Adressen nicht selbst ab; eine Verbindung entsteht erst, wenn jemand dem Link folgt. Die Datenschutzseite hat keinen eigenen Abschnitt zu Links auf andere Websites; das Profil sieht einen solchen Satz vor (offen, siehe `_dev/PROFILWECHSEL-2026-10-2.md`).
- **Schriftgrade:** nur CSS (Tokens in `src/design-tokens.css`, 311 umgestellte Angaben, entfernte Notregeln) und vier Inline-Angaben im JSX. Keine neue Schriftdatei, keine externe Quelle.

Eingabeverarbeitung, Speicher-, Lösch-, Export- und Übermittlungslogik sind unverändert; die Hinweise zu Speicherung und Löschung stehen unverändert vor den Werkzeugen und in den Dialogen. Am neu gebauten Stand bestanden die 225 Werkzeugchecks, die 716 Website-Browserchecks einschliesslich der Prüfung auf externe Laufzeitanfragen, die 71 PDF-Prüfungen und der kanonische PUK-Audit im Entwurfsmodus. Die begrenzte technische Acceptance wird wie in den vorangehenden Durchgängen an den neuen Fingerprint gebunden (`sourceSha256` `b4f088557883710c0856ab2a1918d57b1dd80a06f913e5145cdfcf75e8fe7cd9`, `buildSha256` `163f302ed2eee134a002c6c3d755f01d1c4d3a2b4c7663c6e456ee5bb2f5a1c4`, `sha256` `b28e26e3a59b79c374a132ac554f2b5024343ff263bd26e15ece1c3995443bc2`).

### Abgleich nach den kleinen Profilregeln (26. November 2026, achter Durchgang)

Die achte Anpassung vom selben Tag setzt die dritte Etappe des Profilwechsels um (Einzelheiten in `_dev/PROFILWECHSEL-2026-10-2.md`, Abschnitt «Etappe 3»). Die Fachstelle hat der neuen Bindung am 26. November 2026 zugestimmt. Datenschutzrelevant geprüft wurden:

- **Icons:** Die Komponente `src/icon.jsx` zeichnet eingebettete SVG-Pfade; der Haken der Listen ist eine Maske aus einer `data:`-Adresse im CSS. Es wird nichts nachgeladen; die Content-Security-Policy erlaubt `data:` für Bilder bereits. Die Lizenzdatei `public/assets/puk/icons/LICENSE.txt` ist statischer Text.
- **Kopf, Fokus, Blauwerte, Skip-Link, Logo-Link:** nur CSS und Beschriftungen. Die bisher per Skript gemessene Kopfhöhe (`--nav-height`) entfällt; sie wurde nur als Stilwert gesetzt.
- **Vorschaubild:** `public/social-preview.png` neu erzeugt (neues Blau, Pfeil-Icon); weiterhin ohne personenbezogene Inhalte.

Eingabeverarbeitung, Speicher-, Lösch-, Export- und Übermittlungslogik sind unverändert; die Hinweise zu Speicherung und Löschung stehen unverändert vor den Werkzeugen und in den Dialogen. Am neu gebauten Stand bestanden die 225 Werkzeugchecks, die nun 764 Website-Browserchecks einschliesslich der Prüfung auf externe Laufzeitanfragen, die 71 PDF-Prüfungen und der kanonische PUK-Audit im Entwurfsmodus. Die begrenzte technische Acceptance wird wie in den vorangehenden Durchgängen an den neuen Fingerprint gebunden (`sourceSha256` `97fea24d0441e762eca12d1ae8047baf130e615866bfb9927eb818f48708c2f5`, `buildSha256` `4f90932fc73d1f2ab7c67ccce7e3bd8f74f645557f4306287d64893f07e09dad`, `sha256` `f7088a0e5e7e93d80d9653ca650daa38a669bf702cd4557e2a01975566055b1c`).

### Abgleich nach der Umstellung der Abstände (26. November 2026, neunter Durchgang)

Die neunte Anpassung vom selben Tag setzt die vierte Etappe des Profilwechsels um (Einzelheiten in `_dev/PROFILWECHSEL-2026-10-2.md`, Abschnitt «Etappe 4»). Die Fachstelle hat der neuen Bindung am 26. November 2026 zugestimmt. Datenschutzrelevant geprüft wurden:

- **Abstände:** nur Werte in den Stylesheets und in Inline-Angaben (`style`) des JSX; keine neuen Dateien, Schriften, Bilder oder Adressen.
- **Entfernt:** die überdeckte Initialen-Regel samt Klasse in sieben Modulen und zwei ungenutzte Alias-Tokens.
- **Vorschaubild:** `public/social-preview.png` neu erzeugt; es ist pixelgleich mit dem bisherigen Bild und bleibt unverändert.

Eingabeverarbeitung, Speicher-, Lösch-, Export- und Übermittlungslogik sind unverändert; die Hinweise zu Speicherung und Löschung stehen unverändert vor den Werkzeugen und in den Dialogen. Am neu gebauten Stand bestanden die 225 Werkzeugchecks, die 764 Website-Browserchecks einschliesslich der Prüfung auf externe Laufzeitanfragen, die 71 PDF-Prüfungen und der kanonische PUK-Audit im Entwurfsmodus. Die begrenzte technische Acceptance wird wie in den vorangehenden Durchgängen an den neuen Fingerprint gebunden (`sourceSha256` `6fc40e1f96fead9bddaa02991c3461a3cbc6e1e034a87353cb94a0947593e558`, `buildSha256` `44a494f56289648539dce047520895525d78d7f402907832f4a3888c98f5ca66`, `sha256` `2d02bb0de43bcf50bdeffb24cbc4a3ec4435b8657d3025adeda08f1f31fcab2c`).

### Abgleich nach den Strukturregeln (26. November 2026, zehnter Durchgang)

Die zehnte Anpassung vom selben Tag setzt die fünfte Etappe des Profilwechsels um (Einzelheiten in `_dev/PROFILWECHSEL-2026-10-2.md`, Abschnitt «Etappe 5»). Die Fachstelle hat der neuen Bindung am 26. November 2026 zugestimmt. Datenschutzrelevant geprüft wurden:

- **Datenschutzerklärung:** Sie steht jetzt als Abschnitt «Datenschutz» auf der Seite «Impressum und Datenschutz» (`src/impressum-datenschutz.jsx`, Adresse `/impressum-datenschutz#datenschutz`); `src/datenschutz.jsx` entfällt. Der bisherige Wortlaut ist unverändert übernommen, ergänzt um den Punkt der Profilvorlage «Links auf andere Websites: Wenn Sie einem Link auf eine andere Website folgen, gelten dort deren Regeln zum Datenschutz.» Damit ist der offene Punkt aus dem siebten Durchgang erledigt. Die frühere Adresse `/datenschutz` führt per 301 bzw. in der App zum Abschnitt.
- **Content-Security-Policy:** `style-src 'self'` ohne `'unsafe-inline'`; die Website setzt keine `style`-Attribute mehr. Ein Lauf mit dieser CSP über alle Seiten, Werkzeuge und Handouts ergab keinen Verstoss.
- **404-Seite:** `404.html` ist eine Kopie der App; sie lädt dieselben Dateien vom selben Server.
- **Redaktionsstatus:** nur ein Wert in `src/site-config.js` und eine Anzeige in der Fusszeile.

Eingabeverarbeitung, Speicher-, Lösch-, Export- und Übermittlungslogik sind unverändert; die Hinweise zu Speicherung und Löschung stehen unverändert vor den Werkzeugen und in den Dialogen. Am neu gebauten Stand bestanden die 225 Werkzeugchecks, die nun 782 Website-Browserchecks einschliesslich der Prüfung auf externe Laufzeitanfragen und der CSP-Prüfung, die 71 PDF-Prüfungen und der kanonische PUK-Audit im Entwurfsmodus. Die begrenzte technische Acceptance wird wie in den vorangehenden Durchgängen an den neuen Fingerprint gebunden (`sourceSha256` `88e64cfc7f0c9fb119e3cb03d209e0c8d704ab3f274aa101ea432655aa9c3ab2`, `buildSha256` `5adc470f6ad7f8b8e053a70b05bb0cb627f1cb52342f9051b6946edebe7d7ecd`, `sha256` `5a4dde959550d92127791b1bc1486cb34b13e8c2937f2358218907419b70c27e`).

### Erneuter technischer Abgleich nach Lesbarkeits- und Ressourcenanpassungen (16. Dezember 2026)

Auftrag der Projektverantwortlichen: «einverstanden, leg los» zur vorgeschlagenen Umsetzung und unabhängigen Nachprüfung. Der aktuelle begrenzte Abgleich folgt dem hier dokumentierten Verfahren; er behauptet keine neue institutionelle Zustimmung.

Gegen `b3eeecd474731c27dd74605ea1c95bdce52aa127` bleiben Speicher-, Lösch-, Export- und Übermittlungswege unverändert. Der Säulen-Check hält jetzt gewählte Antworttexte statt numerischer Bewertungen im vorhandenen flüchtigen Komponenten-Zustand. Die neuen HTML-Beschriftungen und Schriftgrössen führen keine Speicherung, Wiederherstellung, Übermittlung oder Exportfunktion ein. `src/storage.js`, Werkzeugseite, Navigationsverlauf, Datenschutzerklärung, Hostingkonfiguration, Abhängigkeiten und Release-Validator sind bytegleich zur Basis.

Die unabhängige Sitzung `gate_fix` hat Quellen und aktuelle Belege geprüft, ohne Anwendungscode oder Freigaben zu ändern. Tatsächlich ausgeführt wurden 340 Funktionstests in 36 Dateien, 225 Werkzeugchecks einschliesslich zwölf Datenschutzfällen und 71 Druckprüfungen. Der Websiteaudit enthält acht bestandene Prüfungen auf externe Laufzeitanfragen und vier bestandene Speicherfälle. Er hatte insgesamt einen Kontrastbefund und wird nicht als 782 von 782 fehlerfrei ausgegeben. Der Werkzeugaudit selbst überwacht keine Netzwerkanfragen; eine vollständige Payload-Aufzeichnung aller Eingaben wurde nicht durchgeführt.

Nach dem Werkzeugaudit wurde ausschliesslich die Reservoir-Textfarbe von `--accent` auf `--accent-on-sand` geändert. Diese Korrektur wurde in acht Ansichten gezielt nachgeprüft. Der abschliessende Quellvergleich bestätigt unveränderte Speicher-, Lösch-, Export- und Übermittlungswege; ein erneuter vollständiger Datenschutz-Browserlauf am abschliessenden Farbstand wird nicht behauptet. Der unabhängig geprüfte `src`-Diff hat SHA-256 `422de732895b8fa5e442c24cc14387ce1824dff5eed2dfbf0b5d224f1e7a181e`.

Die bestehende technische Acceptance wird an den endgültigen Quellen-/Buildstand gebunden: `sourceSha256` `abf0d5569d3c635ac3bf3aefe24e9cb7bcec04f8085dcfe212abcf83c78ec197`, `buildSha256` `010a3bf5909b7e53ccde059a84906f6e385ca1ce5137d6492090cf910917c1f3`, `sha256` `dadee5bcdabbcce2e1cd4518b8e1fe10d7c7eb227a98b0cc7d959e03fdcb2133`. Nur technisches Prüfdatum und technische Bindung werden erneuert. Das Inventardatum vom 07.10.2026, der Entscheidumfang und sämtliche Ausschlüsse bleiben bestehen. `editorial.approvedOn` und echte Screenreader-Ergebnisse bleiben unverändert offen. Dokumentierter Nachweis: `audit-results/2026-12-16-lesbarkeit-und-ressourcen/`.

### Ergänzender Abgleich nach Sicherheitsupdates der Entwicklungswerkzeuge (16. Dezember 2026)

Der erste GitHub-Prüflauf des neuen Stands meldete bekannte Schwachstellen in drei transitiven Entwicklungspaketen. Vier Einträge in `package-lock.json` wurden innerhalb bestehender Versionsbereiche aktualisiert: `cross-spawn` 7.1.2, `minimatch` 11.0.13 sowie `semver` 6.3.2 und 7.8.6. Manifest, Anwendungscode, Paketbestand und Produktionsabhängigkeiten bleiben unverändert. Der unabhängige Review bestätigt je Eintrag ausschliesslich geänderte Version, Registry-Adresse und Integrität; alle vier Einträge bleiben Entwicklungsabhängigkeiten.

Nachprüfungen: npm-Audit ohne Schwachstellen aller Stufen, Lint bestanden, 340 Tests mit Coverage bestanden und Build erfolgreich. Vor und nach der reinen Lockfileänderung sind alle 41 Builddateien bytegleich. Es entsteht kein neuer Speicher-, Lösch-, Export-, Übermittlungs- oder Laufzeitumfang. Die bisherige begrenzte technische Datenflussprüfung gilt für den unveränderten Anwendungsbuild weiter; kein erneuter Browser- oder Hilfsmittellauf wird durch die Versionsbindung behauptet.

Das Lockfile gehört zu den kanonischen Build-Eingaben. Die technische Acceptance wird deshalb bei unverändertem Prüfdatum an den neuen Quellhash gebunden: `sourceSha256` `0307e5c3f508b01543dbedc40d5c25691dc5e45459631a3420afd6fe6b610d4f`, unveränderter `buildSha256` `010a3bf5909b7e53ccde059a84906f6e385ca1ce5137d6492090cf910917c1f3`, Gesamt-`sha256` `9c8e0f2c5aa9e1dea60e9dc51e66d395c7f84cf1fba4f0408934fae55e337c88`. Geprüfter Lockfile-SHA-256: `de587874785e9030a410f364ea5331457b69614e58faa60765364f17498e1630`. Umfang, Inventardatum und Ausschlüsse bleiben unverändert; fachliche und reale Screenreader-Freigaben bleiben offen.

## Grenzen und weiterhin erforderliche Zuständigkeiten

Nicht Gegenstand dieser technischen Acceptance sind institutionelle PUK-Verträge oder Genehmigungen, Hosting-/Auftragsbearbeitungsverträge, die rechtliche Bewertung internationaler Verbindungsdatenbearbeitung, E-Mail-Aufbewahrung und extern erzeugte Kopien. Der bestehende Hinweis auf Netlify und die öffentliche Datenschutzerklärung bleiben erhalten.

Ein grüner technischer Gate bedeutet deshalb nicht „juristisch umfassend freigegeben“. Die reale Screenreaderprüfung und der kanonische Produktionsaudit bleiben eigenständige, verbindliche Releasebedingungen.
