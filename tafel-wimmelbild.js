/* ===============================================================
   Tafelbild: Wimmelbild Weihnachtsmarkt (Klasse 1–4)
   Selbst gezeichnete Szene (SVG). Fragezeichen im Bild antippen →
   Aufgabe zu Deutsch oder Mathe passend zur Klassenstufe.
   Aufgabenarten: Finde (im Bild antippen) · Auswahl · Richtig/Falsch
   · offene Frage (Lösung zeigen). Punkte: Klasse gegen Ella.
   Eigene Fragezeichen: ins Bild tippen, Frage + Lösung eintragen
   (nur im Browser gespeichert).
   =============================================================== */
(function(){
"use strict";

/* ---------- Ankerpunkte für Fragezeichen ---------- */
const ANKER = {
    uhr: [168, 150], voegel: [222, 178], kirche: [262, 360], rosa: [372, 268], gruen: [540, 232],
    waffeln: [405, 476], kakao: [567, 476], stern: [722, 160], kugeln: [892, 330], geschenke: [905, 560],
    kerzen: [1032, 476], lebkuchen: [1205, 476], gelb: [1060, 230], blau: [1290, 196], markt: [800, 650],
    schneemann: [532, 560], hund: [600, 708], schlitten: [262, 700], eisbahn: [1360, 668], bank: [1150, 640],
    weg: [700, 880], laterne: [1380, 392], himmel: [980, 90], rechts: [1530, 300],
    karussell: [120, 470], santa: [1500, 540], trompeter: [1312, 600], hang: [40, 600]
};
/* Trefferflächen für „Finde …“ (Mitte x, y, Radius) */
const HIT = {
    mond: [1450, 92, 48], uhr: [105, 180, 34], voegel: [222, 250, 62], stern: [800, 152, 34], baum: [800, 380, 150],
    kugeln: [800, 400, 140], geschenke: [800, 572, 60], waffeln: [405, 540, 80], kakao: [567, 540, 78], kerzen: [1032, 540, 78],
    lebkuchen: [1205, 540, 85], schneemann: [470, 660, 70], hund: [552, 752, 40], handschuh: [722, 846, 34], schlitten: [205, 742, 62],
    paul: [312, 700, 48], schwester: [200, 718, 32], "frau-berger": [640, 712, 46], "kind-gelb": [756, 696, 38], "mann-baum": [962, 730, 60],
    opa: [1085, 640, 50], himmelschlitten: [1250, 90, 100], karussell: [222, 520, 90], briefkasten: [336, 620, 38], wunschkind: [372, 640, 36],
    kopfueber: [72, 666, 46], rutscher: [120, 795, 40], schneeengel: [262, 846, 60], schneeball: [560, 840, 70], kinderwagen: [1122, 860, 42],
    trompeter: [1302, 612, 46], weihnachtsmann: [1540, 610, 62], pinguin: [1226, 782, 30], "frau-holle": [1494, 350, 34], eichhoernchen: [352, 446, 24], katze: [1047, 342, 30], eisbahn: [1360, 770, 200], gefallen: [1452, 762, 46], laterne: [1338, 410, 40]
};

/* ---------- Aufgaben ----------
   kl: 1–4 · f: d (Deutsch) / m (Mathe) · bei: Ankerpunkt (bei „finde“ zufällig, damit nichts verraten wird)
   art: finde (ziel: Objekte) · wahl (o: Antworten, erste = richtig) · rf (r: true/false, l: Erklärung) · frage (l: Lösung) */
const A = [
// ---------- Klasse 1 · Deutsch ----------
{ kl: 1, f: "d", art: "finde", lesen: "Mond", t: "Lies das Wort. Tippe im Bild darauf.", ziel: ["mond"] },
{ kl: 1, f: "d", art: "finde", lesen: "Hund", t: "Lies das Wort. Tippe im Bild darauf.", ziel: ["hund"] },
{ kl: 1, f: "d", art: "finde", lesen: "Uhr", t: "Lies das Wort. Tippe im Bild darauf.", ziel: ["uhr"] },
{ kl: 1, f: "d", art: "finde", lesen: "Baum", t: "Lies das Wort. Tippe im Bild darauf.", ziel: ["baum", "kugeln", "stern", "mann-baum"] },
{ kl: 1, f: "d", art: "finde", lesen: "Katze", t: "Lies das Wort. Die Katze hat sich gut versteckt!", ziel: ["katze"] },
{ kl: 1, f: "d", art: "finde", t: "Tippe auf etwas, das mit <b>S</b> anfängt.", ziel: ["stern", "schneemann", "schlitten", "schwester", "himmelschlitten", "schneeball", "schneeengel"], l: "Stern, Schneemann, Schlitten, Schneeball …" },
{ kl: 1, f: "d", bei: "schneemann", art: "wahl", t: "Klatscht mit: <b>Schnee-mann</b>. Wie viele Silben hat das Wort?", o: ["2", "1", "3", "4"] },
{ kl: 1, f: "d", bei: "lebkuchen", art: "wahl", t: "Klatscht mit: <b>Leb-ku-chen</b>. Wie viele Silben hat das Wort?", o: ["3", "2", "4", "1"] },
{ kl: 1, f: "d", bei: "weg", art: "wahl", t: "Sprich das Wort <b>Kerze</b> langsam. Welchen Laut hörst du am Anfang?", o: ["K", "G", "T", "E"] },
{ kl: 1, f: "d", bei: "rosa", art: "wahl", t: "Welches Wort reimt sich auf <b>Maus</b>?", o: ["Haus", "Mond", "Mann", "Hut"] },
{ kl: 1, f: "d", art: "finde", lesen: "Pinguin", t: "Lies das Wort. Tippe im Bild darauf.", ziel: ["pinguin"] },
{ kl: 1, f: "d", art: "finde", lesen: "Sack", t: "Lies das Wort. Tippe im Bild darauf.", ziel: ["weihnachtsmann"] },
// ---------- Klasse 1 · Mathe ----------
{ kl: 1, f: "m", bei: "kugeln", art: "wahl", t: "Wie viele <b>rote</b> Kugeln hängen am Baum?", o: ["5", "4", "6", "3"] },
{ kl: 1, f: "m", bei: "geschenke", art: "wahl", t: "Wie viele Geschenke liegen unter dem Baum?", o: ["3", "2", "4", "5"] },
{ kl: 1, f: "m", bei: "eisbahn", art: "wahl", t: "Wie viele Kinder sind auf der Eisbahn?", o: ["3", "2", "4", "5"] },
{ kl: 1, f: "m", bei: "voegel", art: "wahl", t: "Auf dem Kirchendach sitzen Vögel. Ein Vogel fliegt weg. Wie viele bleiben sitzen?", o: ["3", "4", "2", "5"] },
{ kl: 1, f: "m", bei: "gruen", art: "wahl", t: "Zählt die Fenster am <b>grünen</b> Haus.", o: ["6", "4", "5", "8"] },
{ kl: 1, f: "m", bei: "schneemann", art: "wahl", t: "Wie viele Knöpfe hat der Schneemann?", o: ["3", "2", "4", "5"] },
{ kl: 1, f: "m", bei: "kugeln", art: "wahl", t: "Gibt es mehr <b>goldene</b> oder mehr <b>blaue</b> Kugeln?", o: ["mehr goldene", "mehr blaue", "gleich viele"] },
{ kl: 1, f: "m", bei: "kerzen", art: "wahl", t: "Eine Kerze ist ausgegangen. Wie viele Kerzen brennen noch?", o: ["7", "8", "6", "9"] },
{ kl: 1, f: "m", bei: "lebkuchen", art: "wahl", t: "Wie viele Lebkuchenherzen hängen am Stand?", o: ["6", "5", "7", "8"] },
{ kl: 1, f: "m", bei: "markt", art: "wahl", t: "Wie viele Buden hat der Weihnachtsmarkt?", o: ["4", "3", "5", "6"] },
{ kl: 1, f: "m", bei: "himmel", art: "wahl", t: "Wie viele Rentiere ziehen den Schlitten am Himmel?", o: ["4", "3", "5", "6"] },
{ kl: 1, f: "m", bei: "santa", art: "wahl", t: "Wie viele Kinder warten beim Weihnachtsmann?", o: ["3", "2", "4", "5"] },
// ---------- Klasse 2 · Deutsch ----------
{ kl: 2, f: "d", art: "finde", lesen: "Tippe auf das Kind mit der gelben Mütze.", ziel: ["kind-gelb"] },
{ kl: 2, f: "d", art: "finde", lesen: "Jemand hat einen Handschuh verloren. Finde ihn!", ziel: ["handschuh"] },
{ kl: 2, f: "d", art: "finde", lesen: "Tippe auf den Mann, der einen Baum trägt.", ziel: ["mann-baum"] },
{ kl: 2, f: "d", art: "finde", lesen: "Ein Tier schaut aus dem Fenster. Tippe darauf.", ziel: ["katze"] },
{ kl: 2, f: "d", bei: "schneemann", art: "rf", t: "Der Schneemann hat einen roten Schal.", r: true, l: "Richtig – sein Schal ist rot." },
{ kl: 2, f: "d", bei: "voegel", art: "rf", t: "Auf dem Dach der Kirche sitzen drei Vögel.", r: false, l: "Falsch – es sind vier Vögel." },
{ kl: 2, f: "d", bei: "markt", art: "wahl", t: "Welches Wort kommt im ABC zuerst?", o: ["Kakao", "Kerzen", "Lebkuchen", "Waffeln"], l: "Ka… kommt vor Ke…, weil a vor e kommt." },
{ kl: 2, f: "d", bei: "kugeln", art: "wahl", t: "Eine Kugel – viele …", o: ["Kugeln", "Kugels", "Kügel", "Kugelen"] },
{ kl: 2, f: "d", bei: "weg", art: "wahl", t: "Wie schreibt man das Wort richtig? Wa__el", o: ["ff", "f", "v", "pf"] },
{ kl: 2, f: "d", bei: "schlitten", art: "wahl", t: "Welcher Begleiter passt? ___ Schlitten", o: ["der", "die", "das"] },
{ kl: 2, f: "d", art: "finde", lesen: "Tippe auf das Kind, das einen Wunschzettel einwirft.", ziel: ["wunschkind", "briefkasten"] },
{ kl: 2, f: "d", art: "finde", lesen: "Ein Tier sitzt auf einem Dach und frisst eine Nuss. Tippe darauf.", ziel: ["eichhoernchen"] },
{ kl: 2, f: "d", bei: "santa", art: "rf", t: "Der Weihnachtsmann trägt eine grüne Mütze.", r: false, l: "Falsch – seine Mütze ist rot." },
// ---------- Klasse 2 · Mathe ----------
{ kl: 2, f: "m", bei: "kugeln", art: "wahl", t: "Wie viele Kugeln hängen insgesamt am Baum?", o: ["12", "11", "13", "14"] },
{ kl: 2, f: "m", bei: "kakao", art: "wahl", t: "Lies die Preise. Ein Kakao und eine Waffel kosten zusammen …", o: ["5 €", "4 €", "6 €", "7 €"] },
{ kl: 2, f: "m", bei: "lebkuchen", art: "wahl", t: "Lena kauft ein Lebkuchenherz und bezahlt mit 10 €. Wie viel Geld bekommt sie zurück?", o: ["6 €", "4 €", "5 €", "7 €"] },
{ kl: 2, f: "m", bei: "uhr", art: "wahl", t: "Wie spät ist es auf der Kirchturmuhr?", o: ["halb fünf", "halb vier", "halb sechs", "sechs Uhr"] },
{ kl: 2, f: "m", bei: "kerzen", art: "wahl", t: "Welche Malaufgabe passt zu den Kerzen?", o: ["2 · 4", "2 + 4", "4 · 4", "2 · 3"] },
{ kl: 2, f: "m", bei: "waffeln", art: "wahl", t: "Wie viel kosten zwei Waffeln <b>mit Sahne</b>?", o: ["8 €", "6 €", "7 €", "9 €"] },
{ kl: 2, f: "m", bei: "voegel", art: "wahl", t: "Verdoppelt die Vögel auf dem Kirchendach.", o: ["8", "6", "10", "12"] },
{ kl: 2, f: "m", bei: "blau", art: "wahl", t: "Wie viele Fenster <b>leuchten</b> am blauen Haus?", o: ["11", "12", "10", "13"] },
{ kl: 2, f: "m", bei: "eisbahn", art: "wahl", t: "Jedes Kind auf der Eisbahn trägt zwei Schlittschuhe. Wie viele Schlittschuhe sind das?", o: ["6", "5", "8", "9"] },
{ kl: 2, f: "m", bei: "kakao", art: "wahl", t: "Wie viel kosten drei Kakao?", o: ["6 €", "5 €", "7 €", "8 €"] },
{ kl: 2, f: "m", bei: "karussell", art: "wahl", t: "Wie viele Pferde hat das Karussell?", o: ["4", "3", "5", "6"] },
{ kl: 2, f: "m", bei: "hang", art: "wahl", t: "Lies das Schild am Karussell. Drei Kinder fahren einmal. Wie viel kostet das zusammen?", o: ["6 €", "5 €", "8 €", "3 €"] },
// ---------- Klasse 3 · Deutsch ----------
{ kl: 3, f: "d", art: "finde", lesen: "Paul trägt eine grüne Jacke. Er zieht einen Schlitten. Auf dem Schlitten sitzt seine kleine Schwester. Tippe auf Paul.", ziel: ["paul"] },
{ kl: 3, f: "d", art: "finde", lesen: "Ein Kind ist auf dem Eis hingefallen. Tippe darauf.", ziel: ["gefallen"] },
{ kl: 3, f: "d", art: "finde", lesen: "Tippe auf den Stand, an dem es etwas Heißes zum Trinken gibt.", ziel: ["kakao"] },
{ kl: 3, f: "d", bei: "kerzen", art: "rf", t: "Am Kerzenstand stehen mehr als zehn Kerzen.", r: false, l: "Falsch – es sind acht Kerzen." },
{ kl: 3, f: "d", bei: "hund", art: "rf", t: "Der Hund schnüffelt am Schneemann.", r: true, l: "Richtig." },
{ kl: 3, f: "d", bei: "eisbahn", art: "wahl", t: "Welches Wort ist ein <b>Verb</b>?", o: ["gleiten", "Eisbahn", "glatt", "Kufe"] },
{ kl: 3, f: "d", bei: "schneemann", art: "wahl", t: "Welches Wort ist ein <b>Adjektiv</b>?", o: ["rund", "Schal", "Mütze", "bauen"] },
{ kl: 3, f: "d", bei: "geschenke", art: "wahl", t: "Schnee + Ball – wie schreibt man das neue Wort?", o: ["Schneeball", "Schnee Ball", "schneeball", "Schneebal"] },
{ kl: 3, f: "d", bei: "kirche", art: "wahl", t: "Die Glocken läuten. – Wie heißt der Satz in der Vergangenheit? Die Glocken …", o: ["läuteten", "lauteten", "läuten", "geläutet"] },
{ kl: 3, f: "d", bei: "lebkuchen", art: "wahl", t: "Ein Herz – viele …", o: ["Herzen", "Herze", "Herzer", "Härzen"] },
{ kl: 3, f: "d", art: "finde", lesen: "Ein Kind ist kopfüber in den Schnee gefallen. Nur seine Beine schauen heraus. Tippe darauf.", ziel: ["kopfueber"] },
{ kl: 3, f: "d", art: "finde", lesen: "Ein Kind liegt im Schnee und macht einen Schneeengel. Tippe darauf.", ziel: ["schneeengel"] },
{ kl: 3, f: "d", bei: "trompeter", art: "wahl", t: "Welches Wort ist ein <b>Nomen</b>?", o: ["Trompete", "laut", "spielen", "fröhlich"] },
// ---------- Klasse 3 · Mathe ----------
{ kl: 3, f: "m", bei: "kerzen", art: "wahl", t: "Lies den Preis. Wie viel kosten drei Kerzen?", o: ["15 €", "12 €", "18 €", "20 €"] },
{ kl: 3, f: "m", bei: "uhr", art: "wahl", t: "Es ist Nachmittag. Der Markt schließt um 20 Uhr. Wie lange hat er noch geöffnet? Schaut auf die Kirchturmuhr.", o: ["3 h 30 min", "3 h", "4 h", "4 h 30 min"] },
{ kl: 3, f: "m", bei: "kakao", art: "wahl", t: "Familie Berger (2 Erwachsene, 2 Kinder) trinkt je einen Kakao. Sie bezahlen mit 20 €. Rückgeld?", o: ["12 €", "10 €", "14 €", "16 €"] },
{ kl: 3, f: "m", bei: "kugeln", art: "wahl", t: "Drei Kinder haben die Kugeln am Baum aufgehängt – jedes gleich viele. Wie viele Kugeln hat jedes Kind aufgehängt?", o: ["4", "3", "5", "6"] },
{ kl: 3, f: "m", bei: "blau", art: "wahl", t: "Das blaue Haus hat 3 Stockwerke mit je 4 Fenstern. Wie viele Fenster sind es?", o: ["12", "7", "14", "16"] },
{ kl: 3, f: "m", bei: "lebkuchen", art: "wahl", t: "Wie viele Lebkuchenherzen bekommt man für 20 €?", o: ["5", "4", "6", "8"] },
{ kl: 3, f: "m", bei: "waffeln", art: "wahl", t: "Bis jetzt wurden 48 Waffeln verkauft. Bis zum Abend kommen noch 37 dazu. Wie viele Waffeln sind es dann?", o: ["85", "75", "84", "95"] },
{ kl: 3, f: "m", bei: "eisbahn", art: "wahl", t: "Eine Runde auf der Eisbahn dauert 30 Sekunden. Wie lange dauern 4 Runden?", o: ["2 min", "1 min", "3 min", "120 min"] },
{ kl: 3, f: "m", bei: "stern", art: "wahl", t: "Der Weihnachtsbaum ist 8 m hoch. Der Kirchturm ist doppelt so hoch. Wie hoch ist der Kirchturm?", o: ["16 m", "10 m", "18 m", "4 m"] },
{ kl: 3, f: "m", bei: "markt", art: "wahl", t: "Was kostet mehr: 4 Kakao oder 3 Waffeln (ohne Sahne)?", o: ["3 Waffeln", "4 Kakao", "beides gleich viel"], l: "4 Kakao = 8 €, 3 Waffeln = 9 €" },
{ kl: 3, f: "m", bei: "karussell", art: "wahl", t: "Eine Karussellfahrt dauert 3 Minuten. Wie viele Fahrten schafft das Karussell in einer halben Stunde?", o: ["10", "6", "15", "30"] },
// ---------- Klasse 4 · Deutsch ----------
{ kl: 4, f: "d", art: "finde", lesen: "Frau Berger hat sich eine Waffel gekauft. Nun sucht sie ihren Hund. Er trägt ein rotes Halsband und schnüffelt gerade an etwas, das bald schmilzt. Tippe auf den Hund.", ziel: ["hund"] },
{ kl: 4, f: "d", art: "finde", lesen: "Auf einer Bank sitzt jemand und liest Zeitung. Tippe auf diese Person.", ziel: ["opa"] },
{ kl: 4, f: "d", bei: "eisbahn", art: "rf", t: "Auf der Eisbahn sind genau drei Kinder.", r: true, l: "Richtig – eins davon ist hingefallen." },
{ kl: 4, f: "d", bei: "himmel", art: "wahl", t: "<u>Am Abend</u> leuchten die Sterne. – Welches Satzglied ist unterstrichen?", o: ["Zeitangabe (Wann?)", "Ortsangabe (Wo?)", "Subjekt (Wer?)", "Prädikat"] },
{ kl: 4, f: "d", bei: "waffeln", art: "wahl", t: "Warum schreibt man <b>Waffel</b> mit ff?", o: ["Vor ff steht ein kurzer Selbstlaut.", "Vor ff steht ein langer Selbstlaut.", "Weil es ein Nomen ist.", "Wegen der Endung -el."] },
{ kl: 4, f: "d", bei: "kakao", art: "wahl", t: "Wo stehen die Redezeichen richtig?", o: ["Der Verkäufer ruft: „Heißer Kakao!“", "Der Verkäufer ruft „Heißer Kakao!“", "„Der Verkäufer ruft: Heißer Kakao!“", "Der Verkäufer „ruft: Heißer Kakao!“"] },
{ kl: 4, f: "d", bei: "schlitten", art: "wahl", t: "Die Kinder fahren Schlitten. – Wie heißt der Satz im Perfekt?", o: ["Die Kinder sind Schlitten gefahren.", "Die Kinder haben Schlitten gefahren.", "Die Kinder fuhren Schlitten.", "Die Kinder werden Schlitten fahren."] },
{ kl: 4, f: "d", bei: "eisbahn", art: "wahl", t: "Welches Wort gehört <b>nicht</b> zur Wortfamilie <b>fahren</b>?", o: ["Farbe", "Fahrt", "Fahrrad", "Schlittenfahrt"] },
{ kl: 4, f: "d", bei: "markt", art: "wahl", t: "Paul kauft einen Kakao weil ihm kalt ist. – Wo fehlt das Komma?", o: ["vor „weil“", "nach „Paul“", "nach „weil“", "vor „kalt“"] },
{ kl: 4, f: "d", bei: "laterne", art: "wahl", t: "das glitzern der lichter ist schön. – Welche Wörter schreibt man groß?", o: ["Das, Glitzern, Lichter", "Das, Lichter", "Das, Glitzern", "Das, Glitzern, Lichter, Schön"] },
{ kl: 4, f: "d", art: "finde", lesen: "In einem Fenster schüttelt eine Frau ihr Kissen aus – fast wie Frau Holle. Tippe auf das Fenster.", ziel: ["frau-holle"] },
{ kl: 4, f: "d", bei: "santa", art: "wahl", t: "Der Weihnachtsmann ___ den Kindern gestern Geschenke. Welches Wort passt?", o: ["brachte", "bringte", "brang", "gebracht"] },
// ---------- Klasse 4 · Mathe ----------
{ kl: 4, f: "m", bei: "waffeln", art: "wahl", t: "Mit 20 € kauft Paul 2 Waffeln mit Sahne und 3 Kakao. Wie viel Geld bekommt er zurück?", o: ["6 €", "4 €", "8 €", "14 €"] },
{ kl: 4, f: "m", bei: "uhr", art: "wahl", t: "Die Kirchturmuhr zeigt eine Zeit am Nachmittag. Wie schreibt man sie digital?", o: ["16:30", "4:30", "15:30", "17:30"] },
{ kl: 4, f: "m", bei: "markt", art: "wahl", t: "Der Markt öffnet um 11 Uhr und schließt um 20 Uhr. Wie viele Stunden ist er geöffnet?", o: ["9", "8", "10", "11"] },
{ kl: 4, f: "m", bei: "kerzen", art: "wahl", t: "Heute wurden 128 Kerzen verkauft. Wie viel Geld hat der Kerzenstand eingenommen?", o: ["640 €", "600 €", "540 €", "650 €"] },
{ kl: 4, f: "m", bei: "lebkuchen", art: "wahl", t: "Ein Lebkuchenherz wiegt 250 g. Wie schwer sind alle Herzen am Stand zusammen?", o: ["1 kg 500 g", "1 kg 250 g", "1 kg", "2 kg"] },
{ kl: 4, f: "m", bei: "eisbahn", art: "wahl", t: "Die Eisbahn ist 24 m lang und 12 m breit. Wie lang ist der Zaun rundherum?", o: ["72 m", "36 m", "48 m", "288 m"] },
{ kl: 4, f: "m", bei: "kugeln", art: "wahl", t: "In einen Karton passen so viele Kugeln, wie am Baum hängen. Wie viele Kartons braucht man für 96 Kugeln?", o: ["8", "6", "7", "9"] },
{ kl: 4, f: "m", bei: "waffeln", art: "wahl", t: "Für eine Waffel braucht man 60 g Mehl. Wie viel Mehl braucht man für 25 Waffeln?", o: ["1 kg 500 g", "1 kg 250 g", "1 kg", "150 g"] },
{ kl: 4, f: "m", bei: "schlitten", art: "wahl", t: "Paul zieht den Schlitten 350 m zum Markt und denselben Weg zurück. Ist das mehr als 1 km?", o: ["weniger als 1 km", "mehr als 1 km", "genau 1 km"], l: "350 m + 350 m = 700 m" },
{ kl: 4, f: "m", bei: "himmel", art: "wahl", t: "Wie viele Beine haben alle Rentiere am Himmel und der Weihnachtsmann zusammen?", o: ["18", "16", "20", "14"] },
{ kl: 4, f: "m", bei: "karussell", art: "wahl", t: "Bei jeder Fahrt dreht sich das Karussell 12-mal. Wie oft dreht es sich bei 15 Fahrten?", o: ["180", "170", "150", "190"] },
{ kl: 4, f: "m", bei: "kakao", art: "wahl", t: "Am Wochenende verkauft der Kakaostand 386 Becher. Wie viel Geld nimmt er ein?", o: ["772 €", "762 €", "682 €", "776 €"] }
];

/* ---------- Zustand ---------- */
const S = { kl: "2", fach: "dm", anzahl: 7, schnee: true, silben: false, eigene: [] };
try { Object.assign(S, JSON.parse(localStorage.getItem("tb_wimmel") || "{}")); } catch (x) {}
function merken(){ try { localStorage.setItem("tb_wimmel", JSON.stringify(S)); } catch (x) {} }
const R = { marken: [], punkte: [0, 0], offen: null, finde: null, setzen: false, neuPos: null };
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const mischen = l => { const a = l.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const seiten = () => (window.tbSeiten && window.tbSeiten()) || ["Klasse", "🦉 Ella"];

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

function szene(){
    // Sterne am Himmel (fest verteilt)
    let sterne = "", z = 7;
    const zufall = () => (z = (z * 9301 + 49297) % 233280) / 233280;
    for (let i = 0; i < 70; i++){ const x = zufall() * 1600, y = zufall() * 250, r = .8 + zufall() * 1.8; sterne += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="#fff" opacity="${(.35 + zufall() * .6).toFixed(2)}"/>`; }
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
    const verkaeufer = (x, mantel, muetze, extra) => mensch({ x, y: 615, s: .85, mantel, muetze, schal: null, haut: HAUT[1], arme: "vorne", extra });
    return `<svg class="wb-svg" viewBox="0 0 1600 900" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
<defs>
  <linearGradient id="wbHimmel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14204a"/><stop offset=".55" stop-color="#2d4a85"/><stop offset="1" stop-color="#6d8cc4"/></linearGradient>
  <radialGradient id="wbMond" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6c8" stop-opacity=".55"/><stop offset="1" stop-color="#fff6c8" stop-opacity="0"/></radialGradient>
  <radialGradient id="wbSchein" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd27a" stop-opacity=".55"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>
  <linearGradient id="wbEis" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e6f7ff"/><stop offset="1" stop-color="#a9d6ef"/></linearGradient>
  <linearGradient id="wbBoden" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dfe8f4"/><stop offset="1" stop-color="#f6f9fd"/></linearGradient>
</defs>
<rect width="1600" height="520" fill="url(#wbHimmel)"/>
${sterne}
<g data-obj="mond"><circle cx="1450" cy="92" r="90" fill="url(#wbMond)"/><circle cx="1450" cy="92" r="38" fill="#fff3c4"/><circle cx="1438" cy="84" r="6" fill="#efe1a8"/><circle cx="1460" cy="106" r="4.5" fill="#efe1a8"/></g>
<path d="M410,52 L520,96" stroke="#fff6c8" stroke-width="3" stroke-linecap="round" opacity=".85"/><circle cx="522" cy="97" r="4" fill="#fff6c8"/>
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
<path d="M0,380 Q200,330 420,360 T860,350 T1300,345 T1600,330 V520 H0 Z" fill="#2a4271" opacity=".8"/>

<!-- Kirche mit Turmuhr (halb fünf) -->
<g>
  <path d="M60,120 L105,20 L150,120 Z" fill="#5b6b8a" ${L}/><path d="M102,22 v-16 M95,12 h14" stroke="#e8c45a" stroke-width="3"/>
  <rect x="68" y="118" width="74" height="410" fill="#d8c9ae" ${L}/>
  <g data-obj="uhr"><circle cx="105" cy="180" r="34" fill="transparent"/><circle cx="105" cy="180" r="27" fill="#fffaf0" ${L}/>
    ${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<path d="M${(105 + Math.sin(a) * 21).toFixed(1)},${(180 - Math.cos(a) * 21).toFixed(1)} L${(105 + Math.sin(a) * 25).toFixed(1)},${(180 - Math.cos(a) * 25).toFixed(1)}" stroke="#28324a" stroke-width="${i % 3 ? 1.6 : 3}"/>`; }).join("")}
    <path d="M105,180 L${(105 + Math.sin(4.5 * Math.PI / 6) * 13).toFixed(1)},${(180 - Math.cos(4.5 * Math.PI / 6) * 13).toFixed(1)}" stroke="#28324a" stroke-width="4" stroke-linecap="round"/>
    <path d="M105,180 L105,200" stroke="#28324a" stroke-width="2.6" stroke-linecap="round"/><circle cx="105" cy="180" r="2.6" fill="#28324a"/></g>
  <path d="M92,250 a13,13 0 0 1 26,0 v30 h-26 z" fill="#ffd97a" ${L}/>
  <path d="M135,318 L170,250 H290 L310,318 Z" fill="#8c3f33" ${L}/>
  <path d="M133,320 L170,248 H290 L312,320 L302,320 L284,262 H176 L143,320 Z" fill="#f7fbff" ${L}/>
  <rect x="142" y="318" width="160" height="210" fill="#e6d8bd" ${L}/>
  <path d="M170,400 a17,17 0 0 1 34,0 v50 h-34 z M240,400 a17,17 0 0 1 34,0 v50 h-34 z" fill="#ffd97a" ${L}/>
  <g data-obj="voegel"><rect x="160" y="215" width="130" height="45" fill="transparent"/>${vogel(178, 238)}${vogel(208, 238, true)}${vogel(244, 238)}${vogel(276, 238, true)}</g>
</g>

${haus(300, 300, 140, 230, "#e9b7a4", "#7c4a5a", [[318, 322], [372, 322], [318, 366], [372, 366]], `<g transform="translate(385,346)"><circle cx="0" cy="-4" r="6" fill="#3b4a66"/><path d="M-8,10 q8,-12 16,0 z" fill="#3b4a66"/><path d="M6,0 l6,-9" stroke="#3b4a66" stroke-width="3" stroke-linecap="round"/></g>`, true)}
${haus(442, 262, 160, 270, "#a9c99f", "#3f5f4a", [[462, 278], [540, 278], [462, 322], [540, 322], [462, 366], [540, 366]], `<g transform="translate(475,394)"><ellipse cx="0" cy="0" rx="11" ry="3.5" fill="#2e7d5b" stroke="#28324a" stroke-width="1.2"/><rect x="-8" y="-9" width="3" height="8" fill="#d63a3a"/><rect x="-2" y="-11" width="3" height="10" fill="#d63a3a"/><rect x="4" y="-9" width="3" height="8" fill="#d63a3a"/><circle cx="-6.5" cy="-12" r="2" fill="#ffc94a"/></g>`)}
${haus(1000, 280, 150, 250, "#f0d38a", "#8a5a2e", [[1020, 300], [1100, 300], [1020, 360, 52, 40]], `<g data-obj="katze"><rect x="1014" y="318" width="64" height="48" fill="transparent"/><g transform="translate(1048,397)"><path d="M-10,0 Q-12,-16 -6,-22 L-8,-32 L-1,-25 L3,-25 L9,-32 L8,-22 Q13,-16 11,0 Z" fill="#2b2b33"/><circle cx="-3" cy="-21" r="1.6" fill="#f6e05e"/><circle cx="4" cy="-21" r="1.6" fill="#f6e05e"/><path d="M10,-2 Q22,-6 18,-18" fill="none" stroke="#2b2b33" stroke-width="3.5" stroke-linecap="round"/></g></g>`)}
${haus(1150, 230, 250, 300, "#9fbadb", "#3e5576", [[1170, 250], [1226, 250], [1282, 250], [1338, 250], [1170, 304], [1226, 304], [1282, 304, 26, 32, "dunkel"], [1338, 304], [1170, 358], [1226, 358], [1282, 358], [1338, 358]])}
${haus(1400, 300, 200, 230, "#dca7bd", "#6b3f57", [[1420, 322], [1480, 322], [1540, 322], [1420, 380], [1540, 380]], `<g data-obj="frau-holle"><rect x="1462" y="312" width="64" height="72" fill="transparent"/>
  <circle cx="1493" cy="338" r="8" fill="${HAUT[0]}" stroke="#28324a" stroke-width="1.6"/><path d="M1484,336 q9,-14 18,0" fill="#e8c45a" stroke="#28324a" stroke-width="1.4"/>
  <path d="M1484,350 q9,-8 18,0 v4 h-18 z" fill="#e57aa6" stroke="#28324a" stroke-width="1.4"/>
  <rect x="1474" y="352" width="40" height="15" rx="6" fill="#ffffff" stroke="#28324a" stroke-width="1.8" transform="rotate(-8 1494 359)"/>
  <g fill="#fff">${[[1470, 376], [1484, 384], [1500, 378], [1512, 390], [1478, 398], [1494, 404], [1508, 410], [1488, 418]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="2.6"/>`).join("")}</g></g>`, true)}

<!-- Boden -->
<rect y="500" width="1600" height="400" fill="url(#wbBoden)"/>
<ellipse cx="800" cy="720" rx="720" ry="150" fill="#d6e1ee"/>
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
<path d="M0,640 Q120,600 260,640 Q360,670 400,760 Q422,840 392,900 H0 Z" fill="#f8fbff" ${L}/>
<path d="M30,700 q60,-20 120,0 M80,800 q70,-18 140,6" stroke="#c9d7e8" stroke-width="3" fill="none"/>
<g fill="#c3d2e6">${Array.from({ length: 14 }, (_, i) => { const t = i / 13, x = 860 - 90 * t + (i % 2 ? 7 : -7), y = 895 - 190 * t; return `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${(5 - t * 2).toFixed(1)}" ry="${(3 - t).toFixed(1)}"/>`; }).join("")}</g>

<!-- Laternen -->
<g data-obj="laterne"><circle cx="1338" cy="404" r="40" fill="url(#wbSchein)"/><rect x="1334" y="414" width="8" height="200" fill="#2f3a52" ${L}/><path d="M1324,384 h28 l-4,30 h-20 z" fill="#ffe08a" ${L}/><path d="M1320,384 l18,-14 l18,14 z" fill="#2f3a52" ${L}/></g>
<g><circle cx="308" cy="404" r="40" fill="url(#wbSchein)"/><rect x="304" y="414" width="8" height="200" fill="#2f3a52" ${L}/><path d="M294,384 h28 l-4,30 h-20 z" fill="#ffe08a" ${L}/><path d="M290,384 l18,-14 l18,14 z" fill="#2f3a52" ${L}/></g>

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
${mensch({ x: 440, y: 660, s: .9, mantel: "#6b7f99", hose: "#2e3446", muetze: "#3a3a46", hut: true, haut: HAUT[2] })}
${mensch({ x: 520, y: 668, s: .7, mantel: "#e2a33a", hose: "#34405c", muetze: "#7a3fa8", haut: HAUT[0], zoepfe: true })}
${mensch({ x: 1110, y: 676, s: .9, mantel: "#b8433a", hose: "#2e3446", haar: "#c8a050", schal: "#f2d16b", haut: HAUT[3] })}
${mensch({ x: 1230, y: 668, s: .72, mantel: "#4a8fc4", hose: "#2e3446", muetze: "#d63a3a", haut: HAUT[1], arme: "rechtshoch" })}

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
${mensch({ x: 690, y: 690, s: .68, mantel: "#2e9e5b", hose: "#34405c", muetze: "#d63a3a", haut: HAUT[1], arme: "rechtshoch" })}
${mensch({ id: "kind-gelb", x: 756, y: 742, s: .75, mantel: "#3a5ba8", hose: "#2e3446", muetze: "#f2c230", bommel: "#ffffff", band: "#f2c230", haut: HAUT[0] })}
${mensch({ x: 880, y: 790, s: .75, mantel: "#f2c230", hose: "#34405c", muetze: "#3a5ba8", haut: HAUT[2] })}
${mensch({ x: 905, y: 690, s: .7, mantel: "#d65f8a", hose: "#2e3446", haar: "#3b2a20", zoepfe: true, schal: "#ffffff", haut: HAUT[3] })}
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
<g data-obj="eisbahn">
  <ellipse cx="1360" cy="772" rx="228" ry="88" fill="url(#wbEis)" ${L}/>
  <path d="M1220,760 q60,-20 120,0 M1330,800 q70,-14 130,8 M1400,740 q50,-10 90,6" stroke="#fff" stroke-width="3" fill="none" opacity=".8"/>
  <g data-obj="eisbahn">${mensch({ x: 1290, y: 770, s: .72, mantel: "#d63a3a", hose: "#2e3446", muetze: "#ffffff", bommel: "#d63a3a", band: "#d63a3a", haut: HAUT[0], arme: "breit", kufen: true })}
  ${mensch({ x: 1410, y: 806, s: .72, mantel: "#3a78d6", hose: "#2e3446", muetze: "#2e9e5b", haut: HAUT[2], arme: "breit", kufen: true })}</g>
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
${mensch({ x: 1052, y: 896, s: 1, mantel: "#4a6a8a", hose: "#2e3446", haar: "#3b2a20", schal: "#d63a3a", haut: HAUT[2], arme: "rechtsvor" })}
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
${mensch({ x: 1398, y: 676, s: .66, mantel: "#3e9b5a", hose: "#34405c", muetze: "#d63a3a", haut: HAUT[0] })}
${mensch({ x: 1436, y: 680, s: .7, mantel: "#e2a33a", hose: "#34405c", haar: "#6b4a2e", zoepfe: true, haut: HAUT[2], arme: "rechtsvor",
    extra: `<rect x="30" y="-70" width="14" height="18" rx="1.5" fill="#fff" stroke="#28324a" stroke-width="1.5"/>` })}
${mensch({ x: 1474, y: 678, s: .64, mantel: "#7fc4e8", hose: "#2e3446", muetze: "#7a3fa8", haut: HAUT[1] })}
<g data-obj="weihnachtsmann">${mensch({ x: 1548, y: 682, s: 1.02, mantel: "#c62828", hose: "#c62828", muetze: "#c62828", band: "#ffffff", bommel: "#ffffff", schuhe: "#1c1c1c", haut: HAUT[0], arme: "rechtsvor", handschuh: "#1c1c1c",
    extra: `<path d="M-14,-94 q-2,26 14,30 q16,-4 14,-30 q-6,8 -14,6 q-8,2 -14,-6 z" fill="#fff" stroke="#28324a" stroke-width="1.5"/><rect x="-21" y="-52" width="42" height="7" fill="#1c1c1c"/><rect x="-5" y="-53" width="10" height="9" rx="1.5" fill="none" stroke="#f2b632" stroke-width="2.5"/>` })}
  <g transform="translate(1508,676)"><path d="M-22,0 q-6,-34 8,-44 l14,-6 q20,4 18,20 q2,18 -6,30 z" fill="#a8743e" ${L}/><rect x="-14" y="-58" width="14" height="12" fill="#3a78d6" stroke="#28324a" stroke-width="1.4"/><rect x="0" y="-60" width="12" height="14" fill="#f2c230" stroke="#28324a" stroke-width="1.4"/></g></g>

<!-- Pinguin-Lauflernhilfe auf der Eisbahn -->
<g data-obj="pinguin" transform="translate(1226,800)"><circle cx="0" cy="-20" r="28" fill="transparent"/>
  <path d="M-18,-18 q0,-14 18,-14 q18,0 18,14" fill="none" stroke="#3a78d6" stroke-width="4" stroke-linecap="round"/>
  <ellipse cx="0" cy="-16" rx="14" ry="18" fill="#28324a"/><ellipse cx="0" cy="-12" rx="9" ry="12" fill="#fff"/>
  <circle cx="-4" cy="-26" r="2" fill="#fff"/><circle cx="4" cy="-26" r="2" fill="#fff"/><path d="M-3,-22 l3,4 l3,-4 z" fill="#f08a3c"/>
  <path d="M-10,1 h8 M2,1 h8" stroke="#f08a3c" stroke-width="4" stroke-linecap="round"/></g>
<g class="wb-marken"></g>
<g class="wb-ring"></g>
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
.wb-schnee{ position:absolute; inset:0; pointer-events:none; overflow:hidden; }
.wb-schnee i{ position:absolute; top:-10px; width:6px; height:6px; border-radius:50%; background:#fff; opacity:.85; animation:wbFall linear infinite; }
@keyframes wbFall{ to{ transform:translate(30px, 105vh); } }
#wb.ohneschnee .wb-schnee{ display:none; }
.wb-marke{ cursor:pointer; }
.wb-marke .puls{ transform-box:fill-box; transform-origin:center; animation:wbPuls 1.8s ease-in-out infinite; }
@keyframes wbPuls{ 0%,100%{ transform:scale(1); opacity:.6; } 50%{ transform:scale(1.5); opacity:0; } }
.wb-zoom{ position:absolute; right:10px; bottom:10px; display:flex; flex-direction:column; gap:6px; z-index:3; }
.wb-zoom button{ width:46px; height:46px; border-radius:50%; border:0; background:rgba(14,23,48,.75); color:#fff; font:900 22px "Nunito",sans-serif; cursor:pointer; }
.wb-auftrag{ position:absolute; left:50%; top:10px; transform:translateX(-50%); z-index:4; background:#ffd866; color:#16233d; border-radius:16px; padding:8px 12px 8px 18px; font-weight:900; font-size:clamp(17px,2.8vmin,34px); box-shadow:0 8px 30px rgba(0,0,0,.35); display:none; align-items:center; gap:12px; max-width:94%; box-sizing:border-box; }
.wb-auftrag.an{ display:flex; }
.wb-auftrag .txt{ font-family:"Andika","Nunito",sans-serif; font-weight:700; line-height:1.3; }
.wb-auftrag button{ font:900 15px "Nunito",sans-serif; border:0; border-radius:999px; background:#16233d; color:#fff; padding:9px 14px; cursor:pointer; white-space:nowrap; }
.wb-auftrag.nein{ animation:wbNein .45s; }
@keyframes wbNein{ 20%{ rotate:-2.5deg; } 40%{ rotate:2.5deg; } 60%{ rotate:-1.5deg; } 80%{ rotate:1deg; } }
.wb-auftrag.juhu{ background:#7ee29a; }
.wb-karte{ display:none; background:#fffaf0; color:#1d2a44; border-radius:18px; padding:clamp(12px,2vmin,24px) clamp(14px,2.4vmin,30px); box-shadow:0 10px 30px rgba(0,0,0,.35); max-height:46%; overflow:auto; flex:none; position:relative; }
.wb-karte.an{ display:block; }
.wb-karte .kopf{ display:flex; gap:8px; align-items:center; font:900 14px "Nunito",sans-serif; color:#8a7a60; text-transform:uppercase; letter-spacing:.06em; margin-bottom:6px; }
.wb-karte .kopf .zu{ margin-left:auto; border:0; background:#efe7d6; color:#5a4a30; border-radius:999px; width:36px; height:36px; font:900 18px "Nunito",sans-serif; cursor:pointer; }
.wb-frage{ font-family:"Andika","Nunito",sans-serif; font-weight:700; font-size:clamp(20px,3.3vmin,42px); line-height:1.35; }
.wb-lesen{ font-family:"Andika","Nunito",sans-serif; font-weight:700; font-size:clamp(24px,4.2vmin,56px); line-height:1.45; background:#fff; border-radius:14px; padding:.3em .7em; margin:.2em 0 .1em; box-shadow:inset 0 0 0 2px #efe4c8; }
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
.wb-ende{ position:absolute; inset:0; z-index:5; display:none; align-items:center; justify-content:center; flex-direction:column; gap:2vmin; background:rgba(14,23,48,.6); text-align:center; }
.wb-ende.an{ display:flex; }
.wb-ende b{ font-size:clamp(28px,6vmin,80px); color:#ffd866; font-weight:900; }
.wb-ende span{ font-size:clamp(18px,3vmin,36px); font-weight:800; }
.wb-ende button{ font:900 20px "Nunito",sans-serif; border:0; background:#ffd866; color:#16233d; border-radius:999px; padding:14px 26px; cursor:pointer; }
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
.wb-tipp{ display:none; text-align:center; color:#8794ad; font-weight:800; font-size:16px; padding:18px 10px; line-height:1.4; }
@media (max-aspect-ratio:1/1){
  .wb-buehne{ flex:none; aspect-ratio:16/9; }
  .wb-haupt{ overflow:auto; }
  .wb-karte{ max-height:none !important; }
  .wb-tipp{ display:block; } .wb-haupt.mitkarte .wb-tipp, .wb-haupt.mitauftrag .wb-tipp{ display:none; }
  .wb-buehne{ overflow:visible; } .wb-svg{ clip-path:inset(0 round 18px); }
  .wb-auftrag{ top:calc(100% + 10px); left:0; right:0; transform:none; max-width:none; font-size:20px; }
  .wb-haupt.mitauftrag{ padding-bottom:150px; }
  .wb-zoom{ right:6px; bottom:6px; } .wb-zoom button{ width:36px; height:36px; font-size:19px; }
}
@media (max-width:700px){
  .wb-leiste{ gap:6px; padding:6px 8px; }
  .wb-leiste .wb-wahl{ order:5; max-width:100%; overflow-x:auto; scrollbar-width:none; }
  .wb-wahl button{ min-height:32px; }
  .wb-titel{ font-size:17px; }
  .wb-frage{ font-size:20px; } .wb-lesen{ font-size:24px; } .wb-opts button{ font-size:19px; min-height:48px; }
}
@media (max-width:700px){ .wb-txt{ display:none; } .wb-titel small{ display:none; } .wb-karte{ max-height:55%; } .wb-wahl button{ padding:0 9px; font-size:14px; } .wb-stand{ font-size:15px; padding:5px 10px; } }
@media (orientation:landscape) and (min-width:1000px){ .wb-haupt.mitkarte{ flex-direction:row; } .wb-haupt.mitkarte .wb-karte{ max-height:none; width:min(38%, 560px); } }
`;

let el, svg, haupt, karte, buehne;
const VB = { x: 0, y: 0, w: 1600, h: 900 };
let vbAnim = 0;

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
        <span class="wb-stand" id="wbStand"></span>
        <button class="tb-k" data-a="neu" title="Neue Runde mit anderen Fragen"><i class="fa-solid fa-shuffle"></i><span class="wb-txt"> Neue Runde</span></button>
        <button class="tb-k rund" data-a="menue" title="Einstellungen & eigene Fragen"><i class="fa-solid fa-sliders"></i></button>
        <button class="tb-k rund" data-a="voll" title="Vollbild"><i class="fa-solid fa-expand"></i></button>
      </div>
      <div class="wb-menue" id="wbMenue"></div>
      <div class="wb-haupt" id="wbHaupt">
        <div class="wb-buehne" id="wbBuehne">
          ${szene()}
          <div class="wb-schnee">${Array.from({ length: 70 }, () => `<i style="left:${(Math.random() * 100).toFixed(1)}%;width:${(3 + Math.random() * 5).toFixed(1)}px;height:${(3 + Math.random() * 5).toFixed(1)}px;animation-duration:${(7 + Math.random() * 9).toFixed(1)}s;animation-delay:-${(Math.random() * 16).toFixed(1)}s;opacity:${(.5 + Math.random() * .45).toFixed(2)}"></i>`).join("")}</div>
          <div class="wb-auftrag" id="wbAuftrag"><span class="txt"></span><button data-a="aufloesen">Auflösen</button></div>
          <div class="wb-zoom"><button data-a="plus" title="Näher heran">+</button><button data-a="minus" title="Ganzes Bild">−</button></div>
          <div class="wb-setzen">Tippe ins Bild, wo dein Fragezeichen hin soll · <u data-a="setzenAus" style="cursor:pointer">abbrechen</u></div>
          <div class="wb-ende" id="wbEnde"></div>
        </div>
        <div class="wb-karte" id="wbKarte"></div>
        <div class="wb-tipp">Tippe auf ein <b style="color:#ffd866">?</b> im Bild.<br>Mit + heranzoomen, mit dem Finger verschieben.</div>
      </div>`;
    document.body.appendChild(el);
    svg = el.querySelector(".wb-svg"); haupt = el.querySelector("#wbHaupt"); karte = el.querySelector("#wbKarte"); buehne = el.querySelector("#wbBuehne");
    el.addEventListener("click", klick);
    zeigerEinrichten();
}

/* ---------- Ansicht (Zoom) ---------- */
function vbSetzen(){ svg.setAttribute("viewBox", `${VB.x.toFixed(1)} ${VB.y.toFixed(1)} ${VB.w.toFixed(1)} ${VB.h.toFixed(1)}`); }
// Herangezoomt füllt der Ausschnitt die ganze Bühne (Seitenverhältnis der Bühne), ganz = komplettes Bild
function begrenzen(v){
    const r = buehne.getBoundingClientRect(), a = r.width > 0 ? r.height / r.width : 900 / 1600;
    if (v.w >= 1600 * .97) return { x: 0, y: 0, w: 1600, h: 900 };
    v.w = Math.max(360, v.w);
    let h = v.w * a; if (h > 900){ h = 900; v.w = 900 / a; }
    if (v.w >= 1600 * .97) return { x: 0, y: 0, w: 1600, h: 900 };
    v.h = h; v.x = Math.max(0, Math.min(1600 - v.w, v.x)); v.y = Math.max(0, Math.min(900 - v.h, v.y)); return v;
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
const ganz = () => zoomZu({ x: 0, y: 0, w: 1600 });
function zoomAuf(x, y, w){
    const r = buehne.getBoundingClientRect(), a = r.width > 0 ? r.height / r.width : .5625;
    w = w || 820; if (w * a > 700) w = 700 / a;   // im Hochformat nicht zu weit heran
    zoomZu({ x: x - w / 2, y: y - w * a * .5, w });
}

function svgPunkt(e){
    const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
    const p = pt.matrixTransform(svg.getScreenCTM().inverse()); return [p.x, p.y];
}
function zeigerEinrichten(){
    let start = null;
    svg.addEventListener("pointerdown", e => { start = { cx: e.clientX, cy: e.clientY, vb: Object.assign({}, VB), weg: 0 }; try { svg.setPointerCapture(e.pointerId); } catch (x) {} });
    svg.addEventListener("pointermove", e => {
        if (!start) return;
        const dx = e.clientX - start.cx, dy = e.clientY - start.cy; start.weg = Math.max(start.weg, Math.hypot(dx, dy));
        if (start.weg > 10 && VB.w < 1600){ const r = svg.getBoundingClientRect(), f = Math.max(VB.w / r.width, VB.h / r.height);
            Object.assign(VB, begrenzen({ x: start.vb.x - dx * f, y: start.vb.y - dy * f, w: start.vb.w })); vbSetzen(); }
    });
    svg.addEventListener("pointerup", e => { const s = start; start = null; if (s && s.weg <= 10) tippen(e); });
    svg.addEventListener("pointercancel", () => { start = null; });
    svg.addEventListener("wheel", e => { e.preventDefault(); const [px, py] = svgPunkt(e), f = e.deltaY > 0 ? 1.15 : 1 / 1.15, w = VB.w * f;
        zoomZu({ x: px - (px - VB.x) * f, y: py - (py - VB.y) * f, w }, true); }, { passive: false });
    window.addEventListener("resize", () => { if (el.classList.contains("an") && VB.w < 1600) zoomZu(VB, true); });
}

/* ---------- Runde ---------- */
function pool(kl){
    const f = S.fach;
    return A.filter(a => a.kl === kl && (f === "dm" || a.f === f)).concat(S.eigene.filter(a => a.kl === kl && (f === "dm" || a.f === f || !a.f)));
}
function runde(){
    const kls = S.kl.length > 1 ? [+S.kl[0], +S.kl[1]] : [+S.kl];
    const proKl = Math.ceil(S.anzahl / kls.length);
    const marken = [], belegt = new Set();
    kls.forEach(kl => {
        // eigene Fragen zuerst, dann gemischt – bei „beides“ abwechselnd Deutsch/Mathe
        let l = mischen(pool(kl));
        const eig = l.filter(a => a.eigen); l = l.filter(a => !a.eigen);
        if (S.fach === "dm"){ const d = l.filter(a => a.f === "d"), m = l.filter(a => a.f === "m"); l = []; while (d.length || m.length){ if (d.length) l.push(d.shift()); if (m.length) l.push(m.shift()); } }
        l = eig.concat(l);
        let n = 0;
        for (const a of l){
            if (n >= proKl) break;
            let pos;
            if (a.eigen) pos = a.pos;
            else if (a.art === "finde"){
                // Fragezeichen nicht beim Ziel – sonst wäre die Lösung verraten
                const frei = mischen(Object.keys(ANKER)).filter(k => !belegt.has(k) && !a.ziel.some(z => { const h = HIT[z]; return h && Math.hypot(ANKER[k][0] - h[0], ANKER[k][1] - h[1]) < h[2] + 120; }));
                if (!frei.length) continue;
                belegt.add(frei[0]); pos = ANKER[frei[0]];
            } else {
                if (belegt.has(a.bei)) continue;
                belegt.add(a.bei); pos = ANKER[a.bei];
            }
            if (marken.some(m => Math.hypot(m.pos[0] - pos[0], m.pos[1] - pos[1]) < 60)) continue;
            marken.push({ a, pos, kl, fertig: null }); n++;
        }
    });
    R.marken = marken; R.punkte = [0, 0]; R.offen = null; R.finde = null;
    karteZu(); markenZeichnen(); standZeichnen(); el.querySelector("#wbEnde").classList.remove("an"); ganz();
}
function markenZeichnen(){
    const mix = S.kl.length > 1;
    el.querySelector(".wb-marken").innerHTML = R.marken.map((m, i) => {
        const [x, y] = m.pos, f = m.fertig;
        const farbe = f === "k" ? "#2e9e5b" : f === "e" ? "#8a6bb8" : m.a.eigen ? "#7fd0ff" : "#ffd23f";
        const zeichen = f === "k" ? "✓" : f === "e" ? "✗" : "?";
        return `<g class="wb-marke" data-m="${i}" transform="translate(${x},${y})">
          ${f ? "" : `<circle class="puls" r="26" fill="${farbe}"/>`}
          <circle r="34" fill="transparent"/>
          <circle r="25" fill="${farbe}" stroke="#fff" stroke-width="4.5"/>
          <text y="11" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="31" fill="${f ? "#fff" : "#16233d"}">${zeichen}</text>
          ${mix ? `<g transform="translate(20,-20)"><circle r="12" fill="#16233d" stroke="#fff" stroke-width="2.5"/><text y="5" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="15" fill="#fff">${m.kl}</text></g>` : ""}
        </g>`;
    }).join("");
}
function standZeichnen(){
    const s = seiten();
    el.querySelector("#wbStand").innerHTML = `${esc(s[0])} <b>${R.punkte[0]}</b> : <b>${R.punkte[1]}</b> ${esc(s[1])}`;
}
function punkt(wer){
    const m = R.marken[R.offen]; if (!m || m.fertig) return;
    m.fertig = wer; R.punkte[wer === "k" ? 0 : 1]++;
    standZeichnen(); markenZeichnen();
    if (R.marken.every(x => x.fertig)) setTimeout(ende, 900);
}
function ende(){
    const s = seiten(), [k, e] = R.punkte;
    const box = el.querySelector("#wbEnde");
    box.innerHTML = `<b>${k > e ? "Super gemacht! 🎉" : k === e ? "Unentschieden!" : "Diesmal hat " + esc(s[1].replace(/^\S+\s/, "")) + " gewonnen"}</b><span>${esc(s[0])} ${k} : ${e} ${esc(s[1])}</span><button data-a="neu">Neue Runde</button>`;
    box.classList.add("an"); karteZu(); ganz();
}

/* ---------- Aufgabe öffnen ---------- */
function oeffneMarke(i){
    const m = R.marken[i]; if (!m) return;
    R.offen = i; R.finde = null; ringWeg();
    const a = m.a, kl = m.kl;
    const kopf = `<div class="kopf">${a.eigen ? "✎ eigene Frage" : (a.f === "d" ? "📖 Deutsch" : "🔢 Mathe")} · Klasse ${kl}<button class="zu" data-a="karteZu" title="Schließen">✕</button></div>`;
    let html = kopf;
    if (a.art === "finde"){
        // Finden: Auftrag oben ins Bild, ganze Szene zeigen
        karteZu(true);
        const auf = el.querySelector("#wbAuftrag");
        auf.querySelector(".txt").innerHTML = (a.lesen ? esc(a.lesen) : "") + (a.lesen && a.t ? ` <small style="font-size:.6em;opacity:.75;font-family:Nunito">· ${a.t}</small>` : (!a.lesen ? a.t : ""));
        auf.classList.remove("juhu"); auf.classList.add("an"); haupt.classList.add("mitauftrag");
        silben(auf.querySelector(".txt"), kl);
        R.finde = m; ganz();
        return;
    }
    if (a.art === "wahl"){
        html += `<div class="wb-frage">${a.t}</div><div class="wb-opts">${mischen(a.o.map((t, j) => ({ t, j }))).map(o => `<button data-opt="${o.j}">${esc(o.t)}</button>`).join("")}</div>`;
    } else if (a.art === "rf"){
        html += `<div class="wb-frage" style="font-size:.8em;opacity:.7">Richtig oder falsch? Schaut genau ins Bild.</div><div class="wb-lesen">${a.t}</div><div class="wb-opts"><button data-rf="1">✓ richtig</button><button data-rf="0">✗ falsch</button></div>`;
    } else {
        html += `<div class="wb-frage">${esc(a.t)}</div><div class="wb-knoepfe">${a.l ? `<button data-a="zeigen">Lösung zeigen</button>` : ""}<button class="gruen" data-punkt="k">✓ Punkt ${esc(seiten()[0])}</button><button class="grau" data-punkt="e">Punkt ${esc(seiten()[1])}</button></div>`;
    }
    html += `<div class="wb-loesung" id="wbLoes">${a.art === "frage" ? esc(a.l || "") : esc(a.l || "")}</div>`;
    if (m.fertig) html += `<div class="wb-knoepfe"><button class="grau" data-a="karteZu">Schließen</button></div>`;
    karte.innerHTML = html; karte.classList.add("an"); haupt.classList.add("mitkarte");
    el.querySelector("#wbAuftrag").classList.remove("an"); haupt.classList.remove("mitauftrag");
    silben(karte.querySelector(".wb-frage"), kl); silben(karte.querySelector(".wb-lesen"), kl); karte.querySelectorAll(".wb-opts button").forEach(b => silben(b, kl));
    if (m.fertig){ zeigeAufgeloest(); }
    // kurz warten, bis die Karte Platz genommen hat, dann heranzoomen
    requestAnimationFrame(() => zoomAuf(m.pos[0], m.pos[1] + 60, a.bei === "markt" || a.bei === "eisbahn" ? 980 : 860));
}
function zeigeAufgeloest(){
    const m = R.marken[R.offen], a = m.a;
    karte.querySelectorAll("[data-opt]").forEach(b => { b.disabled = true; if (+b.dataset.opt === 0) b.classList.add("richtig"); });
    karte.querySelectorAll("[data-rf]").forEach(b => { b.disabled = true; if ((b.dataset.rf === "1") === a.r) b.classList.add("richtig"); });
    karte.querySelectorAll("[data-punkt]").forEach(b => b.remove());
    if (a.l) karte.querySelector("#wbLoes").classList.add("an");
}
function silben(elm, kl){ if (elm && S.silben && kl <= 2 && window.LT_SILBEN) try { window.LT_SILBEN.faerben(elm); } catch (x) {} }
function karteZu(stumm){
    karte.classList.remove("an"); karte.innerHTML = ""; haupt.classList.remove("mitkarte");
    if (!stumm){ el.querySelector("#wbAuftrag").classList.remove("an"); haupt.classList.remove("mitauftrag"); R.finde = null; if (!el.querySelector("#wbEnde").classList.contains("an")) ganz(); }
}
function ringWeg(){ el.querySelector(".wb-ring").innerHTML = ""; }
function ringZeigen(ids, farbe){
    el.querySelector(".wb-ring").innerHTML = ids.filter(z => HIT[z]).map(z => { const [x, y, r] = HIT[z]; const rr = Math.min(r, 110);
        return `<circle cx="${x}" cy="${y}" r="${rr}" fill="none" stroke="${farbe}" stroke-width="7" stroke-dasharray="14 9"><animate attributeName="r" values="${rr};${rr + 10};${rr}" dur="1.2s" repeatCount="indefinite"/></circle>`; }).join("");
}

/* ---------- Tippen ins Bild ---------- */
function tippen(ev){
    // Durch setPointerCapture ist ev.target immer das SVG – das echte Element unter dem Finger holen
    const unter = document.elementFromPoint(ev.clientX, ev.clientY) || ev.target;
    const e = { target: unter, clientX: ev.clientX, clientY: ev.clientY };
    const [x, y] = svgPunkt(e);
    if (R.setzen){ R.setzen = false; el.classList.remove("setzen"); return eigeneFormular([Math.round(x), Math.round(y)]); }
    const mk = e.target.closest && e.target.closest(".wb-marke");
    if (mk && !R.finde) return oeffneMarke(+mk.dataset.m);
    if (R.finde){
        const m = R.finde, ziel = m.a.ziel;
        const obj = e.target.closest && e.target.closest("[data-obj]");
        let treffer = obj && ziel.includes(obj.dataset.obj);
        // großzügig für Finger: auch knapp daneben zählt
        if (!treffer) treffer = ziel.some(z => { const h = HIT[z]; return h && Math.hypot(x - h[0], y - h[1]) < Math.min(h[2], 70) * .9; });
        // Bei mehreren Treffern (Baum mit Kugeln) – Unterobjekt prüfen
        if (!treffer && obj){ let p = obj.parentElement; while (p && p !== svg){ if (p.dataset && ziel.includes(p.dataset.obj)) { treffer = true; break; } p = p.parentElement; } }
        const auf = el.querySelector("#wbAuftrag");
        if (treffer){
            auf.classList.add("juhu"); auf.querySelector(".txt").innerHTML = "Gefunden! ⭐";
            const zielId = (obj && ziel.includes(obj.dataset.obj)) ? obj.dataset.obj : ziel.slice().sort((p, q) => Math.hypot(x - HIT[p][0], y - HIT[p][1]) - Math.hypot(x - HIT[q][0], y - HIT[q][1]))[0];
            ringZeigen([zielId], "#2e9e5b");
            if (!m.fertig) punkt("k");
            R.finde = null;
            setTimeout(() => { auf.classList.remove("an", "juhu"); haupt.classList.remove("mitauftrag"); ringWeg(); }, 1800);
        } else {
            auf.classList.remove("nein"); void auf.offsetWidth; auf.classList.add("nein");
        }
        return;
    }
    if (mk) return oeffneMarke(+mk.dataset.m);
}

/* ---------- Eigene Fragezeichen ---------- */
function eigeneFormular(pos){
    const kl = S.kl.length > 1 ? S.kl[0] : S.kl;
    karte.innerHTML = `<div class="kopf">✎ Eigenes Fragezeichen<button class="zu" data-a="karteZu">✕</button></div>
      <label>Klasse</label><select id="wbEKl">${[1, 2, 3, 4].map(k => `<option ${String(k) === kl ? "selected" : ""}>${k}</option>`).join("")}</select>
      <label>Fach</label><select id="wbEF"><option value="d">Deutsch</option><option value="m" ${S.fach === "m" ? "selected" : ""}>Mathe</option></select>
      <label>Frage oder Auftrag</label><textarea id="wbET" rows="2" placeholder="z. B. Was kauft Frau Berger? Erzählt in ganzen Sätzen."></textarea>
      <label>Lösung (freiwillig)</label><input id="wbEL" placeholder="z. B. eine Waffel">
      <div class="wb-knoepfe"><button class="gruen" data-a="eigenSpeichern">Speichern</button><button class="grau" data-a="karteZu">Abbrechen</button></div>`;
    karte.dataset.pos = JSON.stringify(pos);
    karte.classList.add("an"); haupt.classList.add("mitkarte");
    el.querySelector(".wb-ring").innerHTML = `<circle cx="${pos[0]}" cy="${pos[1]}" r="25" fill="#7fd0ff" stroke="#fff" stroke-width="4.5"/><text x="${pos[0]}" y="${pos[1] + 11}" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="31" fill="#16233d">?</text>`;
    setTimeout(() => karte.querySelector("#wbET").focus(), 50);
}
function eigenSpeichern(){
    const t = karte.querySelector("#wbET").value.trim(); if (!t) return karte.querySelector("#wbET").focus();
    S.eigene.push({ eigen: true, id: Date.now(), kl: +karte.querySelector("#wbEKl").value, f: karte.querySelector("#wbEF").value, art: "frage", t, l: karte.querySelector("#wbEL").value.trim(), pos: JSON.parse(karte.dataset.pos) });
    merken(); ringWeg(); karteZu(); runde();
}

/* ---------- Menü ---------- */
function menue(){
    const m = el.querySelector("#wbMenue");
    m.innerHTML = `<h4>Wie viele Fragezeichen?</h4><div class="wb-reihe">${[5, 7, 9, 12].map(n => `<button data-anz="${n}" class="${S.anzahl === n ? "an" : ""}">${n}</button>`).join("")}</div>
      <h4>Lesehilfe Kl. 1/2</h4><div class="wb-reihe"><button data-silben="1" class="${S.silben ? "an" : ""}">Silbenfarben an</button><button data-silben="0" class="${!S.silben ? "an" : ""}">aus</button></div>
      <h4>Schnee</h4><div class="wb-reihe"><button data-schnee="1" class="${S.schnee ? "an" : ""}">❄ fällt</button><button data-schnee="0" class="${!S.schnee ? "an" : ""}">aus</button></div>
      <h4>Eigene Fragezeichen</h4><div class="wb-reihe"><button data-a="setzen">＋ Ins Bild setzen</button></div>
      <p>Tippe danach ins Bild und schreib deine Frage dazu. Eigene Fragen kommen in jeder Runde ihrer Klasse dran (hellblaues Fragezeichen) und bleiben nur in diesem Browser gespeichert.</p>
      ${S.eigene.map(a => `<div class="wb-eig"><span>Kl. ${a.kl} · ${a.f === "m" ? "Mathe" : "Deutsch"}: ${esc(a.t)}</span><button data-weg="${a.id}" title="Löschen">🗑</button></div>`).join("")}
      <p style="margin-top:12px">Gegner wählen (Ella, Teams, Lehrkraft) geht wie bei den anderen Tafelbildern – zurzeit: <b>${esc(seiten()[2] || "")}</b>.</p>`;
}

function zeichnen(){
    el.querySelectorAll("#wbKl button").forEach(b => b.classList.toggle("an", b.dataset.kl === S.kl));
    el.querySelectorAll("#wbFach button").forEach(b => b.classList.toggle("an", b.dataset.fach === S.fach));
    el.classList.toggle("ohneschnee", !S.schnee);
    menue();
}

function klick(e){
    const t = e.target.closest("button, [data-a]");
    if (!t){ if (!e.target.closest("#wbMenue")) el.querySelector("#wbMenue").classList.remove("an"); return; }
    if (t.dataset.kl){ S.kl = t.dataset.kl; merken(); zeichnen(); return runde(); }
    if (t.dataset.fach){ S.fach = t.dataset.fach; merken(); zeichnen(); return runde(); }
    if (t.dataset.anz){ S.anzahl = +t.dataset.anz; merken(); zeichnen(); return runde(); }
    if (t.dataset.silben){ S.silben = t.dataset.silben === "1"; merken(); return zeichnen(); }
    if (t.dataset.schnee){ S.schnee = t.dataset.schnee === "1"; merken(); return zeichnen(); }
    if (t.dataset.weg){ S.eigene = S.eigene.filter(a => String(a.id) !== t.dataset.weg); merken(); zeichnen(); return runde(); }
    if (t.dataset.opt !== undefined){
        const richtig = +t.dataset.opt === 0, m = R.marken[R.offen];
        if (!m || m.fertig) return;
        t.classList.add(richtig ? "richtig" : "falsch");
        if (richtig){ punkt("k"); zeigeAufgeloest(); }
        else { punkt("e"); setTimeout(zeigeAufgeloest, 700); }
        return;
    }
    if (t.dataset.rf !== undefined){
        const m = R.marken[R.offen]; if (!m || m.fertig) return;
        const richtig = (t.dataset.rf === "1") === m.a.r;
        t.classList.add(richtig ? "richtig" : "falsch"); punkt(richtig ? "k" : "e"); setTimeout(zeigeAufgeloest, richtig ? 0 : 700);
        return;
    }
    if (t.dataset.punkt){ punkt(t.dataset.punkt); zeigeAufgeloest(); return; }
    const a = t.dataset.a;
    if (a === "zu") return schliessen();
    if (a === "voll") return (window.vollbild ? window.vollbild() : null);
    if (a === "menue"){ zeichnen(); return el.querySelector("#wbMenue").classList.toggle("an"); }
    if (a === "neu") return runde();
    if (a === "karteZu"){ ringWeg(); return karteZu(); }
    if (a === "zeigen"){ const l = karte.querySelector("#wbLoes"); if (l) l.classList.add("an"); return; }
    if (a === "plus"){ const cx = VB.x + VB.w / 2, cy = VB.y + VB.h / 2, w = VB.w / 1.5, r = buehne.getBoundingClientRect(), f = r.height / r.width; return zoomZu({ x: cx - w / 2, y: cy - w * f / 2, w }); }
    if (a === "minus") return ganz();
    if (a === "aufloesen"){
        const m = R.finde; if (!m) return;
        ringZeigen(m.a.ziel, "#d9534f"); if (!m.fertig) punkt("e"); R.finde = null;
        const auf = el.querySelector("#wbAuftrag"); auf.querySelector(".txt").innerHTML = "Hier ist es!" + (m.a.l ? ` <small style="font-size:.6em">${esc(m.a.l)}</small>` : "");
        setTimeout(() => { auf.classList.remove("an"); haupt.classList.remove("mitauftrag"); ringWeg(); }, 3200);
        return;
    }
    if (a === "setzen"){ el.querySelector("#wbMenue").classList.remove("an"); karteZu(); R.setzen = true; return el.classList.add("setzen"); }
    if (a === "setzenAus"){ R.setzen = false; return el.classList.remove("setzen"); }
    if (a === "eigenSpeichern") return eigenSpeichern();
}

function oeffnen(){
    aufbauen();
    el.classList.add("an");
    const ue = document.getElementById("uebersicht"); if (ue) ue.style.display = "none";
    history.replaceState(null, "", "#wimmelbild");
    zeichnen(); vbSetzen(); runde();
}
function schliessen(){
    el.classList.remove("an");
    const ue = document.getElementById("uebersicht"); if (ue) ue.style.display = "";
    history.replaceState(null, "", location.pathname);
}
window.tafelWimmelbild = { oeffnen, schliessen, _A: A, _S: S, _R: R, _HIT: HIT };
document.addEventListener("DOMContentLoaded", () => { if (location.hash === "#wimmelbild") oeffnen(); });
})();
