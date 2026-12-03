/* ============================================================
   Leuchtturm – Lernangebot: fertige Stunden (Tafel + Arbeitsblatt)
   Orientiert am Lehrgang Flex und Flora (Deutsch) bzw. Flex und Flo (Mathe).
   Eine Stunde = feste, durchdachte Inhalte:
     einstieg  – ein Wort/Beispiel gemeinsam untersuchen
     erklaer   – Ella erklärt (Schritte einzeln aufdecken), merke
     tafel     – gemeinsame Übungen an der Tafel (gleiche Formate wie auf dem Blatt)
     blatt     – Arbeitsblatt in zwei Stufen (⭐ / ⭐⭐), je genau eine A4-Seite
     kontrolle – die Lösungen des Blatts an der Tafel
   Wörter: Silben mit „-“ getrennt, z. B. "Ba-na-ne". Bild: Emoji.
   Formate: silben (Silben zählen + Bögen), koenig (Silbenkönige antippen/einkreisen),
            luecke (fehlenden Silbenkönig einsetzen; Zahl/Liste = in welcher Silbe die Lücke ist, ab 1)
   ============================================================ */
window.LA_STUNDEN = [
{
    id: "k2-silbenkoenige", klasse: "2", fach: "Deutsch", heft: "Flex und Flora 2 · Richtig schreiben",
    titel: "Silben und Silbenkönige", dauer: 40,
    ziel: "Wörter in Silben gliedern und in jeder Silbe den Silbenkönig (Selbstlaut) finden",
    merke: "Ich schwinge das Wort in Silben. In jeder Silbe wohnt ein Silbenkönig: a, e, i, o, u – auch ä, ö, ü, au, ei, eu.",
    einstieg: { wort: "Ba-na-ne", bild: "🍌", frage: "Sprecht das Wort und schwingt mit. Wie viele Silben hat es?" },
    erklaer: [
        "Wir **schwingen** ein Wort: Bei jedem Schwung ist eine **Silbe**. **Ba – na – ne** hat **3** Silben.",
        "Unter jede Silbe malen wir einen **Silbenbogen**.",
        "In **jeder** Silbe wohnt ein **Silbenkönig**. Das sind die Selbstlaute: **a e i o u**.",
        "Auch **ä ö ü** und **au ei eu** sind Silbenkönige: **Mäu – se**, **Ei – mer**.",
        "Ohne Silbenkönig gibt es keine Silbe – darum ist er so wichtig beim Schreiben!"
    ],
    tafel: [
        { format: "silben", titel: "Silben schwingen", auftrag: "Sprecht leise mit und schwingt. Wie viele Silben?", woerter: [["Ho-se", "👖"], ["Hund", "🐶"], ["To-ma-te", "🍅"], ["Wol-ke", "☁️"], ["Ra-ke-te", "🚀"], ["Ball", "⚽"], ["Me-lo-ne", "🍉"], ["Ap-fel-baum", "🌳"]] },
        { format: "koenig", titel: "Silbenkönige finden", auftrag: "Ein Kind kommt an die Tafel und tippt alle Silbenkönige an.", woerter: [["Na-se", "👃"], ["Lam-pe", "💡"], ["Ka-rot-te", "🥕"], ["Ei-mer", "🪣"], ["Mäu-se", "🐭"], ["Te-le-fon", "☎️"]] },
        { format: "luecke", titel: "Welcher König fehlt?", auftrag: "Hört genau hin (🔊). Welcher Silbenkönig fehlt?", woerter: [["Ro-se", "🌹", 1], ["Bir-ne", "🍐", 1], ["Ku-chen", "🍰", 1], ["Pin-sel", "🖌️", 1], ["Ba-na-ne", "🍌", 2], ["Fe-der", "🪶", 1]] }
    ],
    blatt: {
        titel: "Silben und Silbenkönige",
        stufen: {
            "1": [
                { format: "silben", text: "Sprich und schwinge. Male Silbenbögen. Wie viele Silben?", woerter: [["Ha-se", "🐰"], ["Fisch", "🐟"], ["Son-ne", "☀️"], ["Kat-ze", "🐱"], ["Baum", "🌳"], ["Ta-sche", "👜"]] },
                { format: "koenig", text: "Kreise in jeder Silbe den Silbenkönig ein.", woerter: [["Lö-we", "🦁"], ["Bril-le", "👓"], ["Gar-ten", "🏡"], ["Au-to", "🚗"], ["Mu-schel", "🐚"], ["Kis-te", "📦"]] },
                { format: "luecke", text: "Setze den fehlenden Silbenkönig ein.", woerter: [["Na-se", "👃", 1], ["Ho-se", "👖", 1], ["Wol-ke", "☁️", 1], ["Bir-ne", "🍐", 1]] }
            ],
            "2": [
                { format: "silben", text: "Sprich und schwinge. Male Silbenbögen. Wie viele Silben?", woerter: [["Ba-na-ne", "🍌"], ["Schmet-ter-ling", "🦋"], ["Kro-ko-dil", "🐊"], ["Ge-burts-tag", "🎂"], ["Scho-ko-la-de", "🍫"], ["Fe-der-ball", "🏸"]] },
                { format: "koenig", text: "Kreise in jeder Silbe den Silbenkönig ein.", woerter: [["Pa-pa-gei", "🦜"], ["Rei-se-ta-sche", "🧳"], ["Eu-le", "🦉"], ["Lö-wen-zahn", "🌼"], ["Kä-fer", "🐞"], ["Fern-se-her", "📺"]] },
                { format: "luecke", text: "Setze die fehlenden Silbenkönige ein.", woerter: [["To-ma-te", "🍅", [1, 3]], ["Ra-ke-te", "🚀", [2, 3]], ["Me-lo-ne", "🍉", [1, 2]], ["Te-le-fon", "☎️", [2, 3]]] }
            ]
        },
        extra: "Findest du ein Wort mit vier Silben? Schreibe es auf und male die Bögen."
    }
},
/* ===================== KLASSE 1 · DEUTSCH ===================== */
{
    id: "k1-silben", klasse: "1", fach: "Deutsch", heft: "Flex und Flora 1 · Silben",
    titel: "Silben klatschen und lesen", dauer: 40,
    ziel: "Wörter in Silben sprechen, Silben zählen und erste Silben lesen",
    merke: "Ich spreche das Wort langsam und klatsche dazu. Jedes Klatschen ist eine **Silbe**.",
    einstieg: { wort: "Ro-se", bild: "🌹", frage: "Sprecht das Wort langsam und klatscht dazu. Wie oft klatscht ihr?", ohneKoenig: true },
    erklaer: [
        "Wir sprechen ein Wort ganz **langsam** und **klatschen** dazu.",
        "Bei jedem Klatschen hören wir eine **Silbe**: **Ro – se**. Das sind **2** Silben.",
        "Für jede Silbe malen wir einen **Bogen** unter das Wort.",
        "Manche Wörter sind kurz: **Mond** hat nur **1** Silbe. Andere sind lang: **To – ma – te** hat **3**.",
        "Silben helfen beim **Lesen**: Wir lesen Silbe für Silbe – **La – ma**."
    ],
    tafel: [
        { format: "silben", titel: "Silben klatschen", auftrag: "Sprecht das Wort langsam und klatscht. Wie viele Silben?", woerter: [["Ho-se", "👖"], ["Mond", "🌙"], ["To-ma-te", "🍅"], ["Ei-mer", "🪣"], ["Fisch", "🐟"], ["Me-lo-ne", "🍉"], ["Na-se", "👃"], ["Eis", "🍦"]] },
        { format: "wahl", titel: "Welches Bild hat so viele Silben?", sym: "👏", auftrag: "Klatscht jedes Bild. Welches Bild passt zur Zahl?", woerter: [["**1** Silbe", ["*🌙", "🍅", "🐰"]], ["**2** Silben", ["🐟", "*🐰", "🍉"]], ["**3** Silben", ["👖", "🍦", "*🍅"]], ["**2** Silben", ["*🦁", "🐟", "🍌"]], ["**1** Silbe", ["🍌", "*🍦", "🦁"]], ["**3** Silben", ["*🍌", "🐰", "🌙"]]] },
        { format: "wahl", titel: "Silben lesen", sym: "📖", auftrag: "Lest die Silben zusammen. Welches Bild passt?", woerter: [["La – ma", ["🐑", "*🦙", "🐮"]], ["Ma – ma", ["*👩", "👵", "👴"]], ["O – ma", ["👩", "*👵", "👧"]], ["Ei – mer", ["*🪣", "🥚", "🍦"]], ["Mi – mi", ["🐶", "🐭", "*🐱"]], ["Ro – se", ["🌻", "*🌹", "🌷"]]] }
    ],
    blatt: {
        titel: "Silben klatschen",
        stufen: {
            "1": [
                { format: "silben", text: "Sprich und klatsche. Male Silbenbögen. Wie viele Silben?", woerter: [["Ha-se", "🐰"], ["Baum", "🌳"], ["Son-ne", "☀️"], ["Au-to", "🚗"], ["Mais", "🌽"], ["Lö-we", "🦁"]] },
                { format: "wahl", text: "Lies die Silben. Kreise das passende Bild ein.", woerter: [["La – ma", ["🐑", "*🦙", "🐮"]], ["O – ma", ["👩", "*👵", "👧"]], ["Ro – se", ["*🌹", "🌻", "🌷"]], ["Ma – ma", ["*👩", "👴", "👵"]]] },
                { format: "wahl", text: "Klatsche. Welches Bild hat so viele Silben? Kreise ein.", woerter: [["**1**", ["🐱", "*🌳", "🍌"]], ["**2**", ["*🐱", "⭐", "🍅"]], ["**3**", ["🌙", "🚗", "*🍅"]], ["**2**", ["🐟", "*🚗", "🍉"]]] }
            ],
            "2": [
                { format: "silben", text: "Sprich und klatsche. Male Silbenbögen. Wie viele Silben?", woerter: [["Ba-na-ne", "🍌"], ["Kat-ze", "🐱"], ["Ap-fel", "🍎"], ["Ra-ke-te", "🚀"], ["Stern", "⭐"], ["Ki-wi", "🥝"]] },
                { format: "wahl", text: "Lies die Silben. Kreise das passende Bild ein.", woerter: [["Ei – mer", ["*🪣", "🥚", "🍦"]], ["Mi – mi", ["🐶", "🐭", "*🐱"]], ["Le – a", ["👴", "*👧", "👵"]], ["Ro – se", ["🌷", "🌻", "*🌹"]]] },
                { format: "wahl", text: "Klatsche. Welches Bild hat so viele Silben? Kreise ein.", woerter: [["**3**", ["🐰", "*🍉", "🐟"]], ["**1**", ["*⭐", "🍎", "🦁"]], ["**2**", ["🍌", "🌙", "*🍎"]], ["**3**", ["*🍌", "🍦", "🐱"]]] }
            ]
        },
        extra: "Finde ein Wort mit 3 Silben. Male es und male die Bögen darunter."
    }
},
/* ===================== KLASSE 1 · MATHE ===================== */
{
    id: "k1-zerlegen", klasse: "1", fach: "Mathe", heft: "Flex und Flo 1 · Zahlen zerlegen",
    titel: "Zahlen zerlegen bis 10", dauer: 40,
    ziel: "Zahlen bis 10 in zwei Teile zerlegen und Zerlegungen im Zahlenhaus finden",
    merke: "Eine Zahl kann ich in **zwei Teile** zerlegen: **5** ist **3** und **2**. Es gibt viele Möglichkeiten.",
    einstieg: { bild: "", text: "🔴🔴🔴🔵🔵", frage: "Wie viele rote Plättchen? Wie viele blaue? Wie viele sind es zusammen?", loesung: "**3** rote und **2** blaue – zusammen **5**." },
    erklaer: [
        "Hier liegen **5** Plättchen: **3** rote und **2** blaue.",
        "Wir sagen: **5 ist 3 und 2**. Wir haben die 5 **zerlegt**.",
        "Im **Zahlenhaus** wohnt die 5 oben im Dach. Unten wohnen die zwei Teile: **3** und **2**.",
        "Die 5 kann man auch anders zerlegen: **4 und 1**, **2 und 3** oder **5 und 0**.",
        "Tipp: Wenn ein Teil **größer** wird, wird der andere **kleiner**."
    ],
    tafel: [
        { format: "wahl", titel: "Versteckte Plättchen", sym: "🔴", auftrag: "Einige Plättchen sind versteckt (❓). Wie viele fehlen?", woerter: [["🔴🔴🔴🔴 ❓\n6 ist 4 und ?", ["*2", "3", "1"]], ["🔴🔴 ❓\n7 ist 2 und ?", ["4", "*5", "6"]], ["🔴🔴🔴🔴🔴 ❓\n8 ist 5 und ?", ["*3", "2", "4"]], ["🔴 ❓\n4 ist 1 und ?", ["2", "4", "*3"]], ["🔴🔴🔴🔴🔴🔴 ❓\n10 ist 6 und ?", ["3", "*4", "5"]], ["🔴🔴🔴 ❓\n9 ist 3 und ?", ["*6", "5", "7"]]] },
        { format: "rechnen", titel: "Zahlenhaus", sym: "🏠", auftrag: "Im Zahlenhaus fehlt ein Teil. Welche Zahl gehört hin?", woerter: [["7 = 5 + ?", 2], ["6 = 3 + ?", 3], ["8 = 4 + ?", 4], ["9 = 7 + ?", 2], ["5 = 1 + ?", 4], ["10 = 8 + ?", 2]] },
        { format: "wahl", titel: "Welche Zerlegung passt?", sym: "🧩", auftrag: "Welche Zerlegung passt zur Zahl? Tippt sie an.", woerter: [["**8**", ["*5 und 3", "4 und 3", "6 und 3"]], ["**6**", ["4 und 3", "*2 und 4", "5 und 2"]], ["**9**", ["4 und 4", "6 und 2", "*5 und 4"]], ["**7**", ["*7 und 0", "3 und 3", "5 und 3"]]] }
    ],
    blatt: {
        titel: "Zahlen zerlegen",
        stufen: {
            "1": [
                { format: "wahl", text: "Wie viele Plättchen fehlen bis zur Zahl? Kreise ein.", woerter: [["**5** = 🔴🔴🔴 + ❓", ["1", "*2", "3"]], ["**6** = 🔴🔴 + ❓", ["*4", "3", "5"]], ["**6** = 🔴🔴🔴🔴🔴 + ❓", ["2", "0", "*1"]], ["**7** = 🔴 + ❓", ["5", "*6", "7"]], ["**8** = 🔴🔴🔴🔴 + ❓", ["3", "*4", "5"]]] },
                { format: "wahl", text: "Welche Zerlegung passt? Kreise ein.", woerter: [["**5**", ["*3 und 2", "3 und 3", "4 und 2"]], ["**7**", ["5 und 1", "*4 und 3", "6 und 2"]], ["**4**", ["2 und 1", "3 und 2", "*1 und 3"]], ["**6**", ["*5 und 1", "4 und 1", "3 und 2"]]] },
                { format: "wahl", text: "Zahlenhaus: Welche Zahl fehlt? Kreise ein.", woerter: [["5 = 2 + ?", ["2", "*3", "4"]], ["6 = 5 + ?", ["*1", "2", "0"]], ["4 = 4 + ?", ["1", "4", "*0"]], ["7 = 3 + ?", ["3", "*4", "5"]]] }
            ],
            "2": [
                { format: "rechnen", text: "Zahlenhaus: Schreibe die fehlende Zahl ins Kästchen.", woerter: [["6 = 4 + ?", 2], ["8 = 3 + ?", 5], ["9 = 6 + ?", 3], ["10 = 7 + ?", 3], ["7 = 1 + ?", 6], ["10 = 4 + ?", 6], ["8 = 8 + ?", 0], ["9 = 2 + ?", 7]] },
                { format: "wahl", text: "Welche Zerlegung passt? Kreise ein.", woerter: [["**9**", ["4 und 4", "*6 und 3", "5 und 3"]], ["**10**", ["*7 und 3", "6 und 3", "5 und 4"]], ["**8**", ["4 und 3", "5 und 2", "*2 und 6"]], ["**7**", ["3 und 3", "*7 und 0", "5 und 1"]]] },
                { format: "wahl", text: "Zähle die Plättchen. Wie viele fehlen bis 10? Kreise ein.", woerter: [["🔴🔴🔴🔴🔴🔴🔴", ["2", "*3", "4"]], ["🔴🔴🔴🔴", ["*6", "5", "7"]], ["🔴🔴🔴🔴🔴🔴🔴🔴🔴", ["2", "0", "*1"]], ["🔴🔴", ["7", "*8", "9"]]] }
            ]
        },
        extra: "Finde alle Zerlegungen der 6: 6 und 0, 5 und 1 …"
    }
},
/* ===================== KLASSE 2 · MATHE ===================== */
{
    id: "k2-zehner-einer", klasse: "2", fach: "Mathe", heft: "Flex und Flo 2 · Zahlen bis 100",
    titel: "Zehner und Einer", dauer: 40,
    ziel: "Zahlen bis 100 aus Zehnern und Einern legen, lesen und zerlegen",
    merke: "Eine Zahl hat **Zehner** und **Einer**: **34** sind **3 Zehner** und **4 Einer**. Der Zehner steht vorn.",
    einstieg: { bild: "", text: "🟦🟦🟦 ●●●●", frage: "Jede blaue Stange ist ein Zehner (10). Jeder Punkt ist ein Einer. Welche Zahl ist das?", loesung: "**3 Zehner** und **4 Einer** – das ist **34**." },
    erklaer: [
        "Eine **Zehnerstange** 🟦 hat **10** Würfel. Ein **Punkt** ● ist **1** Einer.",
        "**3** Zehnerstangen sind **30**. Dazu kommen **4** Einer.",
        "**30 und 4** sind **34**. Wir sagen: **3 Zehner, 4 Einer**.",
        "Beim Schreiben steht der **Zehner vorn** und der **Einer hinten**: 3 | 4.",
        "Aufpassen: **34** und **43** sind verschiedene Zahlen! Bei 43 sind es 4 Zehner und 3 Einer."
    ],
    tafel: [
        { format: "wahl", titel: "Welche Zahl ist das?", sym: "🟦", auftrag: "🟦 = 1 Zehner, ● = 1 Einer. Welche Zahl ist das?", woerter: [["🟦🟦🟦🟦 ●●", ["24", "*42", "6"]], ["🟦🟦 ●●●●●", ["*25", "52", "7"]], ["🟦🟦🟦🟦🟦🟦", ["6", "16", "*60"]], ["🟦 ●●●●●●●", ["71", "*17", "8"]], ["🟦🟦🟦🟦🟦 ●●●", ["35", "8", "*53"]], ["🟦🟦🟦🟦🟦🟦🟦🟦 ●", ["*81", "18", "9"]]] },
        { format: "wahl", titel: "Zehner oder Einer?", sym: "🔍", auftrag: "Lest die Frage genau. Was ist richtig?", woerter: [["Wie viele **Zehner** hat **57**?", ["*5", "7", "57"]], ["Wie viele **Einer** hat **63**?", ["6", "*3", "9"]], ["Wie viele **Zehner** hat **90**?", ["0", "*9", "90"]], ["Wie viele **Einer** hat **48**?", ["4", "12", "*8"]], ["Welche Zahl hat **2 Zehner** und **6 Einer**?", ["62", "*26", "8"]], ["Welche Zahl hat **7 Zehner** und **0 Einer**?", ["*70", "7", "17"]]] },
        { format: "rechnen", titel: "Zehner und Einer zusammen", sym: "🧮", auftrag: "Rechnet: Zehner plus Einer.", woerter: [["40 + 7 = ?", 47], ["20 + 9 = ?", 29], ["60 + 3 = ?", 63], ["80 + 5 = ?", 85], ["30 + 1 = ?", 31], ["90 + 9 = ?", 99]] }
    ],
    blatt: {
        titel: "Zehner und Einer",
        stufen: {
            "1": [
                { format: "wahl", text: "🟦 = 1 Zehner, ● = 1 Einer. Kreise die richtige Zahl ein.", woerter: [["🟦🟦🟦 ●●", ["23", "*32", "5"]], ["🟦 ●●●●", ["*14", "41", "5"]], ["🟦🟦🟦🟦🟦🟦🟦", ["7", "*70", "17"]], ["🟦🟦 ●●●●●●●●", ["82", "10", "*28"]], ["🟦🟦🟦🟦🟦🟦 ●", ["*61", "16", "7"]]] },
                { format: "rechnen", text: "Rechne: Zehner plus Einer.", woerter: [["30 + 4 = ?", 34], ["50 + 2 = ?", 52], ["70 + 6 = ?", 76], ["10 + 8 = ?", 18], ["40 + 9 = ?", 49], ["20 + 3 = ?", 23]] },
                { format: "wahl", text: "Wie viele Zehner? Kreise ein.", woerter: [["**46**", ["6", "*4", "10"]], ["**82**", ["*8", "2", "10"]], ["**15**", ["5", "*1", "6"]], ["**70**", ["0", "*7", "17"]]] }
            ],
            "2": [
                { format: "wahl", text: "Lies genau. Kreise die richtige Antwort ein.", woerter: [["Wie viele Zehner hat 74?", ["4", "*7", "11"]], ["Wie viele Einer hat 39?", ["3", "*9", "12"]], ["Welche Zahl hat 5 Zehner und 8 Einer?", ["85", "13", "*58"]], ["Welche Zahl hat 9 Zehner und 1 Einer?", ["*91", "19", "10"]], ["Welche Zahl hat 0 Einer und 4 Zehner?", ["4", "*40", "14"]]] },
                { format: "rechnen", text: "Rechne. Schreibe die fehlende Zahl ins Kästchen.", woerter: [["60 + 7 = ?", 67], ["? + 5 = 85", 80], ["40 + ? = 43", 3], ["90 + 2 = ?", 92], ["? + 6 = 26", 20], ["70 + ? = 78", 8]] },
                { format: "wahl", text: "Welche Zahl ist größer? Kreise ein.", woerter: [["34 oder 43?", ["34", "*43"]], ["71 oder 17?", ["*71", "17"]], ["58 oder 85?", ["58", "*85"]], ["90 oder 19?", ["*90", "19"]]] }
            ]
        },
        extra: "Schreibe drei Zahlen, bei denen Zehner und Einer gleich sind, z. B. 33."
    }
}
];

/* Blatt-Aufgaben in der Reihenfolge der Tafel-Runden (Runde 1 ↔ Aufgabe 1 …) */
(function(){
    const ORDNUNG = { "k1-silben": { "1": [0, 2, 1], "2": [0, 2, 1] }, "k1-zerlegen": { "1": [0, 2, 1], "2": [2, 0, 1] }, "k2-zehner-einer": { "1": [0, 2, 1], "2": [2, 0, 1] } };
    (window.LA_STUNDEN || []).forEach(s => { const o = ORDNUNG[s.id]; if (!o) return; Object.keys(o).forEach(st => { const a = s.blatt.stufen[st]; s.blatt.stufen[st] = o[st].map(i => a[i]); }); });
})();

/* Gemeinsames Thema für Mischklassen (Klasse 1 und 2 zusammen) */
(function(){
    const THEMA = { "k1-silben": "silben", "k2-silbenkoenige": "silben", "k1-zerlegen": "zahlen-zerlegen", "k2-zehner-einer": "zahlen-zerlegen" };
    (window.LA_STUNDEN || []).forEach(s => { if (!s.thema && THEMA[s.id]) s.thema = THEMA[s.id]; });
})();
