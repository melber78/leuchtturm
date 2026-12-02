/* ============================================================
   Leuchtturm – Lernangebot 2.0
   Neue, eigenständige Themenbibliothek für Klasse 1 und Klasse 2.
   Interne Stufen 12/34 werden in der Oberfläche als Klasse 1/2 gezeigt.
   ============================================================ */
window.SOZIAL_KATEGORIEN = ["Deutsch", "Mathematik", "Lernen lernen", "Fächerübergreifend"];
window.SOZIAL_RITUALE_STANDARD = "";
window.SOZIAL_VORLAGEN = window.SOZIAL_VORLAGEN || [];
window.SOZIAL_EINHEIT = window.SOZIAL_EINHEIT || function (o) {
    o.dauer = o.dauer || 40;
    if (!o.verlauf) o.verlauf = [
        { zeit:"0–5", phase:"Ankommen", k12:"Lernziel zeigen und Material bereitlegen", k34:"Lernziel zeigen und Material bereitlegen" },
        { zeit:"5–10", phase:"Entdecken", k12:o.lerntext12.titel, k34:o.lerntext34.titel },
        { zeit:"10–17", phase:"Gemeinsam üben", k12:o.uebungen[0].titel, k34:o.uebungen[1].titel },
        { zeit:"17–32", phase:"Arbeitsphase", k12:"Arbeitsblatt: "+o.ab12.titel, k34:"Arbeitsblatt: "+o.ab34.titel },
        { zeit:"32–37", phase:"Vertiefen", k12:"Zusatzaufgabe nach Wahl", k34:"Zusatzaufgabe nach Wahl" },
        { zeit:"37–40", phase:"Abschluss", k12:"Ein Lernerfolg wird benannt", k34:"Ein Lernerfolg wird benannt" }
    ];
    return o;
};
window.SOZIAL_VERLAUF_STANDARD = [
    {zeit:"0–5",phase:"Ankommen",k12:"Ruhig starten und Ziel ansehen",k34:"Ruhig starten und Ziel ansehen"},
    {zeit:"5–10",phase:"Entdecken",k12:"Beispiel gemeinsam anschauen",k34:"Beispiel gemeinsam anschauen"},
    {zeit:"10–17",phase:"Gemeinsam üben",k12:"Vormachen und mitsprechen",k34:"Vormachen und Lösungsweg erklären"},
    {zeit:"17–32",phase:"Arbeitsphase",k12:"Arbeitsblatt Klasse 1",k34:"Arbeitsblatt Klasse 2"},
    {zeit:"32–37",phase:"Vertiefen",k12:"Zusatzaufgabe nach Wahl",k34:"Zusatzaufgabe nach Wahl"},
    {zeit:"37–40",phase:"Abschluss",k12:"Ergebnis zeigen",k34:"Ergebnis erklären"}
];
window.SOZIAL_VORLAGEN.push(
/* ---------- Fertige Stunden (Flex und Flora / Flex und Flo): Tafel + Arbeitsblatt in lernangebot-stunde.php ---------- */
{ id:"l20-silben", titel:"Silben: klatschen, lesen, Silbenkönige", kategorie:"Deutsch", dauer:40, fertig:true,
  stunden:{ "12":"k1-silben", "34":"k2-silbenkoenige" },
  ziel12:"Wörter in Silben sprechen, Silben zählen und erste Silben lesen",
  ziel34:"Wörter in Silben gliedern und in jeder Silbe den Silbenkönig finden",
  material:"Nur die Tafel – Arbeitsblätter ⭐/⭐⭐ optional zum Ausdrucken",
  verlauf:[
    { zeit:"0–5", phase:"🔎 Einstieg", k12:"Rose: langsam sprechen und klatschen", k34:"Banane: schwingen, Bögen und Silbenkönige zeigen" },
    { zeit:"5–10", phase:"🦉 Ella erklärt", k12:"Silben klatschen, Bögen malen, Silbe für Silbe lesen", k34:"Silbe, Silbenbogen, Silbenkönig (a e i o u, ä ö ü, au ei eu)" },
    { zeit:"10–25", phase:"🤝 Gemeinsam üben", k12:"Silben klatschen · passendes Bild zur Silbenzahl · Silben lesen", k34:"Silben schwingen · Silbenkönige antippen · fehlenden König einsetzen" },
    { zeit:"25–35", phase:"✏️ Arbeitsblatt", k12:"Blatt ⭐ oder ⭐⭐ (oder an der Tafel, Heft)", k34:"Blatt ⭐ oder ⭐⭐ (oder an der Tafel, Heft)" },
    { zeit:"35–40", phase:"✅ Kontrolle · ⭐ Abschluss", k12:"Lösungen aufdecken, Merksatz", k34:"Lösungen aufdecken, Merksatz" }
  ],
  uebungen:[], ab12:{ titel:"", aufgaben:[] }, ab34:{ titel:"", aufgaben:[] }, lerntext12:{ titel:"", text:"" }, lerntext34:{ titel:"", text:"" } },
{ id:"l20-zahlen", titel:"Zahlen zerlegen · Zehner und Einer", kategorie:"Mathematik", dauer:40, fertig:true,
  stunden:{ "12":"k1-zerlegen", "34":"k2-zehner-einer" },
  ziel12:"Zahlen bis 10 in zwei Teile zerlegen (Zahlenhaus)",
  ziel34:"Zahlen bis 100 aus Zehnern und Einern lesen, legen und zerlegen",
  material:"Nur die Tafel – Arbeitsblätter ⭐/⭐⭐ optional zum Ausdrucken",
  verlauf:[
    { zeit:"0–5", phase:"🔎 Einstieg", k12:"5 Plättchen: 3 rote, 2 blaue", k34:"3 Zehnerstangen und 4 Einer" },
    { zeit:"5–10", phase:"🦉 Ella erklärt", k12:"Zerlegen, Zahlenhaus, viele Möglichkeiten", k34:"Zehner und Einer, 34 und 43 sind verschieden" },
    { zeit:"10–25", phase:"🤝 Gemeinsam üben", k12:"Versteckte Plättchen · Zahlenhaus · passende Zerlegung", k34:"Zahl aus Stangen und Punkten · Zehner oder Einer? · Zehner plus Einer" },
    { zeit:"25–35", phase:"✏️ Arbeitsblatt", k12:"Blatt ⭐ oder ⭐⭐", k34:"Blatt ⭐ oder ⭐⭐" },
    { zeit:"35–40", phase:"✅ Kontrolle · ⭐ Abschluss", k12:"Lösungen aufdecken, Merksatz", k34:"Lösungen aufdecken, Merksatz" }
  ],
  uebungen:[], ab12:{ titel:"", aufgaben:[] }, ab34:{ titel:"", aufgaben:[] }, lerntext12:{ titel:"", text:"" }, lerntext34:{ titel:"", text:"" } }
);
window.SOZIAL_VORLAGEN.push(
SOZIAL_EINHEIT({
 id:"l20-deu-buchstabenwerkstatt", titel:"Buchstabenwerkstatt: Formen und Spuren", kategorie:"Deutsch",
 ziel12:"Großbuchstaben wiedererkennen, nachspuren und mit passenden Lauten verbinden",
 ziel34:"Groß- und Kleinbuchstaben sicher zuordnen und Buchstabenfolgen alphabetisch sortieren",
 material:"Buchstabenkarten, Sandtablett oder abwischbare Folie, Bleistift",
 warmup12:"Formen mit dem Finger in die Luft schreiben",
 warmup34:"Buchstabenpaare blitzschnell zusammenfinden",
 tafel:[{werkzeug:"blitzlesen",titel:"Buchstaben kurz erkennen",fuer:"alle",einstellung:{art:"buchstaben"}}],
 lerntext12:{titel:"Ein Buchstabe hat eine Form",text:"Wir schauen genau hin. Ein Buchstabe kann gerade Linien, Bögen oder Kreise haben. Wir fahren seine Form langsam mit dem Finger nach."},
 lerntext34:{titel:"Buchstaben gehören zusammen",text:"Zu vielen Großbuchstaben gehört ein Kleinbuchstabe: M und m, S und s. Wir vergleichen die Formen und sortieren Buchstaben in eine Reihenfolge."},
 uebungen:[
  {titel:"Formen entdecken",fuer:"12",dauer:"7 Min",kern:["12"],text:"Fahre den Buchstaben erst in der Luft, dann auf dem Tisch nach. Suche dieselbe Form auf der Buchstabenkarte.",folie:"Schauen – nachfahren – wiederfinden.",fragen12:[["Welcher Buchstabe hat einen runden Bauch?",["B","L","T"]],["Welcher Buchstabe hat nur gerade Linien?",["E","O","C"]],["Welcher Buchstabe beginnt das Wort Sonne?",["S","M","A"]]],emoji:"✍️",warum:"Genaues Hinschauen und Nachspuren unterstützt das sichere Schreiben."},
  {titel:"Groß und klein verbinden",fuer:"34",dauer:"7 Min",kern:["34"],text:"Finde zu jedem Großbuchstaben den passenden Kleinbuchstaben. Sortiere anschließend drei Buchstaben alphabetisch.",folie:"Finde die passenden Buchstabenpaare.",fragen34:[["Was gehört zu G?",["g","q","d"]],["Was gehört zu R?",["r","n","p"]],["Welcher Buchstabe kommt nach D?",["E","C","B"]]],emoji:"🔤",warum:"Buchstaben sicher zu unterscheiden erleichtert Lesen und Schreiben."}
 ],
 ab12:{titel:"Meine Buchstabenspuren",aufgaben:[{typ:"zuordnen",text:"Verbinde jeden Buchstaben mit dem passenden Bild-Anlaut.",links:["A","M","S","L"],rechts:["Sonne","Maus","Lampe","Apfel"]},{typ:"malen",text:"Spure drei Buchstaben nach und male etwas, das mit einem davon beginnt.",bild:""}]},
 ab34:{titel:"Buchstaben-Paare",aufgaben:[{typ:"tabelle",text:"Ergänze die Kleinbuchstaben.",spalten:["Großbuchstabe","Kleinbuchstabe"],zeilen:[["M",""],["R",""],["G",""],["B",""]]},{typ:"schreiben",text:"Schreibe die Buchstaben von A bis H in der richtigen Reihenfolge.",zeilen:2}]}
}),
SOZIAL_EINHEIT({
 id:"l20-deu-wortbausteine", titel:"Wortlabor: Neue Wörter zusammensetzen", kategorie:"Deutsch",
 ziel12:"Zwei bekannte Wortteile zu einem zusammengesetzten Wort verbinden und das Wortbild erkennen",
 ziel34:"Zusammengesetzte Nomen bilden, sinnvoll zerlegen und den Artikel bestimmen",
 material:"Wortkarten, Bildkarten, Stifte",
 warmup12:"Zwei Bildkarten zeigen – welches neue Wort könnte entstehen?",
 warmup34:"Wortteile tauschen und neue Zusammensetzungen finden",
 tafel:[{werkzeug:"blitzlesen",titel:"Wortteile verbinden",fuer:"alle",einstellung:{art:"woerter"}}],
 lerntext12:{titel:"Zwei Wörter werden eins",text:"Sonnen + Schirm wird Sonnenschirm. Wir sprechen beide Teile und verbinden sie zu einem neuen Wort."},
 lerntext34:{titel:"Zusammengesetzte Wörter",text:"Ein zusammengesetztes Nomen besteht aus zwei Wörtern. Das letzte Wort bestimmt den Artikel: der Regen + der Bogen = der Regenbogen."},
 uebungen:[
  {titel:"Wortbilder verbinden",fuer:"12",dauer:"7 Min",kern:["12"],text:"Sprich die beiden Wörter. Verbinde die passenden Wortteile und zeige auf das entstandene Bild.",folie:"Welche zwei Teile passen zusammen?",fragen12:[["Sonnen + Brille ergibt …",["Sonnenbrille","Brillensonne","Sonnenball"]],["Zahn + Bürste ergibt …",["Zahnbürste","Bürstenzahn","Zahnrad"]],["Regen + Jacke ergibt …",["Regenjacke","Jackenregen","Regenbogen"]]],emoji:"🧩",warum:"Wortteile helfen dabei, neue Wörter zu verstehen."},
  {titel:"Wörter bauen und prüfen",fuer:"34",dauer:"7 Min",kern:["34"],text:"Bilde zusammengesetzte Nomen. Schreibe sie zusammen und setze den passenden Artikel davor.",folie:"Wortteile verbinden – Artikel prüfen.",fragen34:[["Welche Zusammensetzung ist richtig?",["der Fußballplatz","die Ballfußplatz","das Platzfuß"]],["Welcher Artikel passt zu Haustür?",["die","der","das"]],["Welches Wort passt zu Hand + Schuh?",["Handschuh","Schuhhand","Handschuhe"]]],emoji:"🧱",warum:"Wortbausteine erweitern den Wortschatz und helfen beim Rechtschreiben."}
 ],
 ab12:{titel:"Wortteile-Puzzle",aufgaben:[{typ:"zuordnen",text:"Verbinde die Wortteile.",links:["Sonnen","Zahn","Regen","Fuß"],rechts:["Ball","Bürste","Schirm","Schuh"]},{typ:"malen",text:"Male eines der zusammengesetzten Wörter.",bild:""}]},
 ab34:{titel:"Wortlabor",aufgaben:[{typ:"luecken",text:"Ergänze den passenden Wortteil.",nummern:true,saetze:["Regen + ___ = Regenbogen","Haus + ___ = Haustür","Fuß + ___ = Fußball","Hand + ___ = Handschuh"]},{typ:"schreiben",text:"Bilde zwei eigene zusammengesetzte Nomen und schreibe den Artikel dazu.",zeilen:3}]}
}),
SOZIAL_EINHEIT({
 id:"l20-deu-geschichte-bilder", titel:"Geschichten-Baukasten: Was passiert zuerst?", kategorie:"Deutsch",
 ziel12:"Drei Bildhandlungen in eine sinnvolle Reihenfolge bringen und mündlich beschreiben",
 ziel34:"Eine kurze Bildergeschichte mit passenden Satzanfängen und zeitlicher Reihenfolge erzählen",
 material:"Bildkarten mit Alltagssituationen, Satzstreifen",
 warmup12:"Was könnte zuerst passiert sein? Ein Bild auswählen",
 warmup34:"Satzanfänge ordnen: zuerst, danach, zum Schluss",
 tafel:[{werkzeug:"blitzlesen",titel:"Satzanfänge entdecken",fuer:"34",einstellung:{art:"saetze"}}],
 lerntext12:{titel:"Eine Geschichte hat eine Reihenfolge",text:"Zuerst zieht Ben seine Schuhe an. Dann geht er nach draußen. Zum Schluss spielt er mit dem Ball."},
 lerntext34:{titel:"Eine Geschichte braucht einen roten Faden",text:"Eine Geschichte erzählt, was nacheinander passiert. Wörter wie zuerst, danach und zum Schluss helfen beim Erzählen und Schreiben."},
 uebungen:[
  {titel:"Bilder in Ordnung bringen",fuer:"12",dauer:"7 Min",kern:["12"],text:"Schau dir drei Bildkarten an. Lege sie in die Reihenfolge: Anfang, Mitte, Ende. Erzähle zu jedem Bild einen Satz.",folie:"Was geschieht am Anfang? Was danach?",fragen12:[["Was kommt zuerst?",["Schuhe anziehen","Ball weglegen","Schlafen gehen"]],["Was passt ans Ende?",["Mit dem Ball spielen","Aufstehen","Schuhe suchen"]]],emoji:"🖼️",warum:"Eine Reihenfolge macht Erlebnisse verständlich."},
  {titel:"Bildergeschichte erzählen",fuer:"34",dauer:"7 Min",kern:["34"],text:"Ordne vier Bilder. Erzähle zu jedem Bild einen Satz und benutze zuerst, danach, anschließend und zum Schluss.",folie:"Verbinde die Bilder mit passenden Satzanfängen.",fragen34:[["Welcher Satzanfang zeigt den Beginn?",["Zuerst","Zum Schluss","Trotzdem"]],["Welcher Satzanfang passt zum Ende?",["Zum Schluss","Danach","Zuerst"]],["Was verbindet eine Bildergeschichte?",["Eine sinnvolle Reihenfolge","Nur einzelne Wörter","Eine Einkaufsliste"]]],emoji:"📚",warum:"Zeitliche Wörter helfen beim mündlichen und schriftlichen Erzählen."}
 ],
 ab12:{titel:"Anfang – Mitte – Ende",aufgaben:[{typ:"zuordnen",text:"Ordne die drei Schritte.",links:["Anfang","Mitte","Ende"],rechts:["Ben zieht Schuhe an","Ben geht nach draußen","Ben spielt Ball"]},{typ:"malen",text:"Male ein eigenes Bild für das Ende einer Geschichte.",bild:""}]},
 ab34:{titel:"Meine Bildergeschichte",aufgaben:[{typ:"luecken",text:"Ergänze passende Satzanfänge.",nummern:true,saetze:["___ packt Mia ihre Tasche.","___ geht sie zur Schule.","___ trifft sie ihre Freundin."]},{typ:"schreiben",text:"Schreibe zu drei Bildern je einen Satz. Nutze zuerst, danach und zum Schluss.",zeilen:5}]}
}),
SOZIAL_EINHEIT({
 id:"l20-mat-zahlenband", titel:"Zahlenwege: Nachbarn und Sprünge", kategorie:"Mathematik",
 ziel12:"Zahlen bis 20 auf dem Zahlenband finden sowie Vorgänger und Nachfolger benennen",
 ziel34:"Zahlen bis 100 am Zahlenstrahl einordnen und Zehner- sowie Einer-Schritte unterscheiden",
 material:"Zahlenband, Wäscheklammern, Zahlenkarten",
 warmup12:"Zahlkarte ziehen und die Nachbarzahlen nennen",
 warmup34:"Zehnersprung oder Einerschritt? Bewegungssignal vereinbaren",
 tafel:[{werkzeug:"blitzrechnen",titel:"Zahlen finden und Nachbarn bestimmen",fuer:"alle",einstellung:{art:"zahlenstrahl"}}],
 lerntext12:{titel:"Jede Zahl hat Nachbarn",text:"Auf dem Zahlenband steht 8 zwischen 7 und 9. Die 7 ist der Vorgänger, die 9 der Nachfolger."},
 lerntext34:{titel:"Zehner und Einer auf dem Zahlenstrahl",text:"Auf dem Zahlenstrahl liegen 10, 20, 30 und so weiter in gleichen Abständen. Von 34 zu 35 ist es ein Einer-Schritt, von 34 zu 44 ein Zehner-Schritt."},
 uebungen:[
  {titel:"Zahlennachbarn finden",fuer:"12",dauer:"7 Min",kern:["12"],text:"Setze eine Zahlenkarte auf das Zahlenband. Nenne die Zahl davor und danach.",folie:"Welche Zahl steht direkt davor und danach?",fragen12:[["Was kommt nach 9?",["10","8","11"]],["Was steht vor 15?",["14","16","13"]],["Welche Zahl liegt zwischen 11 und 13?",["12","10","14"]]],emoji:"🛤️",warum:"Zahlennachbarn geben Sicherheit beim Orientieren im Zahlenraum."},
  {titel:"Zahlenstrahl bis 100",fuer:"34",dauer:"7 Min",kern:["34"],text:"Ordne Zahlenkarten auf dem Zahlenstrahl. Springe zehn weiter oder gehe einen Schritt zurück.",folie:"Zehner erkennen und Einer genau bestimmen.",fragen34:[["Was kommt zehn nach 40?",["50","41","60"]],["Was ist der Vorgänger von 72?",["71","73","62"]],["Welche Zahl liegt zwischen 58 und 60?",["59","57","61"]]],emoji:"📏",warum:"Der Zahlenstrahl macht Abstände und Zahlbeziehungen sichtbar."}
 ],
 ab12:{titel:"Meine Zahlen-Nachbarn",aufgaben:[{typ:"tabelle",text:"Ergänze Vorgänger und Nachfolger.",spalten:["Davor","Zahl","Danach"],zeilen:[["","6",""],["","10",""],["","14",""],["","19",""]]},{typ:"malen",text:"Zeichne ein Zahlenband von 0 bis 10 und markiere die 7.",bild:""}]},
 ab34:{titel:"Zahlenstrahl bis 100",aufgaben:[{typ:"tabelle",text:"Ergänze die Nachbarzahlen.",spalten:["Vorgänger","Zahl","Nachfolger"],zeilen:[["","34",""],["","50",""],["","79",""],["","90",""]]},{typ:"schreiben",text:"Schreibe drei Zahlen auf, die zwischen 40 und 50 liegen. Markiere die größte.",zeilen:3}]}
}),
SOZIAL_EINHEIT({
 id:"l20-mat-zehnerbuendel", titel:"Zehner-Päckchen: Mengen geschickt bündeln", kategorie:"Mathematik",
 ziel12:"Mengen bis 20 zählen und zehn Einer als einen Zehner erkennen",
 ziel34:"Zahlen bis 100 in Zehner und Einer zerlegen und mit Bündelmaterial darstellen",
 material:"Strohhalme oder Steckwürfel, Gummibänder, Zehnerkarten",
 warmup12:"Plättchen in Zehnergruppen schieben",
 warmup34:"Eine Zahl nennen und in Zehner und Einer zerlegen",
 tafel:[{werkzeug:"blitzrechnen",titel:"Zehner und Einer darstellen",fuer:"alle",einstellung:{art:"stellenwert"}}],
 lerntext12:{titel:"Zehn Einer sind ein Zehner",text:"Wir zählen zehn einzelne Plättchen. Dann legen wir sie zusammen. Ein Zehner ist leichter zu sehen als zehn einzelne Dinge."},
 lerntext34:{titel:"Zahlen haben Zehner und Einer",text:"Die Zahl 36 besteht aus drei Zehnern und sechs Einern. Die Stelle zeigt, welchen Wert eine Ziffer hat."},
 uebungen:[
  {titel:"Zehner entdecken",fuer:"12",dauer:"7 Min",kern:["12"],text:"Lege Plättchen. Schiebe immer zehn zusammen und zähle die übrigen Einer.",folie:"Bündele zehn Einer zu einem Zehner.",fragen12:[["Wie viele Einer sind ein Zehner?",["10","5","20"]],["Du hast 10 und 3 Plättchen. Wie viele sind es?",["13","12","10"]],["Was ist mehr?",["Ein Zehner","Fünf Einer","Beides gleich"]]],emoji:"🧺",warum:"Bündeln macht größere Mengen übersichtlich."},
  {titel:"Zahlen zerlegen",fuer:"34",dauer:"7 Min",kern:["34"],text:"Baue die Zahl mit Zehnerstangen und Einerwürfeln. Schreibe die Zerlegung dazu.",folie:"Wie viele Zehner und Einer stecken in der Zahl?",fragen34:[["Wie viele Zehner hat 47?",["4","7","47"]],["36 besteht aus …",["3 Zehnern und 6 Einern","6 Zehnern und 3 Einern","36 Zehnern"]],["Welche Zahl hat 5 Zehner und 2 Einer?",["52","25","502"]]],emoji:"🧮",warum:"Das Stellenwertverständnis ist eine Grundlage für das Rechnen."}
 ],
 ab12:{titel:"Zehner und Einer",aufgaben:[{typ:"tabelle",text:"Zähle und ergänze.",spalten:["Zehner","Einer","Zahl"],zeilen:[["1","2",""],["1","5",""],["0","8",""],["2","0",""]]},{typ:"malen",text:"Male zehn Punkte in einem Rahmen und drei daneben.",bild:""}]},
 ab34:{titel:"Stellenwert-Tabelle",aufgaben:[{typ:"tabelle",text:"Zerlege die Zahlen.",spalten:["Zahl","Zehner","Einer"],zeilen:[["24","",""],["51","",""],["68","",""],["90","",""]]},{typ:"schreiben",text:"Zeichne 42 als vier Zehner und zwei Einer. Schreibe einen Erklärungssatz.",zeilen:3}]}
}),
SOZIAL_EINHEIT({
 id:"l20-mat-geld", titel:"Münzdetektive: Geld erkennen und passend legen", kategorie:"Mathematik",
 ziel12:"1-, 2- und 5-Cent-Münzen unterscheiden und kleine Beträge abzählen",
 ziel34:"Cent- und Eurobeträge bis 5 Euro auf verschiedene Arten legen und vergleichen",
 material:"Spielgeld, Preiskarten, kleine Gegenstände als Waren",
 warmup12:"Münzen sortieren: gleich und verschieden",
 warmup34:"Ein Preis wird gezeigt – welche Münzen passen?",
 tafel:[{werkzeug:"blitzrechnen",titel:"Geldbeträge legen",fuer:"alle",einstellung:{art:"geld"}}],
 lerntext12:{titel:"Münzen sehen unterschiedlich aus",text:"Wir schauen auf Zahl und Größe. Eine 1-Cent-Münze, eine 2-Cent-Münze und eine 5-Cent-Münze haben verschiedene Werte."},
 lerntext34:{titel:"Ein Betrag kann verschieden gelegt werden",text:"50 Cent können aus fünf 10-Cent-Münzen oder zwei 20-Cent-Münzen und einer 10-Cent-Münze bestehen. Wir zählen den Wert, nicht die Anzahl der Münzen."},
 uebungen:[
  {titel:"Münzen sortieren und zählen",fuer:"12",dauer:"7 Min",kern:["12"],text:"Sortiere die Münzen nach ihrem Wert. Lege 1, 2, 5 und 8 Cent und zähle laut.",folie:"Erkenne die Münze und zähle den Wert.",fragen12:[["Welche Münze hat den Wert 2 Cent?",["2-Cent-Münze","5-Cent-Münze","1-Cent-Münze"]],["Wie viel sind 2 Cent und 1 Cent?",["3 Cent","2 Cent","5 Cent"]],["Wie viel sind 5 Cent und 2 Cent?",["7 Cent","6 Cent","8 Cent"]]],emoji:"🪙",warum:"Geldwerte erkennen hilft in Alltagssituationen."},
  {titel:"Beträge passend legen",fuer:"34",dauer:"7 Min",kern:["34"],text:"Lege den Preis mit Spielgeld. Suche, wenn möglich, eine zweite Möglichkeit und vergleiche die Münzen.",folie:"Lege den gleichen Betrag auf zwei Arten.",fragen34:[["Welche Münzen ergeben 1 Euro?",["2 × 50 Cent","1 × 20 Cent","2 × 10 Cent"]],["Wie viel sind 2 Euro und 50 Cent?",["2,50 €","2,05 €","2,20 €"]],["Was ist mehr?",["1,20 €","90 Cent","gleich viel"]]],emoji:"💶",warum:"Beträge auf unterschiedliche Weise darzustellen stärkt das Zahlverständnis."}
 ],
 ab12:{titel:"Münzen zählen",aufgaben:[{typ:"zuordnen",text:"Verbinde den Münzwert mit der passenden Zahl.",links:["1 Cent","2 Cent","5 Cent","10 Cent"],rechts:["10","5","1","2"]},{typ:"luecken",text:"Zähle zusammen.",nummern:true,saetze:["1 Cent + 2 Cent = ___ Cent","5 Cent + 1 Cent = ___ Cent","2 Cent + 2 Cent = ___ Cent"]}]},
 ab34:{titel:"Geldbeträge legen",aufgaben:[{typ:"luecken",text:"Ergänze den fehlenden Betrag.",nummern:true,saetze:["50 Cent + ___ Cent = 1 Euro","2 Euro + ___ Cent = 2,50 Euro","1 Euro + 1 Euro = ___ Euro"]},{typ:"schreiben",text:"Zeichne zwei verschiedene Möglichkeiten, 1 Euro zu legen.",zeilen:4}]}
}),
SOZIAL_EINHEIT({
 id:"l20-mat-formenraum", titel:"Formenforscher: Flächen und Körper entdecken", kategorie:"Mathematik",
 ziel12:"Kreis, Dreieck, Quadrat und Rechteck in der Umgebung erkennen und benennen",
 ziel34:"Flächenformen nach Eigenschaften beschreiben und einfache Körper unterscheiden",
 material:"Formenkarten, Bauklötze, Gegenstände aus dem Klassenraum",
 warmup12:"Im Raum eine runde und eine eckige Form entdecken",
 warmup34:"Einen Körper ertasten und seine Eigenschaften beschreiben",
 tafel:[{werkzeug:"blitzlesen",titel:"Formen erkennen",fuer:"alle",einstellung:{art:"formen"}}],
 lerntext12:{titel:"Formen sind überall",text:"Ein Fenster kann rechteckig sein. Ein Teller ist rund. Wir suchen Formen und fahren ihren Rand mit dem Finger nach."},
 lerntext34:{titel:"Flächen und Körper",text:"Ein Quadrat ist eine Fläche mit vier gleich langen Seiten. Ein Würfel ist ein Körper: Er kann stehen und hat Ecken, Kanten und Flächen."},
 uebungen:[
  {titel:"Formen in der Umgebung",fuer:"12",dauer:"7 Min",kern:["12"],text:"Suche im Raum einen Kreis, ein Rechteck, ein Quadrat und ein Dreieck. Zeige auf den Gegenstand.",folie:"Welche Form erkennst du?",fragen12:[["Welche Form hat keine Ecke?",["Kreis","Dreieck","Quadrat"]],["Wie viele Ecken hat ein Dreieck?",["3","4","2"]],["Welche Form hat vier gleich lange Seiten?",["Quadrat","Kreis","Dreieck"]]],emoji:"🔺",warum:"Formen in der Umwelt wiederzuerkennen stärkt räumliches Denken."},
  {titel:"Körper beschreiben",fuer:"34",dauer:"7 Min",kern:["34"],text:"Untersuche Würfel, Kugel und Quader. Beschreibe, ob sie rollen können und welche Flächen sie haben.",folie:"Fläche oder Körper? Finde die Merkmale.",fragen34:[["Welcher Körper kann rollen?",["Kugel","Würfel","Quader"]],["Wie viele Flächen hat ein Würfel?",["6","4","8"]],["Welche Form hat vier rechte Winkel?",["Rechteck","Kreis","Dreieck"]]],emoji:"🧊",warum:"Eigenschaften helfen, geometrische Formen zu unterscheiden."}
 ],
 ab12:{titel:"Formen-Suche",aufgaben:[{typ:"zuordnen",text:"Verbinde Form und Namen.",links:["○","△","□","▭"],rechts:["Kreis","Dreieck","Quadrat","Rechteck"]},{typ:"malen",text:"Male ein Bild nur aus Kreisen, Dreiecken und Rechtecken.",bild:""}]},
 ab34:{titel:"Formen beschreiben",aufgaben:[{typ:"tabelle",text:"Ergänze die Eigenschaften.",spalten:["Form/Körper","Ecken","Flächen"],zeilen:[["Dreieck","",""],["Rechteck","",""],["Würfel","",""],["Kugel","",""]]},{typ:"schreiben",text:"Erkläre den Unterschied zwischen einer Fläche und einem Körper.",zeilen:3}]}
}),
SOZIAL_EINHEIT({
 id:"l20-lernen-arbeitsplatz", titel:"Arbeitsplatz-Check: Alles hat seinen Platz", kategorie:"Lernen lernen",
 ziel12:"Benötigtes Material erkennen, den Arbeitsplatz vorbereiten und nach der Aufgabe aufräumen",
 ziel34:"Arbeitsmaterial selbstständig organisieren und den Arbeitsplatz mit einer Checkliste überprüfen",
 material:"Federmäppchen, Heft, Buch, Arbeitsblatt, Bild-Checkliste",
 warmup12:"Was gehört auf den Tisch? Drei Dinge auswählen",
 warmup34:"Ein absichtlich unordentlicher Arbeitsplatz wird gemeinsam geprüft",
 tafel:[{werkzeug:"timer",titel:"Zwei-Minuten-Start",fuer:"alle",einstellung:{minuten:2}}],
 lerntext12:{titel:"Ein guter Startplatz",text:"Auf meinem Tisch liegen nur die Dinge, die ich brauche. Ich hole mein Heft und meinen Stift. Nach der Arbeit räume ich alles zurück."},
 lerntext34:{titel:"Material planen und prüfen",text:"Ich lese den Auftrag, lege die passenden Materialien bereit und halte den Tisch übersichtlich. Am Ende prüfe ich die Liste und räume auf."},
 uebungen:[
  {titel:"Bereit zum Start",fuer:"12",dauer:"7 Min",kern:["12"],text:"Höre den Auftrag. Wähle die drei Dinge aus, die du dafür brauchst. Lege sie bereit.",folie:"Was brauche ich für diese Aufgabe?",fragen12:[["Was brauchst du zum Schreiben?",["Bleistift","Ball","Löffel"]],["Was hilft beim Radieren?",["Radiergummi","Lineal","Buch"]],["Was machst du nach der Arbeit?",["Aufräumen","Alles liegen lassen","Material verstecken"]]],emoji:"🎒",warum:"Ein vorbereiteter Arbeitsplatz erleichtert den Einstieg."},
  {titel:"Mein Materialplan",fuer:"34",dauer:"7 Min",kern:["34"],text:"Lies drei Arbeitsaufträge und notiere, welches Material du jeweils brauchst. Prüfe danach deinen Tisch.",folie:"Auftrag lesen – Material wählen – abhaken.",fragen34:[["Für eine Zeichnung brauchst du …",["Bleistift und Buntstifte","Löffel und Teller","Turnschuhe"]],["Was gehört zur Abschlusskontrolle?",["Material zurücklegen","Neues Material holen","Aufgabe vergessen"]],["Was hilft gegen Ablenkung?",["Nur benötigtes Material auf dem Tisch","Alle Spielsachen auf dem Tisch","Viele offene Hefte"]]],emoji:"✅",warum:"Materialorganisation unterstützt selbstständiges Arbeiten."}
 ],
 ab12:{titel:"Mein Startplatz",aufgaben:[{typ:"ankreuzen",text:"Kreuze an, was auf deinen Arbeitstisch gehört.",optionen:["Bleistift","Arbeitsblatt","Radiergummi","Spielzeugauto"]},{typ:"tabelle",text:"Was mache ich zuerst und zum Schluss?",spalten:["Zuerst","Zum Schluss"],zeilen:[["Material holen",""],["","Aufräumen"]]}]},
 ab34:{titel:"Material-Checkliste",aufgaben:[{typ:"tabelle",text:"Plane dein Material.",spalten:["Aufgabe","Das brauche ich"],zeilen:[["Lesen",""],["Schreiben",""],["Rechnen",""]]},{typ:"schreiben",text:"Schreibe drei Schritte auf, mit denen du deinen Arbeitsplatz startklar machst.",zeilen:4}]}
}),
SOZIAL_EINHEIT({
 id:"l20-fach-jahreszeiten", titel:"Jahreszeiten-Labor: Was verändert sich?", kategorie:"Fächerübergreifend",
 ziel12:"Die vier Jahreszeiten anhand typischer Bilder und Merkmale unterscheiden",
 ziel34:"Veränderungen in Natur und Alltag den Jahreszeiten zuordnen und begründen",
 material:"Jahreszeitenbilder, Sortierkarten, Buntstifte",
 warmup12:"Ein Kleidungsstück oder Bild einer Jahreszeit zuordnen",
 warmup34:"Vier Naturbilder vergleichen: Was verändert sich?",
 tafel:[{werkzeug:"blitzlesen",titel:"Jahreszeiten-Wörter",fuer:"alle",einstellung:{art:"woerter"}}],
 lerntext12:{titel:"Das Jahr hat vier Jahreszeiten",text:"Im Frühling wird es wärmer. Im Sommer ist es oft heiß. Im Herbst fallen viele Blätter. Im Winter kann es kalt sein und schneien."},
 lerntext34:{titel:"Die Natur verändert sich im Jahreslauf",text:"Pflanzen, Tiere und Menschen passen sich an die Jahreszeiten an. Wir beobachten Temperatur, Tageslicht, Pflanzen und Kleidung."},
 uebungen:[
  {titel:"Bilder zuordnen",fuer:"12",dauer:"7 Min",kern:["12"],text:"Ordne jedes Bild einer Jahreszeit zu. Nenne ein Merkmal, das du auf dem Bild erkennst.",folie:"Welche Jahreszeit passt zum Bild?",fragen12:[["Wann fallen viele Blätter?",["Herbst","Sommer","Frühling"]],["Wann blühen viele Blumen?",["Frühling","Winter","Herbst"]],["Wann ist es oft besonders warm?",["Sommer","Winter","Herbst"]]],emoji:"🍂",warum:"Bilder und Merkmale helfen, jahreszeitliche Veränderungen wahrzunehmen."},
  {titel:"Merkmale vergleichen",fuer:"34",dauer:"7 Min",kern:["34"],text:"Ordne Beobachtungen zu den Jahreszeiten. Erkläre, woran du deine Entscheidung erkennst.",folie:"Beobachtung nennen und begründen.",fragen34:[["Welche Veränderung passt zum Herbst?",["Blätter färben sich und fallen","Knospen öffnen sich","Tage werden am längsten"]],["Welche Kleidung passt häufig zum Winter?",["Mütze und Schal","Badehose","Sandalen"]],["Wann sind die Tage in der Regel am längsten?",["Sommer","Winter","Herbst"]]],emoji:"🌦️",warum:"Beobachten und Begründen fördert Sachwissen und Sprache."}
 ],
 ab12:{titel:"Mein Jahreszeiten-Kreis",aufgaben:[{typ:"zuordnen",text:"Verbinde Jahreszeit und Merkmal.",links:["Frühling","Sommer","Herbst","Winter"],rechts:["Blätter fallen","Blumen blühen","Es ist oft heiß","Es kann schneien"]},{typ:"malen",text:"Male deine Lieblingsjahreszeit mit zwei passenden Dingen.",bild:""}]},
 ab34:{titel:"Jahreszeiten vergleichen",aufgaben:[{typ:"tabelle",text:"Ergänze passende Beobachtungen.",spalten:["Jahreszeit","Wetter","Natur"],zeilen:[["Frühling","",""],["Sommer","",""],["Herbst","",""],["Winter","",""]]},{typ:"schreiben",text:"Wähle zwei Jahreszeiten und beschreibe einen Unterschied.",zeilen:4}]}
}),
SOZIAL_EINHEIT({
 id:"l20-fach-sinne", titel:"Sinne-Werkstatt: Genau wahrnehmen", kategorie:"Fächerübergreifend",
 ziel12:"Die fünf Sinne benennen und passende Sinnesorgane zuordnen",
 ziel34:"Beschreiben, mit welchem Sinn Informationen aufgenommen werden und mehrere Sinne vergleichen",
 material:"Alltagsgegenstände, Bildkarten, Geräuschdose, Fühlbeutel",
 warmup12:"Ein Geräusch hören und vermuten, was es ist",
 warmup34:"Einen Gegenstand ohne Hinsehen ertasten und Merkmale nennen",
 tafel:[{werkzeug:"blitzlesen",titel:"Sinne und Sinnesorgane",fuer:"alle",einstellung:{art:"woerter"}}],
 lerntext12:{titel:"Mit fünf Sinnen entdecken wir die Welt",text:"Mit den Augen sehen wir. Mit den Ohren hören wir. Mit der Nase riechen wir. Mit der Zunge schmecken wir. Mit der Haut fühlen wir."},
 lerntext34:{titel:"Unsere Sinne sammeln Informationen",text:"Wir nehmen unsere Umgebung mit verschiedenen Sinnen wahr. Manchmal helfen mehrere Sinne zusammen, einen Gegenstand oder eine Situation zu erkennen."},
 uebungen:[
  {titel:"Sinnesorgane zuordnen",fuer:"12",dauer:"7 Min",kern:["12"],text:"Schau dir die Bildkarten an. Verbinde jedes Sinnesorgan mit dem passenden Tun.",folie:"Welcher Sinn hilft dir dabei?",fragen12:[["Womit hörst du Musik?",["Ohren","Augen","Nase"]],["Womit riechst du eine Blume?",["Nase","Haut","Ohren"]],["Womit fühlst du eine raue Oberfläche?",["Haut","Zunge","Augen"]]],emoji:"👀",warum:"Die Sinne bewusst wahrzunehmen hilft beim Beobachten und Beschreiben."},
  {titel:"Wahrnehmung beschreiben",fuer:"34",dauer:"7 Min",kern:["34"],text:"Untersuche einen Gegenstand mit zwei Sinnen. Beschreibe, welche Informationen du jeweils erhältst.",folie:"Ein Gegenstand – verschiedene Sinneseindrücke.",fragen34:[["Welche Information erhältst du durch das Hören?",["Ein Geräusch","Eine Farbe","Einen Geschmack"]],["Welcher Sinn hilft bei der Oberflächenstruktur?",["Tasten","Hören","Riechen"]],["Warum helfen mehrere Sinne?",["Sie ergänzen Informationen","Sie machen alles gleich","Sie ersetzen das Denken"]]],emoji:"🖐️",warum:"Vergleichen und Beschreiben schult genaue Wahrnehmung."}
 ],
 ab12:{titel:"Meine fünf Sinne",aufgaben:[{typ:"zuordnen",text:"Verbinde Sinn und Sinnesorgan.",links:["Sehen","Hören","Riechen","Schmecken","Fühlen"],rechts:["Augen","Ohren","Nase","Zunge","Haut"]},{typ:"malen",text:"Male etwas, das du gern hörst, riechst oder fühlst.",bild:""}]},
 ab34:{titel:"Sinnesprotokoll",aufgaben:[{typ:"tabelle",text:"Beschreibe deine Beobachtung.",spalten:["Gegenstand","Sehen","Fühlen","Hören"],zeilen:[["Schlüssel","","",""],["Papier","","",""],["Becher","","",""]]},{typ:"schreiben",text:"Erkläre an einem Beispiel, wie zwei Sinne zusammenarbeiten.",zeilen:4}]}
})
);
