/* ============================================================
   Leuchtturm – Neue Lernangebote Klasse 1/2
   Eigenständige Themenbibliothek. Klasse 1 wird intern als Stufe 12,
   Klasse 2 als Stufe 34 geführt, damit die bestehende Druck- und
   Präsentationslogik für die Grundschule genutzt werden kann.
   ============================================================ */

window.SOZIAL_KATEGORIEN = [
    "Deutsch", "Mathematik", "Lernen lernen", "Fächerübergreifend"
];
window.SOZIAL_RITUALE_STANDARD = "";
window.SOZIAL_VORLAGEN = window.SOZIAL_VORLAGEN || [];
window.SOZIAL_EINHEIT = window.SOZIAL_EINHEIT || function (o) {
    o.dauer = o.dauer || 40;
    if (!o.verlauf) {
        const namen = stufe => (o.uebungen || []).filter(u => u.fuer === "alle" || u.fuer === stufe).map(u => u.titel).join(", ");
        o.verlauf = [
            { zeit: "0–5", phase: "Ankommen", k12: "Begrüßung, Lernziel zeigen", k34: "Begrüßung, Lernziel zeigen" },
            { zeit: "5–10", phase: "Einstieg", k12: (o.lerntext12 && o.lerntext12.titel ? o.lerntext12.titel + " – " : "") + "gemeinsam entdecken", k34: (o.lerntext34 && o.lerntext34.titel ? o.lerntext34.titel + " – " : "") + "gemeinsam entdecken" },
            { zeit: "10–17", phase: "Erklären & üben", k12: namen("12"), k34: namen("34") },
            { zeit: "17–32", phase: "Arbeitsphase", k12: "Arbeitsblatt Klasse 1: " + (o.ab12 && o.ab12.titel || ""), k34: "Arbeitsblatt Klasse 2: " + (o.ab34 && o.ab34.titel || "") },
            { zeit: "32–37", phase: "Zusatz", k12: "Freiwillige Knobel- oder Gestaltungsaufgabe", k34: "Freiwillige Knobel- oder Gestaltungsaufgabe" },
            { zeit: "37–40", phase: "Abschluss", k12: "Lernziel sichern: Das kann ich jetzt", k34: "Lernziel sichern: Das kann ich jetzt" }
        ];
    }
    return o;
};
window.SOZIAL_VERLAUF_STANDARD = [
    { zeit: "0–5", phase: "Ankommen", k12: "Kurzer Lernstart und Ziel zeigen", k34: "Kurzer Lernstart und Ziel zeigen" },
    { zeit: "5–10", phase: "Gemeinsamer Einstieg", k12: "Thema mit Bild, Frage oder kurzem Spiel entdecken", k34: "Thema mit Bild, Frage oder kurzem Spiel entdecken" },
    { zeit: "10–17", phase: "Erklären & gemeinsam üben", k12: "Vormachen, laut denken, ein Beispiel gemeinsam lösen", k34: "Vormachen, laut denken, ein Beispiel gemeinsam lösen" },
    { zeit: "17–32", phase: "Arbeitsphase", k12: "Arbeitsblatt Klasse 1", k34: "Arbeitsblatt Klasse 2" },
    { zeit: "32–37", phase: "Zusatz / Austausch", k12: "Freiwillige Knobel- oder Gestaltungsaufgabe", k34: "Freiwillige Knobel- oder Gestaltungsaufgabe" },
    { zeit: "37–40", phase: "Abschluss", k12: "Lernziel kurz sichern: Das kann ich jetzt", k34: "Lernziel kurz sichern: Das kann ich jetzt" }
];

