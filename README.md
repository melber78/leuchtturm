# Leuchtturm

Dateien des Leuchtturm-Portals (LRS-Förderung nach AFS).

Installation auf dem Webspace: im Leuchtturm `update.php` öffnen → „Nach Updates suchen“ → „Jetzt installieren“.
Sozialtraining-Stunden: `sozial-stunden.php` (Bibliothek, Editor, Jahresplan, Druck), fertige Stunden in `sozial-einheiten.js`, eigene Stunden in `material-daten/sozialtraining.json`.

Vertretungsstunden: `sozial-stunden.php?bereich=vertretung` (gleiche Seite, eigener Bereich mit Zufallsstunde und Filter „ohne Vorbereitung“), fertige Stunden in `vertretung-einheiten*.js` (weitere Dateien `vertretung-einheiten-N.js` werden automatisch geladen), eigene Stunden in `material-daten/vertretung.json`.
Vertretung: `vertretung-karte.php` (Start der Vertretung; `sozial-stunden.php?bereich=vertretung` leitet dorthin, `&liste=1` = alte Ansicht zum Bearbeiten eigener Stunden). Start-Check (Klasse, Zeit, Stimmung, Schwerpunkt) → Kl. 1/2: Schatzkarte, Kl. 3/4: Escape-Fall mit Fallakte und Zahlenschloss. Stationen in `vertretung-stationen.js`, bisherige und eigene Vertretungsstunden werden in `vertretung-umbau.js` automatisch zu Stationen umgebaut (dort auch die Fälle). Fortschritt nur im Browser (localStorage).
Lernangebot (Grundschule, 40 Min, Deutsch/Mathe/Lernen lernen): `sozial-stunden.php?bereich=lernangebot` (Stunden, Jahresplan GS1–GS4, Methoden & Planer, Tafel, Material), fertige Stunden in `lernangebot-einheiten*.js`, eigene Stunden in `material-daten/lernangebot.json`. Methodenpool + Stundenplaner: `lernangebot-methoden.js`, Tafel-Übungen: `lernangebot-tafel.js`, Material: `lernangebot-material.js`, Wörter/Bilder-Daten: `lernangebot-woerter.js`, Arbeitsblatt-Generator Deutsch/Mathe Kl. 1–4: `lernangebot-generator.php`.
Tafel-Präsentation und PowerPoint-Export: `sozial-praesentation.js` (PowerPoint über `pptxgen.bundle.js`, PptxGenJS, MIT-Lizenz). Filme zu den Stunden: `sozial-medien.js`. Arbeitsmaterial (Karten, Plakate, Urkunden): `sozial-material.js`.

Gast-Zugänge für Kolleginnen: `zugaenge.php` (anlegen, Code/Link, sperren, löschen), Anmeldung für Gäste: `gast.php`. Jeder Bereich ist einzeln freigebbar (Grundschule, Tafelbilder, LRS-Förderung). Gäste speichern in `material-daten/gaeste/<id>/`, Uploads in `material-dateien/gaeste/<id>/` – getrennt von den eigenen Daten (`lt_daten()`, `lt_dateienOrdner()` in `gast-zugang-pruefen.php`).

Daten (`material-daten/`, `material-dateien/`) und `auth.php` liegen nur auf dem Server und werden nie überschrieben.

Bilder in `bilder.js`: Microsoft Fluent Emoji (MIT-Lizenz, Hinweis in der Datei).

Stundenplan für LRS-Kinder und Fördergruppen: `stundenplan.php` (Namen statt Fächer, nur im Browser, es wird nichts gespeichert; Druck im Querformat ohne Fußzeile).

Mein Tag (eigener Stundenplan + Tagespläne): `tagesplan.php` (Tag, Woche, Mein Stundenplan; Druck), gespeichert über `tagesplan-speichern.php` in `material-daten/tagesplan.json`. Sozialtraining/Lernangebot mit Klasse holen die Stunde automatisch aus dem jeweiligen Jahresplan, andere Stunden (auch Vertretung) werden pro Tag eingefügt.

Rechtschreibung anwenden statt nur wissen: im LRS-Generator unter Symptomtraining (Serie `anwenden`, `RSA_*`/`rsaB_*` in `lrs.php`) und in der Stundenplanung (Symptom „rsa“). Satzvorrat mit Signalstellen in `RSA_SAETZE` – Schreibweise `{richtig|falsch|Werkzeug|Beweis}`.

Lernbasis (Lern-App für Henry, Klasse 5 Gymnasium Sachsen-Anhalt): `lernbasis/` – eigene installierbare Web-App (PWA) mit eigenem 4-stelligen Code, ohne Leuchtturm-Login. Lernen, Üben, Merken (Karteikarten), Trainieren, Tests simulieren, eigene Themen, Eltern-Bereich. Lernstand + Code in `material-daten/lernbasis/` (Code vergessen: `code.php` dort löschen). Belohnungssystem (Münzen, Shop, Abzeichen, echte Belohnungen im Eltern-Bereich), Theoriefragen in `theory`-Teil der index.html (1/3 Theorie), tägliche Push-Erinnerung über `api.php?a=cron&key=…` (Cronjob alle 15 Min., Adresse steht im Eltern-Bereich).

Handy-Widget (Android): `widget.php` liefert die Stunden der nächsten zwei Wochen als JSON (nur mit dem Widget-Code aus `material-daten/widget.json`, erzeugt unter Mein Tag → Mein Stundenplan → Handy-Widget). Die App liegt in `android-widget/`, wird per GitHub Actions gebaut (Branch `widget-app`) und über `widget-app.php` heruntergeladen.

