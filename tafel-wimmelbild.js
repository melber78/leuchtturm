/* ===============================================================
   Tafelbild: Wimmelbild Weihnachtsmarkt (Klasse 1–4)
   Selbst gezeichnete Szene (SVG) mit sehr viel los. Keine Marken:
   JEDES Ding im Bild ist antippbar – dahinter steckt eine Frage
   passend zu Klasse (1–4, 1/2, 3/4) und Fach (Deutsch/Mathe).
   · Feste Aufgaben in A (obj = angetipptes Ding)
   · Dazu automatisch erzeugte Aufgaben aus dem Wort des Dings (W)
     und aus Anzahlen im Bild (Z) – so ist nie „nichts“ dahinter.
   · Suchaufträge (SUCH): lesen und im Bild antippen.
   · Eigene Fragen an ein Ding hängen (nur im Browser gespeichert).
   Punkte: Klasse gegen Ella (bzw. eingestellter Gegner).
   =============================================================== */
(function(){
"use strict";

/* ---------- Wörter zu jedem Ding: „Artikel Sil-ben|Plu-ral|Teil+Teil“ ---------- */
const W = {
    mond: "der Mond|Mon-de", uhr: "die Uhr|Uh-ren", glocke: "die Glo-cke|Glo-cken", voegel: "der Vo-gel|Vö-gel", kirche: "die Kir-che|Kir-chen",
    "haus-rosa": "das Haus|Häu-ser", "haus-gruen": "das Haus|Häu-ser", "haus-gelb": "das Haus|Häu-ser", "haus-blau": "das Haus|Häu-ser", "haus-pink": "das Haus|Häu-ser",
    katze: "die Kat-ze|Kat-zen", "frau-holle": "das Kis-sen|Kis-sen", himmelschlitten: "das Ren-tier|Ren-tie-re", sternschnuppe: "die Stern-schnup-pe|Stern-schnup-pen|Stern+Schnup-pe",
    stern: "der Stern|Ster-ne", baum: "der Tan-nen-baum|Tan-nen-bäu-me|Tan-nen+Baum", kugeln: "die Ku-gel|Ku-geln", geschenke: "das Ge-schenk|Ge-schen-ke",
    waffeln: "die Waf-fel|Waf-feln", kakao: "der Be-cher|Be-cher", kerzen: "die Ker-ze|Ker-zen", lebkuchen: "das Leb-ku-chen-herz|Leb-ku-chen-her-zen|Leb-ku-chen+Herz",
    verkaeufer: "der Ver-käu-fer|Ver-käu-fer", laterne: "die La-ter-ne|La-ter-nen", karussell: "das Ka-rus-sell|Ka-rus-sells",
    briefkasten: "der Brief-kas-ten|Brief-käs-ten|Brief+Kas-ten", wunschkind: "der Wunsch-zet-tel|Wunsch-zet-tel|Wunsch+Zet-tel", eichhoernchen: "das Eich-hörn-chen|Eich-hörn-chen",
    schneemann: "der Schnee-mann|Schnee-män-ner|Schnee+Mann", hund: "der Hund|Hun-de", "frau-berger": "die Frau|Frau-en", handschuh: "der Hand-schuh|Hand-schu-he|Hand+Schuh",
    paul: "der Jun-ge|Jun-gen", schwester: "das Mäd-chen|Mäd-chen", schlitten: "der Schlit-ten|Schlit-ten", kopfueber: "der Stie-fel|Stie-fel", rutscher: "der Rut-scher|Rut-scher",
    schneeengel: "der Schnee-en-gel|Schnee-en-gel|Schnee+En-gel", schneeball: "der Schnee-ball|Schnee-bäl-le|Schnee+Ball", kinderwagen: "der Kin-der-wa-gen|Kin-der-wa-gen|Kin-der+Wa-gen",
    vater: "der Va-ter|Vä-ter", trompeter: "die Trom-pe-te|Trom-pe-ten", weihnachtsmann: "der Weih-nachts-mann|Weih-nachts-män-ner", sack: "der Sack|Sä-cke",
    pinguin: "der Pin-gu-in|Pin-gu-i-ne", eisbahn: "die Eis-bahn|Eis-bah-nen|Eis+Bahn", laeufer: "der Schlitt-schuh|Schlitt-schu-he", gefallen: "das Kind|Kin-der",
    opa: "die Zei-tung|Zei-tun-gen", "mann-baum": "der Mann|Män-ner", "kind-gelb": "die Müt-ze|Müt-zen", "mann-hut": "der Hut|Hü-te", "kind-zopf": "der Zopf|Zöp-fe",
    "frau-schal": "die Frau|Frau-en", "kind-winkt": "das Kind|Kin-der", "kind-gruen": "die Ja-cke|Ja-cken", "kind-gelbjacke": "die Ja-cke|Ja-cken", "kind-schlange": "das Kind|Kin-der",
    "kind-zettel": "der Zet-tel|Zet-tel", tannen: "die Tan-ne|Tan-nen", eule: "die Eu-le|Eu-len", huette: "die Hüt-te|Hüt-ten", fuchs: "der Fuchs|Füch-se", reh: "das Reh|Re-he",
    vogelhaus: "das Vo-gel-haus|Vo-gel-häu-ser|Vo-gel+Haus", skifahrer: "der Ski-fah-rer|Ski-fah-rer|Ski+Fah-rer", schneeburg: "die Schnee-burg|Schnee-bur-gen|Schnee+Burg",
    polizist: "der Po-li-zist|Po-li-zis-ten", luftballon: "der Luft-bal-lon|Luft-bal-lons|Luft+Bal-lon", schaufel: "die Schau-fel|Schau-feln", teich: "der Teich|Tei-che",
    enten: "die En-te|En-ten", brot: "das Brot|Bro-te", tueten: "die Tü-te|Tü-ten", wagen: "der Wa-gen|Wa-gen", lok: "die Lo-ko-mo-ti-ve|Lo-ko-mo-ti-ven", oma: "die O-ma|O-mas",
    pferdeschlitten: "der Pfer-de-schlit-ten|Pfer-de-schlit-ten", pferd: "das Pferd|Pfer-de", wichtel: "der Wich-tel|Wich-tel", "q-giraffe": "die Gi-raf-fe|Gi-raf-fen", "q-fisch": "der Fisch|Fi-sche", "q-schwein": "das Schwein|Schwei-ne", "q-kuh": "die Kuh|Kü-he", "q-badehose": "die Ba-de-ho-se|Ba-de-ho-sen|Ba-de+Ho-se", "q-kaktus": "der Kak-tus|Kak-teen", fernglas: "das Fern-glas|Fern-glä-ser|Fern+Glas", brezel: "die Bre-zel|Bre-zeln", iglu: "das I-glu|I-glus", hase: "der Ha-se|Ha-sen"
};
/* ---------- Was man im Bild zählen kann ---------- */
const Z = {
    voegel: [4, "Vögel auf dem Kirchendach"], kugeln: [12, "Kugeln am Weihnachtsbaum"], geschenke: [3, "Geschenke unter dem Baum"], kerzen: [8, "Kerzen am Kerzenstand"],
    lebkuchen: [6, "Lebkuchenherzen am Stand"], himmelschlitten: [4, "Rentiere am Himmel"], tannen: [6, "Tannen auf dem Hügel"], enten: [3, "Enten auf dem Teich"],
    vogelhaus: [3, "Vögel am Vogelhaus"], wagen: [3, "Wagen hinter der Lok"], schneeburg: [2, "Kinder hinter der Schneeburg"], "haus-gruen": [6, "Fenster am grünen Haus"],
    "haus-blau": [12, "Fenster am blauen Haus"], "haus-rosa": [4, "Fenster am rosa Haus"], "haus-gelb": [3, "Fenster am gelben Haus"], "haus-pink": [5, "Fenster am pinken Haus"],
    karussell: [4, "Pferde am Karussell"], schneemann: [3, "Knöpfe am Schneemann"], eisbahn: [3, "Kinder auf der Eisbahn"], pferdeschlitten: [3, "Menschen im Pferdeschlitten"]
};

/* ---------- Feste Aufgaben ----------
   kl: 1–4 · f: d/m · obj: Ding im Bild · art: wahl (o: erste = richtig) · rf (r, l) */
const A = [
// Klasse 1 · Deutsch
{ kl: 1, f: "d", obj: "schneemann", art: "wahl", t: "Klatscht mit: <b>Schnee-mann</b>. Wie viele Silben hat das Wort?", o: ["2", "1", "3", "4"] },
{ kl: 1, f: "d", obj: "lebkuchen", art: "wahl", t: "Klatscht mit: <b>Leb-ku-chen</b>. Wie viele Silben hat das Wort?", o: ["3", "2", "4", "1"] },
{ kl: 1, f: "d", obj: "haus-rosa", art: "wahl", t: "Welches Wort reimt sich auf <b>Maus</b>?", o: ["Haus", "Mond", "Mann", "Hut"] },
{ kl: 1, f: "d", obj: "hund", art: "wahl", t: "Welches Wort reimt sich auf <b>Hund</b>?", o: ["Mund", "Hand", "Hut", "Huhn"] },
{ kl: 1, f: "d", obj: "eule", art: "wahl", t: "Hier sitzt eine Eule – wie Ella! Mit welchem Laut beginnt <b>Eule</b>?", o: ["Eu", "E", "U", "O"] },
// Klasse 1 · Mathe
{ kl: 1, f: "m", obj: "kugeln", art: "wahl", t: "Wie viele <b>rote</b> Kugeln hängen am Baum?", o: ["5", "4", "6", "3"] },
{ kl: 1, f: "m", obj: "kugeln", art: "wahl", t: "Gibt es mehr <b>goldene</b> oder mehr <b>blaue</b> Kugeln?", o: ["mehr goldene", "mehr blaue", "gleich viele"] },
{ kl: 1, f: "m", obj: "voegel", art: "wahl", t: "Auf dem Kirchendach sitzen Vögel. Ein Vogel fliegt weg. Wie viele bleiben sitzen?", o: ["3", "4", "2", "5"] },
{ kl: 1, f: "m", obj: "kerzen", art: "wahl", t: "Eine Kerze ist ausgegangen. Wie viele Kerzen brennen noch?", o: ["7", "8", "6", "9"] },
{ kl: 1, f: "m", obj: "waffeln", art: "wahl", t: "Wie viele Buden mit Dach hat der Weihnachtsmarkt?", o: ["4", "3", "5", "6"] },
{ kl: 1, f: "m", obj: "weihnachtsmann", art: "wahl", t: "Wie viele Kinder warten beim Weihnachtsmann?", o: ["3", "2", "4", "5"] },
{ kl: 1, f: "m", obj: "wagen", art: "wahl", t: "In jedem Wagen sitzen Kinder. Wie viele Kinder fahren insgesamt mit?", o: ["6", "5", "7", "4"] },
{ kl: 1, f: "m", obj: "pinguin", art: "wahl", t: "Ein Pinguin hat 2 Füße. Wie viele Füße haben 3 Pinguine?", o: ["6", "5", "4", "8"] },
{ kl: 1, f: "m", obj: "q-badehose", art: "wahl", t: "Der Mann in Badehose friert. Er zieht 4 Pullover an und dann noch 3. Wie viele Pullover trägt er?", o: ["7", "6", "8", "1"] },
// Klasse 2 · Deutsch
{ kl: 2, f: "d", obj: "schneemann", art: "rf", t: "Der Schneemann hat einen roten Schal.", r: true, l: "Richtig – sein Schal ist rot." },
{ kl: 2, f: "d", obj: "voegel", art: "rf", t: "Auf dem Dach der Kirche sitzen drei Vögel.", r: false, l: "Falsch – es sind vier Vögel." },
{ kl: 2, f: "d", obj: "lebkuchen", art: "wahl", t: "Welches Wort kommt im ABC zuerst?", o: ["Kakao", "Kerzen", "Lebkuchen", "Waffeln"], l: "Ka… kommt vor Ke…, weil a vor e kommt." },
{ kl: 2, f: "d", obj: "weihnachtsmann", art: "rf", t: "Der Weihnachtsmann trägt eine grüne Mütze.", r: false, l: "Falsch – seine Mütze ist rot." },
{ kl: 2, f: "d", obj: "eule", art: "rf", t: "Die Eule sitzt auf dem Dach der Hütte.", r: false, l: "Falsch – sie sitzt in einer Tanne." },
// Klasse 2 · Mathe
{ kl: 2, f: "m", obj: "kugeln", art: "wahl", t: "Wie viele Kugeln hängen insgesamt am Baum?", o: ["12", "11", "13", "14"] },
{ kl: 2, f: "m", obj: "kakao", art: "wahl", t: "Lies die Preise. Ein Kakao und eine Waffel kosten zusammen …", o: ["5 €", "4 €", "6 €", "7 €"] },
{ kl: 2, f: "m", obj: "lebkuchen", art: "wahl", t: "Lena kauft ein Lebkuchenherz und bezahlt mit 10 €. Wie viel Geld bekommt sie zurück?", o: ["6 €", "4 €", "5 €", "7 €"] },
{ kl: 2, f: "m", obj: "uhr", art: "wahl", t: "Wie spät ist es auf der Kirchturmuhr?", o: ["halb fünf", "halb vier", "halb sechs", "sechs Uhr"] },
{ kl: 2, f: "m", obj: "kerzen", art: "wahl", t: "Welche Malaufgabe passt zu den Kerzen?", o: ["2 · 4", "2 + 4", "4 · 4", "2 · 3"] },
{ kl: 2, f: "m", obj: "waffeln", art: "wahl", t: "Wie viel kosten zwei Waffeln <b>mit Sahne</b>?", o: ["8 €", "6 €", "7 €", "9 €"] },
{ kl: 2, f: "m", obj: "haus-blau", art: "wahl", t: "Wie viele Fenster <b>leuchten</b> am blauen Haus?", o: ["11", "12", "10", "13"] },
{ kl: 2, f: "m", obj: "eisbahn", art: "wahl", t: "Jedes Kind auf der Eisbahn trägt zwei Schlittschuhe. Wie viele Schlittschuhe sind das?", o: ["6", "5", "8", "9"] },
{ kl: 2, f: "m", obj: "karussell", art: "wahl", t: "Lies das Schild am Karussell. Drei Kinder fahren einmal. Wie viel kostet das zusammen?", o: ["6 €", "5 €", "8 €", "3 €"] },
{ kl: 2, f: "m", obj: "wagen", art: "wahl", t: "In jedem Wagen sitzen 2 Kinder. Welche Aufgabe passt?", o: ["3 · 2", "3 + 2", "2 · 2", "3 · 3"] },
// Klasse 3 · Deutsch
{ kl: 3, f: "d", obj: "kerzen", art: "rf", t: "Am Kerzenstand stehen mehr als zehn Kerzen.", r: false, l: "Falsch – es sind acht Kerzen." },
{ kl: 3, f: "d", obj: "hund", art: "rf", t: "Der Hund schnüffelt am Schneemann.", r: true, l: "Richtig." },
{ kl: 3, f: "d", obj: "laeufer", art: "wahl", t: "Welches Wort ist ein <b>Verb</b>?", o: ["gleiten", "Eisbahn", "glatt", "Kufe"] },
{ kl: 3, f: "d", obj: "schneemann", art: "wahl", t: "Welches Wort ist ein <b>Adjektiv</b>?", o: ["rund", "Schal", "Mütze", "bauen"] },
{ kl: 3, f: "d", obj: "glocke", art: "wahl", t: "Die Glocken läuten. – Wie heißt der Satz in der Vergangenheit? Die Glocken …", o: ["läuteten", "lauteten", "läuten", "geläutet"] },
{ kl: 3, f: "d", obj: "trompeter", art: "wahl", t: "Welches Wort ist ein <b>Nomen</b>?", o: ["Trompete", "laut", "spielen", "fröhlich"] },
{ kl: 3, f: "d", obj: "schneeburg", art: "rf", t: "Vor der Schneeburg liegen Schneebälle bereit.", r: true, l: "Richtig – links neben der Mauer." },
{ kl: 3, f: "d", obj: "fuchs", art: "wahl", t: "Der Fuchs ist schlau. – Welches Wort ist das <b>Adjektiv</b>?", o: ["schlau", "Fuchs", "ist", "der"] },
// Klasse 3 · Mathe
{ kl: 3, f: "m", obj: "kerzen", art: "wahl", t: "Lies den Preis. Wie viel kosten drei Kerzen?", o: ["15 €", "12 €", "18 €", "20 €"] },
{ kl: 3, f: "m", obj: "uhr", art: "wahl", t: "Es ist Nachmittag. Der Markt schließt um 20 Uhr. Wie lange hat er noch geöffnet?", o: ["3 h 30 min", "3 h", "4 h", "4 h 30 min"] },
{ kl: 3, f: "m", obj: "kakao", art: "wahl", t: "Familie Berger (2 Erwachsene, 2 Kinder) trinkt je einen Kakao. Sie bezahlen mit 20 €. Rückgeld?", o: ["12 €", "10 €", "14 €", "16 €"] },
{ kl: 3, f: "m", obj: "kugeln", art: "wahl", t: "Drei Kinder haben die Kugeln am Baum aufgehängt – jedes gleich viele. Wie viele Kugeln hat jedes Kind aufgehängt?", o: ["4", "3", "5", "6"] },
{ kl: 3, f: "m", obj: "lebkuchen", art: "wahl", t: "Wie viele Lebkuchenherzen bekommt man für 20 €?", o: ["5", "4", "6", "8"] },
{ kl: 3, f: "m", obj: "waffeln", art: "wahl", t: "Bis jetzt wurden 48 Waffeln verkauft. Bis zum Abend kommen noch 37 dazu. Wie viele Waffeln sind es dann?", o: ["85", "75", "84", "95"] },
{ kl: 3, f: "m", obj: "eisbahn", art: "wahl", t: "Eine Runde auf der Eisbahn dauert 30 Sekunden. Wie lange dauern 4 Runden?", o: ["2 min", "1 min", "3 min", "120 min"] },
{ kl: 3, f: "m", obj: "kirche", art: "wahl", t: "Der Weihnachtsbaum ist 8 m hoch. Der Kirchturm ist doppelt so hoch. Wie hoch ist der Kirchturm?", o: ["16 m", "10 m", "18 m", "4 m"] },
{ kl: 3, f: "m", obj: "karussell", art: "wahl", t: "Eine Karussellfahrt dauert 3 Minuten. Wie viele Fahrten schafft das Karussell in einer halben Stunde?", o: ["10", "6", "15", "30"] },
{ kl: 3, f: "m", obj: "lok", art: "wahl", t: "Alle Kinder im Zug sind einmal gefahren. Eine Fahrt kostet 3 €. Wie viel Geld ist das?", o: ["18 €", "15 €", "9 €", "21 €"] },
{ kl: 3, f: "m", obj: "hund", art: "wahl", t: "Der Hund frisst jeden Tag 3 Würstchen. Wie viele Würstchen frisst er in einer Woche?", o: ["21", "18", "24", "10"] },
{ kl: 3, f: "m", obj: "eichhoernchen", art: "wahl", t: "Das Eichhörnchen versteckt jeden Tag 8 Nüsse. Nach wie vielen Tagen hat es 56 Nüsse versteckt?", o: ["7", "6", "8", "9"] },
// Klasse 4 · Deutsch
{ kl: 4, f: "d", obj: "eisbahn", art: "rf", t: "Auf der Eisbahn sind genau drei Kinder.", r: true, l: "Richtig – eins davon ist hingefallen." },
{ kl: 4, f: "d", obj: "mond", art: "wahl", t: "<u>Am Abend</u> leuchten die Sterne. – Welches Satzglied ist unterstrichen?", o: ["Zeitangabe (Wann?)", "Ortsangabe (Wo?)", "Subjekt (Wer?)", "Prädikat"] },
{ kl: 4, f: "d", obj: "waffeln", art: "wahl", t: "Warum schreibt man <b>Waffel</b> mit ff?", o: ["Vor ff steht ein kurzer Selbstlaut.", "Vor ff steht ein langer Selbstlaut.", "Weil es ein Nomen ist.", "Wegen der Endung -el."] },
{ kl: 4, f: "d", obj: "kakao", art: "wahl", t: "Wo stehen die Redezeichen richtig?", o: ["Der Verkäufer ruft: „Heißer Kakao!“", "Der Verkäufer ruft „Heißer Kakao!“", "„Der Verkäufer ruft: Heißer Kakao!“", "Der Verkäufer „ruft: Heißer Kakao!“"] },
{ kl: 4, f: "d", obj: "schlitten", art: "wahl", t: "Die Kinder fahren Schlitten. – Wie heißt der Satz im Perfekt?", o: ["Die Kinder sind Schlitten gefahren.", "Die Kinder haben Schlitten gefahren.", "Die Kinder fuhren Schlitten.", "Die Kinder werden Schlitten fahren."] },
{ kl: 4, f: "d", obj: "lok", art: "wahl", t: "Welches Wort gehört <b>nicht</b> zur Wortfamilie <b>fahren</b>?", o: ["Farbe", "Fahrt", "Fahrkarte", "Zugfahrt"] },
{ kl: 4, f: "d", obj: "verkaeufer", art: "wahl", t: "Paul kauft einen Kakao weil ihm kalt ist. – Wo fehlt das Komma?", o: ["vor „weil“", "nach „Paul“", "nach „weil“", "vor „kalt“"] },
{ kl: 4, f: "d", obj: "laterne", art: "wahl", t: "das glitzern der lichter ist schön. – Welche Wörter schreibt man groß?", o: ["Das, Glitzern, Lichter", "Das, Lichter", "Das, Glitzern", "Das, Glitzern, Lichter, Schön"] },
{ kl: 4, f: "d", obj: "weihnachtsmann", art: "wahl", t: "Der Weihnachtsmann ___ den Kindern gestern Geschenke. Welches Wort passt?", o: ["brachte", "bringte", "brang", "gebracht"] },
{ kl: 4, f: "d", obj: "enten", art: "wahl", t: "Die Enten rutschen über das Eis. – Wie heißt der Satz im Präteritum?", o: ["Die Enten rutschten über das Eis.", "Die Enten rutschen über das Eis.", "Die Enten sind gerutscht.", "Die Enten rutschteten über das Eis."] },
// Klasse 4 · Mathe
{ kl: 4, f: "m", obj: "waffeln", art: "wahl", t: "Mit 20 € kauft Paul 2 Waffeln mit Sahne und 3 Kakao. Wie viel Geld bekommt er zurück?", o: ["6 €", "4 €", "8 €", "14 €"] },
{ kl: 4, f: "m", obj: "uhr", art: "wahl", t: "Die Kirchturmuhr zeigt eine Zeit am Nachmittag. Wie schreibt man sie digital?", o: ["16:30", "4:30", "15:30", "17:30"] },
{ kl: 4, f: "m", obj: "uhr", art: "wahl", t: "Der Markt öffnet um 11 Uhr und schließt um 20 Uhr. Wie viele Stunden ist er geöffnet?", o: ["9", "8", "10", "11"] },
{ kl: 4, f: "m", obj: "kerzen", art: "wahl", t: "Heute wurden 128 Kerzen verkauft. Wie viel Geld hat der Kerzenstand eingenommen?", o: ["640 €", "600 €", "540 €", "650 €"] },
{ kl: 4, f: "m", obj: "lebkuchen", art: "wahl", t: "Ein Lebkuchenherz wiegt 250 g. Wie schwer sind alle Herzen am Stand zusammen?", o: ["1 kg 500 g", "1 kg 250 g", "1 kg", "2 kg"] },
{ kl: 4, f: "m", obj: "eisbahn", art: "wahl", t: "Die Eisbahn ist 24 m lang und 12 m breit. Wie lang ist der Zaun rundherum?", o: ["72 m", "36 m", "48 m", "288 m"] },
{ kl: 4, f: "m", obj: "kugeln", art: "wahl", t: "In einen Karton passen so viele Kugeln, wie am Baum hängen. Wie viele Kartons braucht man für 96 Kugeln?", o: ["8", "6", "7", "9"] },
{ kl: 4, f: "m", obj: "schlitten", art: "wahl", t: "Paul zieht den Schlitten 350 m zum Markt und denselben Weg zurück. Ist das mehr als 1 km?", o: ["weniger als 1 km", "mehr als 1 km", "genau 1 km"], l: "350 m + 350 m = 700 m" },
{ kl: 4, f: "m", obj: "himmelschlitten", art: "wahl", t: "Wie viele Beine haben alle Rentiere am Himmel und der Weihnachtsmann zusammen?", o: ["18", "16", "20", "14"] },
{ kl: 4, f: "m", obj: "karussell", art: "wahl", t: "Bei jeder Fahrt dreht sich das Karussell 12-mal. Wie oft dreht es sich bei 15 Fahrten?", o: ["180", "170", "150", "190"] },
{ kl: 4, f: "m", obj: "q-kuh", art: "wahl", t: "Die Kuh läuft 4 Runden Schlittschuh. Eine Runde ist 125 m lang. Wie weit ist sie gelaufen?", o: ["500 m", "450 m", "5 km", "129 m"] },
{ kl: 4, f: "m", obj: "lok", art: "wahl", t: "Der Zug fährt eine Runde von 450 m. Wie weit fährt er in 8 Runden?", o: ["3 km 600 m", "3 km 200 m", "36 km", "4 km"] }
];

/* ---------- Suchaufträge: lesen und im Bild antippen ---------- */
const SUCH = [
{ kl: 1, lesen: "Mond", ziel: ["mond"] }, { kl: 1, lesen: "Hund", ziel: ["hund"] }, { kl: 1, lesen: "Uhr", ziel: ["uhr"] }, { kl: 1, lesen: "Eule", ziel: ["eule"] },
{ kl: 1, lesen: "Hase", ziel: ["hase"] }, { kl: 1, lesen: "Iglu", ziel: ["iglu"] }, { kl: 1, lesen: "Reh", ziel: ["reh"] }, { kl: 1, lesen: "Pinguin", ziel: ["pinguin"] },
{ kl: 1, lesen: "Katze", ziel: ["katze"] }, { kl: 1, lesen: "Sack", ziel: ["sack", "weihnachtsmann"] }, { kl: 1, lesen: "Enten", ziel: ["enten"] }, { kl: 1, lesen: "Lok", ziel: ["lok"] }, { kl: 1, lesen: "Brezel", ziel: ["brezel"] },
{ kl: 2, lesen: "Tippe auf das Kind mit der gelben Mütze.", ziel: ["kind-gelb"] }, { kl: 2, lesen: "Jemand hat einen Handschuh verloren. Finde ihn!", ziel: ["handschuh"] },
{ kl: 2, lesen: "Tippe auf den Mann, der einen Baum trägt.", ziel: ["mann-baum"] }, { kl: 2, lesen: "Ein Tier schaut aus dem Fenster. Tippe darauf.", ziel: ["katze"] },
{ kl: 2, lesen: "Tippe auf das Kind, das einen Wunschzettel einwirft.", ziel: ["wunschkind", "briefkasten"] }, { kl: 2, lesen: "Ein Tier sitzt auf einem Dach und frisst eine Nuss.", ziel: ["eichhoernchen"] },
{ kl: 2, lesen: "Tippe auf den Polizisten.", ziel: ["polizist"] }, { kl: 2, lesen: "Ein Kind schaut durch ein Fernglas.", ziel: ["fernglas"] }, { kl: 2, lesen: "Finde das Kind mit dem roten Luftballon.", ziel: ["luftballon"] },
{ kl: 3, lesen: "Paul trägt eine grüne Jacke. Er zieht einen Schlitten. Auf dem Schlitten sitzt seine kleine Schwester. Tippe auf Paul.", ziel: ["paul"] },
{ kl: 3, lesen: "Ein Kind ist auf dem Eis hingefallen. Tippe darauf.", ziel: ["gefallen"] },
{ kl: 3, lesen: "Ein Kind ist kopfüber in den Schnee gefallen. Nur seine Beine schauen heraus.", ziel: ["kopfueber"] },
{ kl: 3, lesen: "Ein Kind liegt im Schnee und macht einen Schneeengel.", ziel: ["schneeengel"] },
{ kl: 3, lesen: "Ein Mann schippt Schnee. Tippe auf ihn.", ziel: ["schaufel"] },
{ kl: 3, lesen: "Eine Frau mit Gehstock winkt dem Zug zu.", ziel: ["oma"] },
{ kl: 3, lesen: "Ein Kind sitzt auf den Schultern seines Vaters.", ziel: ["vater"] },
{ kl: 4, lesen: "Frau Berger hat sich eine Waffel gekauft. Nun sucht sie ihren Hund. Er trägt ein rotes Halsband und schnüffelt gerade an etwas, das bald schmilzt. Tippe auf den Hund.", ziel: ["hund"] },
{ kl: 4, lesen: "Auf einer Bank sitzt jemand und liest Zeitung. Tippe auf diese Person.", ziel: ["opa"] },
{ kl: 4, lesen: "In einem Fenster schüttelt eine Frau ihr Kissen aus – fast wie Frau Holle.", ziel: ["frau-holle"] },
{ kl: 4, lesen: "Im Wald schleicht ein Tier mit rotem Fell und spitzen Ohren um die Hütte.", ziel: ["fuchs"] },
{ kl: 4, lesen: "Ein Kind kauert in einem Haus aus Schnee und schaut heraus.", ziel: ["iglu"] },
{ kl: 4, lesen: "Am Himmel ist etwas zu sehen, das nur einen Augenblick lang leuchtet. Wer es sieht, darf sich etwas wünschen.", ziel: ["sternschnuppe"] }
];

/* ---------- Spaß: Quatsch-Sätze, Rätsel, Witze, Sprüche, Wichtel ---------- */
const STIMMT = ["Der Schneemann hat einen roten Schal.", "Auf dem Kirchendach sitzen vier Vögel.", "Die Eule sitzt in einer Tanne.", "Ein Hund schnüffelt am Schneemann.",
    "Am Himmel fliegt ein Schlitten.", "Der Weihnachtsmann hat einen Sack.", "Auf der Eisbahn ist ein Kind hingefallen.", "Im Fenster sitzt eine Katze.", "Die Lok zieht drei Wagen.",
    "Auf dem Teich stehen drei Enten.", "Ein Mann trägt einen Tannenbaum.", "Ein Kind schaut durch ein Fernglas.", "Ein Becher Kakao kostet 2 €.", "Das Karussell hat vier Pferde.",
    "Ein Mädchen füttert die Enten.", "Auf einem Dach sitzt ein Schwein mit Mütze.", "Eine Kuh fährt Schlittschuh.", "Ein Fisch fliegt am Himmel."];
const QUATSCH = ["Der Schneemann isst ein Eis am Stiel.", "Die Enten tragen Fahrradhelme.", "Der Weihnachtsmann sitzt auf dem Mond.", "Ein Elefant verkauft Waffeln.",
    "Die Lok fliegt über die Kirche.", "Der Hund trägt eine Krone.", "Die Katze fährt Karussell.", "Der Polizist trägt einen Badeanzug.", "Im Iglu wohnt ein Krokodil.",
    "Das Reh liest Zeitung.", "Der Pinguin verkauft Lebkuchen.", "Die Eule trägt eine Brille.", "Der Tannenbaum steht auf dem Kopf.", "Die Glocke hängt am Karussell."];
const RAETSEL = [
    { ziel: "hund", t: "Ich habe vier Beine und ein rotes Halsband. Ich schnüffle gern an kalten Sachen." },
    { ziel: "eule", t: "Ich sitze in einem Baum, habe große Augen und schlafe am Tag." },
    { ziel: "glocke", t: "Ich hänge hoch oben und mache Ding-dong." },
    { ziel: "pinguin", t: "Ich bin schwarz-weiß, kann nicht fliegen und helfe Kindern auf dem Eis." },
    { ziel: "iglu", t: "Ich bin ein Haus aus Schnee." },
    { ziel: "lok", t: "Ich ziehe drei Wagen und mache tschu-tschu." },
    { ziel: "uhr", t: "Ich habe zwei Zeiger, aber keine Hände." },
    { ziel: "mond", t: "Ich leuchte nachts am Himmel und bin rund wie ein Käse." },
    { ziel: "sack", t: "Ich bin voller Geschenke, und der Weihnachtsmann trägt mich." },
    { ziel: "vogelhaus", t: "Ich habe ein Dach, aber keine Tür. Vögel holen sich bei mir Futter." },
    { ziel: "briefkasten", t: "Ich habe einen Schlitz und schlucke Briefe – am liebsten Wunschzettel." },
    { ziel: "karussell", t: "Ich drehe mich immer im Kreis, und Kinder reiten auf mir." },
    { ziel: "schneemann", t: "Ich habe eine Karottennase und Angst vor der Sonne." },
    { ziel: "laterne", t: "Ich stehe am Weg und mache abends Licht." },
    { ziel: "teich", t: "Im Sommer kann man in mir baden, im Winter stehen Enten auf mir." },
    { ziel: "huette", t: "Ich stehe im Wald, bin aus Holz und aus meinem Schornstein kommt Rauch." }
];
const WITZE = ["Was ist weiß und stört beim Essen? – Eine Lawine!", "Wie nennt man einen Schneemann mit Sonnenbrand? – Pfütze!", "Was ist grün und klopft an die Tür? – Ein Klopfsalat!",
    "Was ist braun, klebrig und läuft durch die Wüste? – Ein Karamel!", "Was liegt am Strand und spricht undeutlich? – Eine Nuschel!", "Was ist orange und wandert durch die Berge? – Eine Wanderine!",
    "Welcher Bus ist über den großen Ozean gefahren? – Kolumbus!", "Was sagt der große Stift zum kleinen Stift? – Wachs mal, Stift!", "Was ist rot und schlecht für die Zähne? – Ein Ziegelstein!",
    "Warum können Geister so schlecht lügen? – Weil man durch sie hindurchsehen kann!", "Was sitzt im Baum und winkt? – Ein Huhu!", "Was macht ein Pirat am Computer? – Er drückt die Enter-Taste!"];
const SPRUCH = {
    hund: "Wuff! Schnee schmeckt nach Vanille!", schneemann: "Brrr … mir ist kalt. Ach nee, ich bin ja aus Schnee!", pinguin: "Ich bin hier der Eis-Profi!", eule: "Uhu! Ich meine: Hurra!",
    weihnachtsmann: "Ho, ho, ho! Ganz genau!", katze: "Miau. Ich bewache das Fenster.", reh: "Pssst – ich bin eigentlich gar nicht hier.", fuchs: "Ich bin nur zum Kakao-Trinken hier.",
    lok: "Tschu-tschuuuu! Alles richtig!", pferd: "Wiiieher! Ich bräuchte Winterreifen.", gefallen: "Autsch! Aber ich steh gleich wieder auf.", kopfueber: "Hallo? Hier unten ist es so dunkel!",
    hase: "Ich hoppel heute mal Schlittschuh.", enten: "Quak! Wer hat das Wasser so hart gemacht?", glocke: "Ding-dong! Richtig!", mond: "Ich hab euch die ganze Zeit zugeschaut!",
    eichhoernchen: "Meine Nuss! Meine! Aber gut gemacht!", trompeter: "Tätärätää! Richtig!", schneeball: "Achtung, gleich fliegt der nächste!", vater: "Mein Rücken freut sich auf Feierabend.",
    polizist: "Halt! Hier wird richtig gerechnet!", kuh: "Muuuh!", skifahrer: "Juhuuu, aus dem Weg!", stern: "Ich strahle extra für euch!", uhr: "Tick-tack, das ging schnell!"
};
const JUBEL = ["Super!", "Stark gemacht!", "Ihr seid echte Wimmel-Profis!", "Richtig – weiter so!", "Klasse!", "Volltreffer!"];
const QUATSCH_SPRUCH = { "q-giraffe": "Eine Giraffe? Die wollte nur mal über die Dächer gucken!", "q-fisch": "Ein fliegender Fisch – der hat sich den Rentieren angeschlossen!",
    "q-schwein": "Ein Schwein mit Weihnachtsmütze auf dem Dach – Quatsch!", "q-kuh": "Eine Kuh auf Schlittschuhen – Muuuh!", "q-badehose": "Badehose und Sonnenschirm im Schnee? Brrr – Quatsch!",
    "q-kaktus": "Ein Kaktus mit Lichterkette – der wollte auch mal Weihnachtsbaum sein!" };
const VERSTECKE = [[424, 214, .9], [1508, 634, .85], [840, 594, .8], [1122, 676, .8], [244, 454, .7], [1062, 942, .8], [1738, 472, .75], [1832, 794, .8], [346, 1004, .8], [608, 262, .75], [128, 600, .8], [1902, 470, .7]];

/* ---------- Zustand ---------- */
const S = { kl: "2", fach: "dm", schnee: true, silben: false, haken: true, eigene: [], ziel: 10, belohnungen: "", sterne: {} };
try { Object.assign(S, JSON.parse(localStorage.getItem("tb_wimmel") || "{}")); } catch (x) {}
if (!Array.isArray(S.eigene) || S.eigene.some(e => !e.obj)) S.eigene = (S.eigene || []).filter(e => e && e.obj);
function merken(){ try { localStorage.setItem("tb_wimmel", JSON.stringify(S)); } catch (x) {} }
const R = { punkte: [0, 0], erledigt: new Set(), offen: null, finde: null, klZaehler: 0, fachZaehler: {}, suchIdx: {}, haken: [], waehlen: false, geschenke: 0, quatsch: new Set(), wichtel: -1, feier: false };
if (!S.sterne || typeof S.sterne !== "object") S.sterne = {};
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const mischen = l => { const a = l.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const zufall = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const seiten = () => (window.tbSeiten && window.tbSeiten()) || ["Klasse", "🦉 Ella"];
const zahl = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");

/* ---------- Automatische Aufgaben ---------- */
function wort(id){
    const [kopf, pl, teile] = (W[id] || "das Ding|Din-ge").split("|"), sp = kopf.indexOf(" ");
    const art = kopf.slice(0, sp), sil = kopf.slice(sp + 1);
    return { art, sil, w: sil.replace(/-/g, ""), pl: pl.replace(/-/g, ""), teile: teile ? teile.split("+").map(t => t.replace(/-/g, "")) : null };
}
const ALLE = [...new Set(Object.keys(W).map(k => wort(k).w))];
// Wörter, die beim Raten nicht als „falsch“ gelten dürfen (Menschen, Kleidung, Dinge, die man in der Hand hält, und was zusammengehört)
const PERSON = new Set("Kind Junge Mädchen Frau Mann Vater Oma Polizist Verkäufer Skifahrer Mütze Jacke Hut Zopf Zettel Stiefel Zeitung Tüte Brot Brezel Fernglas Luftballon Schaufel Rutscher Schneeengel Trompete Wunschzettel Kinderwagen Schlitten Schneeball Weihnachtsmann Sack Schlittschuh Hand".split(" "));
const GRUPPEN = ["Tannenbaum Kugel Stern Geschenk", "Kirche Uhr Glocke Vogel", "Haus Katze Kissen", "Eisbahn Schlittschuh Pinguin", "Lokomotive Wagen", "Fernglas", "Brezel Lebkuchenherz Waffel", "Pferd Pferdeschlitten",
    "Teich Ente", "Schneeburg Schneeball", "Waffel Becher Kerze Lebkuchenherz Verkäufer", "Vogelhaus Vogel", "Tanne Eule Hütte Tannenbaum", "Rentier Sternschnuppe Mond Stern", "Briefkasten Wunschzettel"].map(g => g.split(" "));
const nah = w => new Set(GRUPPEN.filter(g => g.includes(w)).flat());
const andere = (w, n, f) => { const nh = nah(w); return mischen(ALLE.filter(x => x !== w && !PERSON.has(x) && !nh.has(x) && (!f || f(x)))).slice(0, n); };
const ABC = (a, b) => a.localeCompare(b, "de");
const AEHNLICH = { B: "PDG", P: "BTK", D: "TBG", T: "DKP", G: "KDB", K: "GTH", M: "NWL", N: "MLR", F: "WVH", W: "FVM", S: "ZSchF", Z: "SCT", L: "NRM", R: "LNH", H: "KFR", E: "AIO", A: "EOU", I: "EÜL", O: "UAE", U: "OÜA", V: "FWB", J: "GIC" };
function anlautWahl(w){
    const b = w[0].toUpperCase(), pool = ((AEHNLICH[b] || "AEMR").replace("Sch", "") + "AEIMNORSTL").split("").filter(c => c !== b);
    return [b, ...[...new Set(pool)].slice(0, 3)];
}
function pluralFalsch(w, pl){
    const um = w.replace(/a(?=[^a]*$)/, "ä").replace(/o(?=[^o]*$)/, "ö").replace(/u(?=[^u]*$)/, "ü");
    return [...new Set([w + "s", w + "en", w + "e", w + "n", w + "er", um + "e", um + "er", w + "es"])].filter(x => x !== pl).slice(0, 3);
}
function trennungFalsch(sil){
    const teile = sil.split("-"); if (teile.length < 2) return [];
    const w = teile.join(""), grenzen = []; let p = 0; teile.slice(0, -1).forEach(t => { p += t.length; grenzen.push(p); });
    const aus = g => { const out = []; let v = 0; g.forEach(x => { out.push(w.slice(v, x)); v = x; }); out.push(w.slice(v)); return out.join("-"); };
    const varianten = new Set();
    grenzen.forEach((g, i) => [-1, 1, 2, -2].forEach(d => { const n = grenzen.slice(); n[i] = g + d; if (n[i] > 0 && n[i] < w.length && n.every((x, j) => j === 0 || x > n[j - 1])) varianten.add(aus(n)); }));
    varianten.delete(sil); return mischen([...varianten]).slice(0, 3);
}
const dativ = { der: "dem", die: "der", das: "dem" }, akk = { der: "den", die: "die", das: "das" }, ein = { der: "ein", die: "eine", das: "ein" };

function deutschAuto(id, kl){
    const x = wort(id), w = x.w, L = [];
    const sil = x.sil.split("-").length;
    if (kl === 1){
        L.push({ v: "passt", art: "wahl", t: "Welches Wort passt zu dem, was ihr angetippt habt?", o: [w, ...andere(w, 3, y => Math.abs(y.length - w.length) <= 3)] });
        L.push({ v: "silben", art: "wahl", t: "Lest das Wort und klatscht mit. Wie viele Silben hat es?", lesen: w, o: [String(sil), ...[1, 2, 3, 4, 5].filter(n => n !== sil).slice(0, 3).map(String)] });
        if (!PERSON.has(w)) L.push({ v: "anlaut", art: "wahl", t: "Wie heißt das, was ihr angetippt habt? Sprecht das Wort langsam. Mit welchem Buchstaben beginnt es?", o: anlautWahl(w), l: w });
    } else if (kl === 2){
        L.push({ v: "artikel", art: "wahl", t: "Welcher Begleiter passt?", lesen: "___ " + w, o: [x.art, ...["der", "die", "das"].filter(a => a !== x.art)] });
        const pf = pluralFalsch(w, x.pl); if (pf.length >= 2) L.push({ v: "plural", art: "wahl", t: `${ein[x.art][0].toUpperCase() + ein[x.art].slice(1)} ${w} – viele …`, o: [x.pl, ...pf] });
        const abc = [w, ...andere(w, 3, y => y[0] !== w[0])]; L.push({ v: "abc", art: "wahl", t: "Welches Wort kommt im ABC zuerst?", o: [abc.slice().sort(ABC)[0], ...abc.filter(y => y !== abc.slice().sort(ABC)[0])] });
        L.push({ v: "passt2", art: "wahl", t: "Welches Wort passt zu dem, was ihr angetippt habt?", o: [w, ...andere(w, 3, y => y[0] === w[0])].concat(andere(w, 3)).filter((y, i, a) => a.indexOf(y) === i).slice(0, 4) });
    } else if (kl === 3){
        const pf = pluralFalsch(w, x.pl);
        if (pf.length >= 2) L.push({ v: "plural3", art: "wahl", t: `Wie heißt die Mehrzahl von <b>${x.art} ${w}</b> – mit Begleiter?`, o: ["die " + x.pl, ...pf.slice(0, 2).map(p => "die " + p), (x.art === "die" ? "der " : x.art + " ") + x.pl] });
        if (x.teile){ const [a, b] = x.teile, k = a.length, falsch = [-2, -1, 1, 2].map(d => k + d).filter(n => n > 1 && n < w.length - 1).map(n => `${w.slice(0, n)} + ${w[n].toUpperCase()}${w.slice(n + 1)}`);
            L.push({ v: "teile", art: "wahl", t: `<b>${w}</b> ist ein zusammengesetztes Nomen. Aus welchen Wörtern besteht es?`, o: [`${a} + ${b}`, ...mischen(falsch).slice(0, 3)] }); }
        const satz = `Ich sehe ${akk[x.art]} ${w}.`;
        L.push({ v: "gross", art: "wahl", t: "Welcher Satz ist richtig geschrieben?", o: [satz, `Ich sehe ${akk[x.art]} ${w.toLowerCase()}.`, `ich sehe ${akk[x.art]} ${w}.`, `Ich Sehe ${akk[x.art]} ${w}.`] });
    } else {
        const tf = trennungFalsch(x.sil); if (tf.length >= 2) L.push({ v: "trennen", art: "wahl", t: "Wie trennt man das Wort richtig?", o: [x.sil, ...tf] });
        L.push({ v: "dativ", art: "wahl", t: "Welches Wort passt in die Lücke?", lesen: `Wir stehen neben ___ ${w}.`, o: [dativ[x.art], ...["dem", "den", "der", "das"].filter(a => a !== dativ[x.art]).slice(0, 3)] });
        const drei = [w, ...andere(w, 2, y => y[0] !== w[0])], richtig = drei.slice().sort(ABC);
        const perm = [richtig, [richtig[1], richtig[0], richtig[2]], [richtig[0], richtig[2], richtig[1]], [richtig[2], richtig[1], richtig[0]]].map(p => p.join(" – "));
        L.push({ v: "abc4", art: "wahl", t: "Welche Reihenfolge stimmt im ABC?", o: perm });
        const pf = pluralFalsch(w, x.pl); if (pf.length >= 2) L.push({ v: "plural4", art: "wahl", t: `Wie heißt die Mehrzahl von <b>${w}</b>?`, o: [x.pl, ...pf] });
    }
    // weitere Aufgabenarten für alle Klassen
    const silbenL = x.sil.split("-");
    if (w.length <= [0, 5, 7, 10, 14][kl] && w.length >= 3) L.push({ v: "salat", art: "ordnen", t: "Buchstabensalat! Tippt die Buchstaben in der richtigen Reihenfolge an.", teile: w.split(""), trenn: "", hinweis: kl <= 2 ? "Es ist das, was ihr angetippt habt." : "" });
    if (kl <= 2 && silbenL.length >= 2) L.push({ v: "silbenpuzzle", art: "ordnen", t: "Silben-Puzzle: Setzt das Wort aus den Silben zusammen.", teile: silbenL, trenn: "" });
    const satz = kl <= 2 ? ["Ich", "sehe", akk[x.art], w + "."] : kl === 3 ? ["Im", "Bild", "suchen", "wir", akk[x.art], w + "."] : ["Auf", "dem", "Weihnachtsmarkt", "entdecken", "wir", akk[x.art], w + "."];
    if (kl >= 2 || w.length <= 6) L.push({ v: "satz", art: "ordnen", t: "Satz-Baustelle: Tippt die Wörter in der richtigen Reihenfolge an.", teile: satz, trenn: " " });
    if (kl === 2 || kl === 3){
        const m = /(ff|ll|tt|nn|mm|ss|ck|tz)/.exec(w), d = /(ie|ei|eu|au|äu)/.exec(w);
        if (m && kl === 3){ const g = m[1], alt = { ff: ["f", "v"], ll: ["l", "hl"], tt: ["t", "dt"], nn: ["n", "hn"], mm: ["m", "hm"], ss: ["s", "ß"], ck: ["k", "kk"], tz: ["z", "zz"] }[g];
            L.push({ v: "luecke", art: "wahl", t: "Welche Buchstaben fehlen?", lesen: w.slice(0, m.index) + " _ _ " + w.slice(m.index + 2), o: [g, ...alt] }); }
        else if (d){ L.push({ v: "luecke", art: "wahl", t: "Welche Buchstaben fehlen?", lesen: w.slice(0, d.index) + " _ _ " + w.slice(d.index + 2), o: [d[1], ...["ie", "ei", "eu", "au"].filter(y => y !== d[1]).slice(0, 3)] }); }
        else { const vi = [...w].findIndex((c, i) => i > 0 && "aeiouäöü".includes(c)); if (vi > 0){ const v = w[vi]; L.push({ v: "luecke", art: "wahl", t: "Welcher Buchstabe fehlt?", lesen: w.slice(0, vi) + " _ " + w.slice(vi + 1), o: [v, ...mischen("aeiou".split("").filter(y => y !== v)).slice(0, 3)] }); } }
    }
    if (kl >= 2){
        const q = mischen(QUATSCH)[0], st = mischen(STIMMT).slice(0, 3);
        L.push({ v: "quatsch", art: "wahl", t: "😜 Welcher Satz ist <b>Quatsch</b>? Schaut genau ins Bild!", o: [q, ...st], l: "Das gibt es im Bild nicht – Quatsch!" });
        const rs = mischen(RAETSEL.filter(z => z.ziel !== id))[0];
        L.push({ v: "raetsel", art: "raetsel", t: rs.t, ziel: rs.ziel });
    }
    return mischen(L).map(a => Object.assign(a, { key: `w:${w}:${kl}:${a.v}` }));
}
function optZahl(n, einheit){
    const e = einheit || "", kand = mischen([1, -1, 2, -2, 10, -10, 3]).map(d => n + d).filter(v => v > 0 && v !== n);
    return [n, ...[...new Set(kand)].slice(0, 3)].map(v => zahl(v) + e);
}
const NAMEN = ["Lena", "Paul", "Tim", "Emma", "Ben", "Lea", "Max", "Hanna", "Jonas", "Lisa", "Felix", "Marie"];
function matheAuto(id, kl){
    const x = wort(id), pl = x.pl, plD = /[ns]$/.test(x.pl) ? x.pl : x.pl + "n", nm = mischen(NAMEN), L = [];
    const z = Z[id];
    if (z){
        const [n, was] = z;
        if (kl === 1) L.push({ key: `z:${id}:1`, art: "wahl", t: `Zählt genau: Wie viele ${was} seht ihr?`, o: optZahl(n) });
        if (kl === 2) L.push({ key: `z:${id}:2`, art: "wahl", t: `Zählt die ${was}. Wie viele wären es, wenn es doppelt so viele wären?`, o: optZahl(2 * n) });
        if (kl === 3){ const f = zufall(4, 9); L.push({ key: `z:${id}:3`, art: "wahl", t: `Zählt die ${was}. Auf einem Wimmelbild-Poster sind ${f}-mal so viele. Wie viele sind das?`, o: optZahl(f * n) }); }
        if (kl === 4){ const f = mischen([25, 125, 250, 48, 75])[0]; L.push({ key: `z:${id}:4`, art: "wahl", t: `Zählt die ${was}. Eine Druckerei druckt ${f} solche Bilder. Wie viele ${was.split(" ")[0]} sind das zusammen?`, o: optZahl(f * n) }); }
    }
    // Rechengeschichte mit dem Wort – immer neu gewürfelt
    let t, n;
    if (kl === 1){ const a = zufall(2, 6), b = zufall(1, 10 - a); if (Math.random() < .5){ n = a + b; t = `${nm[0]} malt ${a} ${pl}. Dann malt ${nm[0] === "Paul" || nm[0] === "Tim" || nm[0] === "Ben" || nm[0] === "Max" || nm[0] === "Jonas" || nm[0] === "Felix" ? "er" : "sie"} noch ${b} dazu. Wie viele sind es jetzt?`; }
        else { const c = a + b; n = c - b; t = `Auf einem Bild sind ${c} ${pl}. ${b} werden weggewischt. Wie viele bleiben übrig?`; } }
    else if (kl === 2){ const a = zufall(18, 58); let b = zufall(13, 39); if (b === a) b++; if (Math.random() < .5 || a + b > 100){ const g = Math.max(a, b), k = Math.min(a, b); n = g - k; t = `${nm[0]} hat ${g} Sticker mit ${plD}, ${nm[1]} hat ${k}. Wie viele hat ${nm[0]} mehr?`; }
        else { n = a + b; t = `${nm[0]} hat ${a} Sticker mit ${plD}, ${nm[1]} hat ${b}. Wie viele sind es zusammen?`; } }
    else if (kl === 3){ const a = zufall(3, 9), b = zufall(4, 9); if (Math.random() < .5){ n = a * b; t = `In einem Stickerheft sind ${a} Seiten mit je ${b} Stickern von ${plD}. Wie viele Sticker sind es?`; }
        else { n = b; t = `${a * b} Sticker mit ${plD} werden gerecht an ${a} Kinder verteilt. Wie viele bekommt jedes Kind?`; } }
    else { const a = zufall(1105, 4890), b = zufall(3, 8); if (Math.random() < .5){ n = a * b; t = `Eine Fabrik druckt jeden Tag ${zahl(a)} Sticker mit ${plD}. Wie viele sind es nach ${b} Tagen?`; }
        else { const g = zufall(6, 9) * 1000; n = g - a; t = `Von ${zahl(g)} Stickern mit ${pl} sind ${zahl(a)} verkauft. Wie viele sind noch übrig?`; } }
    L.push({ key: "neu:" + Math.random(), art: "wahl", t, o: optZahl(n) });
    // ungefähr jede zweite Rechenaufgabe mit Zahlenfeld statt Auswahl
    return L.map(a => (Math.random() < .55 ? Object.assign({}, a, { art: "eingabe", loes: +String(a.o[0]).replace(/\D/g, "") }) : a));
}

/* ===============================================================
   Die Szene
   =============================================================== */
const L = 'stroke="#28324a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
const HAUT = ["#f6d2b8", "#eec1a0", "#f3cdb0", "#e8b896"];

function mensch(o){
    const s = o.s || 1, c = o.mantel || "#3f6fb5", h = o.hose || "#34405c", k = o.haut || HAUT[0], m = o.muetze, sc = o.schal;
    let arme;
    if (o.arme === "breit") arme = `<path d="M-14,-74 L-40,-66" stroke="#28324a" stroke-width="12" stroke-linecap="round"/><path d="M-14,-74 L-40,-66" stroke="${c}" stroke-width="7.5" stroke-linecap="round"/><path d="M14,-74 L40,-66" stroke="#28324a" stroke-width="12" stroke-linecap="round"/><path d="M14,-74 L40,-66" stroke="${c}" stroke-width="7.5" stroke-linecap="round"/><circle cx="-42" cy="-66" r="5" fill="${o.handschuh || k}" ${L}/><circle cx="42" cy="-66" r="5" fill="${o.handschuh || k}" ${L}/>`;
    else if (o.arme === "vorne") arme = `<path d="M-14,-74 L-10,-52 L4,-50" fill="none" stroke="#28324a" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><path d="M-14,-74 L-10,-52 L4,-50" fill="none" stroke="${c}" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M14,-74 L10,-52 L-2,-50" fill="none" stroke="#28324a" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><path d="M14,-74 L10,-52 L-2,-50" fill="none" stroke="${c}" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round"/>`;
    else if (o.arme === "rechtshoch") arme = `<path d="M-14,-74 L-20,-46" stroke="#28324a" stroke-width="12" stroke-linecap="round"/><path d="M-14,-74 L-20,-46" stroke="${c}" stroke-width="7.5" stroke-linecap="round"/><circle cx="-20" cy="-44" r="5" fill="${o.handschuh || k}" ${L}/><path d="M14,-74 L30,-92" stroke="#28324a" stroke-width="12" stroke-linecap="round"/><path d="M14,-74 L30,-92" stroke="${c}" stroke-width="7.5" stroke-linecap="round"/><circle cx="31" cy="-94" r="5" fill="${o.handschuh || k}" ${L}/>`;
    else if (o.arme === "rechtsvor") arme = `<path d="M-14,-74 L-20,-46" stroke="#28324a" stroke-width="12" stroke-linecap="round"/><path d="M-14,-74 L-20,-46" stroke="${c}" stroke-width="7.5" stroke-linecap="round"/><circle cx="-20" cy="-44" r="5" fill="${o.handschuh || k}" ${L}/><path d="M14,-74 L34,-58" stroke="#28324a" stroke-width="12" stroke-linecap="round"/><path d="M14,-74 L34,-58" stroke="${c}" stroke-width="7.5" stroke-linecap="round"/><circle cx="36" cy="-57" r="5" fill="${o.handschuh || k}" ${L}/>`;
    else arme = `<path d="M-14,-74 L-21,-46" stroke="#28324a" stroke-width="12" stroke-linecap="round"/><path d="M-14,-74 L-21,-46" stroke="${c}" stroke-width="7.5" stroke-linecap="round"/><path d="M14,-74 L21,-46" stroke="#28324a" stroke-width="12" stroke-linecap="round"/><path d="M14,-74 L21,-46" stroke="${c}" stroke-width="7.5" stroke-linecap="round"/><circle cx="-21" cy="-44" r="5" fill="${o.handschuh || k}" ${L}/><circle cx="21" cy="-44" r="5" fill="${o.handschuh || k}" ${L}/>`;
    const haar = o.haar || "#6b4a2e";
    const kopfbed = m ? (o.hut ? `<path d="M-17,-104 L17,-104 L14,-108 Q12,-124 0,-124 Q-12,-124 -14,-108 Z" fill="${m}" ${L}/><rect x="-20" y="-106" width="40" height="5" rx="2.5" fill="${m}" ${L}/>`
        : `<path d="M-15.5,-101 Q-16,-121 0,-122 Q16,-121 15.5,-101 Z" fill="${m}" ${L}/><rect x="-16.5" y="-104" width="33" height="7" rx="3.5" fill="${o.band || "#ffffff"}" ${L}/><circle cx="0" cy="-124" r="5.5" fill="${o.bommel || "#ffffff"}" ${L}/>`)
        : `<path d="M-15,-98 Q-16,-116 0,-116 Q16,-116 15,-98 Q8,-108 -15,-98 Z" fill="${haar}" ${L}/>` + (o.zoepfe ? `<circle cx="-17" cy="-92" r="5" fill="${haar}" ${L}/><circle cx="17" cy="-92" r="5" fill="${haar}" ${L}/>` : "");
    return `<g transform="translate(${o.x},${o.y}) scale(${o.spiegel ? -s : s},${s})${o.dreh ? ` rotate(${o.dreh})` : ""}" ${o.id ? `data-obj="${o.id}"` : ""}>
      ${o.id ? `<circle cx="0" cy="-60" r="55" fill="transparent"/>` : ""}
      <ellipse cx="0" cy="1" rx="24" ry="5" fill="rgba(40,60,100,.16)" stroke="none"/>
      <rect x="-12" y="-40" width="10" height="38" rx="4" fill="${h}" ${L}/><rect x="2" y="-40" width="10" height="38" rx="4" fill="${h}" ${L}/>
      <path d="M-14,-4 h13 v4 h-15 z" fill="${o.schuhe || "#4a3426"}" ${L}/><path d="M1,-4 h13 l2,4 h-15 z" fill="${o.schuhe || "#4a3426"}" ${L}/>
      ${o.kufen ? `<path d="M-17,3 h17 M1,3 h17" stroke="#9aa7b8" stroke-width="2.5"/>` : ""}
      <path d="M-15,-80 Q-23,-60 -21,-34 Q0,-29 21,-34 Q23,-60 15,-80 Q0,-85 -15,-80 Z" fill="${c}" ${L}/>
      ${o.knoepfe ? `<path d="M0,-78 V-34" stroke="rgba(0,0,0,.25)" stroke-width="2"/>` : ""}
      ${arme}
      <circle cx="0" cy="-97" r="15" fill="${k}" ${L}/>
      <circle cx="-5.5" cy="-97" r="1.9" fill="#28324a"/><circle cx="5.5" cy="-97" r="1.9" fill="#28324a"/>
      <circle cx="-9" cy="-91.5" r="3" fill="#f39a9a" opacity=".55"/><circle cx="9" cy="-91.5" r="3" fill="#f39a9a" opacity=".55"/>
      <path d="M-4,-90 Q0,-86.5 4,-90" fill="none" stroke="#28324a" stroke-width="1.8" stroke-linecap="round"/>
      ${kopfbed}
      ${sc ? `<rect x="-14" y="-85" width="28" height="9" rx="4.5" fill="${sc}" ${L}/><rect x="4" y="-80" width="8" height="18" rx="3" fill="${sc}" ${L}/>` : ""}
      ${o.extra || ""}
    </g>`;
}

function bude(x, w, o){
    const n = Math.ceil(w / 18), streifen = [], zacken = [];
    for (let i = 0; i < n; i++){ const sx = x + i * (w / n), sw = w / n; streifen.push(`<rect x="${sx}" y="470" width="${sw}" height="30" fill="${i % 2 ? o.f2 : o.f1}"/>`); zacken.push(`<path d="M${sx},499 a${sw / 2},${sw / 2.4} 0 0 0 ${sw},0 Z" fill="${i % 2 ? o.f2 : o.f1}" ${L}/>`); }
    const lichter = []; for (let i = 0; i < n; i++) lichter.push(`<circle cx="${x + (i + .5) * (w / n)}" cy="${506 + (i % 2) * 2}" r="3.2" fill="${["#ffd84d", "#ff8a65", "#9be7ff"][i % 3]}" stroke="#28324a" stroke-width="1"/>`);
    return `<g data-obj="${o.id}">
      <rect x="${x - 10}" y="440" width="${w + 20}" height="190" fill="transparent"/>
      <rect x="${x + 4}" y="496" width="${w - 8}" height="100" fill="#5b3c28" ${L}/>
      <path d="M${x + 4},520 h${w - 8} M${x + 4},548 h${w - 8} M${x + 4},574 h${w - 8}" stroke="#4a3020" stroke-width="2"/>
      ${o.vk || ""}
      <g transform="translate(${o.bx},504)"><rect x="${-(o.bw || 66) / 2}" y="0" width="${o.bw || 66}" height="${o.preis.length * 17 + 9}" rx="4" fill="#25443a" stroke="#c9a46a" stroke-width="3"/>
      ${o.preis.map((p, i) => `<text x="0" y="${17 + i * 17}" text-anchor="middle" font-family="Andika,Nunito,sans-serif" font-weight="700" font-size="${o.bf || 14.5}" fill="#fbf6e6">${p}</text>`).join("")}</g>
      ${o.ware || ""}
      <rect x="${x - 6}" y="586" width="${w + 12}" height="36" rx="3" fill="#a06a40" ${L}/>
      <path d="M${x - 6},598 h${w + 12} M${x - 6},610 h${w + 12}" stroke="#80522f" stroke-width="2"/>
      ${o.vorne || ""}
      <rect x="${x - 2}" y="470" width="8" height="152" fill="#7a5034" ${L}/><rect x="${x + w - 6}" y="470" width="8" height="152" fill="#7a5034" ${L}/>
      <path d="M${x - 14},472 L${x + w / 2},438 L${x + w + 14},472 Z" fill="#6e4429" ${L}/>
      <path d="M${x - 16},472 Q${x - 6},462 ${x + w * .2},458 L${x + w / 2},436 L${x + w * .8},458 Q${x + w + 6},462 ${x + w + 16},472 Q${x + w},468 ${x + w * .75},466 Q${x + w / 2},476 ${x + w * .3},466 Q${x},468 ${x - 16},472 Z" fill="#f7fbff" ${L}/>
      ${streifen.join("")}<rect x="${x}" y="470" width="${w}" height="30" fill="none" ${L}/>${zacken.join("")}
      ${lichter.join("")}
      <rect x="${x + w / 2 - o.sw / 2}" y="404" width="${o.sw}" height="40" rx="8" fill="#fff7e2" ${L}/>
      <text x="${x + w / 2}" y="432" text-anchor="middle" font-family="Andika,Nunito,sans-serif" font-weight="700" font-size="25" fill="#3a2a1c">${o.titel}</text>
    </g>`;
}

function haus(x, y, w, h, wand, dach, fenster, extra, kamin){
    let zapfen = ""; for (let zx = x - 4, i = 0; zx < x + w + 4; zx += 13, i++){ const lg = 7 + (i * 7) % 11; zapfen += `<path d="M${zx},${y + 3} L${zx + 3.5},${y + 3 + lg} L${zx + 7},${y + 3} Z" fill="#e4f5ff" stroke="#8fb6cf" stroke-width="1.2" stroke-linejoin="round"/>`; }
    const kx = x + w * .7, ky = y - h * .38 * .62;
    const kam = kamin ? `<rect x="${kx}" y="${ky - 34}" width="22" height="50" fill="#8a4a3a" ${L}/><rect x="${kx - 3}" y="${ky - 40}" width="28" height="8" rx="2" fill="#f7fbff" ${L}/>
      <g fill="#dfe6f2" opacity=".55"><circle cx="${kx + 12}" cy="${ky - 54}" r="8"/><circle cx="${kx + 20}" cy="${ky - 70}" r="10"/><circle cx="${kx + 14}" cy="${ky - 90}" r="12"/><circle cx="${kx + 26}" cy="${ky - 110}" r="9"/></g>` : "";
    return `<g>${kam}
      <path d="M${x - 12},${y} L${x + w / 2},${y - h * .38} L${x + w + 12},${y} Z" fill="${dach}" ${L}/>
      <path d="M${x - 14},${y + 2} L${x + w / 2},${y - h * .38 - 4} L${x + w + 14},${y + 2} L${x + w + 6},${y + 2} L${x + w / 2},${y - h * .38 + 12} L${x - 6},${y + 2} Z" fill="#f7fbff" ${L}/>
      <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${wand}" ${L}/>
      ${zapfen}
      ${fenster.map(f => `<rect x="${f[0]}" y="${f[1]}" width="${f[2] || 26}" height="${f[3] || 32}" rx="3" fill="${f[4] === "dunkel" ? "#3d4b66" : "#ffd97a"}" ${L}/>` + (f[4] === "dunkel" ? "" : `<path d="M${f[0] + (f[2] || 26) / 2},${f[1]} v${f[3] || 32} M${f[0]},${f[1] + (f[3] || 32) / 2} h${f[2] || 26}" stroke="#c98b2e" stroke-width="2"/>`)).join("")}
      ${extra || ""}
    </g>`;
}

function vogel(x, y, sp){
    return `<g transform="translate(${x},${y}) scale(${sp ? -1 : 1},1)"><ellipse cx="0" cy="0" rx="11" ry="9" fill="#7a5236" ${L}/><path d="M-2,-1 Q6,-2 8,5 Q2,9 -4,6 Z" fill="#f08a3c"/><circle cx="6" cy="-6" r="6.5" fill="#7a5236" ${L}/><circle cx="8" cy="-7" r="1.4" fill="#1c1c1c"/><path d="M12,-6 l5,1.5 l-5,1.5 z" fill="#f2b632" stroke="#28324a" stroke-width="1"/><path d="M-10,-1 l-7,-5" stroke="#28324a" stroke-width="3" stroke-linecap="round"/><path d="M-2,9 v3 M2,9 v3" stroke="#28324a" stroke-width="1.6"/></g>`;
}


function tanne(x, y, s){
    return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-7" y="-16" width="14" height="18" fill="#7a5034" ${L}/>
      <path d="M0,-132 L36,-86 H20 L48,-48 H28 L60,-12 H-60 L-28,-48 H-48 L-20,-86 H-36 Z" fill="#245f43" ${L}/>
      <path d="M0,-132 L-14,-104 Q0,-98 14,-104 Z" fill="#f7fbff"/>
      <path d="M-30,-84 q15,8 30,0 q15,8 30,0 M-44,-46 q22,9 44,0 q22,9 44,0 M-56,-12 q28,8 56,0 q28,8 56,0" fill="none" stroke="#f7fbff" stroke-width="5" stroke-linecap="round"/></g>`;
}
function ente(x, y, sp){
    return `<g transform="translate(${x},${y}) scale(${sp ? -1 : 1},1)"><path d="M-6,8 v6 M4,8 v6" stroke="#f08a3c" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="0" cy="0" rx="17" ry="11" fill="#fbfaf4" stroke="#28324a" stroke-width="1.8"/><path d="M-17,-2 l-7,-5 l4,9 z" fill="#fbfaf4" stroke="#28324a" stroke-width="1.4"/>
      <circle cx="12" cy="-12" r="8" fill="#fbfaf4" stroke="#28324a" stroke-width="1.8"/><path d="M19,-12 l9,2 l-9,3 z" fill="#f2a93b" stroke="#28324a" stroke-width="1.2"/><circle cx="14" cy="-14" r="1.6" fill="#1c1c1c"/>
      <path d="M-6,-2 q6,8 14,2" fill="none" stroke="#c9d2de" stroke-width="2"/></g>`;
}
function meise(x, y, sp){
    return `<g transform="translate(${x},${y}) scale(${sp ? -.8 : .8},.8)"><ellipse cx="0" cy="0" rx="10" ry="8" fill="#f2c230" stroke="#28324a" stroke-width="1.6"/><path d="M-9,-2 q-6,-6 -12,-2 q6,4 12,6" fill="#5a8fd0" stroke="#28324a" stroke-width="1.2"/>
      <circle cx="6" cy="-7" r="6" fill="#3a5ba8" stroke="#28324a" stroke-width="1.6"/><circle cx="7" cy="-6" r="2.6" fill="#fff"/><circle cx="8" cy="-7" r="1.1" fill="#1c1c1c"/><path d="M12,-7 l4,1 l-4,1.5 z" fill="#28324a"/></g>`;
}

function szene(){
    // Sterne am Himmel (fest verteilt)
    let sterne = "", z = 7;
    const zufall = () => (z = (z * 9301 + 49297) % 233280) / 233280;
    for (let i = 0; i < 90; i++){ const x = zufall() * 1920, y = zufall() * 250, r = .8 + zufall() * 1.8; sterne += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="#fff" opacity="${(.35 + zufall() * .6).toFixed(2)}"/>`; }
    // Kugeln am Baum: 5 rot, 4 gold, 3 blau
    const kugeln = [[770, 268, "r"], [836, 300, "g"], [742, 330, "b"], [812, 352, "r"], [705, 410, "g"], [870, 402, "r"], [772, 430, "b"], [840, 470, "g"], [690, 500, "r"], [760, 520, "g"], [905, 512, "b"], [815, 538, "r"]];
    const kf = { r: "#d63a3a", g: "#f2b632", b: "#3a78d6" };
    // Kerzen 2 × 4, eine aus
    let kerzen = `<rect x="962" y="560" width="80" height="5" rx="2" fill="#a06a40" stroke="#28324a" stroke-width="1.6"/>`;
    [[972, 560], [992, 560], [1012, 560], [1032, 560], [972, 584], [992, 584], [1012, 584], [1032, 584]].forEach(([x, y], i) => {
        const h = 22, aus = i === 6;
        kerzen += `<rect x="${x - 6}" y="${y - h}" width="12" height="${h}" rx="2" fill="${["#f4efe2", "#e9c46a", "#e76f51", "#f4efe2"][i % 4]}" ${L}/><path d="M${x},${y - h} v-4" stroke="#28324a" stroke-width="1.6"/>` + (aus ? `<path d="M${x},${y - h - 6} q3,-6 -1,-12 q4,-3 1,-8" fill="none" stroke="#c9d2de" stroke-width="2" opacity=".9"/>` : `<path d="M${x},${y - h - 16} q6,8 0,12 q-6,-4 0,-12 z" fill="#ffc94a" stroke="#e07a1f" stroke-width="1.4"/>`);
    });
    // Lebkuchenherzen (6)
    let herzen = "";
    [[1212, 524], [1240, 524], [1268, 524], [1212, 562], [1240, 562], [1268, 562]].forEach(([x, y], i) => {
        herzen += `<path d="M${x},${y - 8} V${y - (y > 540 ? 26 : 30)}" stroke="#c0392b" stroke-width="1.6"/><g transform="translate(${x},${y})"><path d="M0,14 C-22,0 -16,-18 0,-9 C16,-18 22,0 0,14 Z" fill="#a0612f" ${L}/><path d="M0,10 C-15,0 -11,-12 0,-5 C11,-12 15,0 0,10 Z" fill="none" stroke="#fff" stroke-width="1.8" stroke-dasharray="3 2.5"/></g>`;
    });
    const verkaeufer = (x, mantel, muetze, extra) => mensch({ id: "verkaeufer", x, y: 615, s: .85, mantel, muetze, schal: null, haut: HAUT[1], arme: "vorne", extra });
    return `<svg class="wb-svg" viewBox="0 0 1920 1080" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
<defs>
  <linearGradient id="wbHimmel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14204a"/><stop offset=".55" stop-color="#2d4a85"/><stop offset="1" stop-color="#6d8cc4"/></linearGradient>
  <radialGradient id="wbMond" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6c8" stop-opacity=".55"/><stop offset="1" stop-color="#fff6c8" stop-opacity="0"/></radialGradient>
  <radialGradient id="wbSchein" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd27a" stop-opacity=".55"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>
  <linearGradient id="wbEis" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e6f7ff"/><stop offset="1" stop-color="#a9d6ef"/></linearGradient>
  <linearGradient id="wbBoden" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dfe8f4"/><stop offset="1" stop-color="#f6f9fd"/></linearGradient>
</defs>
<rect width="1920" height="540" fill="url(#wbHimmel)"/>
${sterne}
<g data-obj="mond"><circle cx="1450" cy="92" r="90" fill="url(#wbMond)"/><circle cx="1450" cy="92" r="38" fill="#fff3c4"/><circle cx="1438" cy="84" r="6" fill="#efe1a8"/><circle cx="1460" cy="106" r="4.5" fill="#efe1a8"/></g>
<g data-obj="sternschnuppe"><path d="M410,52 L520,96" stroke="transparent" stroke-width="30"/><path d="M410,52 L520,96" stroke="#fff6c8" stroke-width="3" stroke-linecap="round" opacity=".85"/><circle cx="522" cy="97" r="4" fill="#fff6c8"/></g>
<g data-obj="q-fisch" data-quatsch="1" transform="translate(1078,72) rotate(-8)"><circle cx="0" cy="0" r="26" fill="transparent"/>
  <path d="M-18,0 q14,-16 30,0 q-16,16 -30,0 z" fill="#ff8a3d" stroke="#28324a" stroke-width="1.6"/><path d="M-18,0 l-10,-9 v18 z" fill="#ff8a3d" stroke="#28324a" stroke-width="1.6"/>
  <circle cx="5" cy="-2" r="1.8" fill="#1c1c1c"/><path d="M-4,-6 q-4,-14 8,-14 q-2,8 -8,14" fill="#fff" stroke="#28324a" stroke-width="1.2" opacity=".9"/>
  <rect x="-10" y="-2" width="8" height="12" rx="2" fill="#2e9e5b" transform="rotate(20)"/></g>
<g data-obj="q-schwein" data-quatsch="1" transform="translate(1352,176)"><circle cx="0" cy="-6" r="24" fill="transparent"/>
  <ellipse cx="0" cy="0" rx="18" ry="12" fill="#f5a3b5" stroke="#28324a" stroke-width="1.8"/><circle cx="14" cy="-8" r="10" fill="#f5a3b5" stroke="#28324a" stroke-width="1.8"/>
  <ellipse cx="21" cy="-6" rx="4.5" ry="3.5" fill="#e98aa0" stroke="#28324a" stroke-width="1.2"/><circle cx="20" cy="-6.5" r=".9" fill="#28324a"/><circle cx="22.5" cy="-6" r=".9" fill="#28324a"/>
  <circle cx="12" cy="-11" r="1.6" fill="#1c1c1c"/><path d="M-18,-2 q-8,-6 -4,-10" fill="none" stroke="#28324a" stroke-width="1.8"/>
  <path d="M-8,10 v6 M6,10 v6" stroke="#28324a" stroke-width="3" stroke-linecap="round"/>
  <path d="M6,-14 l10,-18 l10,14 z" fill="#c62828" stroke="#28324a" stroke-width="1.6"/><circle cx="16" cy="-32" r="3.5" fill="#fff" stroke="#28324a" stroke-width="1"/><rect x="4" y="-16" width="24" height="5" rx="2.5" fill="#fff" stroke="#28324a" stroke-width="1"/></g>
<g data-obj="himmelschlitten"><rect x="1100" y="40" width="300" height="110" fill="transparent"/>
  ${[[1140, 78], [1180, 88], [1220, 78], [1260, 88]].map(([x, y], i) => `<g transform="translate(${x},${y})">
    <path d="M-8,4 l-6,10 M-2,5 l-2,11 M8,4 l6,9 M12,2 l10,6" stroke="#5a3a26" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="0" cy="0" rx="15" ry="7.5" fill="#9a6a44" stroke="#28324a" stroke-width="1.6"/>
    <path d="M-12,-3 l-8,-10" stroke="#9a6a44" stroke-width="6" stroke-linecap="round"/><circle cx="-21" cy="-14" r="5.5" fill="#9a6a44" stroke="#28324a" stroke-width="1.4"/>
    <path d="M-20,-19 l-3,-9 m1,4 l-5,-2 M-17,-19 l3,-8 m-1,3 l5,-2" stroke="#e8d5b0" stroke-width="2" stroke-linecap="round"/>
    <circle cx="-26" cy="-13" r="2.4" fill="${i === 0 ? "#e53935" : "#3a2a1c"}"/></g>`).join("")}
  <path d="M1148,82 L1300,104 M1188,92 L1300,104 M1228,82 L1300,104 M1268,92 L1300,104" stroke="#e8c45a" stroke-width="1.3" opacity=".8"/>
  <path d="M1296,98 h62 q14,0 14,-16 l-4,-6 h-6 v8 q0,8 -8,8 h-46 q-10,0 -12,6 z" fill="#c62828" stroke="#28324a" stroke-width="2"/>
  <path d="M1292,116 h76 q10,0 12,-8" fill="none" stroke="#e8c45a" stroke-width="3" stroke-linecap="round"/><path d="M1306,106 v10 M1352,106 v10" stroke="#e8c45a" stroke-width="2.5"/>
  <circle cx="1334" cy="78" r="9" fill="${HAUT[0]}" stroke="#28324a" stroke-width="1.5"/><path d="M1325,80 q9,14 18,0 z" fill="#fff"/><path d="M1325,74 q9,-16 18,0 z" fill="#c62828" stroke="#28324a" stroke-width="1.4"/><circle cx="1344" cy="66" r="3" fill="#fff"/>
  <path d="M1324,98 q2,-14 10,-14 q8,0 10,14 z" fill="#c62828"/><ellipse cx="1358" cy="84" rx="10" ry="9" fill="#a0612f" stroke="#28324a" stroke-width="1.5"/>
</g>
<path d="M0,380 Q200,330 420,360 T860,350 T1300,345 T1600,330 T1920,320 V540 H0 Z" fill="#2a4271" opacity=".8"/>

<!-- Kirche mit Turmuhr (halb fünf) -->
<g data-obj="kirche">
  <path d="M60,120 L105,20 L150,120 Z" fill="#5b6b8a" ${L}/><path d="M102,22 v-16 M95,12 h14" stroke="#e8c45a" stroke-width="3"/>
  <rect x="68" y="118" width="74" height="410" fill="#d8c9ae" ${L}/>
  <g data-obj="uhr"><circle cx="105" cy="180" r="34" fill="transparent"/><circle cx="105" cy="180" r="27" fill="#fffaf0" ${L}/>
    ${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<path d="M${(105 + Math.sin(a) * 21).toFixed(1)},${(180 - Math.cos(a) * 21).toFixed(1)} L${(105 + Math.sin(a) * 25).toFixed(1)},${(180 - Math.cos(a) * 25).toFixed(1)}" stroke="#28324a" stroke-width="${i % 3 ? 1.6 : 3}"/>`; }).join("")}
    <path d="M105,180 L${(105 + Math.sin(4.5 * Math.PI / 6) * 13).toFixed(1)},${(180 - Math.cos(4.5 * Math.PI / 6) * 13).toFixed(1)}" stroke="#28324a" stroke-width="4" stroke-linecap="round"/>
    <path d="M105,180 L105,200" stroke="#28324a" stroke-width="2.6" stroke-linecap="round"/><circle cx="105" cy="180" r="2.6" fill="#28324a"/></g>
  <path d="M92,250 a13,13 0 0 1 26,0 v30 h-26 z" fill="#ffd97a" ${L}/><g data-obj="glocke"><rect x="88" y="244" width="34" height="40" fill="transparent"/><path d="M98,274 q0,-16 7,-16 q7,0 7,16 l3,3 h-20 z" fill="#c9a43a" stroke="#28324a" stroke-width="1.6"/><circle cx="105" cy="280" r="2.4" fill="#28324a"/></g>
  <path d="M135,318 L170,250 H290 L310,318 Z" fill="#8c3f33" ${L}/>
  <path d="M133,320 L170,248 H290 L312,320 L302,320 L284,262 H176 L143,320 Z" fill="#f7fbff" ${L}/>
  <rect x="142" y="318" width="160" height="210" fill="#e6d8bd" ${L}/>
  <path d="M170,400 a17,17 0 0 1 34,0 v50 h-34 z M240,400 a17,17 0 0 1 34,0 v50 h-34 z" fill="#ffd97a" ${L}/>
  <g data-obj="voegel"><rect x="160" y="215" width="130" height="45" fill="transparent"/>${vogel(178, 238)}${vogel(208, 238, true)}${vogel(244, 238)}${vogel(276, 238, true)}</g>
</g>

<g data-obj="haus-rosa">${haus(300, 300, 140, 230, "#e9b7a4", "#7c4a5a", [[318, 322], [372, 322], [318, 366], [372, 366]], `<g transform="translate(385,346)"><circle cx="0" cy="-4" r="6" fill="#3b4a66"/><path d="M-8,10 q8,-12 16,0 z" fill="#3b4a66"/><path d="M6,0 l6,-9" stroke="#3b4a66" stroke-width="3" stroke-linecap="round"/></g>`, true)}</g>
<g data-obj="haus-gruen">${haus(442, 262, 160, 270, "#a9c99f", "#3f5f4a", [[462, 278], [540, 278], [462, 322], [540, 322], [462, 366], [540, 366]], `<g transform="translate(475,394)"><ellipse cx="0" cy="0" rx="11" ry="3.5" fill="#2e7d5b" stroke="#28324a" stroke-width="1.2"/><rect x="-8" y="-9" width="3" height="8" fill="#d63a3a"/><rect x="-2" y="-11" width="3" height="10" fill="#d63a3a"/><rect x="4" y="-9" width="3" height="8" fill="#d63a3a"/><circle cx="-6.5" cy="-12" r="2" fill="#ffc94a"/></g>`)}</g>
<g data-obj="haus-gelb">${haus(1000, 280, 150, 250, "#f0d38a", "#8a5a2e", [[1020, 300], [1100, 300], [1020, 360, 52, 40]], `<g data-obj="katze"><rect x="1014" y="318" width="64" height="48" fill="transparent"/><g transform="translate(1048,397)"><path d="M-10,0 Q-12,-16 -6,-22 L-8,-32 L-1,-25 L3,-25 L9,-32 L8,-22 Q13,-16 11,0 Z" fill="#2b2b33"/><circle cx="-3" cy="-21" r="1.6" fill="#f6e05e"/><circle cx="4" cy="-21" r="1.6" fill="#f6e05e"/><path d="M10,-2 Q22,-6 18,-18" fill="none" stroke="#2b2b33" stroke-width="3.5" stroke-linecap="round"/></g></g>`)}</g>
<g data-obj="haus-blau">${haus(1150, 230, 250, 300, "#9fbadb", "#3e5576", [[1170, 250], [1226, 250], [1282, 250], [1338, 250], [1170, 304], [1226, 304], [1282, 304, 26, 32, "dunkel"], [1338, 304], [1170, 358], [1226, 358], [1282, 358], [1338, 358]])}</g>
<g data-obj="q-giraffe" data-quatsch="1"><rect x="1570" y="150" width="70" height="140" fill="transparent"/>
  <path d="M1582,300 L1596,196 L1612,198 L1600,300 Z" fill="#f2c25a" ${L}/>
  <g fill="#b9772e"><circle cx="1594" cy="262" r="4"/><circle cx="1600" cy="236" r="4.5"/><circle cx="1595" cy="282" r="3.5"/><circle cx="1603" cy="214" r="3.5"/></g>
  <path d="M1592,198 q10,-20 30,-12 q10,6 2,16 q-16,6 -32,-4 z" fill="#f2c25a" ${L}/><circle cx="1610" cy="190" r="2.2" fill="#1c1c1c"/>
  <path d="M1598,184 v-10 M1606,182 v-10" stroke="#28324a" stroke-width="2.4"/><circle cx="1598" cy="172" r="3" fill="#b9772e"/><circle cx="1606" cy="170" r="3" fill="#b9772e"/>
  <path d="M1590,180 q-6,-4 -4,-10 l8,6" fill="#f2c25a" stroke="#28324a" stroke-width="1.4"/>
  <path d="M1596,176 l8,-26 l10,24 z" fill="#c62828" stroke="#28324a" stroke-width="1.6"/><circle cx="1604" cy="150" r="4" fill="#fff" stroke="#28324a" stroke-width="1.2"/></g>
<g data-obj="haus-pink">${haus(1400, 300, 200, 230, "#dca7bd", "#6b3f57", [[1420, 322], [1480, 322], [1540, 322], [1420, 380], [1540, 380]], `<g data-obj="frau-holle"><rect x="1462" y="312" width="64" height="72" fill="transparent"/>
  <circle cx="1493" cy="338" r="8" fill="${HAUT[0]}" stroke="#28324a" stroke-width="1.6"/><path d="M1484,336 q9,-14 18,0" fill="#e8c45a" stroke="#28324a" stroke-width="1.4"/>
  <path d="M1484,350 q9,-8 18,0 v4 h-18 z" fill="#e57aa6" stroke="#28324a" stroke-width="1.4"/>
  <rect x="1474" y="352" width="40" height="15" rx="6" fill="#ffffff" stroke="#28324a" stroke-width="1.8" transform="rotate(-8 1494 359)"/>
  <g fill="#fff">${[[1470, 376], [1484, 384], [1500, 378], [1512, 390], [1478, 398], [1494, 404], [1508, 410], [1488, 418]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="2.6"/>`).join("")}</g></g>`, true)}</g>

<!-- Boden -->
<rect y="500" width="1920" height="580" fill="url(#wbBoden)"/>
<ellipse cx="800" cy="720" rx="720" ry="150" fill="#d6e1ee"/>
<!-- Waldhügel rechts -->
<path d="M1570,580 Q1680,440 1920,390 V1080 H1570 Z" fill="#f4f8fd"/><path d="M1570,580 Q1680,440 1920,390" fill="none" ${L}/>
<path d="M1640,640 q60,-20 120,-6 M1700,760 q70,-16 150,-4" stroke="#d3dfee" stroke-width="3" fill="none"/>
<g data-obj="tannen">${tanne(1872, 424, .85)}${tanne(1790, 452, .95)}${tanne(1712, 484, .8)}${tanne(1910, 478, .7)}${tanne(1650, 526, .65)}${tanne(1842, 500, .72)}</g>
<g data-obj="eule" transform="translate(1806,392)"><circle cx="0" cy="-8" r="22" fill="transparent"/>
  <path d="M-14,8 h28" stroke="#6b4a2e" stroke-width="4" stroke-linecap="round"/>
  <ellipse cx="0" cy="-8" rx="11" ry="14" fill="#8a6038" stroke="#28324a" stroke-width="1.6"/><ellipse cx="0" cy="-4" rx="6.5" ry="8" fill="#e8d2a8"/>
  <path d="M-9,-19 l-3,-8 l7,4 M9,-19 l3,-8 l-7,4" fill="#8a6038" stroke="#28324a" stroke-width="1.4"/>
  <circle cx="-4.5" cy="-14" r="4.2" fill="#fff6c8" stroke="#28324a" stroke-width="1.2"/><circle cx="4.5" cy="-14" r="4.2" fill="#fff6c8" stroke="#28324a" stroke-width="1.2"/>
  <circle cx="-4.5" cy="-14" r="2" fill="#1c1c1c"/><circle cx="4.5" cy="-14" r="2" fill="#1c1c1c"/><path d="M-1.5,-10 l1.5,3 l1.5,-3 z" fill="#f2b632"/></g>
<g data-obj="huette"><rect x="1712" y="500" width="100" height="84" fill="transparent"/>
  <rect x="1782" y="494" width="14" height="30" fill="#8a4a3a" ${L}/><g fill="#dfe6f2" opacity=".55"><circle cx="1790" cy="482" r="7"/><circle cx="1798" cy="466" r="9"/><circle cx="1790" cy="446" r="10"/></g>
  <rect x="1722" y="538" width="80" height="44" fill="#8a5a3a" ${L}/><path d="M1722,550 h80 M1722,562 h80 M1722,574 h80" stroke="#6b4429" stroke-width="2"/>
  <path d="M1712,540 L1762,504 L1812,540 Z" fill="#5b3c28" ${L}/><path d="M1708,542 L1762,500 L1816,542 L1806,542 L1762,512 L1718,542 Z" fill="#f7fbff" ${L}/>
  <rect x="1732" y="548" width="20" height="18" rx="2" fill="#ffd97a" ${L}/><rect x="1770" y="552" width="18" height="30" rx="2" fill="#4a3020" ${L}/></g>
<g data-obj="fuchs" transform="translate(1822,590)"><circle cx="0" cy="-12" r="22" fill="transparent"/>
  <path d="M-10,0 q-6,-14 4,-20 q12,-6 18,6 l-2,14 z" fill="#d9682a" stroke="#28324a" stroke-width="1.6"/>
  <path d="M8,-6 q14,4 18,-8 q-4,16 -18,16" fill="#d9682a" stroke="#28324a" stroke-width="1.6"/><path d="M22,-12 l4,0 l-2,4 z" fill="#fff"/>
  <path d="M-4,-26 l-3,-9 l7,5 M6,-26 l3,-9 l-7,5" fill="#d9682a" stroke="#28324a" stroke-width="1.4"/>
  <path d="M-4,-14 q5,8 10,0 l-5,6 z" fill="#fff"/><circle cx="-2" cy="-20" r="1.5" fill="#1c1c1c"/><circle cx="5" cy="-20" r="1.5" fill="#1c1c1c"/><circle cx="1.5" cy="-11" r="1.6" fill="#1c1c1c"/></g>
<g data-obj="reh" transform="translate(1640,600)"><circle cx="0" cy="-26" r="34" fill="transparent"/>
  <path d="M-16,-6 v18 M-8,-4 v16 M12,-4 v16 M18,-6 v18" stroke="#28324a" stroke-width="6" stroke-linecap="round"/><path d="M-16,-6 v18 M-8,-4 v16 M12,-4 v16 M18,-6 v18" stroke="#a8743e" stroke-width="3" stroke-linecap="round"/>
  <ellipse cx="0" cy="-12" rx="24" ry="12" fill="#a8743e" stroke="#28324a" stroke-width="1.8"/><circle cx="-20" cy="-14" r="4" fill="#fff"/>
  <path d="M16,-18 q6,-16 10,-26" stroke="#28324a" stroke-width="10" stroke-linecap="round"/><path d="M16,-18 q6,-16 10,-26" stroke="#a8743e" stroke-width="6.5" stroke-linecap="round"/>
  <ellipse cx="32" cy="-46" rx="11" ry="7" fill="#a8743e" stroke="#28324a" stroke-width="1.6"/><path d="M24,-52 l-4,-9 l7,5 M30,-53 l0,-10 l4,7" fill="#a8743e" stroke="#28324a" stroke-width="1.4"/>
  <circle cx="34" cy="-48" r="1.5" fill="#1c1c1c"/><circle cx="42" cy="-45" r="2" fill="#1c1c1c"/></g>
<g data-obj="vogelhaus"><rect x="1600" y="640" width="64" height="110" fill="transparent"/>
  <rect x="1628" y="676" width="6" height="70" fill="#7a5034" ${L}/><rect x="1610" y="668" width="42" height="12" fill="#a06a40" ${L}/>
  <path d="M1604,652 L1631,634 L1658,652 Z" fill="#c62828" ${L}/><path d="M1602,654 L1631,630 L1660,654 L1652,654 L1631,640 L1610,654 Z" fill="#f7fbff" stroke="#28324a" stroke-width="1.6"/>
  <path d="M1612,654 v14 M1650,654 v14" stroke="#7a5034" stroke-width="3"/>
  ${meise(1618, 664)}${meise(1644, 664, true)}${meise(1631, 628)}</g>
<g data-obj="skifahrer"><circle cx="1768" cy="660" r="56" fill="transparent"/>
  <g transform="rotate(-12 1768 700)"><path d="M1730,702 h70 q8,0 10,-6 M1736,708 h70 q8,0 10,-6" stroke="#d63a3a" stroke-width="4" stroke-linecap="round" fill="none"/>
  ${mensch({ x: 1770, y: 702, s: .7, mantel: "#f2a93b", hose: "#2b5c9e", muetze: "#d63a3a", haut: HAUT[1], arme: "breit", extra: `<path d="M-42,-66 l-14,64 M42,-66 l12,64" stroke="#6b7f99" stroke-width="3"/>` })}</g></g>
<g data-obj="schneeburg"><rect x="1708" y="760" width="190" height="96" fill="transparent"/>
  ${mensch({ x: 1762, y: 836, s: .62, mantel: "#3e9b5a", hose: "#34405c", muetze: "#f2a93b", haut: HAUT[0], arme: "rechtshoch", extra: `<circle cx="32" cy="-100" r="6.5" fill="#fff" stroke="#28324a" stroke-width="1.6"/>` })}
  ${mensch({ x: 1844, y: 838, s: .62, mantel: "#d65f8a", hose: "#34405c", haar: "#c8a050", zoepfe: true, haut: HAUT[2] })}
  <path d="M1800,792 v-58" stroke="#6b4a2e" stroke-width="3"/><path d="M1800,734 l26,8 l-26,8 z" fill="#2b5c9e" stroke="#28324a" stroke-width="1.4"/>
  <path d="M1712,850 V792 h20 v-10 h16 v10 h20 v-10 h16 v10 h24 v-10 h16 v10 h20 v-10 h16 v10 h20 V850 Z" fill="#fbfdff" ${L}/>
  <path d="M1712,812 h168 M1712,832 h168 M1740,792 v20 M1790,792 v20 M1840,792 v20 M1726,812 v20 M1770,812 v20 M1820,812 v20 M1864,812 v20 M1745,832 v18 M1800,832 v18 M1850,832 v18" stroke="#c9d7e8" stroke-width="2"/>
  <g fill="#fff" stroke="#28324a" stroke-width="1.4"><circle cx="1700" cy="852" r="7"/><circle cx="1690" cy="858" r="7"/><circle cx="1708" cy="860" r="7"/><circle cx="1698" cy="846" r="6.5"/><circle cx="1716" cy="852" r="6.5"/></g></g>
<g data-obj="polizist">${mensch({ x: 1640, y: 906, s: .95, mantel: "#1f3a68", hose: "#1f2a44", muetze: "#1f3a68", hut: true, haut: HAUT[1], arme: "rechtshoch", knoepfe: true,
    extra: `<path d="M-6,-68 l6,-4 l6,4 l-2,7 h-8 z" fill="#f2b632"/><rect x="-14" y="-118" width="28" height="5" fill="#f2b632"/>` })}</g>
<g data-obj="luftballon">${mensch({ x: 1700, y: 922, s: .7, mantel: "#7fc4e8", hose: "#34405c", muetze: "#e57aa6", haut: HAUT[0], arme: "rechtshoch",
    extra: `<path d="M31,-96 q8,-40 4,-80" fill="none" stroke="#28324a" stroke-width="1.6"/><ellipse cx="35" cy="-198" rx="20" ry="24" fill="#d63a3a" stroke="#28324a" stroke-width="2.2"/><path d="M27,-210 q4,-8 10,-6" stroke="#fff" stroke-width="3" fill="none" opacity=".6"/>` })}</g>
<g data-obj="schaufel">${mensch({ x: 1888, y: 940, s: .9, mantel: "#c8553d", hose: "#2e3446", muetze: "#3a3a46", hut: true, haut: HAUT[2], arme: "vorne",
    extra: `<path d="M0,-50 L-40,0" stroke="#7a5034" stroke-width="4"/><path d="M-50,-8 l18,6 l-6,14 l-20,-6 z" fill="#9aa7b8" stroke="#28324a" stroke-width="1.8"/>` })}</g>
<g data-obj="karussell"><rect x="146" y="390" width="156" height="230" fill="transparent"/>
  <ellipse cx="222" cy="606" rx="80" ry="16" fill="#8a5a2e" ${L}/><ellipse cx="222" cy="600" rx="80" ry="16" fill="#c98b4a" ${L}/>
  <rect x="216" y="486" width="12" height="116" fill="#e8c45a" ${L}/>
  ${[172, 206, 240, 272].map(x => `<path d="M${x},${x === 206 || x === 272 ? 512 : 516} V598" stroke="#e8c45a" stroke-width="3.5"/>`).join("")}
  ${[[172, 578, "#ffffff"], [206, 562, "#f2c230"], [240, 580, "#e57aa6"], [272, 564, "#7fc4e8"]].map(([x, y, f]) => `<g transform="translate(${x},${y})">
    <path d="M-10,6 l-4,12 M-4,7 l-1,12 M6,7 l2,12 M11,5 l6,10" stroke="#28324a" stroke-width="5" stroke-linecap="round"/><path d="M-10,6 l-4,12 M-4,7 l-1,12 M6,7 l2,12 M11,5 l6,10" stroke="${f}" stroke-width="2.6" stroke-linecap="round"/>
    <ellipse cx="0" cy="0" rx="16" ry="9" fill="${f}" ${L}/><path d="M12,-3 q6,-12 12,-14 l4,6 q-4,4 -8,4 l-2,8 z" fill="${f}" ${L}/><path d="M14,-12 q-6,2 -6,10" fill="none" stroke="#c0392b" stroke-width="3"/>
    <path d="M-16,-2 q-8,4 -6,12" fill="none" stroke="#c0392b" stroke-width="3.5" stroke-linecap="round"/><rect x="-6" y="-11" width="10" height="5" rx="2" fill="#2e7d5b"/><circle cx="21" cy="-12" r="1.3" fill="#28324a"/></g>`).join("")}
  ${mensch({ x: 205, y: 572, s: .5, mantel: "#d63a3a", hose: "#34405c", muetze: "#ffffff", bommel: "#d63a3a", band: "#d63a3a", haut: HAUT[0], arme: "rechtshoch" })}
  ${mensch({ x: 271, y: 574, s: .5, mantel: "#7d5aa6", hose: "#34405c", haar: "#c8a050", zoepfe: true, haut: HAUT[3] })}
  <path d="M140,516 Q222,488 304,516 L222,452 Z" fill="#d63a3a" ${L}/>
  <path d="M222,452 L170,507 M222,452 L198,500 M222,452 L246,500 M222,452 L274,507" stroke="#fff4ea" stroke-width="9"/>
  <path d="M140,516 Q222,488 304,516 L222,452 Z" fill="none" ${L}/>
  <path d="M140,516 Q222,540 304,516" fill="#e8c45a" ${L}/>${Array.from({ length: 8 }, (_, i) => `<circle cx="${150 + i * 21}" cy="${520 + Math.sin(i / 7 * Math.PI) * 10}" r="3.4" fill="${["#ffd84d", "#ff8a65", "#9be7ff"][i % 3]}" stroke="#28324a" stroke-width="1"/>`).join("")}
  <circle cx="222" cy="446" r="7" fill="#e8c45a" ${L}/><g transform="translate(222,400)"><rect x="-46" y="0" width="92" height="38" rx="6" fill="#fff7e2" ${L}/><text x="0" y="16" text-anchor="middle" font-family="Andika,Nunito,sans-serif" font-weight="700" font-size="14" fill="#3a2a1c">Karussell</text><text x="0" y="32" text-anchor="middle" font-family="Andika,Nunito,sans-serif" font-weight="700" font-size="13" fill="#c62828">Fahrt 2 €</text></g>
</g>
<path d="M0,640 Q120,600 260,640 Q360,670 400,760 Q422,840 400,920 Q378,1000 420,1080 H0 Z" fill="#f8fbff" ${L}/>
<path d="M30,700 q60,-20 120,0 M80,800 q70,-18 140,6" stroke="#c9d7e8" stroke-width="3" fill="none"/>
<g fill="#c3d2e6">${Array.from({ length: 14 }, (_, i) => { const t = i / 13, x = 860 - 90 * t + (i % 2 ? 7 : -7), y = 895 - 190 * t; return `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${(5 - t * 2).toFixed(1)}" ry="${(3 - t).toFixed(1)}"/>`; }).join("")}</g>

<!-- Laternen -->
<g data-obj="laterne"><circle cx="1338" cy="404" r="40" fill="url(#wbSchein)"/><rect x="1334" y="414" width="8" height="200" fill="#2f3a52" ${L}/><path d="M1324,384 h28 l-4,30 h-20 z" fill="#ffe08a" ${L}/><path d="M1320,384 l18,-14 l18,14 z" fill="#2f3a52" ${L}/></g>
<g data-obj="laterne"><circle cx="308" cy="404" r="40" fill="url(#wbSchein)"/><rect x="304" y="414" width="8" height="200" fill="#2f3a52" ${L}/><path d="M294,384 h28 l-4,30 h-20 z" fill="#ffe08a" ${L}/><path d="M290,384 l18,-14 l18,14 z" fill="#2f3a52" ${L}/></g>

<!-- Weihnachtsbaum -->
<g data-obj="baum">
  <rect x="784" y="540" width="32" height="40" fill="#7a5034" ${L}/>
  <path d="M800,215 L905,350 H865 L935,450 H890 L960,548 H640 L710,450 H665 L735,350 H695 Z" fill="#1f6a45" ${L}/>
  <path d="M800,215 L735,350 H760 L800,290 Z M800,330 L710,450 H740 L800,380 Z M800,440 L670,548 H710 L800,480 Z" fill="#2c8a5a" opacity=".8"/>
  <path d="M700,350 q30,10 60,-4 q30,12 70,-2 q40,12 70,4 M670,450 q40,12 80,-4 q40,14 90,-2 q40,10 90,4" fill="none" stroke="#f7fbff" stroke-width="7" stroke-linecap="round" opacity=".9"/>
  <path d="M710,300 Q800,330 890,290 M690,390 Q800,430 910,380 M670,490 Q800,530 930,480" fill="none" stroke="#e8c45a" stroke-width="2.5" stroke-dasharray="1 9" stroke-linecap="round"/>
  <g data-obj="kugeln">${kugeln.map(([x, y, f]) => `<circle cx="${x}" cy="${y}" r="12" fill="${kf[f]}" ${L}/><circle cx="${x - 4}" cy="${y - 4}" r="3.5" fill="#fff" opacity=".6"/><rect x="${x - 4}" y="${y - 16}" width="8" height="5" rx="1" fill="#c9a43a" stroke="#28324a" stroke-width="1.4"/>`).join("")}</g>
</g>
<g data-obj="stern"><circle cx="800" cy="200" r="40" fill="url(#wbSchein)"/><path d="M800,168 L809,192 L834,193 L814,208 L821,232 L800,218 L779,232 L786,208 L766,193 L791,192 Z" fill="#ffd23f" ${L}/></g>
<g data-obj="geschenke">
  <rect x="740" y="555" width="44" height="36" rx="3" fill="#d63a3a" ${L}/><path d="M762,555 v36 M740,572 h44" stroke="#f2d16b" stroke-width="5"/><path d="M762,555 q-12,-14 -16,-2 q6,4 16,2 q12,-14 16,-2 q-6,4 -16,2" fill="#f2d16b" stroke="#28324a" stroke-width="1.6"/>
  <rect x="790" y="566" width="36" height="26" rx="3" fill="#3a78d6" ${L}/><path d="M808,566 v26" stroke="#fff" stroke-width="5"/>
  <rect x="832" y="548" width="40" height="44" rx="3" fill="#2e9e5b" ${L}/><path d="M852,548 v44 M832,568 h40" stroke="#e76f51" stroke-width="5"/><path d="M852,548 q-10,-12 -14,-1 q5,3 14,1 q10,-12 14,-1 q-5,3 -14,1" fill="#e76f51" stroke="#28324a" stroke-width="1.6"/>
</g>

<!-- Buden -->
${bude(330, 150, { id: "waffeln", titel: "Waffeln", sw: 120, bx: 382, bw: 90, bf: 13.5, f1: "#d63a3a", f2: "#fff4ea", preis: ["Waffel 3 €", "mit Sahne 4 €"],
    vk: verkaeufer(440, "#b8433a", "#fff4ea", ""),
    ware: `<g>${[0, 1, 2].map(i => `<rect x="${352 + i * 4}" y="${566 - i * 7}" width="44" height="12" rx="3" fill="#e8b45a" ${L}/>`).join("")}<path d="M360,560 h36 M370,554 v14 M384,554 v14" stroke="#b9813a" stroke-width="1.5"/></g>` })}
${bude(495, 145, { id: "kakao", titel: "Kakao", sw: 100, bx: 540, bw: 74, f1: "#2e7d5b", f2: "#fff4ea", preis: ["Kakao 2 €"],
    vk: verkaeufer(604, "#2e7d5b", "#d63a3a", ""),
    ware: `<g><path d="M592,548 h36 v30 q-18,10 -36,0 z" fill="#b0b8c4" ${L}/><path d="M600,544 q4,-10 0,-18 M614,544 q4,-10 0,-18" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".8"/>${[0, 1, 2].map(i => `<path d="M${512 + i * 24},566 h16 v18 h-16 z" fill="${["#fff4ea", "#d63a3a", "#fff4ea"][i]}" ${L}/>`).join("")}</g>` })}
${bude(960, 145, { id: "kerzen", titel: "Kerzen", sw: 104, bx: 1070, bw: 62, bf: 13, f1: "#3a5ba8", f2: "#fff4ea", preis: ["Kerze 5 €"],
    ware: "", vorne: `<g>${kerzen}</g>` })}
${bude(1120, 170, { id: "lebkuchen", titel: "Lebkuchen", sw: 136, bx: 1162, f1: "#8a5a2e", f2: "#fff4ea", preis: ["Herz 4 €"],
    vk: verkaeufer(1238, "#8a5a2e", "#2e7d5b", ""),
    ware: "", vorne: `<g>${herzen}</g>` })}

<g data-obj="eichhoernchen" transform="translate(352,452)"><circle cx="0" cy="-6" r="20" fill="transparent"/>
  <path d="M-4,2 q-22,-2 -18,-22 q6,-12 14,-4 q-10,4 -4,14 z" fill="#c8662e" stroke="#28324a" stroke-width="1.6"/>
  <ellipse cx="2" cy="-2" rx="7" ry="9" fill="#d9773a" stroke="#28324a" stroke-width="1.6"/><circle cx="6" cy="-12" r="5.5" fill="#d9773a" stroke="#28324a" stroke-width="1.6"/>
  <path d="M3,-17 l1,-5 l3,4" fill="#d9773a" stroke="#28324a" stroke-width="1.2"/><circle cx="8" cy="-13" r="1.2" fill="#1c1c1c"/><circle cx="9" cy="-5" r="3" fill="#8a5a2e" stroke="#28324a" stroke-width="1"/></g>
<!-- Leute an den Buden -->
${mensch({ id: "mann-hut", x: 440, y: 660, s: .9, mantel: "#6b7f99", hose: "#2e3446", muetze: "#3a3a46", hut: true, haut: HAUT[2] })}
${mensch({ id: "kind-zopf", x: 520, y: 668, s: .7, mantel: "#e2a33a", hose: "#34405c", muetze: "#7a3fa8", haut: HAUT[0], zoepfe: true })}
${mensch({ id: "frau-schal", x: 1110, y: 676, s: .9, mantel: "#b8433a", hose: "#2e3446", haar: "#c8a050", schal: "#f2d16b", haut: HAUT[3] })}
${mensch({ id: "kind-winkt", x: 1230, y: 668, s: .72, mantel: "#4a8fc4", hose: "#2e3446", muetze: "#d63a3a", haut: HAUT[1], arme: "rechtshoch" })}

<!-- Schlittenhang: Paul zieht seine Schwester -->
<g data-obj="schlitten"><rect x="140" y="700" width="130" height="70" fill="transparent"/>
  <path d="M150,760 h100 q18,0 18,-14" fill="none" stroke="#7a5034" stroke-width="5" stroke-linecap="round"/>
  <rect x="158" y="738" width="92" height="12" rx="4" fill="#c98b4a" ${L}/><path d="M172,750 v10 M236,750 v10" stroke="#7a5034" stroke-width="4"/>
</g>
<g data-obj="schwester">${mensch({ x: 204, y: 752, s: .6, mantel: "#e57aa6", hose: "#e57aa6", muetze: "#f4efe2", bommel: "#e57aa6", band: "#e57aa6", haut: HAUT[0], arme: "vorne" })}</g>
<path d="M266,744 Q280,740 289,724" fill="none" stroke="#8a6a4a" stroke-width="2.5"/>
${mensch({ id: "paul", x: 318, y: 770, s: .8, mantel: "#3e9b5a", hose: "#34405c", muetze: "#2b5c9e", haut: HAUT[2], arme: "rechtsvor", spiegel: true })}

<!-- Schneemann mit rotem Schal, 3 Knöpfe -->
<g data-obj="schneemann">
  <ellipse cx="470" cy="760" rx="52" ry="8" fill="rgba(40,60,100,.15)"/>
  <circle cx="470" cy="718" r="44" fill="#fbfdff" ${L}/><circle cx="470" cy="648" r="33" fill="#fbfdff" ${L}/><circle cx="470" cy="594" r="24" fill="#fbfdff" ${L}/>
  <path d="M440,645 L402,622 M412,628 l-8,-12 M500,645 L540,620 M530,626 l8,-12" stroke="#6b4a2e" stroke-width="4" stroke-linecap="round"/>
  <circle cx="470" cy="634" r="4" fill="#28324a"/><circle cx="470" cy="652" r="4" fill="#28324a"/><circle cx="470" cy="670" r="4" fill="#28324a"/>
  <circle cx="462" cy="588" r="2.8" fill="#28324a"/><circle cx="478" cy="588" r="2.8" fill="#28324a"/>
  <path d="M470,596 l20,4 l-20,4 z" fill="#f08a3c" stroke="#28324a" stroke-width="1.5"/>
  <rect x="448" y="612" width="44" height="10" rx="5" fill="#d63a3a" ${L}/><rect x="478" y="616" width="10" height="26" rx="3" fill="#d63a3a" ${L}/>
  <rect x="452" y="566" width="36" height="8" rx="2" fill="#28324a"/><rect x="458" y="540" width="24" height="28" rx="2" fill="#28324a"/>
  <g transform="translate(468,530) scale(.8)">${vogel(0, 0, true)}</g>
</g>
<!-- Hund mit rotem Halsband schnüffelt am Schneemann -->
<g data-obj="hund" transform="translate(552,760)">
  <circle cx="0" cy="-12" r="40" fill="transparent"/>
  <ellipse cx="0" cy="2" rx="30" ry="5" fill="rgba(40,60,100,.15)"/>
  <path d="M-4,-2 v-10 M18,-2 v-10 M-12,-2 v-8 M26,-2 v-8" stroke="#28324a" stroke-width="6.5" stroke-linecap="round"/>
  <path d="M-4,-2 v-10 M18,-2 v-10 M-12,-2 v-8 M26,-2 v-8" stroke="#a8743e" stroke-width="3.5" stroke-linecap="round"/>
  <ellipse cx="8" cy="-20" rx="24" ry="13" fill="#a8743e" ${L}/>
  <path d="M30,-24 q14,-12 8,-24" fill="none" stroke="#28324a" stroke-width="7" stroke-linecap="round"/><path d="M30,-24 q14,-12 8,-24" fill="none" stroke="#a8743e" stroke-width="3.6" stroke-linecap="round"/>
  <ellipse cx="-20" cy="-14" rx="14" ry="11" fill="#a8743e" ${L}/>
  <path d="M-30,-10 q-6,2 -8,6" fill="none" stroke="#28324a" stroke-width="2"/><circle cx="-36" cy="-6" r="3.6" fill="#28324a"/>
  <path d="M-16,-24 q8,-2 6,14 q-8,-2 -6,-14 z" fill="#7a5034" ${L}/>
  <circle cx="-24" cy="-17" r="1.8" fill="#28324a"/>
  <path d="M-10,-22 q4,8 2,16" stroke="#d63a3a" stroke-width="4" fill="none"/>
</g>
<!-- Frau Berger mit Waffel -->
${mensch({ id: "frau-berger", x: 640, y: 778, s: 1, mantel: "#7d5aa6", hose: "#2e3446", haar: "#8a5a2e", schal: "#f2d16b", haut: HAUT[0], arme: "rechtsvor",
    extra: `<g transform="translate(40,-64)"><rect x="-8" y="-12" width="18" height="22" rx="3" fill="#e8b45a" ${L}/><path d="M-8,-4 h18 M-8,3 h18 M-2,-12 v22 M5,-12 v22" stroke="#b9813a" stroke-width="1.3"/><path d="M-9,-12 q10,-8 20,0" fill="#fffaf0" ${L}/></g>` })}
<!-- verlorener Handschuh -->
<g data-obj="handschuh" transform="translate(722,850) rotate(-20)"><circle cx="0" cy="0" r="30" fill="transparent"/><path d="M-10,8 v-16 q0,-10 10,-10 q10,0 10,10 v16 z" fill="#3a78d6" ${L}/><path d="M10,-4 q8,-4 8,4 q0,6 -8,6" fill="#3a78d6" ${L}/><rect x="-12" y="6" width="24" height="7" rx="2" fill="#fff" ${L}/></g>
<!-- Kinder auf dem Platz -->
${mensch({ id: "kind-gruen", x: 690, y: 690, s: .68, mantel: "#2e9e5b", hose: "#34405c", muetze: "#d63a3a", haut: HAUT[1], arme: "rechtshoch" })}
${mensch({ id: "kind-gelb", x: 756, y: 742, s: .75, mantel: "#3a5ba8", hose: "#2e3446", muetze: "#f2c230", bommel: "#ffffff", band: "#f2c230", haut: HAUT[0] })}
${mensch({ id: "kind-gelbjacke", x: 880, y: 790, s: .75, mantel: "#f2c230", hose: "#34405c", muetze: "#3a5ba8", haut: HAUT[2] })}
${mensch({ id: "kind-zopf", x: 905, y: 690, s: .7, mantel: "#d65f8a", hose: "#2e3446", haar: "#3b2a20", zoepfe: true, schal: "#ffffff", haut: HAUT[3] })}
<!-- Mann trägt einen Baum -->
<g data-obj="mann-baum">${mensch({ x: 962, y: 806, s: 1, mantel: "#7a5236", hose: "#2e3446", muetze: "#7b8696", hut: true, haut: HAUT[1], arme: "rechtshoch",
    extra: `<g transform="translate(28,-92) rotate(-58)"><path d="M0,0 L-14,-58 L14,-58 Z M0,-30 L-18,-82 L18,-82 Z" fill="#1f6a45" ${L}/><rect x="-3" y="0" width="6" height="14" fill="#7a5034"/></g>` })}</g>
<!-- Bank mit Opa und Zeitung -->
<g data-obj="opa">
  <rect x="1030" y="600" width="110" height="80" fill="transparent"/>
  <rect x="1030" y="632" width="110" height="10" rx="3" fill="#8a5a2e" ${L}/><rect x="1030" y="612" width="110" height="9" rx="3" fill="#8a5a2e" ${L}/>
  <path d="M1040,642 v26 M1130,642 v26" stroke="#3a3a46" stroke-width="5"/>
  <rect x="1064" y="640" width="12" height="28" rx="4" fill="#3a3a46" ${L}/><rect x="1080" y="640" width="12" height="28" rx="4" fill="#3a3a46" ${L}/>
  <path d="M1062,640 Q1058,600 1068,592 H1096 Q1104,600 1100,640 Z" fill="#5f7a5a" ${L}/>
  <circle cx="1082" cy="578" r="14" fill="${HAUT[1]}" ${L}/><path d="M1068,574 q14,-18 28,0 z" fill="#cfd3da" ${L}/>
  <rect x="1060" y="586" width="48" height="34" rx="2" fill="#f4f1ea" ${L} transform="rotate(-6 1084 603)"/>
  <path d="M1066,596 h34 M1066,604 h30 M1066,612 h34" stroke="#9aa3b2" stroke-width="2" transform="rotate(-6 1084 603)"/>
</g>
<!-- Eisbahn mit drei Kindern (eins ist hingefallen) -->
<g data-obj="eisbahn" id="wbEisbahnStart">
  <ellipse cx="1360" cy="772" rx="228" ry="88" fill="url(#wbEis)" ${L}/>
  <path d="M1220,760 q60,-20 120,0 M1330,800 q70,-14 130,8 M1400,740 q50,-10 90,6" stroke="#fff" stroke-width="3" fill="none" opacity=".8"/>
  <g>${mensch({ id: "laeufer", x: 1290, y: 770, s: .72, mantel: "#d63a3a", hose: "#2e3446", muetze: "#ffffff", bommel: "#d63a3a", band: "#d63a3a", haut: HAUT[0], arme: "breit", kufen: true })}
  ${mensch({ id: "laeufer", x: 1410, y: 806, s: .72, mantel: "#3a78d6", hose: "#2e3446", muetze: "#2e9e5b", haut: HAUT[2], arme: "breit", kufen: true })}</g>
  <g data-obj="gefallen">${mensch({ x: 1486, y: 772, s: .66, mantel: "#e2a33a", hose: "#34405c", muetze: "#7a3fa8", haut: HAUT[1], arme: "breit", kufen: true, dreh: -78 })}</g>
  ${Array.from({ length: 14 }, (_, i) => { const a = Math.PI * (.08 + i * .065); return `<rect x="${(1360 - Math.cos(a) * 228 - 3).toFixed(1)}" y="${(772 + Math.sin(a) * 88 - 22).toFixed(1)}" width="6" height="22" rx="2" fill="#8a5a2e" stroke="#28324a" stroke-width="1.6"/>`; }).join("")}
  <path d="M${Array.from({ length: 14 }, (_, i) => { const a = Math.PI * (.08 + i * .065); return `${(1360 - Math.cos(a) * 228).toFixed(1)},${(772 + Math.sin(a) * 88 - 16).toFixed(1)}`; }).join(" L")}" fill="none" stroke="#8a5a2e" stroke-width="4"/>
  <g transform="translate(1148,700)"><rect x="-3" y="0" width="6" height="56" fill="#7a5034" ${L}/><rect x="-46" y="-30" width="92" height="34" rx="6" fill="#fff7e2" ${L}/><text x="0" y="-6" text-anchor="middle" font-family="Andika,Nunito,sans-serif" font-weight="700" font-size="21" fill="#3a2a1c">Eisbahn</text></g>
</g>

<!-- Wunschzettel-Briefkasten -->
<g data-obj="briefkasten"><rect x="300" y="580" width="80" height="90" fill="transparent"/>
  <rect x="330" y="640" width="8" height="26" fill="#3a3a46" ${L}/>
  <rect x="314" y="596" width="42" height="48" rx="8" fill="#c62828" ${L}/><rect x="322" y="606" width="26" height="5" rx="2" fill="#28324a"/>
  <path d="M325,626 l10,8 l10,-8 M325,622 h20 v18 h-20 z" fill="none" stroke="#f7e6c8" stroke-width="1.8"/>
  <g transform="translate(335,578)"><rect x="-46" y="-12" width="92" height="22" rx="5" fill="#fff7e2" ${L}/><text x="0" y="4" text-anchor="middle" font-family="Andika,Nunito,sans-serif" font-weight="700" font-size="13" fill="#c62828">Wunschzettel</text></g>
</g>
<g data-obj="wunschkind">${mensch({ x: 374, y: 694, s: .7, mantel: "#2b8a8a", hose: "#34405c", muetze: "#e57aa6", haut: HAUT[1], arme: "rechtshoch", spiegel: true,
    extra: `<rect x="22" y="-108" width="16" height="11" rx="1.5" fill="#fff" stroke="#28324a" stroke-width="1.5" transform="rotate(-20 30 -102)"/>` })}</g>

<!-- Kopfüber im Schnee, Rutscher, Schneeengel -->
<g data-obj="kopfueber"><circle cx="72" cy="668" r="44" fill="transparent"/>
  <path d="M60,662 v-24 M80,662 v-22" stroke="#28324a" stroke-width="12" stroke-linecap="round"/><path d="M60,662 v-24 M80,662 v-22" stroke="#3a5ba8" stroke-width="8" stroke-linecap="round"/>
  <path d="M53,632 h14 v-8 h-12 z M74,634 h14 v-8 h-12 z" fill="#4a3426" ${L}/>
  <ellipse cx="72" cy="684" rx="46" ry="22" fill="#fbfdff" ${L}/><path d="M44,676 q14,-10 30,-4 q16,-6 28,4" fill="none" stroke="#d6e2f0" stroke-width="3"/>
  <g transform="translate(130,700) rotate(25)"><path d="M-11,0 q0,-16 11,-16 q11,0 11,16 z" fill="#d63a3a" ${L}/><circle cx="0" cy="-17" r="4" fill="#fff" ${L}/></g>
</g>
<g data-obj="rutscher"><circle cx="120" cy="790" r="44" fill="transparent"/>
  <path d="M40,790 h30 M46,804 h24 M52,776 h18" stroke="#c9d7e8" stroke-width="3" stroke-linecap="round"/>
  <ellipse cx="122" cy="816" rx="30" ry="9" fill="#e53935" ${L}/>
  ${mensch({ x: 122, y: 816, s: .62, mantel: "#f2a93b", hose: "#34405c", muetze: "#2e9e5b", haut: HAUT[2], arme: "breit" })}
</g>
<g data-obj="schneeengel"><rect x="190" y="820" width="140" height="70" fill="transparent"/>
  <path d="M215,848 q-20,-30 20,-34 q30,-2 60,4 q34,6 20,34 q-14,28 -50,24 q-40,-2 -50,-28 z" fill="#dde8f5" stroke="#c3d2e6" stroke-width="2"/>
  ${mensch({ x: 318, y: 850, s: .66, mantel: "#d65f8a", hose: "#34405c", muetze: "#3a5ba8", haut: HAUT[0], arme: "breit", dreh: -90 })}
</g>

<!-- Schneeballschlacht -->
<g data-obj="schneeball"><rect x="470" y="770" width="180" height="130" fill="transparent"/>
  ${mensch({ x: 500, y: 896, s: .8, mantel: "#e76f51", hose: "#34405c", muetze: "#3a78d6", haut: HAUT[1], arme: "rechtshoch", extra: `<circle cx="32" cy="-100" r="6.5" fill="#fff" stroke="#28324a" stroke-width="1.6"/>` })}
  <circle cx="566" cy="806" r="7" fill="#fff" stroke="#28324a" stroke-width="1.8"/><path d="M546,812 h-14 M548,820 h-10" stroke="#9fb4cc" stroke-width="2.5" stroke-linecap="round"/>
  ${mensch({ x: 618, y: 900, s: .8, mantel: "#6a4c93", hose: "#2e3446", muetze: "#2e9e5b", haut: HAUT[3], arme: "vorne", dreh: 10 })}
</g>

<!-- Familie mit Kinderwagen -->
${mensch({ id: "vater", x: 1052, y: 896, s: 1, mantel: "#4a6a8a", hose: "#2e3446", haar: "#3b2a20", schal: "#d63a3a", haut: HAUT[2], arme: "rechtsvor" })}
<g data-obj="kinderwagen"><circle cx="1120" cy="858" r="44" fill="transparent"/>
  <path d="M1088,840 L1098,846" stroke="#28324a" stroke-width="3"/>
  <path d="M1098,848 h54 q4,22 -24,26 h-10 q-22,-4 -20,-26 z" fill="#2b5c9e" ${L}/>
  <path d="M1122,848 q2,-30 30,-26 q4,14 0,26 z" fill="#1f467a" ${L}/>
  <circle cx="1114" cy="843" r="7" fill="${HAUT[0]}" stroke="#28324a" stroke-width="1.4"/><path d="M1107,842 q7,-10 14,0 z" fill="#f6e05e" stroke="#28324a" stroke-width="1.2"/>
  <circle cx="1108" cy="884" r="8" fill="#3a3a46" ${L}/><circle cx="1144" cy="884" r="8" fill="#3a3a46" ${L}/>
</g>

<!-- Trompeter -->
<g data-obj="trompeter">${mensch({ x: 1300, y: 680, s: .9, mantel: "#2b5c9e", hose: "#2e3446", muetze: "#28324a", hut: true, haut: HAUT[1], arme: "vorne",
    extra: `<path d="M2,-90 h22 l10,-6 v14 l-10,-6" fill="#f2b632" stroke="#28324a" stroke-width="1.6" stroke-linejoin="round"/>` })}
  <text x="1340" y="566" font-size="22" fill="#fff7e2" font-family="Nunito">♪</text><text x="1356" y="540" font-size="18" fill="#fff7e2" font-family="Nunito">♫</text></g>

<!-- Weihnachtsmann mit Sack und drei wartenden Kindern -->
${mensch({ id: "kind-schlange", x: 1398, y: 676, s: .66, mantel: "#3e9b5a", hose: "#34405c", muetze: "#d63a3a", haut: HAUT[0] })}
${mensch({ id: "kind-zettel", x: 1436, y: 680, s: .7, mantel: "#e2a33a", hose: "#34405c", haar: "#6b4a2e", zoepfe: true, haut: HAUT[2], arme: "rechtsvor",
    extra: `<rect x="30" y="-70" width="14" height="18" rx="1.5" fill="#fff" stroke="#28324a" stroke-width="1.5"/>` })}
${mensch({ id: "kind-schlange", x: 1474, y: 678, s: .64, mantel: "#7fc4e8", hose: "#2e3446", muetze: "#7a3fa8", haut: HAUT[1] })}
<g data-obj="weihnachtsmann">${mensch({ x: 1548, y: 682, s: 1.02, mantel: "#c62828", hose: "#c62828", muetze: "#c62828", band: "#ffffff", bommel: "#ffffff", schuhe: "#1c1c1c", haut: HAUT[0], arme: "rechtsvor", handschuh: "#1c1c1c",
    extra: `<path d="M-14,-94 q-2,26 14,30 q16,-4 14,-30 q-6,8 -14,6 q-8,2 -14,-6 z" fill="#fff" stroke="#28324a" stroke-width="1.5"/><rect x="-21" y="-52" width="42" height="7" fill="#1c1c1c"/><rect x="-5" y="-53" width="10" height="9" rx="1.5" fill="none" stroke="#f2b632" stroke-width="2.5"/>` })}
  <g data-obj="sack" transform="translate(1508,676)"><path d="M-22,0 q-6,-34 8,-44 l14,-6 q20,4 18,20 q2,18 -6,30 z" fill="#a8743e" ${L}/><rect x="-14" y="-58" width="14" height="12" fill="#3a78d6" stroke="#28324a" stroke-width="1.4"/><rect x="0" y="-60" width="12" height="14" fill="#f2c230" stroke="#28324a" stroke-width="1.4"/></g></g>

<!-- Pinguin-Lauflernhilfe auf der Eisbahn -->
<g data-obj="q-kuh" data-quatsch="1" transform="translate(1372,728)"><circle cx="0" cy="-14" r="32" fill="transparent"/>
  <path d="M-14,6 v12 M-4,6 v12 M8,6 v12 M18,6 v12" stroke="#28324a" stroke-width="5" stroke-linecap="round"/><path d="M-20,20 h16 M2,20 h20" stroke="#9aa7b8" stroke-width="2.5"/>
  <ellipse cx="0" cy="-2" rx="24" ry="13" fill="#fff" stroke="#28324a" stroke-width="1.8"/><path d="M-12,-10 q6,4 2,10 q-8,0 -8,-6 z M6,0 q8,-6 10,4 q-6,6 -10,-4 z" fill="#3a3a46"/>
  <circle cx="24" cy="-14" r="10" fill="#fff" stroke="#28324a" stroke-width="1.8"/><ellipse cx="30" cy="-10" rx="6" ry="4.5" fill="#f5b8c4" stroke="#28324a" stroke-width="1.2"/><circle cx="22" cy="-17" r="1.6" fill="#1c1c1c"/>
  <path d="M18,-24 l-4,-6 M28,-24 l4,-6" stroke="#c9a43a" stroke-width="3" stroke-linecap="round"/><path d="M-24,-4 q-8,4 -6,12" fill="none" stroke="#28324a" stroke-width="2"/>
  <path d="M14,-20 q10,-6 20,0" fill="none" stroke="#d63a3a" stroke-width="5" stroke-linecap="round"/></g>
<g data-obj="pinguin" transform="translate(1226,800)"><circle cx="0" cy="-20" r="28" fill="transparent"/>
  <path d="M-18,-18 q0,-14 18,-14 q18,0 18,14" fill="none" stroke="#3a78d6" stroke-width="4" stroke-linecap="round"/>
  <ellipse cx="0" cy="-16" rx="14" ry="18" fill="#28324a"/><ellipse cx="0" cy="-12" rx="9" ry="12" fill="#fff"/>
  <circle cx="-4" cy="-26" r="2" fill="#fff"/><circle cx="4" cy="-26" r="2" fill="#fff"/><path d="M-3,-22 l3,4 l3,-4 z" fill="#f08a3c"/>
  <path d="M-10,1 h8 M2,1 h8" stroke="#f08a3c" stroke-width="4" stroke-linecap="round"/></g>
<!-- Teich mit Enten -->
<g data-obj="teich"><ellipse cx="190" cy="1012" rx="160" ry="44" fill="url(#wbEis)" ${L}/><path d="M90,1010 q40,-10 80,0 M200,1030 q40,-8 70,2" stroke="#fff" stroke-width="3" fill="none" opacity=".8"/></g>
<g data-obj="enten">${ente(115, 1004)}${ente(192, 1024)}${ente(262, 1000, true)}</g>
<g data-obj="brot">${mensch({ x: 368, y: 1034, s: .68, mantel: "#f2a93b", hose: "#34405c", muetze: "#2b5c9e", haut: HAUT[3], arme: "rechtsvor", spiegel: true,
    extra: `<ellipse cx="38" cy="-56" rx="8" ry="5" fill="#c98b4a" stroke="#28324a" stroke-width="1.4"/>` })}<g fill="#c98b4a"><circle cx="318" cy="1020" r="2.4"/><circle cx="306" cy="1030" r="2.4"/><circle cx="296" cy="1014" r="2.4"/></g></g>
<!-- Vater mit Kind auf den Schultern -->
<g data-obj="vater">${mensch({ x: 474, y: 1000, s: 1, mantel: "#556b2f", hose: "#2e3446", muetze: "#3a3a46", hut: true, haut: HAUT[0], arme: "rechtshoch" })}
${mensch({ x: 474, y: 918, s: .55, mantel: "#d63a3a", hose: "#2b5c9e", muetze: "#f4efe2", bommel: "#d63a3a", band: "#d63a3a", haut: HAUT[0], arme: "breit" })}</g>
<!-- Mann mit Einkaufstüten -->
<g data-obj="tueten">${mensch({ x: 792, y: 962, s: .95, mantel: "#4a8fc4", hose: "#2e3446", haar: "#6b4a2e", schal: "#2e9e5b", haut: HAUT[1],
    extra: `<path d="M-34,-44 h20 v26 h-20 z" fill="#f4efe2" stroke="#28324a" stroke-width="1.8"/><path d="M-30,-44 q6,-8 12,0" fill="none" stroke="#28324a" stroke-width="1.6"/><path d="M14,-44 h20 v26 h-20 z" fill="#d63a3a" stroke="#28324a" stroke-width="1.8"/><path d="M18,-44 q6,-8 12,0" fill="none" stroke="#28324a" stroke-width="1.6"/>` })}</g>
<!-- Weihnachtsexpress -->
<g><path d="M510,1062 H1220 M510,1074 H1220" stroke="#6b7f99" stroke-width="3"/>${Array.from({ length: 40 }, (_, i) => `<rect x="${514 + i * 17.6}" y="1058" width="6" height="20" fill="#8a6a4a"/>`).join("")}<rect x="1214" y="1048" width="10" height="28" fill="#c62828" ${L}/></g>
${[[560, "#2b5c9e", ["#e57aa6", "#f2c230"]], [712, "#2e9e5b", ["#d63a3a", "#7d5aa6"]], [864, "#e2a33a", ["#3a78d6", "#2e9e5b"]]].map(([x0, f, m]) => `<g data-obj="wagen">
  ${mensch({ x: x0 + 42, y: 1042, s: .5, mantel: m[0], hose: "#34405c", muetze: m[1], haut: HAUT[(x0 / 8) % 4 | 0], arme: "rechtshoch" })}
  ${mensch({ x: x0 + 100, y: 1042, s: .5, mantel: m[1], hose: "#34405c", haar: "#6b4a2e", zoepfe: x0 !== 712, haut: HAUT[1] })}
  <rect x="${x0}" y="1004" width="140" height="48" rx="7" fill="${f}" ${L}/><rect x="${x0}" y="1004" width="140" height="10" rx="5" fill="#f2b632" ${L}/>
  <circle cx="${x0 + 30}" cy="1060" r="11" fill="#3a3a46" ${L}/><circle cx="${x0 + 110}" cy="1060" r="11" fill="#3a3a46" ${L}/><circle cx="${x0 + 30}" cy="1060" r="3.5" fill="#c9a43a"/><circle cx="${x0 + 110}" cy="1060" r="3.5" fill="#c9a43a"/>
  <path d="M${x0 + 140},1040 h12" stroke="#28324a" stroke-width="4"/></g>`).join("")}
<g data-obj="lok">
  <g fill="#dfe6f2" opacity=".8"><circle cx="1156" cy="938" r="8"/><circle cx="1176" cy="928" r="10"/><circle cx="1198" cy="922" r="8"/></g>
  <rect x="1016" y="950" width="62" height="102" rx="4" fill="#2e7d5b" ${L}/><rect x="1008" y="940" width="78" height="14" rx="4" fill="#c62828" ${L}/>
  <rect x="1028" y="964" width="38" height="30" rx="4" fill="#ffd97a" ${L}/><circle cx="1047" cy="986" r="9" fill="${HAUT[1]}" stroke="#28324a" stroke-width="1.4"/><path d="M1037,982 h20 v-6 q-10,-8 -20,0 z" fill="#1f3a68" stroke="#28324a" stroke-width="1.2"/>
  <rect x="1074" y="994" width="104" height="54" rx="20" fill="#c62828" ${L}/><path d="M1090,994 v54 M1122,994 v54" stroke="#f2b632" stroke-width="4"/>
  <path d="M1140,994 v-30 h-6 v-8 h26 v8 h-6 v30 z" fill="#28324a"/><circle cx="1178" cy="1012" r="7" fill="#ffe08a" ${L}/>
  <path d="M1178,1048 l14,10 h-20 z" fill="#28324a"/>
  <circle cx="1040" cy="1060" r="13" fill="#3a3a46" ${L}/><circle cx="1098" cy="1060" r="13" fill="#3a3a46" ${L}/><circle cx="1150" cy="1060" r="13" fill="#3a3a46" ${L}/><path d="M1040,1060 H1150" stroke="#c9a43a" stroke-width="4"/>
  <g transform="translate(1126,1024)"><rect x="-34" y="-12" width="68" height="22" rx="5" fill="#fff7e2" stroke="#28324a" stroke-width="1.6"/><text x="0" y="5" text-anchor="middle" font-family="Andika,Nunito,sans-serif" font-weight="700" font-size="15" fill="#c62828">Express</text></g>
</g>
<g data-obj="oma">${mensch({ x: 1240, y: 992, s: .95, mantel: "#8a6a9e", hose: "#3a3a46", haar: "#cfd3da", schal: "#e8c45a", haut: HAUT[0], arme: "rechtshoch",
    extra: `<path d="M-21,-44 L-28,0" stroke="#6b4a2e" stroke-width="4" stroke-linecap="round"/><path d="M-21,-44 q-6,-6 -10,0" fill="none" stroke="#6b4a2e" stroke-width="4" stroke-linecap="round"/>` })}</g>
<!-- Pferdeschlitten -->
<g data-obj="pferdeschlitten"><rect x="1290" y="950" width="200" height="110" fill="transparent"/>
  ${mensch({ x: 1340, y: 1028, s: .74, mantel: "#c8553d", hose: "#34405c", muetze: "#f4efe2", haut: HAUT[0] })}
  ${mensch({ x: 1388, y: 1030, s: .7, mantel: "#3a78d6", hose: "#34405c", haar: "#3b2a20", zoepfe: true, haut: HAUT[2], arme: "rechtshoch" })}
  ${mensch({ x: 1452, y: 1014, s: .8, mantel: "#3a3a46", hose: "#2e3446", muetze: "#3a3a46", hut: true, haut: HAUT[1], arme: "rechtsvor" })}
  <path d="M1300,990 h150 q18,0 26,-22 l10,4 q-8,40 -36,48 h-140 q-14,0 -14,-14 z" fill="#c62828" ${L}/><path d="M1306,1002 h140" stroke="#f2b632" stroke-width="3"/>
  <path d="M1296,1058 h170 q24,0 28,-24" fill="none" stroke="#c9a43a" stroke-width="5" stroke-linecap="round"/><path d="M1320,1040 v18 M1440,1040 v18" stroke="#c9a43a" stroke-width="4"/>
  <path d="M1482,982 L1528,990" stroke="#6b4a2e" stroke-width="2"/></g>
<g data-obj="pferd" transform="translate(1548,1000)"><circle cx="0" cy="-10" r="48" fill="transparent"/>
  <path d="M-26,12 v34 M-14,14 v32 M18,14 v32 M30,12 v34" stroke="#28324a" stroke-width="9" stroke-linecap="round"/><path d="M-26,12 v34 M-14,14 v32 M18,14 v32 M30,12 v34" stroke="#8a5a3a" stroke-width="5.5" stroke-linecap="round"/>
  <path d="M-38,-4 q-14,10 -10,30" fill="none" stroke="#3b2a20" stroke-width="7" stroke-linecap="round"/>
  <ellipse cx="0" cy="0" rx="42" ry="20" fill="#8a5a3a" ${L}/><rect x="-16" y="-20" width="30" height="30" rx="4" fill="#2b5c9e" stroke="#28324a" stroke-width="1.6"/>
  <path d="M30,-10 q8,-26 16,-36 l16,8 q-6,10 -16,10 l-6,24 z" fill="#8a5a3a" ${L}/><path d="M30,-12 q4,-22 14,-34" fill="none" stroke="#3b2a20" stroke-width="5"/>
  <circle cx="54" cy="-38" r="1.8" fill="#1c1c1c"/><path d="M44,-48 l2,-8 l4,7" fill="#8a5a3a" stroke="#28324a" stroke-width="1.4"/>
  <path d="M32,-14 q10,4 26,-20" fill="none" stroke="#d63a3a" stroke-width="3"/><circle cx="34" cy="-6" r="3" fill="#f2b632" stroke="#28324a" stroke-width="1"/></g>
<!-- Iglu und Hase -->
<g data-obj="iglu"><path d="M1712,1062 a92,80 0 0 1 184,0 Z" fill="#fbfdff" ${L}/>
  <path d="M1716,1036 h176 M1728,1010 h152 M1752,988 h104 M1780,1036 v-26 M1830,1036 v-26 M1806,1010 v-22 M1760,1062 v-26 M1860,1062 v-26 M1856,1010 v-22" stroke="#c9d7e8" stroke-width="2"/>
  <path d="M1730,1062 v-22 a22,22 0 0 1 44,0 v22 z" fill="#24365c" ${L}/>
  <circle cx="1752" cy="1048" r="9" fill="${HAUT[0]}" stroke="#28324a" stroke-width="1.4"/><path d="M1743,1046 q9,-14 18,0 z" fill="#2e9e5b"/><circle cx="1749" cy="1048" r="1.3" fill="#1c1c1c"/><circle cx="1755" cy="1048" r="1.3" fill="#1c1c1c"/></g>
<g data-obj="hase" transform="translate(1648,1052)"><circle cx="0" cy="-14" r="26" fill="transparent"/>
  <ellipse cx="0" cy="-6" rx="16" ry="12" fill="#f4f1ea" stroke="#28324a" stroke-width="1.6"/><circle cx="-14" cy="-6" r="5" fill="#fff" stroke="#28324a" stroke-width="1.2"/>
  <circle cx="12" cy="-18" r="9" fill="#f4f1ea" stroke="#28324a" stroke-width="1.6"/>
  <path d="M8,-26 q-6,-22 0,-24 q4,6 2,24 M14,-26 q2,-22 8,-22 q2,8 -4,22" fill="#f4f1ea" stroke="#28324a" stroke-width="1.4"/>
  <circle cx="16" cy="-19" r="1.5" fill="#1c1c1c"/><circle cx="21" cy="-16" r="1.6" fill="#e57aa6"/></g>
<g data-obj="fernglas">${mensch({ x: 966, y: 958, s: .72, mantel: "#2b8a8a", hose: "#34405c", muetze: "#f2a93b", haut: HAUT[2], arme: "vorne",
    extra: `<rect x="-9" y="-104" width="8" height="10" rx="2" fill="#28324a"/><rect x="1" y="-104" width="8" height="10" rx="2" fill="#28324a"/>` })}</g>
<g data-obj="brezel">${mensch({ x: 692, y: 936, s: .7, mantel: "#d65f8a", hose: "#34405c", haar: "#c8a050", zoepfe: true, haut: HAUT[0], arme: "rechtshoch",
    extra: `<path d="M31,-104 c-12,-14 -16,6 0,4 c16,2 12,-18 0,-4 m-8,6 l8,-6 l8,6" fill="none" stroke="#a0612f" stroke-width="5" stroke-linecap="round"/>` })}</g>
<g data-obj="q-badehose" data-quatsch="1"><rect x="1830" y="600" width="90" height="130" fill="transparent"/>
  <path d="M1902,720 L1896,620" stroke="#6b4a2e" stroke-width="3"/><path d="M1856,628 q40,-36 80,0 z" fill="#ffd23f" stroke="#28324a" stroke-width="2"/><path d="M1876,628 q20,-30 40,0 M1896,628 v-18" fill="none" stroke="#e76f51" stroke-width="3"/>
  <path d="M1838,716 l20,-30 h34 l-12,30 z M1846,704 l28,0" fill="#3a78d6" stroke="#28324a" stroke-width="1.8"/>
  <g transform="translate(1866,690) rotate(-62)">${mensch({ x: 0, y: 0, s: .6, mantel: "#f6d2b8", hose: "#f6d2b8", haut: HAUT[0], haar: "#6b4a2e", arme: "breit", extra: `<rect x="-14" y="-44" width="28" height="12" fill="#e53935" stroke="#28324a" stroke-width="1.4"/><rect x="-11" y="-101" width="22" height="6" rx="3" fill="#1c1c1c"/>` })}</g></g>
<g data-obj="q-kaktus" data-quatsch="1"><rect x="18" y="840" width="56" height="90" fill="transparent"/>
  <path d="M40,920 v-62 q0,-12 10,-12 q10,0 10,12 v62 z" fill="#3d9b5a" stroke="#28324a" stroke-width="2"/><path d="M40,884 h-10 q-6,0 -6,-8 v-14 q0,-6 6,-6 q6,0 6,6 v8 h4 M60,876 h8 q6,0 6,-8 v-10 q0,-6 -6,-6 q-6,0 -6,6 v6" fill="#3d9b5a" stroke="#28324a" stroke-width="2"/>
  <rect x="34" y="916" width="32" height="14" rx="3" fill="#c8662e" stroke="#28324a" stroke-width="1.8"/>
  ${[[44, 860, "#ffd84d"], [56, 872, "#ff8a65"], [44, 886, "#9be7ff"], [56, 900, "#ffd84d"], [30, 864, "#ff8a65"], [68, 858, "#9be7ff"]].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="3.2" fill="${c}" stroke="#28324a" stroke-width="1"/>`).join("")}
  <path d="M46,846 q4,-10 10,-4" fill="#e57aa6" stroke="#28324a" stroke-width="1.2"/></g>
<g class="wb-wichtel"></g>
<!-- Wolken -->
<g opacity=".5" fill="#c9d6ec"><ellipse cx="640" cy="120" rx="70" ry="16"/><ellipse cx="610" cy="108" rx="36" ry="14"/><ellipse cx="1700" cy="170" rx="80" ry="15"/><ellipse cx="1740" cy="158" rx="38" ry="13"/></g>
<g class="wb-ring"></g>
<g class="wb-haken"></g>
</svg>`;
}



/* ===============================================================
   Oberfläche
   =============================================================== */
const CSS = `
#wb{ position:fixed; inset:0; display:none; flex-direction:column; z-index:12; background:#0e1730; color:#eef2fa; font-family:"Nunito",sans-serif; user-select:none; -webkit-user-select:none; }
#wb.an{ display:flex; }
.wb-leiste{ display:flex; gap:8px; align-items:center; padding:8px 12px; flex-wrap:wrap; background:#0e1730; position:relative; z-index:6; }
.wb-titel{ font-weight:900; font-size:19px; color:#ffd866; white-space:nowrap; }
#wb .tb-k{ background:rgba(255,255,255,.1); color:#eef2fa; min-height:42px; }
#wb .tb-k:hover{ background:rgba(255,255,255,.18); }
#wb .tb-k.an{ background:#ffd866 !important; color:#16233d !important; }
.wb-wahl{ display:inline-flex; background:rgba(255,255,255,.08); border-radius:999px; padding:4px; gap:2px; }
.wb-wahl button{ font:800 15px "Nunito",sans-serif; border:0; background:transparent; color:#cfd7e6; border-radius:999px; padding:0 12px; min-height:36px; cursor:pointer; white-space:nowrap; }
.wb-wahl button.an{ background:#ffd866; color:#16233d; }
.wb-stand{ display:inline-flex; align-items:center; gap:10px; font-weight:900; font-size:18px; background:rgba(255,255,255,.08); border-radius:999px; padding:6px 14px; white-space:nowrap; }
.wb-stand b{ font-size:22px; color:#ffd866; min-width:1.2em; text-align:center; }
.wb-haupt{ flex:1; min-height:0; display:flex; flex-direction:column; padding:0 1vmin 1vmin; gap:1vmin; }
.wb-buehne{ flex:1; min-height:0; position:relative; border-radius:18px; overflow:hidden; background:#14204a; touch-action:none; }
.wb-svg{ position:absolute; inset:0; width:100%; height:100%; display:block; cursor:pointer; }
.wb-svg [data-obj]:hover{ filter:brightness(1.06); }
.wb-schnee{ position:absolute; inset:0; pointer-events:none; overflow:hidden; }
.wb-schnee i{ position:absolute; top:-10px; width:6px; height:6px; border-radius:50%; background:#fff; opacity:.85; animation:wbFall linear infinite; }
@keyframes wbFall{ to{ transform:translate(30px, 105vh); } }
#wb.ohneschnee .wb-schnee{ display:none; }
#wb.ohnehaken .wb-haken{ display:none; }
.wb-zoom{ position:absolute; right:10px; bottom:10px; display:flex; flex-direction:column; gap:6px; z-index:3; }
.wb-zoom button{ width:46px; height:46px; border-radius:50%; border:0; background:rgba(14,23,48,.75); color:#fff; font:900 22px "Nunito",sans-serif; cursor:pointer; }
.wb-auftrag{ position:absolute; left:50%; top:10px; transform:translateX(-50%); z-index:4; background:#ffd866; color:#16233d; border-radius:16px; padding:8px 12px 8px 18px; font-weight:900; font-size:clamp(17px,2.8vmin,34px); box-shadow:0 8px 30px rgba(0,0,0,.35); display:none; align-items:center; gap:12px; max-width:94%; box-sizing:border-box; }
.wb-auftrag.an{ display:flex; }
.wb-auftrag .txt{ font-family:"Andika","Nunito",sans-serif; font-weight:700; line-height:1.3; }
.wb-auftrag .lupe{ font-size:1.2em; }
.wb-auftrag button{ font:900 15px "Nunito",sans-serif; border:0; border-radius:999px; background:#16233d; color:#fff; padding:9px 14px; cursor:pointer; white-space:nowrap; }
.wb-auftrag.nein{ animation:wbNein .45s; }
@keyframes wbNein{ 20%{ rotate:-2.5deg; } 40%{ rotate:2.5deg; } 60%{ rotate:-1.5deg; } 80%{ rotate:1deg; } }
.wb-auftrag.juhu{ background:#7ee29a; }
.wb-hinweis{ position:absolute; left:50%; bottom:14px; transform:translateX(-50%); z-index:6; background:rgba(14,23,48,.88); color:#fff; border-radius:18px; padding:10px 18px; font-weight:800; font-size:clamp(14px,2vmin,22px); pointer-events:none; opacity:0; transition:opacity .4s; max-width:86%; text-align:center; }
.wb-hinweis.an{ opacity:1; }
.wb-karte{ display:none; background:#fffaf0; color:#1d2a44; border-radius:18px; padding:clamp(12px,2vmin,24px) clamp(14px,2.4vmin,30px); box-shadow:0 10px 30px rgba(0,0,0,.35); max-height:46%; overflow:auto; flex:none; position:relative; }
.wb-karte.an{ display:block; }
.wb-karte .kopf{ display:flex; gap:8px; align-items:center; font:900 14px "Nunito",sans-serif; color:#8a7a60; text-transform:uppercase; letter-spacing:.06em; margin-bottom:6px; }
.wb-karte .kopf .zu{ margin-left:auto; border:0; background:#efe7d6; color:#5a4a30; border-radius:999px; width:36px; height:36px; font:900 18px "Nunito",sans-serif; cursor:pointer; }
.wb-frage{ font-family:"Andika","Nunito",sans-serif; font-weight:700; font-size:clamp(20px,3.3vmin,42px); line-height:1.35; }
.wb-lesen{ font-family:"Andika","Nunito",sans-serif; font-weight:700; font-size:clamp(24px,4.2vmin,56px); line-height:1.45; background:#fff; border-radius:14px; padding:.3em .7em; margin:.3em 0 .1em; box-shadow:inset 0 0 0 2px #efe4c8; }
.wb-opts{ display:flex; flex-wrap:wrap; gap:10px; margin-top:12px; }
.wb-opts button{ font:700 clamp(18px,2.8vmin,34px) "Andika","Nunito",sans-serif; border:3px solid #e6dcc6; background:#fff; color:#1d2a44; border-radius:14px; padding:.35em .8em; cursor:pointer; min-height:56px; }
.wb-opts button.richtig{ background:#d9f5df; border-color:#2e9e5b; color:#0f5a2a; }
.wb-opts button.falsch{ background:#fde2df; border-color:#d9534f; color:#8a1f1a; text-decoration:line-through; }
.wb-opts button:disabled{ cursor:default; }
.wb-loesung{ margin-top:12px; font:800 clamp(16px,2.4vmin,28px) "Nunito",sans-serif; color:#0f5a2a; background:#e3f6e7; border-radius:12px; padding:.4em .8em; display:none; }
.wb-loesung.an{ display:block; }
.wb-knoepfe{ display:flex; gap:10px; flex-wrap:wrap; margin-top:12px; }
.wb-knoepfe button{ font:900 17px "Nunito",sans-serif; border:0; border-radius:999px; padding:12px 18px; cursor:pointer; background:#16233d; color:#fff; }
.wb-knoepfe button.gruen{ background:#2e9e5b; } .wb-knoepfe button.grau{ background:#efe7d6; color:#5a4a30; }
.wb-karte textarea, .wb-karte input, .wb-karte select{ width:100%; box-sizing:border-box; font:700 17px "Andika","Nunito",sans-serif; border:2px solid #e6dcc6; border-radius:12px; padding:9px 11px; margin:4px 0 10px; background:#fff; color:#1d2a44; }
.wb-karte label{ font:800 14px "Nunito",sans-serif; color:#8a7a60; }
.wb-menue{ position:absolute; right:12px; top:58px; z-index:8; width:min(430px, calc(100vw - 24px)); max-height:calc(100% - 70px); overflow:auto; background:#16233d; border:1px solid rgba(255,255,255,.12); border-radius:18px; padding:14px 16px 16px; box-shadow:0 20px 50px rgba(0,0,0,.5); display:none; }
.wb-menue.an{ display:block; }
.wb-menue h4{ margin:12px 0 6px; font-size:13px; letter-spacing:.08em; text-transform:uppercase; color:#8794ad; }
.wb-menue h4:first-child{ margin-top:0; }
.wb-reihe{ display:flex; flex-wrap:wrap; gap:6px; }
.wb-reihe button{ font:800 14px "Nunito",sans-serif; border:2px solid rgba(255,255,255,.14); background:transparent; color:#eef2fa; border-radius:999px; padding:7px 12px; cursor:pointer; min-height:40px; }
.wb-reihe button.an{ background:#ffd866; border-color:#ffd866; color:#16233d; }
.wb-menue p{ margin:6px 0 0; color:#8794ad; font-size:13px; font-weight:700; line-height:1.35; }
.wb-eig{ display:flex; gap:8px; align-items:center; background:rgba(255,255,255,.06); border-radius:12px; padding:8px 10px; margin-top:6px; font-size:14px; font-weight:700; }
.wb-eig span{ flex:1; }
.wb-eig button{ border:0; background:rgba(255,255,255,.12); color:#fff; border-radius:999px; width:34px; height:34px; cursor:pointer; }
.wb-setzen{ position:absolute; left:50%; bottom:12px; transform:translateX(-50%); z-index:4; background:#16233d; color:#fff; border-radius:999px; padding:10px 18px; font-weight:900; display:none; box-shadow:0 8px 24px rgba(0,0,0,.4); }
#wb.setzen .wb-setzen{ display:block; } #wb.setzen .wb-svg{ cursor:crosshair; }
.wb-gesch{ display:inline-flex; align-items:center; gap:6px; font-weight:900; font-size:18px; background:rgba(255,255,255,.08); border-radius:999px; padding:6px 12px; white-space:nowrap; }
.wb-gesch .leiste{ width:110px; height:12px; border-radius:99px; background:rgba(255,255,255,.14); overflow:hidden; }
.wb-gesch .leiste i{ display:block; height:100%; background:linear-gradient(90deg,#ffd23f,#ff8a3d); border-radius:99px; transition:width .5s; }
.wb-gesch.hops{ animation:wbHops .6s; }
@keyframes wbHops{ 30%{ transform:scale(1.15); } }
.wb-ein{ display:flex; align-items:center; gap:12px; margin-top:12px; font:900 clamp(26px,4vmin,48px) "Nunito",sans-serif; }
.wb-ein b{ min-width:3.2em; text-align:center; background:#fff; border-radius:14px; padding:.1em .5em; box-shadow:inset 0 0 0 3px #e6dcc6; letter-spacing:.06em; }
.wb-ein b.richtig{ box-shadow:inset 0 0 0 3px #2e9e5b; background:#d9f5df; } .wb-ein b.falsch{ box-shadow:inset 0 0 0 3px #d9534f; background:#fde2df; }
.wb-tasten{ display:grid; grid-template-columns:repeat(6, minmax(48px, 1fr)); gap:8px; margin-top:12px; max-width:520px; }
.wb-tasten button{ font:900 clamp(20px,3vmin,32px) "Nunito",sans-serif; border:0; border-radius:14px; background:#fff; box-shadow:inset 0 0 0 3px #e6dcc6; color:#1d2a44; min-height:54px; cursor:pointer; }
.wb-tasten button.ok{ background:#2e9e5b; color:#fff; box-shadow:none; } .wb-tasten button.weg{ background:#efe7d6; box-shadow:none; }
.wb-slots{ display:flex; flex-wrap:wrap; gap:6px; margin-top:12px; min-height:64px; align-items:center; background:#fff; border-radius:14px; padding:8px 12px; box-shadow:inset 0 0 0 2px #efe4c8; font:700 clamp(24px,3.8vmin,48px) "Andika","Nunito",sans-serif; }
.wb-slots span{ display:inline-block; animation:wbRein .25s; }
.wb-slots.wortweise span{ margin-right:.25em; }
@keyframes wbRein{ from{ transform:translateY(10px); opacity:0; } }
.wb-teile{ display:flex; flex-wrap:wrap; gap:8px; margin-top:12px; }
.wb-teile button{ font:700 clamp(20px,3.2vmin,40px) "Andika","Nunito",sans-serif; border:3px solid #e6dcc6; background:#fff; color:#1d2a44; border-radius:14px; padding:.15em .6em; min-width:2em; min-height:54px; cursor:pointer; }
.wb-teile button:disabled{ opacity:.18; cursor:default; }
.wb-teile button.nein{ animation:wbNein .4s; border-color:#d9534f; }
.wb-blase{ position:absolute; z-index:5; background:#fff; color:#1d2a44; border-radius:18px; padding:10px 16px; font:800 clamp(15px,2.2vmin,26px) "Nunito",sans-serif; box-shadow:0 10px 30px rgba(0,0,0,.35); max-width:min(380px,70%); pointer-events:none; transform:translate(-50%,-100%) scale(.6); opacity:0; transition:transform .25s, opacity .25s; }
.wb-blase::after{ content:""; position:absolute; left:50%; bottom:-10px; margin-left:-10px; border:10px solid transparent; border-bottom:0; border-top-color:#fff; }
.wb-blase.an{ transform:translate(-50%,-100%) scale(1); opacity:1; }
.wb-konfetti{ position:absolute; inset:0; pointer-events:none; overflow:hidden; z-index:6; }
.wb-konfetti i{ position:absolute; width:10px; height:14px; border-radius:2px; animation:wbKonf 1.8s ease-out forwards; }
@keyframes wbKonf{ 0%{ transform:translate(0,0) rotate(0); opacity:1; } 100%{ transform:translate(var(--dx), var(--dy)) rotate(720deg); opacity:0; } }
.wb-feier{ position:absolute; inset:0; z-index:7; display:none; flex-direction:column; align-items:center; justify-content:center; gap:2vmin; text-align:center; background:radial-gradient(circle at 50% 45%, rgba(255,216,102,.35), rgba(14,23,48,.82) 60%); }
.wb-feier.an{ display:flex; }
.wb-feier h2{ margin:0; font:900 clamp(28px,6vmin,80px) "Nunito",sans-serif; color:#ffd866; text-shadow:0 6px 30px rgba(0,0,0,.4); }
.wb-feier p{ margin:0; font:800 clamp(16px,2.6vmin,32px) "Nunito",sans-serif; color:#fff; max-width:80%; }
.wb-paket{ font-size:clamp(80px,18vmin,220px); border:0; background:none; cursor:pointer; animation:wbWackel 1.2s ease-in-out infinite; line-height:1; }
@keyframes wbWackel{ 0%,100%{ transform:rotate(0); } 25%{ transform:rotate(-8deg); } 75%{ transform:rotate(8deg); } }
.wb-preis{ background:#fffaf0; color:#1d2a44; border-radius:22px; padding:clamp(14px,2.4vmin,30px) clamp(18px,3vmin,40px); font:800 clamp(18px,3vmin,38px) "Andika","Nunito",sans-serif; max-width:min(760px,86%); box-shadow:0 20px 50px rgba(0,0,0,.4); line-height:1.35; animation:wbAuf .5s ease-out; }
@keyframes wbAuf{ from{ transform:scale(.3) rotate(-10deg); opacity:0; } }
.wb-preis small{ display:block; font:900 .55em "Nunito",sans-serif; color:#8a7a60; text-transform:uppercase; letter-spacing:.08em; margin-bottom:.4em; }
.wb-feier button.weiter{ font:900 20px "Nunito",sans-serif; border:0; background:#ffd866; color:#16233d; border-radius:999px; padding:14px 26px; cursor:pointer; }
.wb-wichtel-el{ cursor:pointer; }
.wb-tipp{ display:none; text-align:center; color:#8794ad; font-weight:800; font-size:16px; padding:18px 10px; line-height:1.4; }
@media (max-aspect-ratio:1/1){
  .wb-buehne{ flex:none; aspect-ratio:16/9; overflow:visible; }
  .wb-svg{ clip-path:inset(0 round 18px); }
  .wb-haupt{ overflow:auto; }
  .wb-karte{ max-height:none !important; }
  .wb-tipp{ display:block; } .wb-haupt.mitkarte .wb-tipp, .wb-haupt.mitauftrag .wb-tipp{ display:none; }
  .wb-auftrag{ top:calc(100% + 10px); left:0; right:0; transform:none; max-width:none; font-size:20px; }
  .wb-haupt.mitauftrag{ padding-bottom:150px; }
  .wb-zoom{ right:5px; bottom:5px; gap:4px; } .wb-zoom button{ width:28px; height:28px; font-size:16px; background:rgba(14,23,48,.6); }
  .wb-hinweis{ white-space:normal; width:80%; text-align:center; font-size:13px; }
}
@media (max-width:700px){
  .wb-gesch .leiste{ width:60px; } .wb-gesch{ font-size:15px; padding:5px 10px; }
  .wb-tasten{ grid-template-columns:repeat(4, 1fr); }
  .wb-leiste{ gap:6px; padding:6px 8px; }
  .wb-leiste .wb-wahl{ order:5; max-width:100%; overflow-x:auto; scrollbar-width:none; }
  .wb-wahl button{ min-height:32px; padding:0 9px; font-size:14px; }
  .wb-titel{ font-size:17px; } .wb-titel small, .wb-txt{ display:none; }
  .wb-stand{ font-size:15px; padding:5px 10px; }
  .wb-frage{ font-size:20px; } .wb-lesen{ font-size:24px; } .wb-opts button{ font-size:19px; min-height:48px; }
}
@media (orientation:landscape) and (min-width:1000px){ .wb-haupt.mitkarte{ flex-direction:row; } .wb-haupt.mitkarte .wb-karte{ max-height:none; width:min(36%, 540px); } }
`;

const BW = 1920, BH = 1080;
let el, svg, haupt, karte, buehne;
const VB = { x: 0, y: 0, w: BW, h: BH };
let vbAnim = 0, hinweisZeit = 0;

function aufbauen(){
    if (el) return;
    const st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
    el = document.createElement("div"); el.id = "wb";
    el.innerHTML = `
      <div class="wb-leiste">
        <button class="tb-k rund" data-a="zu" title="Zurück zur Übersicht"><i class="fa-solid fa-arrow-left"></i></button>
        <span class="wb-titel">🎄 Wimmelbild <small style="color:#8794ad;font-size:14px">Weihnachtsmarkt</small></span>
        <span class="wb-wahl" id="wbKl">${["1", "2", "3", "4", "12", "34"].map(k => `<button data-kl="${k}">${k.length > 1 ? "Kl. " + k[0] + "/" + k[1] : "Kl. " + k}</button>`).join("")}</span>
        <span class="wb-wahl" id="wbFach"><button data-fach="d">Deutsch</button><button data-fach="m">Mathe</button><button data-fach="dm">beides</button></span>
        <span style="flex:1"></span>
        <span class="wb-gesch" id="wbGesch" title="Geschenke sammeln – dann gibt es eine Überraschung">🎁 <span class="leiste"><i></i></span> <span class="zahl"></span></span>
        <span class="wb-stand" id="wbStand"></span>
        <button class="tb-k" data-a="quatsch" title="Quatsch-Suche: Was gehört hier gar nicht hin?">😜<span class="wb-txt"> Quatsch</span></button>
        <button class="tb-k" data-a="suchen" title="Suchauftrag: lesen und im Bild finden"><i class="fa-solid fa-magnifying-glass"></i><span class="wb-txt"> Suchauftrag</span></button>
        <button class="tb-k rund" data-a="neu" title="Neu starten (Punkte und Häkchen zurücksetzen)"><i class="fa-solid fa-rotate-left"></i></button>
        <button class="tb-k rund" data-a="menue" title="Einstellungen & eigene Fragen"><i class="fa-solid fa-sliders"></i></button>
        <button class="tb-k rund" data-a="voll" title="Vollbild"><i class="fa-solid fa-expand"></i></button>
      </div>
      <div class="wb-menue" id="wbMenue"></div>
      <div class="wb-haupt" id="wbHaupt">
        <div class="wb-buehne" id="wbBuehne">
          ${szene()}
          <div class="wb-schnee">${Array.from({ length: 80 }, () => `<i style="left:${(Math.random() * 100).toFixed(1)}%;width:${(3 + Math.random() * 5).toFixed(1)}px;height:${(3 + Math.random() * 5).toFixed(1)}px;animation-duration:${(7 + Math.random() * 9).toFixed(1)}s;animation-delay:-${(Math.random() * 16).toFixed(1)}s;opacity:${(.5 + Math.random() * .45).toFixed(2)}"></i>`).join("")}</div>
          <div class="wb-auftrag" id="wbAuftrag"><span class="lupe">🔍</span><span class="txt"></span><button data-a="aufloesen">Auflösen</button></div>
          <div class="wb-hinweis" id="wbHinweis"></div>
          <div class="wb-blase" id="wbBlase"></div>
          <div class="wb-konfetti" id="wbKonfetti"></div>
          <div class="wb-feier" id="wbFeier"></div>
          <div class="wb-zoom"><button data-a="plus" title="Näher heran">+</button><button data-a="minus" title="Ganzes Bild">−</button></div>
          <div class="wb-setzen">Tippe auf das Ding, an das deine Frage soll · <u data-a="setzenAus" style="cursor:pointer">abbrechen</u></div>
        </div>
        <div class="wb-karte" id="wbKarte"></div>
        <div class="wb-tipp">Tippt irgendetwas im Bild an – überall ist eine Frage versteckt.<br>Mit + heranzoomen, mit dem Finger verschieben.</div>
      </div>`;
    document.body.appendChild(el);
    svg = el.querySelector(".wb-svg"); haupt = el.querySelector("#wbHaupt"); karte = el.querySelector("#wbKarte"); buehne = el.querySelector("#wbBuehne");
    el.addEventListener("click", klick);
    el.addEventListener("input", e => { if (e.target.id === "wbBel"){ S.belohnungen = e.target.value; merken(); } });
    zeigerEinrichten();
}

/* ---------- Ansicht (Zoom) ---------- */
function vbSetzen(){ svg.setAttribute("viewBox", `${VB.x.toFixed(1)} ${VB.y.toFixed(1)} ${VB.w.toFixed(1)} ${VB.h.toFixed(1)}`); }
function begrenzen(v){
    if (v.w >= BW * .97) return { x: 0, y: 0, w: BW, h: BH };
    const r = buehne.getBoundingClientRect(), a = r.width > 0 ? r.height / r.width : BH / BW;
    v.w = Math.max(320, v.w);
    let h = v.w * a; if (h > BH){ h = BH; v.w = BH / a; }
    if (v.w >= BW * .97) return { x: 0, y: 0, w: BW, h: BH };
    v.h = h; v.x = Math.max(0, Math.min(BW - v.w, v.x)); v.y = Math.max(0, Math.min(BH - v.h, v.y)); return v;
}
function zoomZu(ziel, sofort){
    ziel = begrenzen(Object.assign({}, ziel));
    cancelAnimationFrame(vbAnim);
    if (sofort || matchMedia("(prefers-reduced-motion: reduce)").matches){ Object.assign(VB, ziel); return vbSetzen(); }
    const von = Object.assign({}, VB), t0 = performance.now();
    const schritt = t => { const p = Math.min(1, (t - t0) / 550), e = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
        ["x", "y", "w", "h"].forEach(k => VB[k] = von[k] + (ziel[k] - von[k]) * e); vbSetzen(); if (p < 1) vbAnim = requestAnimationFrame(schritt); };
    vbAnim = requestAnimationFrame(schritt);
}
const ganz = () => zoomZu({ x: 0, y: 0, w: BW });
function zoomAuf(b){
    const r = buehne.getBoundingClientRect(), a = r.width > 0 ? r.height / r.width : .5625;
    let w = Math.max(b.w * 2.8, b.h * 2.8 / a, 620); w = Math.min(w, 1300);
    zoomZu({ x: b.x + b.w / 2 - w / 2, y: b.y + b.h / 2 - w * a / 2, w });
}
function svgPunkt(e){ const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; const p = pt.matrixTransform(svg.getScreenCTM().inverse()); return [p.x, p.y]; }
function svgBox(elm){
    const r = elm.getBoundingClientRect(), m = svg.getScreenCTM().inverse(), p = svg.createSVGPoint();
    p.x = r.left; p.y = r.top; const a = p.matrixTransform(m); p.x = r.right; p.y = r.bottom; const b = p.matrixTransform(m);
    return { x: a.x, y: a.y, w: b.x - a.x, h: b.y - a.y };
}
function zeigerEinrichten(){
    let start = null;
    svg.addEventListener("pointerdown", e => { start = { cx: e.clientX, cy: e.clientY, vb: Object.assign({}, VB), weg: 0 }; try { svg.setPointerCapture(e.pointerId); } catch (x) {} });
    svg.addEventListener("pointermove", e => {
        if (!start) return;
        const dx = e.clientX - start.cx, dy = e.clientY - start.cy; start.weg = Math.max(start.weg, Math.hypot(dx, dy));
        if (start.weg > 10 && VB.w < BW){ const r = svg.getBoundingClientRect(), f = Math.max(VB.w / r.width, VB.h / r.height);
            Object.assign(VB, begrenzen({ x: start.vb.x - dx * f, y: start.vb.y - dy * f, w: start.vb.w })); vbSetzen(); }
    });
    svg.addEventListener("pointerup", e => { const s = start; start = null; if (s && s.weg <= 10) tippen(e); });
    svg.addEventListener("pointercancel", () => { start = null; });
    svg.addEventListener("wheel", e => { e.preventDefault(); const [px, py] = svgPunkt(e), f = e.deltaY > 0 ? 1.15 : 1 / 1.15, w = VB.w * f;
        zoomZu({ x: px - (px - VB.x) * f, y: py - (py - VB.y) * f, w }, true); }, { passive: false });
    window.addEventListener("resize", () => { if (el.classList.contains("an") && VB.w < BW) zoomZu(VB, true); });
}

/* ---------- Welche Frage steckt hinter dem Ding? ---------- */
function aktKl(){ if (S.kl.length < 2) return +S.kl; R.klZaehler++; return +S.kl[R.klZaehler % 2]; }
function aktFach(id){ if (S.fach !== "dm") return S.fach; R.fachZaehler[id] = (R.fachZaehler[id] || 0) + 1; return R.fachZaehler[id] % 2 ? "d" : "m"; }
function aufgabeFuer(id, kl, f){
    const fest = A.map((a, i) => Object.assign({ key: "a" + i }, a)).filter(a => a.obj === id && a.kl === kl && a.f === f);
    const eig = S.eigene.filter(a => a.obj === id && a.kl === kl && (a.f === f || !a.f)).map(a => Object.assign({ key: "e" + a.id, eigen: true }, a));
    const auto = f === "d" ? deutschAuto(id, kl) : matheAuto(id, kl);
    const alle = eig.concat(fest, auto);
    // feste und eigene Fragen zuerst – sonst die Aufgabenart wechseln
    let neu = eig.concat(fest).find(a => !R.erledigt.has(a.key) && (Math.random() < .7 || a.eigen));
    if (!neu) neu = auto.find(a => !R.erledigt.has(a.key) && a.art !== R.letzteArt) || alle.find(a => !R.erledigt.has(a.key));
    if (neu) return neu;
    return f === "m" ? auto[auto.length - 1] : mischen(alle)[0];   // alles schon gelöst: Mathe neu würfeln, Deutsch wiederholen
}

/* ---------- Tippen ins Bild ---------- */
function tippen(ev){
    const unter = document.elementFromPoint(ev.clientX, ev.clientY);
    const obj = unter && unter.closest ? unter.closest("[data-obj]") : null;
    if (R.waehlen){
        if (!obj) return hinweis("Bitte genau auf ein Ding im Bild tippen.");
        R.waehlen = false; el.classList.remove("setzen"); return eigeneFormular(obj);
    }
    if (obj && obj.dataset.obj === "wichtel" && !R.waehlen) return wichtelGefunden(obj);
    if (R.finde) return pruefeFinde(obj);
    if (!obj) return hinweis("Tippt auf etwas im Bild – überall ist eine Frage versteckt.");
    if (obj.dataset.quatsch) return quatschGefunden(obj);
    oeffne(obj);
}
function hinweis(t){
    const h = el.querySelector("#wbHinweis"); h.textContent = t; h.classList.add("an");
    clearTimeout(hinweisZeit); hinweisZeit = setTimeout(() => h.classList.remove("an"), t.length > 60 ? 4200 : 2400);
}
function ringZeigen(elm, farbe){
    const b = svgBox(elm), p = 8;
    el.querySelector(".wb-ring").innerHTML = `<rect x="${(b.x - p).toFixed(1)}" y="${(b.y - p).toFixed(1)}" width="${(b.w + 2 * p).toFixed(1)}" height="${(b.h + 2 * p).toFixed(1)}" rx="16" fill="none" stroke="${farbe}" stroke-width="6" stroke-dasharray="16 10"><animate attributeName="stroke-dashoffset" values="0;52" dur="1.4s" repeatCount="indefinite"/></rect>`;
    return b;
}
const ringWeg = () => { el.querySelector(".wb-ring").innerHTML = ""; };

function oeffne(objEl){
    const id = objEl.dataset.obj, kl = aktKl(), f = aktFach(id);
    const a = aufgabeFuer(id, kl, f);
    R.offen = { a, id, kl, el: objEl, fertig: false, ein: "", pos: 0, fehler: 0 }; R.letzteArt = a.art;
    el.querySelector("#wbAuftrag").classList.remove("an"); haupt.classList.remove("mitauftrag");
    let html = `<div class="kopf">${a.eigen ? "✎ eigene Frage" : (f === "d" ? "📖 Deutsch" : "🔢 Mathe")} · Klasse ${kl}<button class="zu" data-a="karteZu" title="Schließen">✕</button></div>`;
    if (a.art === "wahl"){
        html += `<div class="wb-frage">${a.t}</div>${a.lesen ? `<div class="wb-lesen">${esc(a.lesen)}</div>` : ""}<div class="wb-opts">${mischen(a.o.map((t, j) => ({ t, j }))).map(o => `<button data-opt="${o.j}">${esc(o.t)}</button>`).join("")}</div>`;
    } else if (a.art === "eingabe"){
        html += `<div class="wb-frage">${a.t}</div><div class="wb-ein"><b id="wbEin">&nbsp;</b><span>${esc(a.einheit || "")}</span></div>
          <div class="wb-tasten">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map(z => `<button data-ziffer="${z}">${z}</button>`).join("")}<button class="weg" data-a="einWeg">⌫</button><button class="ok" data-a="einOk">✓</button></div>`;
    } else if (a.art === "ordnen"){
        let teile = a.teile.map((t, i) => ({ t, i })); do { teile = mischen(teile); } while (teile.length > 1 && teile.every((x, i) => x.i === i));
        html += `<div class="wb-frage">${a.t}</div>${a.hinweis ? `<div style="font:800 15px Nunito;color:#8a7a60;margin-top:4px">${esc(a.hinweis)}</div>` : ""}
          <div class="wb-slots ${a.trenn === " " ? "wortweise" : ""}" id="wbSlots"></div><div class="wb-teile">${teile.map(x => `<button data-teil="${esc(x.t)}">${esc(x.t)}</button>`).join("")}</div>
          <div class="wb-knoepfe"><button class="grau" data-a="ordnenLoes">Auflösen</button></div>`;
    } else if (a.art === "raetsel"){
        html += `<div class="wb-frage">🕵️ Rätsel: Wer bin ich?</div><div class="wb-lesen">${esc(a.t)}</div><div class="wb-knoepfe"><button class="gruen" data-a="raetselLos">Wir wissen es – suchen und antippen!</button></div>`;
    } else if (a.art === "rf"){
        html += `<div class="wb-frage" style="font-size:.8em;opacity:.7">Richtig oder falsch? Schaut genau ins Bild.</div><div class="wb-lesen">${a.t}</div><div class="wb-opts"><button data-rf="1">✓ richtig</button><button data-rf="0">✗ falsch</button></div>`;
    } else {
        html += `<div class="wb-frage">${esc(a.t)}</div><div class="wb-knoepfe">${a.l ? `<button data-a="zeigen">Lösung zeigen</button>` : ""}<button class="gruen" data-punkt="k">✓ Punkt ${esc(seiten()[0])}</button><button class="grau" data-punkt="e">Punkt ${esc(seiten()[1])}</button></div>`;
    }
    html += `<div class="wb-loesung" id="wbLoes">${esc(a.l || "")}</div>`;
    karte.innerHTML = html; karte.classList.add("an"); haupt.classList.add("mitkarte");
    if (S.silben && kl <= 2 && window.LT_SILBEN && a.art !== "ordnen") try { karte.querySelectorAll(".wb-frage, .wb-lesen, .wb-opts button").forEach(x => window.LT_SILBEN.faerben(x)); } catch (x) {}
    const b = ringZeigen(objEl, "#ffd23f");
    requestAnimationFrame(() => zoomAuf(b));
}
function aufgeloest(){
    const o = R.offen; if (!o) return; const a = o.a;
    karte.querySelectorAll("[data-opt]").forEach(b => { b.disabled = true; if (+b.dataset.opt === 0) b.classList.add("richtig"); });
    karte.querySelectorAll("[data-rf]").forEach(b => { b.disabled = true; if ((b.dataset.rf === "1") === a.r) b.classList.add("richtig"); });
    karte.querySelectorAll("[data-punkt]").forEach(b => b.remove());
    if (a.l) karte.querySelector("#wbLoes").classList.add("an");
    if (!karte.querySelector(".weiter")) karte.insertAdjacentHTML("beforeend", `<div class="wb-knoepfe weiter"><button class="grau" data-a="karteZu">Weiter suchen</button></div>`);
}
function punkt(wer){
    const o = R.offen; if (!o || o.fertig) return;
    o.fertig = true; R.erledigt.add(o.a.key); R.punkte[wer === "k" ? 0 : 1]++;
    if (wer === "k"){ const b = svgBox(o.el); R.haken.push([b.x + b.w - 6, b.y + 6]); hakenZeichnen(); blase(o.el, SPRUCH[o.id] && Math.random() < .75 ? SPRUCH[o.id] : mischen(JUBEL)[0]); geschenk(1); }
    standZeichnen();
}
function blase(objEl, text, dauer){
    const bl = el.querySelector("#wbBlase"), b = svgBox(objEl), m = svg.getScreenCTM(), p = svg.createSVGPoint(), br = buehne.getBoundingClientRect();
    p.x = b.x + b.w / 2; p.y = b.y; const q = p.matrixTransform(m);
    bl.textContent = text; bl.style.left = Math.max(90, Math.min(br.width - 90, q.x - br.left)) + "px"; bl.style.top = Math.max(60, q.y - br.top - 8) + "px";
    bl.classList.add("an"); clearTimeout(bl._t); bl._t = setTimeout(() => bl.classList.remove("an"), dauer || 2600);
}
function konfetti(x, y, n){
    const k = el.querySelector("#wbKonfetti"), br = buehne.getBoundingClientRect(), farben = ["#ffd23f", "#e53935", "#2e9e5b", "#3a78d6", "#e57aa6", "#ff8a3d"];
    const px = x === undefined ? br.width / 2 : x, py = y === undefined ? br.height / 2 : y;
    k.insertAdjacentHTML("beforeend", Array.from({ length: n || 60 }, () => `<i style="left:${px}px;top:${py}px;background:${farben[zufall(0, 5)]};--dx:${zufall(-320, 320)}px;--dy:${zufall(-260, 300)}px;animation-delay:${Math.random() * .2}s"></i>`).join(""));
    setTimeout(() => { k.innerHTML = ""; }, 2300);
}
function geschenk(n){
    if (R.feier) return;
    R.geschenke = Math.min(S.ziel, R.geschenke + n); geschenkZeichnen();
    const g = el.querySelector("#wbGesch"); g.classList.remove("hops"); void g.offsetWidth; g.classList.add("hops");
    if (R.geschenke >= S.ziel) setTimeout(feier, 1400);
}
function geschenkZeichnen(){
    const g = el.querySelector("#wbGesch"); g.querySelector("i").style.width = (100 * R.geschenke / S.ziel) + "%"; g.querySelector(".zahl").textContent = R.geschenke + "/" + S.ziel;
}
function klasseKey(){ return "kl" + S.kl; }
function feier(){
    if (R.feier) return; R.feier = true; el.querySelector("#wbBlase").classList.remove("an"); el.querySelector("#wbHinweis").classList.remove("an");
    karte.classList.remove("an"); karte.innerHTML = ""; haupt.classList.remove("mitkarte"); R.offen = null; ringWeg(); ganz();
    const f = el.querySelector("#wbFeier");
    f.innerHTML = `<h2>🎉 Alle ${S.ziel} Geschenke gesammelt! 🎉</h2><p>Der Weihnachtsmann hat euch ein Paket dagelassen. Wer darf es öffnen?</p><button class="wb-paket" data-a="paket" title="Antippen zum Öffnen">🎁</button>`;
    f.classList.add("an"); konfetti(undefined, undefined, 120);
}
function paketAuf(){
    const f = el.querySelector("#wbFeier"), eig = S.belohnungen.split("\n").map(x => x.trim()).filter(Boolean);
    const k = klasseKey(); S.sterne[k] = (S.sterne[k] || 0) + 1; merken();
    const preis = eig.length && Math.random() < .7 ? `<small>Eure Belohnung</small>${esc(mischen(eig)[0])}` : `<small>Ein Weihnachtswitz für euch</small>${esc(mischen(WITZE)[0])}`;
    f.innerHTML = `<div class="wb-preis">${preis}</div><p>⭐ Dafür bekommt eure Klasse einen Stern. Gesammelt: ${"⭐".repeat(Math.min(S.sterne[k], 12))}${S.sterne[k] > 12 ? " " + S.sterne[k] : ""}</p><button class="weiter" data-a="feierZu">Weiter wimmeln</button>`;
    konfetti(undefined, undefined, 90);
}
function feierZu(){ el.querySelector("#wbFeier").classList.remove("an"); R.feier = false; R.geschenke = 0; geschenkZeichnen(); wichtelVerstecken(); }

/* ---------- Wichtel und Quatsch ---------- */
function wichtelVerstecken(){
    let i; do { i = zufall(0, VERSTECKE.length - 1); } while (i === R.wichtel && VERSTECKE.length > 1);
    R.wichtel = i; const [x, y, sc] = VERSTECKE[i];
    el.querySelector(".wb-wichtel").innerHTML = `<g class="wb-wichtel-el" data-obj="wichtel" transform="translate(${x},${y}) scale(${sc})"><circle cx="0" cy="-14" r="22" fill="transparent"/>
      <rect x="-7" y="-12" width="14" height="13" rx="4" fill="#2e7d5b" stroke="#28324a" stroke-width="1.4"/><circle cx="0" cy="-17" r="6.5" fill="#f6d2b8" stroke="#28324a" stroke-width="1.4"/>
      <path d="M-6,-15 q6,10 12,0 q-6,4 -12,0 z" fill="#fff"/><circle cx="-2.4" cy="-18" r="1.1" fill="#1c1c1c"/><circle cx="2.4" cy="-18" r="1.1" fill="#1c1c1c"/>
      <path d="M-7,-20 q2,-14 18,-20 q-6,8 -4,20 z" fill="#d63a3a" stroke="#28324a" stroke-width="1.4"/><circle cx="11" cy="-40" r="2.6" fill="#ffd23f" stroke="#28324a" stroke-width="1"/>
      <path d="M-11,-8 l4,-2 M11,-8 l-4,-2" stroke="#2e7d5b" stroke-width="3" stroke-linecap="round"/></g>`;
}
function wichtelGefunden(objEl){
    const b = svgBox(objEl), m = svg.getScreenCTM(), p = svg.createSVGPoint(), br = buehne.getBoundingClientRect();
    p.x = b.x + b.w / 2; p.y = b.y + b.h / 2; const q = p.matrixTransform(m);
    konfetti(q.x - br.left, q.y - br.top, 70); blase(objEl, "Hihi, ihr habt mich gefunden! 🎁 +3 Geschenke", 3200);
    R.punkte[0]++; standZeichnen(); geschenk(3);
    setTimeout(() => { wichtelVerstecken(); hinweis("Der Wichtel hat sich ein neues Versteck gesucht …"); }, 2400);
}
function quatschGefunden(objEl){
    const id = objEl.dataset.obj, alle = svg.querySelectorAll("[data-quatsch]").length;
    if (R.quatsch.has(id)) return blase(objEl, "Den Quatsch habt ihr schon entdeckt! 😄");
    R.quatsch.add(id); R.punkte[0]++; standZeichnen(); geschenk(1);
    const b = svgBox(objEl); R.haken.push([b.x + b.w - 6, b.y + 6]); hakenZeichnen();
    blase(objEl, "😂 " + (QUATSCH_SPRUCH[id] || "Quatsch entdeckt!") + `  (${R.quatsch.size}/${alle})`, 3200);
    if (R.quatsch.size === alle){ setTimeout(() => { hinweis("Alle Quatsch-Sachen gefunden! Bonus: 2 Geschenke 🎁"); konfetti(); geschenk(2); }, 1600); }
}
function hakenZeichnen(){
    el.querySelector(".wb-haken").innerHTML = R.haken.map(([x, y]) => `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)})"><circle r="11" fill="#2e9e5b" stroke="#fff" stroke-width="3"/><path d="M-5,0 l3.5,4 l6.5,-8" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>`).join("");
}
function standZeichnen(){ const s = seiten(); el.querySelector("#wbStand").innerHTML = `${esc(s[0])} <b>${R.punkte[0]}</b> : <b>${R.punkte[1]}</b> ${esc(s[1])}`; }
function karteZu(){
    karte.classList.remove("an"); karte.innerHTML = ""; haupt.classList.remove("mitkarte"); R.offen = null; ringWeg(); ganz();
}

/* ---------- Suchauftrag ---------- */
function suchauftrag(){
    const kl = aktKl(), liste = SUCH.filter(x => x.kl === kl);
    R.suchIdx[kl] = R.suchIdx[kl] === undefined ? Math.floor(Math.random() * liste.length) : (R.suchIdx[kl] + 1) % liste.length;
    const s = liste[R.suchIdx[kl]];
    if (karte.classList.contains("an")){ karte.classList.remove("an"); karte.innerHTML = ""; haupt.classList.remove("mitkarte"); R.offen = null; }
    R.finde = { s, kl, fertig: false }; ringWeg();
    const auf = el.querySelector("#wbAuftrag"), txt = auf.querySelector(".txt");
    txt.innerHTML = esc(s.lesen) + (s.lesen.split(" ").length === 1 ? ` <small style="font-size:.55em;font-family:Nunito;opacity:.7">· Lies und tippe es im Bild an.</small>` : "");
    if (S.silben && kl <= 2 && window.LT_SILBEN) try { window.LT_SILBEN.faerben(txt); } catch (x) {}
    auf.classList.remove("juhu"); auf.classList.add("an"); haupt.classList.add("mitauftrag"); ganz();
}
function pruefeFinde(obj){
    const f = R.finde, auf = el.querySelector("#wbAuftrag");
    let p = obj, treffer = null;
    while (p && p !== svg){ if (p.dataset && f.s.ziel.includes(p.dataset.obj)){ treffer = p; break; } p = p.parentElement; }
    if (treffer){
        auf.classList.add("juhu"); auf.querySelector(".txt").innerHTML = "Gefunden! ⭐";
        ringZeigen(treffer, "#2e9e5b");
        R.punkte[0]++; const b = svgBox(treffer); R.haken.push([b.x + b.w - 6, b.y + 6]); hakenZeichnen(); standZeichnen();
        if (f.key) R.erledigt.add(f.key);
        blase(treffer, f.raetsel ? "Richtig geraten – das bin ich!" : (SPRUCH[treffer.dataset.obj] || mischen(JUBEL)[0])); geschenk(1);
        R.finde = null;
        setTimeout(() => { auf.classList.remove("an", "juhu"); haupt.classList.remove("mitauftrag"); ringWeg(); }, 1800);
    } else { auf.classList.remove("nein"); void auf.offsetWidth; auf.classList.add("nein"); }
}

/* ---------- Eigene Fragen an ein Ding hängen ---------- */
function eigeneFormular(objEl){
    const id = objEl.dataset.obj, kl = S.kl.length > 1 ? S.kl[0] : S.kl;
    ringZeigen(objEl, "#7fd0ff");
    karte.innerHTML = `<div class="kopf">✎ Eigene Frage · ${esc(wort(id).w)}<button class="zu" data-a="karteZu">✕</button></div>
      <label>Klasse</label><select id="wbEKl">${[1, 2, 3, 4].map(k => `<option ${String(k) === kl ? "selected" : ""}>${k}</option>`).join("")}</select>
      <label>Fach</label><select id="wbEF"><option value="d">Deutsch</option><option value="m" ${S.fach === "m" ? "selected" : ""}>Mathe</option></select>
      <label>Frage oder Auftrag</label><textarea id="wbET" rows="2" placeholder="z. B. Was macht dieses Kind gerade? Erzählt in ganzen Sätzen."></textarea>
      <label>Lösung (freiwillig)</label><input id="wbEL" placeholder="z. B. Es wirft einen Brief ein.">
      <div class="wb-knoepfe"><button class="gruen" data-a="eigenSpeichern">Speichern</button><button class="grau" data-a="karteZu">Abbrechen</button></div>`;
    karte.dataset.obj = id; karte.classList.add("an"); haupt.classList.add("mitkarte");
    setTimeout(() => karte.querySelector("#wbET").focus(), 50);
}
function eigenSpeichern(){
    const t = karte.querySelector("#wbET").value.trim(); if (!t) return karte.querySelector("#wbET").focus();
    S.eigene.push({ id: Date.now(), obj: karte.dataset.obj, kl: +karte.querySelector("#wbEKl").value, f: karte.querySelector("#wbEF").value, art: "frage", t, l: karte.querySelector("#wbEL").value.trim() });
    merken(); karteZu(); hinweis("Gespeichert – die Frage steckt jetzt hinter diesem Ding.");
}

/* ---------- Menü ---------- */
function menue(){
    el.querySelector("#wbMenue").innerHTML = `
      <h4>Lesehilfe Kl. 1/2</h4><div class="wb-reihe"><button data-silben="1" class="${S.silben ? "an" : ""}">Silbenfarben an</button><button data-silben="0" class="${!S.silben ? "an" : ""}">aus</button></div>
      <h4>Häkchen an gelösten Dingen</h4><div class="wb-reihe"><button data-haken="1" class="${S.haken ? "an" : ""}">zeigen</button><button data-haken="0" class="${!S.haken ? "an" : ""}">ausblenden</button></div>
      <h4>Schnee</h4><div class="wb-reihe"><button data-schnee="1" class="${S.schnee ? "an" : ""}">❄ fällt</button><button data-schnee="0" class="${!S.schnee ? "an" : ""}">aus</button></div>
      <h4>Geschenke bis zur Überraschung</h4><div class="wb-reihe">${[5, 10, 15, 20].map(n => `<button data-ziel="${n}" class="${S.ziel === n ? "an" : ""}">${n}</button>`).join("")}</div>
      <p>Jede richtige Antwort, jeder gefundene Quatsch bringt ein Geschenk, der Wichtel sogar drei. Ist die Leiste voll, gibt es ein Paket zum Öffnen – darin ein Witz oder eine eurer Belohnungen – und die Klasse bekommt einen Stern.</p>
      <h4>Eure Belohnungen (eine pro Zeile, freiwillig)</h4><textarea id="wbBel" rows="4" style="width:100%;box-sizing:border-box;font:700 15px Nunito,sans-serif;border-radius:12px;border:2px solid rgba(255,255,255,.16);background:#0f192d;color:#fff;padding:8px 10px" placeholder="z. B. 5 Minuten freie Spielzeit&#10;Ihr dürft euch ein Lied wünschen&#10;Sticker für alle">${esc(S.belohnungen)}</textarea>
      <p>Sterne der Klassen: ${Object.entries(S.sterne).filter(([, n]) => n > 0).map(([k, n]) => `Kl. ${k.slice(2).split("").join("/")}: ${n} ⭐`).join(" · ") || "noch keine"} ${Object.keys(S.sterne).length ? `<u data-a="sterneWeg" style="cursor:pointer">zurücksetzen</u>` : ""}</p>
      <h4>Eigene Fragen</h4><div class="wb-reihe"><button data-a="setzen">＋ An ein Ding im Bild hängen</button></div>
      <p>Tippe danach auf ein Ding im Bild und schreib deine Frage dazu. Sie kommt als Erstes dran, wenn ihr das Ding in dieser Klasse antippt. Gespeichert wird nur in diesem Browser.</p>
      ${S.eigene.map(a => `<div class="wb-eig"><span>Kl. ${a.kl} · ${esc(wort(a.obj).w)}: ${esc(a.t)}</span><button data-weg="${a.id}" title="Löschen">🗑</button></div>`).join("")}
      <p style="margin-top:12px">Hinter jedem Ding steckt eine Frage: feste Fragen zum Bild, dazu Fragen zum Wort (Silben, Anlaut, Begleiter, Mehrzahl, ABC, Trennen …) und Rechenaufgaben – passend zur Klasse. Gegner (Ella, Teams, Lehrkraft) wie bei den anderen Tafelbildern: <b>${esc(seiten()[2] || "")}</b>.</p>`;
}
function zeichnen(){
    el.querySelectorAll("#wbKl button").forEach(b => b.classList.toggle("an", b.dataset.kl === S.kl));
    el.querySelectorAll("#wbFach button").forEach(b => b.classList.toggle("an", b.dataset.fach === S.fach));
    el.classList.toggle("ohneschnee", !S.schnee); el.classList.toggle("ohnehaken", !S.haken);
    menue();
}
function neuStarten(){ R.punkte = [0, 0]; R.erledigt.clear(); R.haken = []; R.geschenke = 0; R.quatsch.clear(); geschenkZeichnen(); wichtelVerstecken(); R.finde = null; hakenZeichnen(); standZeichnen(); karteZu(); el.querySelector("#wbAuftrag").classList.remove("an"); haupt.classList.remove("mitauftrag"); }

function klick(e){
    const t = e.target.closest("button, [data-a]");
    if (!t){ if (!e.target.closest("#wbMenue")) el.querySelector("#wbMenue").classList.remove("an"); return; }
    if (t.dataset.kl){ S.kl = t.dataset.kl; merken(); zeichnen(); return karteZu(); }
    if (t.dataset.fach){ S.fach = t.dataset.fach; merken(); zeichnen(); return karteZu(); }
    if (t.dataset.silben){ S.silben = t.dataset.silben === "1"; merken(); return zeichnen(); }
    if (t.dataset.schnee){ S.schnee = t.dataset.schnee === "1"; merken(); return zeichnen(); }
    if (t.dataset.haken){ S.haken = t.dataset.haken === "1"; merken(); return zeichnen(); }
    if (t.dataset.ziel){ S.ziel = +t.dataset.ziel; R.geschenke = Math.min(R.geschenke, S.ziel - 1); merken(); geschenkZeichnen(); return zeichnen(); }
    if (t.dataset.weg){ S.eigene = S.eigene.filter(a => String(a.id) !== t.dataset.weg); merken(); return zeichnen(); }
    if (t.dataset.opt !== undefined){
        const o = R.offen; if (!o || o.fertig) return;
        const richtig = +t.dataset.opt === 0; t.classList.add(richtig ? "richtig" : "falsch");
        punkt(richtig ? "k" : "e"); setTimeout(aufgeloest, richtig ? 0 : 700); return;
    }
    if (t.dataset.rf !== undefined){
        const o = R.offen; if (!o || o.fertig) return;
        const richtig = (t.dataset.rf === "1") === o.a.r; t.classList.add(richtig ? "richtig" : "falsch");
        punkt(richtig ? "k" : "e"); setTimeout(aufgeloest, richtig ? 0 : 700); return;
    }
    if (t.dataset.punkt){ punkt(t.dataset.punkt); aufgeloest(); return; }
    if (t.dataset.ziffer !== undefined){ const o = R.offen; if (!o || o.fertig || o.ein.length >= 6) return; o.ein += t.dataset.ziffer; karte.querySelector("#wbEin").textContent = zahl(+o.ein); return; }
    if (t.dataset.teil !== undefined){
        const o = R.offen; if (!o || o.fertig) return;
        if (t.dataset.teil === o.a.teile[o.pos]){
            t.disabled = true; o.pos++; karte.querySelector("#wbSlots").insertAdjacentHTML("beforeend", `<span>${esc(t.dataset.teil)}</span>`);
            if (o.pos >= o.a.teile.length){ punkt(o.fehler <= 1 ? "k" : "e"); karte.querySelector("#wbSlots").style.boxShadow = "inset 0 0 0 3px " + (o.fehler <= 1 ? "#2e9e5b" : "#d9a23f"); karte.querySelector("[data-a=ordnenLoes]")?.remove(); aufgeloest(); }
        } else { o.fehler++; t.classList.remove("nein"); void t.offsetWidth; t.classList.add("nein"); }
        return;
    }
    const a = t.dataset.a;
    if (a === "zu") return schliessen();
    if (a === "voll") return (window.vollbild ? window.vollbild() : null);
    if (a === "menue"){ zeichnen(); return el.querySelector("#wbMenue").classList.toggle("an"); }
    if (a === "neu") return neuStarten();
    if (a === "suchen") return suchauftrag();
    if (a === "karteZu") return karteZu();
    if (a === "zeigen"){ const l = karte.querySelector("#wbLoes"); if (l) l.classList.add("an"); return; }
    if (a === "plus"){ const cx = VB.x + VB.w / 2, cy = VB.y + VB.h / 2, w = VB.w / 1.5, r = buehne.getBoundingClientRect(), f = r.height / r.width; return zoomZu({ x: cx - w / 2, y: cy - w * f / 2, w }); }
    if (a === "minus") return ganz();
    if (a === "aufloesen"){
        const f = R.finde; if (!f) return;
        const z = svg.querySelector(f.s.ziel.map(x => `[data-obj="${x}"]`).join(","));
        if (z){ const b = ringZeigen(z, "#d9534f"); zoomAuf(b); }
        R.punkte[1]++; standZeichnen(); if (f.key) R.erledigt.add(f.key); R.finde = null;
        const auf = el.querySelector("#wbAuftrag"); auf.querySelector(".txt").innerHTML = "Hier ist es!";
        setTimeout(() => { auf.classList.remove("an"); haupt.classList.remove("mitauftrag"); ringWeg(); ganz(); }, 3000);
        return;
    }
    if (a === "setzen"){ el.querySelector("#wbMenue").classList.remove("an"); karteZu(); R.finde = null; el.querySelector("#wbAuftrag").classList.remove("an"); R.waehlen = true; return el.classList.add("setzen"); }
    if (a === "setzenAus"){ R.waehlen = false; return el.classList.remove("setzen"); }
    if (a === "eigenSpeichern") return eigenSpeichern();
    if (a === "sterneWeg"){ if (confirm("Alle Klassensterne zurücksetzen?")){ S.sterne = {}; merken(); zeichnen(); } return; }
    if (a === "einWeg"){ const o = R.offen; if (!o || o.fertig) return; o.ein = o.ein.slice(0, -1); karte.querySelector("#wbEin").innerHTML = o.ein ? zahl(+o.ein) : "&nbsp;"; return; }
    if (a === "einOk"){
        const o = R.offen; if (!o || o.fertig || !o.ein) return; const ok = +o.ein === o.a.loes, b = karte.querySelector("#wbEin");
        b.classList.add(ok ? "richtig" : "falsch"); punkt(ok ? "k" : "e");
        if (!ok) karte.querySelector(".wb-ein").insertAdjacentHTML("beforeend", `<span style="color:#0f5a2a;font-size:.7em">→ richtig: ${zahl(o.a.loes)} ${esc(o.a.einheit || "")}</span>`);
        karte.querySelectorAll(".wb-tasten button").forEach(x => x.disabled = true); aufgeloest(); return;
    }
    if (a === "ordnenLoes"){ const o = R.offen; if (!o || o.fertig) return; o.fehler = 99; karte.querySelector("#wbSlots").innerHTML = o.a.teile.map(x => `<span>${esc(x)}</span>`).join(""); karte.querySelectorAll("[data-teil]").forEach(x => x.disabled = true); t.remove(); punkt("e"); aufgeloest(); return; }
    if (a === "raetselLos"){
        const o = R.offen; if (!o) return;
        R.finde = { s: { lesen: o.a.t, ziel: [o.a.ziel] }, kl: o.kl, raetsel: true, key: o.a.key };
        karte.classList.remove("an"); karte.innerHTML = ""; haupt.classList.remove("mitkarte"); R.offen = null; ringWeg(); ganz();
        const auf = el.querySelector("#wbAuftrag"); auf.querySelector(".txt").innerHTML = "🕵️ " + esc(o.a.t) + ` <small style="font-size:.55em;font-family:Nunito;opacity:.7">· Wer bin ich? Tippt mich an!</small>`;
        auf.classList.remove("juhu"); auf.classList.add("an"); haupt.classList.add("mitauftrag"); return;
    }
    if (a === "quatsch"){ const alle = svg.querySelectorAll("[data-quatsch]").length; hinweis(`😜 Im Bild sind ${alle} Quatsch-Sachen versteckt, die da gar nicht hingehören. Gefunden: ${R.quatsch.size}/${alle}`); return; }
    if (a === "paket") return paketAuf();
    if (a === "feierZu") return feierZu();
}

function oeffnen(){
    aufbauen();
    el.classList.add("an");
    const ue = document.getElementById("uebersicht"); if (ue) ue.style.display = "none";
    history.replaceState(null, "", "#wimmelbild");
    zeichnen(); standZeichnen(); geschenkZeichnen(); Object.assign(VB, { x: 0, y: 0, w: BW, h: BH }); vbSetzen();
    if (R.wichtel < 0) wichtelVerstecken();
    setTimeout(() => hinweis("Psst … irgendwo hat sich ein Wichtel versteckt! Und ein paar Sachen sind Quatsch. 😜"), 700);
}
function schliessen(){
    el.classList.remove("an");
    const ue = document.getElementById("uebersicht"); if (ue) ue.style.display = "";
    history.replaceState(null, "", location.pathname);
}
window.tafelWimmelbild = { oeffnen, schliessen, _A: A, _W: W, _S: S, _R: R, _SUCH: SUCH, _auto: (id, kl, f) => f === "m" ? matheAuto(id, kl) : deutschAuto(id, kl) };
document.addEventListener("DOMContentLoaded", () => { if (location.hash === "#wimmelbild") oeffnen(); });
})();