window.SOZIAL_VORLAGEN.push(

SOZIAL_EINHEIT({
    id: "ln12-deutsch-silben",
    titel: "Silben-Detektive: Wörter zerlegen",
    kategorie: "Deutsch",
    ziel12: "Kurze Wörter deutlich sprechen, Silben schwingen und Silben zählen",
    ziel34: "Zwei- bis viersilbige Wörter zerlegen und Silben sicher verbinden",
    material: "Tafel und passende Arbeitsblätter für Klasse 1 und 2",
    warmup12: "Namen klatschen: Wie oft klatscht dein Name?",
    warmup34: "Silben-Blitz: Wer findet ein Wort mit drei Silben?",
    tafel: [{ werkzeug: "silben", titel: "Silben hören und zählen", fuer: "12", einstellung: {} }, { werkzeug: "blitzlesen", titel: "Wörter in Silben lesen", fuer: "34", einstellung: { art: "woerter12" } }],
    lerntext12: { titel: "Jeder Schwung ist eine Silbe", text: "Wir sprechen das Wort langsam. Bei jeder Silbe schwingen wir mit dem Arm: So-ne. Zwei Schwünge – zwei Silben." },
    lerntext34: { titel: "Lange Wörter werden kleine Stücke", text: "Wir zerlegen lange Wörter in Silben. Zum Beispiel: Re-gen-bo-gen. Die Silben helfen uns beim Lesen und Schreiben." },
    uebungen: [
        { titel: "Hören und schwingen", fuer: "12", dauer: "6 Min", kern: ["12"], text: "Sprich jedes Wort langsam und schwinge die Silben mit dem Arm. Zeige anschließend die Anzahl mit den Fingern.", folie: "Sprich langsam. Schwinge jede Silbe mit. Wie viele Schwünge hörst du?", fragen12: [["Wie viele Silben hat Sonne?", ["2", "1", "3"]], ["Wie viele Silben hat Maus?", ["1", "2", "3"]], ["Wie viele Silben hat Banane?", ["3", "2", "1"]], ["Wie viele Silben hat Auto?", ["2", "1", "3"]]], emoji: "👋", warum: "Silben helfen beim Lesen und Schreiben." },
        { titel: "Silben zusammensetzen", fuer: "34", dauer: "7 Min", kern: ["34"], text: "Lies die Silben nacheinander. Verbinde sie im Kopf zu einem Wort und tippe das passende Ergebnis an.", folie: "Lies die Silben langsam. Welches Wort entsteht?", fragen34: [["Son – ne", ["Sonne", "Sonneblume", "Sofa"]], ["Re – gen – bo – gen", ["Regenbogen", "Regenschirm", "Regenjacke"]], ["Ta – schen – lam – pe", ["Taschenlampe", "Taschenuhr", "Tannenbaum"]], ["Feu – er – wehr", ["Feuerwehr", "Feuerzeug", "Feuerwerk"]]], emoji: "🧩", warum: "Silben machen lange Wörter leichter." }
    ],
    ab12: { titel: "Meine Silben", aufgaben: [
        { typ: "zuordnen", text: "Verbinde das Bild mit der passenden Silbenzahl.", links: ["[bild:maus]", "[bild:sonne]", "[bild:banane]", "[bild:auto]"], rechts: ["3", "1", "2", "2"] },
        { typ: "malen", text: "Male ein Tier mit einer Silbe und ein Tier mit zwei Silben.", bild: "" }
    ]},
    ab34: { titel: "Silben knacken", aufgaben: [
        { typ: "luecken", text: "Setze die fehlende Silbe ein.", nummern: true, saetze: ["Son – ___", "Re – gen – ___ – gen", "Ta – schen – lam – ___", "Feu – er – ___"] },
        { typ: "schreiben", text: "Schreibe drei Wörter auf und zeichne die Silbenbögen darunter.", zeilen: 3 }
    ]}
}),

SOZIAL_EINHEIT({
    id: "ln12-deutsch-saetze",
    titel: "Satz-Baumeister: Wörter werden Sätze",
    kategorie: "Deutsch",
    ziel12: "Wörter zu einem einfachen Satz ordnen und den Satzanfang erkennen",
    ziel34: "Sätze sinnvoll bilden, Satzanfang großschreiben und Satzzeichen setzen",
    material: "Tafel und Arbeitsblätter",
    warmup12: "Wort-Blitz: Aus drei gesprochenen Wörtern einen Satz machen",
    warmup34: "Satzzeichen zeigen: Aussage, Frage oder Ausruf?",
    tafel: [{ werkzeug: "blitzlesen", titel: "Wörter lesen und ordnen", fuer: "12", einstellung: { art: "woerter12" } }],
    lerntext12: { titel: "Wörter gehören zusammen", text: "Ein Satz erzählt etwas. Die Wörter stehen in einer passenden Reihenfolge. Am Anfang steht ein großes Wort. Am Ende steht ein Punkt." },
    lerntext34: { titel: "Ein Satz braucht Ordnung", text: "Ein Satz beginnt groß. Die Wörter stehen in einer sinnvollen Reihenfolge. Am Ende steht ein Punkt, ein Fragezeichen oder ein Ausrufezeichen." },
    uebungen: [
        { titel: "Wer macht was?", fuer: "12", dauer: "7 Min", kern: ["12"], text: "Lies die Wörter und bilde gemeinsam einen Satz. Sprich den Satz laut.", folie: "Ordne die Wörter. Sprich den fertigen Satz.", fragen12: [["Welche Wörter passen zusammen?", ["Der Hund bellt.", "Hund der bellt", "bellt der Hund"]], ["Was ist ein Satzanfang?", ["Das erste Wort", "Das letzte Wort", "Ein Komma"]], ["Was steht am Satzende?", ["Ein Punkt", "Ein Großbuchstabe", "Ein Leerzeichen"]]], emoji: "🧱", warum: "Wörter in der richtigen Reihenfolge ergeben Sinn." },
        { titel: "Satzzeichen-Check", fuer: "34", dauer: "7 Min", kern: ["34"], text: "Lies den Satz und entscheide, welches Satzzeichen passt.", folie: "Welches Satzzeichen passt ans Ende?", fragen34: [["Wie heißt du?", ["?", ".", "!"]], ["Die Sonne scheint", [".", "?", "!"]], ["Pass auf!", ["!", ".", "?"]], ["Wo ist mein Ball", ["?", "!", "."]]], emoji: "❓", warum: "Satzzeichen zeigen, wie ein Satz gemeint ist." }
    ],
    ab12: { titel: "Satz-Baumeister", aufgaben: [
        { typ: "zuordnen", text: "Verbinde die Satzteile.", links: ["Der Hund", "Die Katze", "Das Kind"], rechts: ["spielt.", "bellt.", "schläft."] },
        { typ: "malen", text: "Male einen Satz: Die Katze schläft.", bild: "" }
    ]},
    ab34: { titel: "Sätze richtig bauen", aufgaben: [
        { typ: "luecken", text: "Setze das passende Satzzeichen ein.", nummern: true, saetze: ["Wie spät ist es ___", "Der Ball ist rot ___", "Hör bitte zu ___", "Wo ist mein Heft ___"] },
        { typ: "schreiben", text: "Schreibe zwei eigene Sätze. Achte auf Großbuchstaben und Satzzeichen.", zeilen: 3 }
    ]}
}),

SOZIAL_EINHEIT({
    id: "ln12-deutsch-lesespur",
    titel: "Lese-Detektive: Genau lesen und verstehen",
    kategorie: "Deutsch",
    ziel12: "Kurze Wörter und einfache Sätze lesen oder vorgelesen verstehen",
    ziel34: "Kurze Texte sinnerfassend lesen und Informationen finden",
    material: "Tafel und Arbeitsblätter",
    warmup12: "Bild-Wort-Blitz: Welches Wort passt zum Bild?",
    warmup34: "Lese-Spürnase: Eine Information im Satz finden",
    tafel: [{ werkzeug: "blitzlesen", titel: "Wörter kurz aufblitzen lassen", fuer: "alle", einstellung: { art: "woerter12" } }],
    lerntext12: { titel: "Mia findet einen Ball", text: "Mia geht in den Garten. Unter dem Baum liegt ein roter Ball. Mia nimmt ihn und spielt." },
    lerntext34: { titel: "Ein Nachmittag im Garten", text: "Mia entdeckt im Garten einen roten Ball unter dem Apfelbaum. Sie holt ihren Bruder Ben. Gemeinsam spielen sie bis zum Abend." },
    uebungen: [
        { titel: "Genau hinhören", fuer: "12", dauer: "6 Min", kern: ["12"], text: "Lies oder höre den kurzen Text. Zeige auf das passende Bild oder beantworte die Frage.", folie: "Höre genau zu. Was hast du erfahren?", fragen12: [["Welche Farbe hat der Ball?", ["rot", "blau", "grün"]], ["Wo liegt der Ball?", ["unter dem Baum", "im Haus", "auf dem Dach"]], ["Was macht Mia?", ["Sie spielt.", "Sie schläft.", "Sie kocht."]]], emoji: "🔎", warum: "Wer genau zuhört, versteht Geschichten." },
        { titel: "Informationen finden", fuer: "34", dauer: "7 Min", kern: ["34"], text: "Lies den Text und suche die Antwort direkt im Text.", folie: "Finde die Antwort im Text. Lies genau.", fragen34: [["Welche Farbe hat der Ball?", ["rot", "blau", "gelb"]], ["Wer kommt dazu?", ["Ben", "Oma", "der Hund"]], ["Wann endet das Spielen?", ["am Abend", "am Mittag", "am Morgen"]]], emoji: "📖", warum: "Gute Leserinnen und Leser suchen Textstellen." }
    ],
    ab12: { titel: "Was passt zur Geschichte?", aufgaben: [
        { typ: "ankreuzen", text: "Kreuze das passende Bild an.", optionen: ["[bild:ball]", "[bild:sonne]", "[bild:haus]"] },
        { typ: "malen", text: "Male Mia beim Spielen im Garten.", bild: "" }
    ]},
    ab34: { titel: "Lese-Detektive", aufgaben: [
        { typ: "luecken", text: "Ergänze die Informationen aus dem Text.", nummern: true, saetze: ["Der Ball ist ___.", "Mia holt ihren ___.", "Sie spielen bis zum ___."] },
        { typ: "schreiben", text: "Schreibe einen eigenen Satz zum Text.", zeilen: 2 }
    ]}
}),

SOZIAL_EINHEIT({
    id: "ln12-mathe-zahlenhaus",
    titel: "Zahlenhäuser: Zahlen zerlegen",
    kategorie: "Mathematik",
    ziel12: "Zahlen bis 10 mit Material, Fingern und Bildern zerlegen",
    ziel34: "Zahlen bis 20 in passende Teile zerlegen und Ergänzungen finden",
    material: "Tafel und Arbeitsblätter",
    warmup12: "Finger-Blitz: Ich zeige 4 Finger – wie viele fehlen bis 5 oder 10?",
    warmup34: "Zahl des Tages: Welche zwei Zahlen ergeben zusammen 20?",
    tafel: [{ werkzeug: "blitzrechnen", titel: "Zahlen zerlegen bis 10", fuer: "12", einstellung: { art: "ergaenzen", bis: 10 } }, { werkzeug: "blitzrechnen", titel: "Ergänzen bis 20", fuer: "34", einstellung: { art: "ergaenzen", bis: 20 } }],
    lerntext12: { titel: "Zahlen können geteilt werden", text: "Die 5 kann aus 2 und 3 bestehen. Zusammen sind es wieder 5. Wir legen, zeigen und sprechen die Zahlen." },
    lerntext34: { titel: "Zahlenfreunde finden", text: "Die 10 hat viele Zahlenfreunde: 1 und 9, 2 und 8, 3 und 7. Auch bis 20 suchen wir passende Paare." },
    uebungen: [
        { titel: "Zahlenfreunde bis 10", fuer: "12", dauer: "7 Min", kern: ["12"], text: "Zeige die Zahl mit Fingern oder Punkten. Finde zwei Teile, die zusammen die Zahl ergeben.", folie: "Welche zwei Zahlen wohnen zusammen im Zahlenhaus?", fragen12: [["4 besteht aus …", ["1 und 3", "1 und 2", "2 und 3"]], ["5 besteht aus …", ["2 und 3", "1 und 3", "2 und 2"]], ["6 besteht aus …", ["4 und 2", "3 und 1", "5 und 2"]]], emoji: "🏠", warum: "Zahlen zerlegen hilft beim Rechnen." },
        { titel: "Ergänzen bis 20", fuer: "34", dauer: "7 Min", kern: ["34"], text: "Finde die fehlende Zahl. Denke an den nächsten Zehner und nutze deine Zahlenfreunde.", folie: "Welche Zahl fehlt bis 20?", fragen34: [["12 + ? = 20", ["8", "7", "9"]], ["7 + ? = 15", ["8", "7", "6"]], ["14 + ? = 20", ["6", "5", "7"]]], emoji: "🧠", warum: "Wer Zahlen zerlegen kann, rechnet flexibler." }
    ],
    ab12: { titel: "Mein Zahlenhaus", aufgaben: [
        { typ: "tabelle", text: "Ergänze die Zahlenpaare.", spalten: ["Zahl", "Teil", "Teil"], zeilen: [["5", "2", ""], ["6", "4", ""], ["7", "3", ""], ["8", "5", ""]] },
        { typ: "malen", text: "Male 8 Punkte in zwei Farben: Wie kannst du sie aufteilen?", bild: "" }
    ]},
    ab34: { titel: "Zahlenfreunde bis 20", aufgaben: [
        { typ: "luecken", text: "Ergänze die fehlende Zahl.", nummern: true, saetze: ["9 + ___ = 20", "13 + ___ = 20", "7 + ___ = 15", "16 + ___ = 20"] },
        { typ: "schreiben", text: "Finde drei verschiedene Zerlegungen der Zahl 12.", zeilen: 3 }
    ]}
}),

SOZIAL_EINHEIT({
    id: "ln12-mathe-plusminus",
    titel: "Rechenwerkstatt: Plus und Minus",
    kategorie: "Mathematik",
    ziel12: "Plus- und Minusaufgaben im Zahlenraum bis 10 handelnd lösen",
    ziel34: "Plus und Minus im Zahlenraum bis 20 sicher lösen und Rechenwege erklären",
    material: "Tafel und Arbeitsblätter",
    warmup12: "Würfel-Blitz: Würfelbild zeigen und die Anzahl nennen",
    warmup34: "Kopfrechen-Staffel mit Plus und Minus bis 20",
    tafel: [{ werkzeug: "blitzrechnen", titel: "Plus und Minus bis 10", fuer: "12", einstellung: { art: "plusminus", bis: 10 } }, { werkzeug: "blitzrechnen", titel: "Plus und Minus bis 20", fuer: "34", einstellung: { art: "plusminus", bis: 20 } }],
    lerntext12: { titel: "Dazu oder weg?", text: "Plus heißt: Es kommt etwas dazu. Minus heißt: Etwas wird weggenommen. Wir können mit Fingern, Plättchen oder Bildern rechnen." },
    lerntext34: { titel: "Rechenwege finden", text: "Bei Plus und Minus helfen Zahlenfreunde, das Ergänzen zum Zehner und das schrittweise Rechnen." },
    uebungen: [
        { titel: "Rechnen mit Bildern", fuer: "12", dauer: "7 Min", kern: ["12"], text: "Schau dir die Punkte an. Zähle dazu oder nimm etwas weg. Sprich die Rechnung laut.", folie: "Was kommt dazu? Was wird weggenommen?", fragen12: [["3 + 2 = ?", ["5", "4", "6"]], ["6 − 1 = ?", ["5", "4", "7"]], ["4 + 4 = ?", ["8", "7", "9"]]], emoji: "➕", warum: "Bilder und Material machen Rechenwege sichtbar." },
        { titel: "Rechnen bis 20", fuer: "34", dauer: "7 Min", kern: ["34"], text: "Löse die Aufgaben im Kopf oder mit einem Rechenweg. Erkläre, wie du gerechnet hast.", folie: "Rechne geschickt. Welcher Weg hilft dir?", fragen34: [["8 + 7 = ?", ["15", "14", "16"]], ["16 − 9 = ?", ["7", "8", "6"]], ["9 + 6 = ?", ["15", "16", "14"]], ["18 − 7 = ?", ["11", "12", "10"]]], emoji: "🧮", warum: "Ein guter Rechenweg hilft auch bei schwierigen Aufgaben." }
    ],
    ab12: { titel: "Plus und Minus bis 10", aufgaben: [
        { typ: "luecken", text: "Rechne die Aufgaben.", nummern: true, saetze: ["2 + 3 = ___", "5 + 2 = ___", "8 − 3 = ___", "6 − 4 = ___"] },
        { typ: "malen", text: "Male 4 rote und 3 blaue Punkte. Wie viele sind es zusammen?", bild: "" }
    ]},
    ab34: { titel: "Plus und Minus bis 20", aufgaben: [
        { typ: "luecken", text: "Rechne und ergänze.", nummern: true, saetze: ["8 + 7 = ___", "16 − 9 = ___", "9 + 6 = ___", "18 − 7 = ___", "12 + 5 = ___"] },
        { typ: "schreiben", text: "Erkläre mit einem Beispiel, wie du über den Zehner rechnest.", zeilen: 2 }
    ]}
}),

SOZIAL_EINHEIT({
    id: "ln12-lernen-arbeitsplan",
    titel: "Lernen lernen: Erst schauen, dann starten",
    kategorie: "Lernen lernen",
    ziel12: "Einen Arbeitsauftrag anhören, das Material bereitlegen und mit Schritt 1 beginnen",
    ziel34: "Arbeitsaufträge in Schritte zerlegen, Material organisieren und die Arbeit selbst prüfen",
    material: "Federmäppchen und Tafel",
    warmup12: "Was brauche ich? Bleistift, Radiergummi und Arbeitsblatt zeigen",
    warmup34: "Drei Schritte merken und in der richtigen Reihenfolge wiedergeben",
    tafel: [{ werkzeug: "timer", titel: "Startklar-Timer", fuer: "alle", einstellung: { minuten: 2 } }],
    lerntext12: { titel: "Milo fängt an", text: "Milo schaut auf sein Blatt. Er hört den Auftrag: Male zuerst den Kreis aus. Dann lege den Stift weg. Milo macht einen Schritt nach dem anderen." },
    lerntext34: { titel: "Aufgaben haben eine Reihenfolge", text: "Lina liest den Auftrag ganz. Sie markiert, was sie tun soll, legt das Material bereit und prüft am Ende, ob sie alle Schritte geschafft hat." },
    uebungen: [
        { titel: "Auftrag hören und tun", fuer: "12", dauer: "6 Min", kern: ["12"], text: "Höre einen kurzen Auftrag. Wiederhole ihn mit eigenen Worten und führe ihn Schritt für Schritt aus.", folie: "1. Zuhören. 2. Wiederholen. 3. Beginnen. 4. Prüfen.", fragen12: [["Was machst du zuerst?", ["Zuhören", "Losrennen", "Aufräumen"]], ["Was hilft dir beim Arbeiten?", ["Ein Schritt nach dem anderen", "Alles gleichzeitig", "Schnell raten"]]], emoji: "👂", warum: "Ein klarer Start macht Aufgaben leichter." },
        { titel: "Auftrag in Schritte teilen", fuer: "34", dauer: "7 Min", kern: ["34"], text: "Lies den Auftrag und finde die einzelnen Arbeitsschritte. Sage, was du zuerst, danach und zum Schluss machst.", folie: "Lies den Auftrag. Unterstreiche die Tätigkeitswörter. Plane deine Schritte.", fragen34: [["Was hilft vor dem Start?", ["Auftrag lesen", "Sofort abgeben", "Erst einmal warten"]], ["Was gehört zum Schluss dazu?", ["Kontrollieren", "Blatt zerknüllen", "Aufgabe überspringen"]]], emoji: "🪜", warum: "Planen hilft, selbstständig zu arbeiten." }
    ],
    ab12: { titel: "So starte ich", aufgaben: [
        { typ: "ankreuzen", text: "Kreuze an: Was hilft beim Lernen?", optionen: ["[bild:auge]", "[bild:stift]", "[bild:ball]"] },
        { typ: "tabelle", text: "Bringe die Schritte in Ordnung.", spalten: ["Schritt", "Zuerst", "Danach"], zeilen: [["Zuhören", "", ""], ["Material holen", "", ""], ["Beginnen", "", ""]] }
    ]},
    ab34: { titel: "Mein Lernfahrplan", aufgaben: [
        { typ: "tabelle", text: "Ordne die Arbeitsschritte.", spalten: ["Vorher", "Währenddessen", "Zum Schluss"], zeilen: [["Auftrag lesen", "Aufgabe bearbeiten", "Kontrollieren"], ["Material bereitlegen", "Schritt für Schritt", "Verbessern"]] },
        { typ: "schreiben", text: "Schreibe einen Tipp auf, der dir beim konzentrierten Arbeiten hilft.", zeilen: 2 }
    ]}
}),

SOZIAL_EINHEIT({
    id: "ln12-gemischt-wochenmarkt",
    titel: "Fächerübergreifend: Auf dem Wochenmarkt",
    kategorie: "Fächerübergreifend",
    ziel12: "Einfache Waren benennen, Mengen zählen und kleine Plusaufgaben lösen",
    ziel34: "Einkaufsliste lesen, Mengen addieren und kurze Sätze zum Einkauf schreiben",
    material: "Tafel und Arbeitsblätter",
    warmup12: "Marktstand: Obst- und Gemüsebilder benennen und zählen",
    warmup34: "Einkaufsliste merken und passende Mengen zusammenrechnen",
    tafel: [{ werkzeug: "blitzrechnen", titel: "Mengen am Marktstand", fuer: "alle", einstellung: { art: "plus", bis: 20 } }],
    lerntext12: { titel: "Am Obststand", text: "Mia kauft 3 Äpfel. Dann nimmt sie noch 2 Birnen. Wir zählen die Früchte und sagen, was Mia gekauft hat." },
    lerntext34: { titel: "Lenas Einkaufsliste", text: "Lena kauft 4 Äpfel, 3 Birnen und 2 Bananen. Sie liest ihre Liste, zählt die Früchte zusammen und schreibt einen Satz über ihren Einkauf." },
    uebungen: [
        { titel: "Zählen und benennen", fuer: "12", dauer: "7 Min", kern: ["12"], text: "Benenne die Früchte, zähle die Mengen und bilde eine Plusaufgabe.", folie: "Was liegt auf dem Stand? Zähle und rechne.", fragen12: [["3 Äpfel und 2 Birnen sind zusammen …", ["5 Früchte", "4 Früchte", "6 Früchte"]], ["Welche Frucht ist gelb?", ["Banane", "Apfel", "Kirsche"]]], emoji: "🍎", warum: "Lesen, sprechen und rechnen gehören im Alltag zusammen." },
        { titel: "Einkaufsliste lesen", fuer: "34", dauer: "7 Min", kern: ["34"], text: "Lies die Einkaufsliste und addiere die Mengen. Schreibe anschließend einen Satz.", folie: "Lies die Liste. Wie viele Früchte sind es insgesamt?", fragen34: [["4 Äpfel + 3 Birnen = ?", ["7", "6", "8"]], ["7 Früchte + 2 Bananen = ?", ["9", "8", "10"]]], emoji: "🛒", warum: "Mathematik und Deutsch helfen im Alltag." }
    ],
    ab12: { titel: "Mein Marktstand", aufgaben: [
        { typ: "tabelle", text: "Zähle die Früchte.", spalten: ["Frucht", "Anzahl"], zeilen: [["Äpfel 🍎", ""], ["Birnen 🍐", ""], ["Bananen 🍌", ""]] },
        { typ: "malen", text: "Male 3 Äpfel und 2 Birnen. Wie viele Früchte sind es?", bild: "" }
    ]},
    ab34: { titel: "Einkaufsliste", aufgaben: [
        { typ: "luecken", text: "Rechne die Mengen zusammen.", nummern: true, saetze: ["4 Äpfel + 3 Birnen = ___", "7 Früchte + 2 Bananen = ___", "5 Birnen + 5 Äpfel = ___"] },
        { typ: "schreiben", text: "Schreibe zwei Sätze über deinen Einkauf auf dem Markt.", zeilen: 3 }
    ]}
}),

SOZIAL_EINHEIT({
    id: "ln12-deutsch-nomen",
    titel: "Wort-Detektive: Namenwörter finden",
    kategorie: "Deutsch",
    ziel12: "Namen von Menschen, Tieren und Dingen erkennen",
    ziel34: "Nomen in kurzen Sätzen finden und großschreiben",
    material: "Tafel und Arbeitsblätter",
    warmup12: "Ich sehe etwas: einen Menschen, ein Tier oder ein Ding",
    warmup34: "Nomen-Blitz: Welches Wort kann einen Begleiter haben?",
    tafel: [{ werkzeug: "blitzlesen", titel: "Wörter sortieren", fuer: "alle", einstellung: { art: "woerter12" } }],
    lerntext12: { titel: "Namen für Menschen, Tiere und Dinge", text: "Hund, Mia und Tisch sind Namenwörter. Sie sagen, wie Menschen, Tiere oder Dinge heißen." },
    lerntext34: { titel: "Nomen erkennt man an Begleitern", text: "Nomen bezeichnen Menschen, Tiere, Pflanzen und Dinge. Oft passen der, die oder das davor. Nomen schreibt man groß." },
    uebungen: [
        { titel: "Mensch, Tier oder Ding?", fuer: "12", dauer: "7 Min", kern: ["12"], text: "Lies oder höre das Wort. Entscheide: Ist es ein Mensch, ein Tier oder ein Ding?", folie: "Was ist es? Mensch, Tier oder Ding?", fragen12: [["Hund ist …", ["ein Tier", "ein Ding", "ein Mensch"]], ["Tisch ist …", ["ein Ding", "ein Tier", "ein Mensch"]], ["Mia ist …", ["ein Mensch", "ein Tier", "ein Ding"]]], emoji: "🔎", warum: "Namenwörter helfen uns, Dinge genau zu benennen." },
        { titel: "Nomen mit Begleiter", fuer: "34", dauer: "7 Min", kern: ["34"], text: "Setze der, die oder das vor das Wort. Achte auf den großen Anfangsbuchstaben.", folie: "Welcher Begleiter passt? der, die oder das?", fragen34: [["___ Sonne", ["die", "der", "das"]], ["___ Fenster", ["das", "der", "die"]], ["___ Hund", ["der", "die", "das"]], ["___ Blume", ["die", "das", "der"]]], emoji: "📝", warum: "Begleiter helfen, Nomen zu erkennen." }
    ],
    ab12: { titel: "Namenwörter entdecken", aufgaben: [
        { typ: "zuordnen", text: "Ordne zu: Mensch, Tier oder Ding.", links: ["Mia", "Hund", "Tisch"], rechts: ["Ding", "Mensch", "Tier"] },
        { typ: "malen", text: "Male ein Namenwort: einen Menschen, ein Tier oder ein Ding.", bild: "" }
    ]},
    ab34: { titel: "Nomen großschreiben", aufgaben: [
        { typ: "luecken", text: "Setze den passenden Begleiter ein.", nummern: true, saetze: ["___ Sonne", "___ Fenster", "___ Hund", "___ Blume"] },
        { typ: "schreiben", text: "Schreibe drei Nomen auf und setze der, die oder das davor.", zeilen: 3 }
    ]}
}),

SOZIAL_EINHEIT({
    id: "ln12-mathe-vergleichen",
    titel: "Zahlen-Checker: größer, kleiner, gleich",
    kategorie: "Mathematik",
    ziel12: "Zahlen und Mengen bis 20 vergleichen und ordnen",
    ziel34: "Zahlen bis 100 vergleichen, Nachbarzahlen finden und ordnen",
    material: "Tafel und Arbeitsblätter",
    warmup12: "Punkte-Blitz: Wo sind mehr Punkte?",
    warmup34: "Zahlen-Duell: Welche Zahl ist größer?",
    tafel: [{ werkzeug: "zahlenstrahl", titel: "Zahlen bis 20 vergleichen", fuer: "12", einstellung: { bis: 20 } }, { werkzeug: "zahlenstrahl", titel: "Zahlen bis 100 vergleichen", fuer: "34", einstellung: { bis: 100 } }],
    lerntext12: { titel: "Mehr, weniger oder gleich viel", text: "Wir vergleichen Mengen und Zahlen. 8 ist größer als 5. 3 ist kleiner als 6. Wenn beide gleich sind, sagen wir: gleich." },
    lerntext34: { titel: "Zahlen ordnen", text: "Beim Vergleichen schauen wir zuerst auf die Zehner, dann auf die Einer. So können wir Zahlen der Größe nach ordnen." },
    uebungen: [
        { titel: "Mengen vergleichen", fuer: "12", dauer: "7 Min", kern: ["12"], text: "Schau auf die Mengen. Zähle und entscheide, wo mehr, weniger oder gleich viel ist.", folie: "Welche Menge ist größer?", fragen12: [["Was ist mehr: 8 oder 5?", ["8", "5", "gleich"]], ["Was ist kleiner: 4 oder 7?", ["4", "7", "gleich"]], ["Sind 6 und 6 gleich?", ["Ja", "Nein"]]], emoji: "⚖️", warum: "Vergleichen hilft beim sicheren Umgang mit Zahlen." },
        { titel: "Zahlen ordnen", fuer: "34", dauer: "7 Min", kern: ["34"], text: "Vergleiche die Zahlen. Achte zuerst auf die Zehner und dann auf die Einer.", folie: "Welche Zahl ist größer? Ordne von klein nach groß.", fragen34: [["Welche Zahl ist größer: 42 oder 24?", ["42", "24", "gleich"]], ["Welche Zahl ist kleiner: 58 oder 85?", ["58", "85", "gleich"]], ["Was ist die nächste Zahl nach 69?", ["70", "68", "79"]]], emoji: "🔢", warum: "Zahlen ordnen macht Rechnen übersichtlicher." }
    ],
    ab12: { titel: "Zahlen vergleichen bis 20", aufgaben: [
        { typ: "tabelle", text: "Kreise die größere Zahl ein.", spalten: ["Zahlen", "größer"], zeilen: [["8 oder 5", ""], ["4 oder 9", ""], ["12 oder 10", ""], ["7 oder 7", "gleich"]] },
        { typ: "schreiben", text: "Schreibe zwei Zahlen auf, die größer als 10 sind.", zeilen: 2 }
    ]},
    ab34: { titel: "Zahlen ordnen bis 100", aufgaben: [
        { typ: "luecken", text: "Setze das passende Zeichen ein: größer, kleiner oder gleich.", nummern: true, saetze: ["42 ___ 24", "58 ___ 85", "36 ___ 36", "71 ___ 17"] },
        { typ: "schreiben", text: "Ordne diese Zahlen von klein nach groß: 34, 43, 29, 52.", zeilen: 2 }
    ]}
}),

SOZIAL_EINHEIT({
    id: "ln12-lernen-selbstkontrolle",
    titel: "Fehler-Detektive: Prüfen und verbessern",
    kategorie: "Lernen lernen",
    ziel12: "Eine Aufgabe nach dem Bearbeiten noch einmal anschauen und mit einem Beispiel vergleichen",
    ziel34: "Eigene Arbeit mit einer kurzen Checkliste kontrollieren und Fehler selbst verbessern",
    material: "Tafel und Arbeitsblätter",
    warmup12: "Fehler finden: Was stimmt auf dem Bild nicht?",
    warmup34: "Mini-Check: Was prüfe ich vor der Abgabe?",
    tafel: [{ werkzeug: "timer", titel: "Zwei-Minuten-Prüfzeit", fuer: "alle", einstellung: { minuten: 2 } }],
    lerntext12: { titel: "Ich schaue noch einmal hin", text: "Ich bin fertig? Dann schaue ich noch einmal. Habe ich alles gemacht? Ist mein Name auf dem Blatt? So finde ich kleine Fehler." },
    lerntext34: { titel: "Kontrollieren gehört zum Lernen", text: "Ich lese den Auftrag noch einmal. Ich prüfe jede Aufgabe und verbessere Fehler. Erst danach gebe ich meine Arbeit ab." },
    uebungen: [
        { titel: "Finde den Fehler", fuer: "12", dauer: "6 Min", kern: ["12"], text: "Schau auf die Aufgabe. Vergleiche mit dem Beispiel. Zeige, was noch verbessert werden muss.", folie: "Stopp – schau noch einmal. Was passt noch nicht?", fragen12: [["Auf dem Blatt fehlt der Name. Was machst du?", ["Namen schreiben", "Blatt weglegen"]], ["Eine Aufgabe ist leer. Was machst du?", ["Noch bearbeiten", "Sofort abgeben"]]], emoji: "🕵️", warum: "Noch einmal hinschauen hilft, Fehler zu entdecken." },
        { titel: "Meine Prüf-Checkliste", fuer: "34", dauer: "7 Min", kern: ["34"], text: "Lies die Checkliste und entscheide, was du vor dem Abgeben prüfen solltest.", folie: "Prüfe: Auftrag, alle Aufgaben, Name, Lesbarkeit.", fragen34: [["Was prüfst du zuerst?", ["Habe ich den Auftrag erfüllt?", "Ist das Blatt bunt?", "Bin ich am schnellsten?"]], ["Was gehört zur Schlusskontrolle?", ["Alle Aufgaben ansehen", "Blatt sofort abgeben", "Die Rückseite ignorieren"]]], emoji: "✅", warum: "Selbstkontrolle macht dich unabhängiger." }
    ],
    ab12: { titel: "Mein Lern-Check", aufgaben: [
        { typ: "ankreuzen", text: "Kreuze an, was du vor dem Abgeben machst.", optionen: ["Ich schaue noch einmal.", "Ich prüfe meinen Namen.", "Ich gebe sofort ab."] },
        { typ: "malen", text: "Male ein Zeichen für: Ich habe meine Arbeit geprüft.", bild: "" }
    ]},
    ab34: { titel: "Meine Checkliste", aufgaben: [
        { typ: "ankreuzen", text: "Kreuze an, was du vor dem Abgeben kontrollierst.", optionen: ["Ich habe alle Aufgaben bearbeitet.", "Ich habe meinen Namen geschrieben.", "Ich habe meinen Auftrag gelesen.", "Ich gebe ab, ohne zu prüfen."] },
        { typ: "schreiben", text: "Schreibe einen eigenen Kontroll-Tipp auf.", zeilen: 2 }
    ]}
}),

SOZIAL_EINHEIT({
    id: "ln12-gemischt-wetter",
    titel: "Fächerübergreifend: Wetterforscher",
    kategorie: "Fächerübergreifend",
    ziel12: "Wetterbilder erkennen, benennen und einfache Mengen zählen",
    ziel34: "Wetterdaten in einer Tabelle lesen, vergleichen und einen kurzen Wetterbericht schreiben",
    material: "Tafel und Arbeitsblätter",
    warmup12: "Wetter-Fenster: Wie sieht es heute draußen aus?",
    warmup34: "Wetter-Symbole sortieren und die passende Beschreibung finden",
    tafel: [{ werkzeug: "blitzlesen", titel: "Wetterwörter lesen", fuer: "alle", einstellung: { art: "woerter12" } }],
    lerntext12: { titel: "Wie ist das Wetter?", text: "Die Sonne scheint. Es regnet. Der Wind weht. Wir schauen aus dem Fenster und finden das passende Wetterbild." },
    lerntext34: { titel: "Wetter beobachten und beschreiben", text: "Wetter kann sonnig, bewölkt, regnerisch oder windig sein. Wir sammeln Beobachtungen, zählen die Tage und vergleichen unsere Ergebnisse." },
    uebungen: [
        { titel: "Wetterbilder erkennen", fuer: "12", dauer: "7 Min", kern: ["12"], text: "Schau auf das Wetterbild. Benenne das Wetter und zähle die passenden Symbole.", folie: "Welches Wetter siehst du? Sage das passende Wort.", fragen12: [["☀️ bedeutet …", ["sonnig", "regnerisch", "windig"]], ["🌧️ bedeutet …", ["regnerisch", "sonnig", "schneereich"]], ["❄️ bedeutet …", ["Schnee", "Sonne", "Wind"]]], emoji: "🌦️", warum: "Beobachten, sprechen und zählen gehören zusammen." },
        { titel: "Wetterdaten lesen", fuer: "34", dauer: "7 Min", kern: ["34"], text: "Lies die kleine Wettertabelle. Vergleiche, an welchem Tag die Sonne am längsten zu sehen war und wie oft es geregnet hat.", folie: "Lies die Tabelle. Welche Information findest du?", fragen34: [["An wie vielen Tagen war es sonnig?", ["3", "2", "4"]], ["An wie vielen Tagen hat es geregnet?", ["1", "2", "3"]]], emoji: "🌤️", warum: "Tabellen helfen, Beobachtungen zu ordnen." }
    ],
    ab12: { titel: "Mein Wetterblatt", aufgaben: [
        { typ: "zuordnen", text: "Verbinde das Wetterbild mit dem Wort.", links: ["☀️", "🌧️", "❄️"], rechts: ["Schnee", "Sonne", "Regen"] },
        { typ: "malen", text: "Male das Wetter von heute.", bild: "" }
    ]},
    ab34: { titel: "Wetter beobachten", aufgaben: [
        { typ: "tabelle", text: "Trage die Anzahl ein.", spalten: ["Wetter", "Anzahl"], zeilen: [["Sonnig", ""], ["Bewölkt", ""], ["Regnerisch", ""]] },
        { typ: "schreiben", text: "Schreibe einen kurzen Wetterbericht mit zwei Sätzen.", zeilen: 3 }
    ]}
})

);