Schrift der LRS-Arbeitsblätter: Grundschrift „Playwrite DE Grund“ (SIL Open Font License, liegt in `schriften/`), umschaltbar auf Druckschrift (Andika) oben im Material-Generator – gemerkt pro Gerät.
Buchstabenkurs für LRS-Kinder: `lrs-buchstabenkurs.js` (in der Stundenplanung unter Symptomtraining), Schreibwege der Buchstaben in `buchstaben-wege.js` (gleiche Daten wie das Tafelbild Buchstabenkurs). Gelernte Buchstaben = „Bekannte Buchstaben“ im Förderplan der Kinder-Akte.

Informatik Kl. 7 (Vertretung, Doppelstunde 2 × 40 Min, ohne Geräte): `tafel-informatik.php` – eigene Tafel-Präsentation (Passwörter, Echt oder Fake?, Binärcode, Geheimbotschaft, Roboter, Quiz), Kachel unter Tafelbilder → Höhere Klassen → Informatik, Gast-Freigabe „informatik“.

Informatik (eigene Rubrik auf der Startseite, wird erweitert): `informatik.php` – Übersicht mit Unterrichtsplänen, Link/QR und Download; weitere Module im Array `$MODULE`. Code-Werkstatt (HTML & CSS, Kl. 6–9): eine einzelne HTML-Datei (siehe Werkstatt-Code unten), läuft auch offline auf den Schülerlaptops. Crashkurs (8 Missionen, Doppelstunde) und vollständiger Kurs (13 Lektionen), Checklisten prüfen den Code automatisch, Fortschritt nur im Browser (localStorage). Gast-Freigabe „code-werkstatt“.
Klassen-Galerie der Code-Werkstatt: Galerien anlegen/schließen/löschen in `informatik.php` (Abschnitt Klassen-Galerien), Schüler veröffentlichen mit Galerie-Code über `informatik/galerie-api.php` (ohne Login, CORS – funktioniert auch aus der Offline-Datei, die `informatik/download.php` mit eingetragener Adresse ausliefert). Anzeige: `informatik/galerie.php?c=CODE` (Tafel), einzelne Seiten über `informatik/seite.php` – abgeschottet per CSP-Sandbox, Skripte laufen nicht. Daten in `material-daten/code-galerie/`, nur Vornamen/Kürzel. Funktionen in `informatik/galerie-lib.php`.
Handouts der Code-Werkstatt (je 1 A4-Seite, drucken): `informatik-handouts.php`. Werkstatt „Öffnen“ lädt eine gespeicherte Seite wieder (Stil-Block → CSS, Rest → HTML).
Werkstatt-Code: Schüler öffnen die Werkstatt über `informatik/werkstatt.php` nur mit dem aktuellen Code (angemeldete Lehrkräfte ohne Code). Code ändern unter Informatik → „Neuer Code“, gespeichert in `material-daten/code-galerie/werkstatt-code.json`. Die Werkstatt selbst steckt in `informatik/werkstatt-vorlage.php` (direkt nicht abrufbar); `informatik/code-werkstatt.html` leitet nur noch weiter. Download für die Laptops (`download.php`) nur angemeldet.
Kurzlinks: `w/` → Werkstatt (`…/w?CODE` meldet direkt mit dem Werkstatt-Code an, so steckt der Code im QR), `g/` → Galerie (`…/g`, dann Code eingeben; `…/g?GALERIECODE` direkt, z. B. im QR), `s/` → einzelne Schülerseite (`…/s?galerie-seite`).

Wimmelbild Weihnachtsmarkt (Kl. 1–4): `tafel-wimmelbild.js` – selbst gezeichnete SVG-Szene (1920 × 1080), Kachel unter Tafelbilder → Deutsch & Lesen, Gast-/Tafel-Freigabe „wimmelbild“. Keine Marken: jedes Element mit `data-obj` ist antippbar. Wort zu jedem Ding in `W` (Artikel, Silben, Mehrzahl, Wortteile), Anzahlen im Bild in `Z`, feste Aufgaben in `A` (obj = Ding), Suchaufträge in `SUCH`; daraus werden zusätzlich Aufgaben automatisch erzeugt (`deutschAuto`, `matheAuto`). Eigene Fragen an Dinge nur im Browser (localStorage `tb_wimmel`).

Hoffest-Planer (Lernwerkstatt, Hoffest 23.06.2027): `hoffest/` – Tafelbild zur gemeinsamen Planung (Fahrplan nach Monaten zum Abhaken, Aufgaben nach Bereichen, Klassen-Projekte, Essen & Einkauf, Deko, Tiere & Aussteller, Wer macht was?). Kachel unter Schulprojekte. Lehrkraft = im Leuchtturm angemeldet oder Gast mit Freigabe „hoffest“ (darf Termine/Texte ändern und löschen). Schüler kommen mit dem Hoffest-Code hinein (Kurzlink `h/`, `…/h?CODE` direkt, Code + QR + „Neuer Code“ im Planer unter Schüler-Zugang) und dürfen abhaken, Namen eintragen und Neues hinzufügen. Daten für alle Geräte gemeinsam in `material-daten/hoffest/hoffest.json` (tägliche Sicherung daneben), Code in `code.json`. Startdaten (Klassen, Aufgaben, Deko-Liste) stehen in `startDaten()` in `hoffest/index.php` und werden nur beim allerersten Öffnen angelegt.
