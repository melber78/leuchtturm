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
}
];
