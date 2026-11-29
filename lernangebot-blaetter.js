/* ============================================================
   Leuchtturm – Lernangebot: Arbeitsblätter nach festem Konzept
   ------------------------------------------------------------
   1. Das Blatt übt genau das, was vorher an der Tafel geübt wurde –
      gleiche Aufgabenformate, aber ANDERE Wörter/Zahlen.
   2. 3–4 Aufgaben mit je 6–8 Einträgen. Kein Malfeld als Lückenfüller.
   3. Nichts verrät die Lösung (keine Bilder neben Lesewörtern o. Ä.).
   4. ⭐ Klasse 1: Bild + einkreisen / ankreuzen / verbinden, kaum Schreiben.
      ⭐⭐ Klasse 2: mit Schreiben. Klasse 3/4: letzte Aufgabe ⭐⭐ für Schnelle.
   5. Jede Aufgabe hat eine Lösung (loesung oder * in einkreisen) – sie wird
      in der Präsentation beim „Check“ an der Tafel aufgedeckt.
   Überschreibt ab12/ab34 der mitgelieferten Lernangebot-Stunden.
   ============================================================ */
(function(){
const EK = (text, zeilen, o) => Object.assign({ typ: "einkreisen", text, zeilen }, o || {});
const LU = (text, saetze, loesung, o) => Object.assign({ typ: "luecken", text, nummern: true, saetze, loesung }, o || {});
const TB = (text, spalten, zeilen, loesung, o) => Object.assign({ typ: "tabelle", text, spalten, zeilen, loesung, kreuz: [] }, o || {});
const ZU = (text, links, rechts, loesung, o) => Object.assign({ typ: "zuordnen", text, links, rechts, loesung }, o || {});
const SC = (text, zeilen, loesung) => ({ typ: "schreiben", text, zeilen, loesung: loesung || "individuell – vergleicht mit dem Nachbarn" });
const K1 = a => Object.assign(a, { nur: "1" }), K2 = a => Object.assign(a, { nur: "2" });
const leer = n => Array.from({ length: n }, () => "");
const zeilen = (liste, n) => liste.map(w => [w, ...leer(n)]);

const B = window.LA_BLAETTER = {};

/* ============================== DEUTSCH ============================== */
B["l-silben-schwingen"] = {
  ab12: { titel: "Silben schwingen", aufgaben: [
    K1(EK("Sprich und schwinge. Wie viele Silben? Kreise die Zahl ein.", ["[bild:baum] | *1 | 2 | 3", "[bild:katze] | 1 | *2 | 3", "[bild:ananas] | 1 | 2 | *3", "[bild:birne] | 1 | *2 | 3", "[bild:krokodil] | 1 | 2 | *3", "[bild:stern] | *1 | 2 | 3"])),
    K1(ZU("Lies die Silben. Verbinde mit dem Bild.", ["Ro – se", "La – ma", "Ka – mel", "Me – lo – ne", "Ta – xi", "Pa – pa – gei"], ["[bild:melone]", "[bild:rose]", "[bild:papagei]", "[bild:lama]", "[bild:taxi]", "[bild:kamel]"],
      ["Ro-se → Rose", "La-ma → Lama", "Ka-mel → Kamel", "Me-lo-ne → Melone", "Ta-xi → Taxi", "Pa-pa-gei → Papagei"])),
    K1(EK("Hier stimmt die Zahl der Silben. Kreise das passende Bild ein.", ["**1** | [bild:ente] | *[bild:frosch] | [bild:affe]", "**2** | *[bild:tasse] | [bild:schmetterling] | [bild:fuchs]", "**3** | [bild:kuh] | [bild:pferd] | *[bild:erdbeere]", "**3** | *[bild:kartoffel] | [bild:zebra] | [bild:schwein]", "**2** | [bild:wal] | *[bild:biene] | [bild:bus]", "**1** | [bild:zitrone] | [bild:tiger] | *[bild:hut]"],
      { loesung: ["1 Silbe: Frosch", "2 Silben: Tasse", "3 Silben: Erdbeere", "3 Silben: Kartoffel", "2 Silben: Biene", "1 Silbe: Hut"] })),
    K2(TB("Sprich in Silben. Schreibe das Wort mit Silbenstrichen und die Anzahl.", ["Bild", "in Silben", "Anzahl"], [["[bild:ananas]", "", ""], ["[bild:kamel]", "", ""], ["[bild:hamster]", "", ""], ["[bild:pinguin]", "", ""], ["[bild:tulpe]", "", ""], ["[bild:muschel]", "", ""]],
      ["A-na-nas · 3", "Ka-mel · 2", "Hams-ter · 2", "Pin-gu-in · 3", "Tul-pe · 2", "Mu-schel · 2"])),
    K2(LU("Welche Silbe fehlt? Schreibe sie auf die Linie.", ["[bild:karotte] Ka – rot – ___", "[bild:birne] Bir – ___", "[bild:giraffe] Gi – raf – ___", "[bild:hamster] Ham – ___", "[bild:krokodil] Kro – ko – ___", "[bild:loewe] Lö – ___", "[bild:kuchen] Ku – ___", "[bild:wolke] Wol – ___"],
      ["te (Karotte)", "ne (Birne)", "fe (Giraffe)", "ster (Hamster)", "dil (Krokodil)", "we (Löwe)", "chen (Kuchen)", "ke (Wolke)"])),
    K2(LU("Die Silben sind durcheinander. Schreibe das Wort richtig.", ["ter – Fens → ___", "fel – Löf → ___", "ze – Müt → ___", "sel – Pin → ___", "cke – So → ___", "del – Nu → ___"],
      ["Fenster", "Löffel", "Mütze", "Pinsel", "Socke", "Nudel"]))
  ]},
  ab34: { titel: "Lange Wörter knacken", aufgaben: [
    TB("Zerlege die Wörter in Silben und zähle sie.", ["Wort", "in Silben", "Anzahl"], zeilen(["Sonnenblume", "Schneeballschlacht", "Zahnbürste", "Kinderwagen", "Schulranzen", "Wassermelone", "Fahrradhelm", "Regenschirm"], 2),
      ["Son-nen-blu-me · 4", "Schnee-ball-schlacht · 3", "Zahn-bürs-te · 3", "Kin-der-wa-gen · 4", "Schul-ran-zen · 3", "Was-ser-me-lo-ne · 5", "Fahr-rad-helm · 3", "Re-gen-schirm · 3"]),
    LU("Welche Silbe fehlt? Schreibe das ganze Wort.", ["Ku – gel – ___ – ber → ___", "Pfann – ___ – chen → ___", "Hub – ___ – ber → ___", "Eich – ___ – chen → ___", "Bü – ___ – rei → ___", "Schorn – ___ – fe – ger → ___"],
      ["schrei → Kugelschreiber", "ku → Pfannkuchen", "schrau → Hubschrauber", "hörn → Eichhörnchen", "che → Bücherei", "stein → Schornsteinfeger"]),
    LU("Trenne am Zeilenende. Denk dran: ck bleibt zusammen, doppelte Mitlaute werden getrennt, ein einzelner Selbstlaut am Anfang bleibt dran.", ["Hütte → ___", "Brücke → ___", "Kissen → ___", "Wecker → ___", "Garten → ___", "Mantel → ___", "Abend → ___", "Zimmer → ___"],
      ["Hüt-te", "Brü-cke", "Kis-sen", "We-cker", "Gar-ten", "Man-tel", "Abend (nicht trennen)", "Zim-mer"]),
    SC("⭐⭐ Finde zwei Wörter mit vier Silben. Schreibe sie mit Silbenstrichen auf.", 2, "z. B. Ki-no-kas-se, Schul-ta-schen-band")
  ]}
};

B["l-anlaut-detektive"] = {
  ab12: { titel: "Laute hören", aufgaben: [
    K1(EK("Womit fängt das Wort an? Kreise den Buchstaben ein.", ["[bild:mond] | *M | N | W", "[bild:lama] | *L | N | R", "[bild:rose] | N | *R | L", "[bild:ente] | *E | A | I", "[bild:igel] | *I | E | O", "[bild:fisch] | W | *F | S", "[bild:affe] | O | E | *A"])),
    K1(EK("Was hörst du am Ende? Kreise den Buchstaben ein.", ["[bild:baum] | *m | n | l", "[bild:bus] | f | *s | r", "[bild:schaf] | *f | s | m", "[bild:stuhl] | n | m | *l", "[bild:besen] | *n | m | l", "[bild:eis] | *s | f | n"])),
    K1(EK("Hörst du den Laut im Wort? Kreise das Bild ein.", ["**a** | *[bild:schaf] | [bild:mond] | [bild:fisch]", "**i** | [bild:baum] | *[bild:kiwi] | [bild:hut]", "**o** | *[bild:rose] | [bild:bus] | [bild:eis]", "**u** | [bild:hahn] | *[bild:hut] | [bild:stern]", "**e** | *[bild:zelt] | [bild:kuh] | [bild:baum]", "**a** | [bild:igel] | [bild:stern] | *[bild:kamel]"],
      { loesung: ["a: Schaf", "i: Kiwi", "o: Rose", "u: Hut", "e: Zelt", "a: Kamel"] })),
    K2(LU("Sprich langsam mit. Welcher Buchstabe fehlt? Schreibe ihn ins Kästchen.", ["[bild:wolke] Wol☐e", "[bild:hose] Ho☐e", "[bild:brot] B☐ot", "[bild:stern] St☐rn", "[bild:pilz] Pil☐", "[bild:kamel] Ka☐el", "[bild:kerze] Ker☐e", "[bild:gurke] Gur☐e"],
      ["k (Wolke)", "s (Hose)", "r (Brot)", "e (Stern)", "z (Pilz)", "m (Kamel)", "z (Kerze)", "k (Gurke)"])),
    K2(TB("Sprich das Wort langsam und schreibe es auf.", ["Bild", "Wort"], [["[bild:ente]", ""], ["[bild:lama]", ""], ["[bild:igel]", ""], ["[bild:rose]", ""], ["[bild:mais]", ""], ["[bild:salat]", ""]],
      ["Ente", "Lama", "Igel", "Rose", "Mais", "Salat"])),
    K2(TB("Wo hörst du das **L**? Kreuze an.", ["Bild", "vorne", "Mitte", "hinten"], [["[bild:lama]", "", "", ""], ["[bild:stuhl]", "", "", ""], ["[bild:eule]", "", "", ""], ["[bild:lineal]", "", "", ""], ["[bild:kamel]", "", "", ""], ["[bild:melone]", "", "", ""]],
      ["Lama: vorne", "Stuhl: hinten", "Eule: Mitte", "Lineal: vorne", "Kamel: hinten", "Melone: Mitte"], { kreuz: [1, 2, 3] }))
  ]},
  ab34: { titel: "Mitsprechen", aufgaben: [
    EK("Sprich jeden Laut mit. Kreise die richtige Schreibweise ein.", [" | *Schrank | Scharnk | Schank", " | Planze | *Pflanze | Pflanse", " | Gespent | Gespens | *Gespenst", " | *Krokodil | Kokodil | Krokdil", " | Strumf | *Strumpf | Strupf", " | Gruke | *Gurke | Gurk"]),
    LU("In jedem Satz fehlt ein Buchstabe. Schreibe das Wort richtig.", ["Der Hund spingt über den Zaun. → ___", "Im Winter trage ich eine Müze. → ___", "Im Garten blühen bunte Blmen. → ___", "Wir bauen eine Sandbug. → ___", "Der Fosch quakt im Teich. → ___", "Ich trinke Kakao aus der Tase. → ___"],
      ["springt", "Mütze", "Blumen", "Sandburg", "Frosch", "Tasse"]),
    LU("Sprich mit und ergänze den fehlenden Buchstaben.", ["Hand☐chuh", "Fl☐gzeug", "Sch☐etterling", "Erd☐eere", "Win☐er", "Gesche☐k"],
      ["Handschuh", "Flugzeug", "Schmetterling", "Erdbeere", "Winter", "Geschenk"]),
    SC("⭐⭐ Schreibe drei lange Wörter. Schwinge sie vorher und sprich jeden Laut leise mit.", 3)
  ]}
};

B["l-lesen-malen"] = {
  ab12: { titel: "Genau lesen", aufgaben: [
    K1(EK("Lies das Wort. Kreise das passende Bild ein.", ["Mond | *[bild:mond] | [bild:sonne] | [bild:stern]", "Eis | [bild:ei] | *[bild:eis] | [bild:igel]", "Lama | [bild:kamel] | *[bild:lama] | [bild:schaf]", "Hase | *[bild:hase] | [bild:hose] | [bild:maus]", "Rose | [bild:hose] | [bild:tulpe] | *[bild:rose]", "Ente | *[bild:ente] | [bild:eule] | [bild:huhn]", "Igel | [bild:eule] | *[bild:igel] | [bild:ei]"], { ohneBild: true })),
    K1(EK("Schau genau: Welches Wort ist anders? Kreise es ein.", [" | Rose | Rose | *Hose | Rose", " | Mond | *Mund | Mond | Mond", " | Eis | Eis | Eis | *Ei", " | *Hase | Nase | Nase | Nase", " | Lama | Lama | *Lamm | Lama", " | Tor | Tor | Tor | *Ton"], { ohneBild: true })),
    K1(EK("Welches Wort passt zum Bild? Kreise es ein.", ["[bild:maus] | Haus | *Maus | Mais", "[bild:hose] | Rose | Hase | *Hose", "[bild:mais] | *Mais | Maus | Eis", "[bild:hund] | Mund | *Hund | Hand", "[bild:sonne] | Sahne | *Sonne | Tonne", "[bild:lama] | *Lama | Mama | Lampe"], { ohneBild: true })),
    K2(EK("Welches Wort passt zum Bild? Kreise es ein.", ["[bild:kerze] | Kerne | *Kerze | Kreuze", "[bild:tasse] | Tasche | *Tasse | Taste", "[bild:birne] | Bitte | Biene | *Birne", "[bild:biene] | *Biene | Bohne | Beine", "[bild:schaf] | Schal | *Schaf | Schaft", "[bild:stern] | Stein | *Stern | Stirn", "[bild:wolf] | Wolle | Wolke | *Wolf"], { ohneBild: true })),
    K2(TB("Lies genau. Stimmt der Satz? Kreuze an.", ["Satz", "ja", "nein"], [["Ein Hund kann bellen.", "", ""], ["Ein Fisch kann fliegen.", "", ""], ["Im Winter ist es warm.", "", ""], ["Eine Kuh gibt Milch.", "", ""], ["Ein Ball ist eckig.", "", ""], ["Die Sonne scheint am Tag.", "", ""], ["Ein Auto hat Flügel.", "", ""]],
      ["ja", "nein", "nein", "ja", "nein", "ja", "nein"], { ohneBild: true, kreuz: [1, 2] })),
    K2(LU("Lies genau. Welches Wort passt? Schreibe es auf die Linie.", ["Die ___ summt. (Biene / Birne)", "Ich trage eine ___. (Rose / Hose)", "Am Himmel scheint der ___. (Mund / Mond)", "In der ___ ist Tee. (Tasche / Tasse)", "Die ___ fängt die Maus. (Katze / Tatze)", "Auf dem Hof kräht der ___. (Zahn / Hahn)"],
      ["Biene", "Hose", "Mond", "Tasse", "Katze", "Hahn"]))
  ]},
  ab34: { titel: "Genau-Leser", aufgaben: [
    LU("Lies genau und beantworte die Frage.", ["Paula ist älter als Jonas, aber jünger als Emma. Wer ist am jüngsten? ___", "Der Schlüssel liegt nicht in der Jacke, sondern in der Tasche. Wo liegt der Schlüssel? ___", "Heute regnet es nicht, aber es ist kalt. Wie ist das Wetter? ___", "Nur Kinder mit Helm dürfen Rad fahren. Wer darf Rad fahren? ___", "Das Kino beginnt erst nach dem Abendessen. Wann beginnt das Kino? ___", "Tom isst kein Obst, nur Gemüse. Was isst Tom? ___"],
      ["Jonas", "in der Tasche", "trocken, aber kalt", "nur die Kinder mit Helm", "nach dem Abendessen", "nur Gemüse"]),
    LU("Welches Wort ergibt Sinn? Schreibe es in die Lücke.", ["Wenn es regnet, nehme ich einen ___ mit.", "Der Zahnarzt schaut mir in den ___.", "Im Sommer gehen wir ins ___.", "Mit der ___ schneide ich Papier.", "Nachts leuchten die ___ am Himmel.", "Wer Hunger hat, ___ etwas."],
      ["Schirm", "Mund", "Freibad", "Schere", "Sterne", "isst"]),
    TB("Lies: „Lisa hat einen Bruder, aber keine Schwester. Sie spielt nicht gern Fußball, lieber Tischtennis. Nur am Wochenende darf sie lange aufbleiben.“ Stimmt das? Kreuze an.", ["Satz", "stimmt", "stimmt nicht"],
      [["Lisa hat eine Schwester.", "", ""], ["Lisa spielt lieber Tischtennis.", "", ""], ["Lisa darf jeden Abend lange aufbleiben.", "", ""], ["Lisa hat einen Bruder.", "", ""], ["Lisa spielt gern Fußball.", "", ""]],
      ["stimmt nicht", "stimmt", "stimmt nicht", "stimmt", "stimmt nicht"], { kreuz: [1, 2] }),
    SC("⭐⭐ Schreibe einen Satz mit „nicht“ und einen Satz mit „nur“.", 2)
  ]}
};

B["l-lese-detektive"] = {
  ab12: { titel: "Ausflug zum See", kontext: "Lena fährt mit Opa zum See. Sie nehmen Brote und Äpfel mit. Auf dem See schwimmen Enten. Lena will sie füttern. Aber Opa sagt: „Brot macht Enten krank.“ Opa hat eine Angel dabei. Er fängt keinen Fisch. Dafür findet Lena am Ufer einen roten Stein.", aufgaben: [
    K1(EK("Hör gut zu. Kreise das richtige Bild ein.", ["Was schwimmt auf dem See? | [bild:fisch] | *[bild:ente] | [bild:schwan]", "Was nehmen sie mit? | [bild:banane] | [bild:pizza] | *[bild:apfel]", "Was macht Enten krank? | *[bild:brot] | [bild:salat] | [bild:apfel]", "Was hat Opa dabei? | [bild:schirm] | *Angel | [bild:buch]", "Was findet Lena? | [bild:muschel] | *[bild:stein] | [bild:herbstblatt]", "Welche Farbe hat der Stein? | 🔵 | 🟢 | *🔴"],
      { loesung: ["Enten", "Äpfel (und Brote)", "Brot", "eine Angel", "einen Stein", "rot"] })),
    K1(EK("Fängt Opa einen Fisch? Füttert Lena die Enten? Kreise ein.", ["Opa fängt einen Fisch. | 👍 | *👎", "Lena füttert die Enten. | 👍 | *👎", "Lena findet einen Stein. | *👍 | 👎", "Lena fährt mit Opa. | *👍 | 👎", "Auf dem See sind Enten. | *👍 | 👎", "Opa hat ein Boot. | 👍 | *👎"])),
    K1(EK("Wer ist das? Hör zu und kreise ein.", ["Er hat eine Angel. | *Opa | Lena", "Sie will die Enten füttern. | Opa | *Lena", "Sie findet einen Stein. | Opa | *Lena", "Er sagt: Brot macht Enten krank. | *Opa | Lena", "Er fängt keinen Fisch. | *Opa | Lena"], { ohneBild: true })),
    K2(LU("Lies im Text nach und ergänze.", ["Lena fährt mit ___ zum See.", "Sie nehmen Brote und ___ mit.", "Auf dem See schwimmen ___.", "Brot macht Enten ___.", "Opa fängt keinen ___.", "Lena findet einen ___ Stein."],
      ["Opa", "Äpfel", "Enten", "krank", "Fisch", "roten"])),
    K2(TB("Stimmt das? Kreuze an.", ["Satz", "stimmt", "stimmt nicht"], [["Lena fährt mit Mama zum See.", "", ""], ["Lena füttert die Enten.", "", ""], ["Opa hat eine Angel dabei.", "", ""], ["Opa fängt drei Fische.", "", ""], ["Der Stein ist rot.", "", ""]],
      ["stimmt nicht", "stimmt nicht", "stimmt", "stimmt nicht", "stimmt"], { kreuz: [1, 2] })),
    K2(TB("Was passiert zuerst? Schreibe 1, 2, 3, 4.", ["Satz", "Nr."], [["Lena findet einen roten Stein.", ""], ["Lena und Opa fahren zum See.", ""], ["Opa angelt.", ""], ["Lena will die Enten füttern.", ""]],
      ["4", "1", "3", "2"]))
  ]},
  ab34: { titel: "Der Wanderfalke", kontext: "Der Wanderfalke ist ein Greifvogel, etwa so groß wie eine Krähe. Sein Rücken ist grau, sein Bauch hell mit dunklen Streifen. Im Sturzflug wird er über 300 km/h schnell – schneller als ein Rennauto. Er jagt vor allem andere Vögel, zum Beispiel Tauben. Früher brütete er nur an hohen Felsen. Heute wohnt er auch in Städten: auf Kirchtürmen, Hochhäusern und Schornsteinen. Vor etwa 50 Jahren gab es fast keine Wanderfalken mehr, weil Gift ihre Eier zerstört hatte. Heute ist das Gift verboten.", aufgaben: [
    LU("Beantworte die Fragen mit dem Text.", ["Wie sieht der Bauch des Wanderfalken aus? ___", "Wo brütete er früher? ___", "Nenne zwei Orte in der Stadt, an denen er wohnt. ___", "Warum findet er in der Stadt genug Futter? ___", "Was hatte die Eier zerstört? ___"],
      ["hell mit dunklen Streifen", "an hohen Felsen", "zwei von: Kirchtürme, Hochhäuser, Schornsteine", "dort gibt es viele Tauben", "Gift"]),
    TB("Stimmt (✓), stimmt nicht (✗) oder steht nicht im Text (?)", ["Satz", "✓ / ✗ / ?"], [["Der Wanderfalke ist ein Greifvogel.", ""], ["Er ist größer als eine Krähe.", ""], ["Er wohnt auch auf Schornsteinen.", ""], ["Wanderfalken jagen vor allem Mäuse.", ""], ["Ein Wanderfalke wiegt etwa ein Kilogramm.", ""], ["Das Gift ist heute verboten.", ""]],
      ["✓", "✗ (etwa so groß)", "✓", "✗ (vor allem Vögel)", "? steht nicht im Text", "✓"]),
    SC("⭐⭐ Schreibe eine eigene Frage zum Text und die Antwort dazu.", 2)
  ]}
};

B["l-reim-zauber"] = {
  ab12: { titel: "Reime", aufgaben: [
    K1(EK("Was reimt sich? Kreise das Reimbild ein.", ["[bild:stein] | [bild:schaf] | *[bild:schwein] | [bild:tiger]", "[bild:schal] | *[bild:wal] | [bild:schaf] | [bild:kuh]", "[bild:igel] | [bild:eule] | *[bild:spiegel] | [bild:ente]", "[bild:affe] | [bild:apfel] | *[bild:giraffe] | [bild:ameise]", "[bild:kuh] | *[bild:turnschuh] | [bild:kamel] | [bild:katze]", "[bild:hai] | [bild:hund] | [bild:hase] | *[bild:ei]"],
      { loesung: ["Stein – Schwein", "Schal – Wal", "Igel – Spiegel", "Affe – Giraffe", "Kuh – Schuh", "Hai – Ei"] })),
    K1(ZU("Was reimt sich? Verbinde.", ["[bild:fledermaus]", "[bild:melone]", "[bild:hahn]", "[bild:tanne]", "[bild:hose]"], ["[bild:schwan]", "[bild:rose]", "[bild:haus]", "[bild:teekanne]", "[bild:krone]"],
      ["Fledermaus – Haus", "Melone – Krone", "Hahn – Schwan", "Tanne – Kanne", "Hose – Rose"])),
    K1(EK("Ein Bild reimt sich nicht. Kreise es ein.", [" | [bild:krone] | [bild:zitrone] | *[bild:kirsche]", " | [bild:haus] | *[bild:hund] | [bild:fledermaus]", " | *[bild:stuhl] | [bild:stein] | [bild:schwein]", " | [bild:affe] | [bild:giraffe] | *[bild:ameise]", " | [bild:hahn] | *[bild:huhn] | [bild:schwan]", " | [bild:wal] | [bild:schal] | *[bild:wolf]"],
      { loesung: ["Kirsche", "Hund", "Stuhl", "Ameise", "Huhn", "Wolf"] })),
    K2(EK("Was reimt sich? Kreise ein.", ["Hand | Hund | *Sand | Hut", "Topf | Tisch | *Kopf | Teller", "Maus | Mund | Mais | *Laus", "Kuchen | Küche | *suchen | Kugel", "Nase | Nadel | *Vase | Nest", "Ball | *Stall | Bett | Bild", "Mund | Maus | *rund | Mond"], { ohneBild: true })),
    K2(LU("Finde ein Reimwort und schreibe es auf.", ["Hase – ___", "Tanne – ___", "Bein – ___", "Socke – ___", "Hut – ___", "Baum – ___", "Kuh – ___", "Zahn – ___"],
      ["z. B. Nase, Vase", "z. B. Kanne, Pfanne", "z. B. Stein, Schwein", "z. B. Glocke, Locke", "z. B. Mut, gut", "z. B. Traum, Schaum", "z. B. Schuh", "z. B. Hahn, Bahn"])),
    K2(TB("Reimt sich das? Kreuze an.", ["Wörter", "ja", "nein"], [["Fuß – Gruß", "", ""], ["Ofen – Hafen", "", ""], ["Glas – Gras", "", ""], ["Kanne – Kante", "", ""], ["Nacht – lacht", "", ""], ["Kerze – Herz", "", ""], ["Fenster – Gespenster", "", ""]],
      ["ja", "nein", "ja", "nein", "ja", "nein", "ja"], { ohneBild: true, kreuz: [1, 2] }))
  ]},
  ab34: { titel: "Verlängern", aufgaben: [
    TB("Verlängere und setze ein: b/p, d/t oder g/k.", ["Wort", "verlängert", "richtig"], [["Klei_", "Kleider", "Kleid"], ["Sie_", "", ""], ["Ta_", "", ""], ["Ra_", "", ""], ["Pfer_", "", ""], ["We_", "", ""], ["Die_", "", ""], ["Bur_", "", ""]],
      ["Kleider → Kleid (Beispiel)", "Siebe → Sieb", "Tage → Tag", "Räder → Rad", "Pferde → Pferd", "Wege → Weg", "Diebe → Dieb", "Burgen → Burg"]),
    LU("Setze richtig ein. Verlängere vorher!", ["Mein Freun☐ heißt Tom.", "Am Aben☐ gehe ich ins Bett.", "Das Kal☐ trinkt Milch.", "Der Schran☐ ist voll.", "Mein Fahrra☐ ist rot.", "Eule Ella ist sehr klu☐.", "Das Gel☐ liegt im Portemonnaie."],
      ["d (Freunde)", "d (Abende)", "b (Kälber)", "k (Schränke)", "d (Fahrräder)", "g (kluge)", "d (Gelder)"]),
    EK("Welches Wort ist richtig geschrieben? Kreise es ein.", [" | *Wald | Walt", " | Zuk | *Zug", " | *Sieb | Siep", " | Hant | *Hand", " | *Bild | Bilt", " | Flugzeuk | *Flugzeug", " | *gelb | gelp"]),
    SC("⭐⭐ Finde drei eigene Wörter mit b, d oder g am Ende. Schreibe die Verlängerung dazu.", 3, "z. B. Kind – Kinder, Berg – Berge, Korb – Körbe")
  ]}
};

B["l-abc-training"] = {
  ab12: { titel: "Das ABC", aufgaben: [
    K1(EK("Welcher Buchstabe kommt danach? Kreise ein.", ["A B ? | *C | D | F", "E F ? | H | *G | I", "K L ? | *M | N | O", "S T ? | *U | V | W", "M N ? | P | *O | Q", "W X ? | *Y | Z | V"], { ohneBild: true })),
    K1(EK("Welcher Buchstabe fehlt? Kreise ein.", ["C ? E | *D | B | F", "F ? H | I | *G | E", "L ? N | *M | O | K", "R ? T | *S | U | Q", "U ? W | X | *V | T", "N ? P | Q | M | *O"], { ohneBild: true })),
    K1(EK("Welches Bild kommt im ABC zuerst? Hör auf den ersten Laut und kreise ein.", [" | *[bild:apfel] | [bild:maus]", " | [bild:sonne] | *[bild:igel]", " | *[bild:baum] | [bild:tiger]", " | [bild:rose] | *[bild:lama]", " | *[bild:ente] | [bild:ufo]", " | [bild:zebra] | *[bild:fisch]"],
      { loesung: ["Apfel (A vor M)", "Igel (I vor S)", "Baum (B vor T)", "Lama (L vor R)", "Ente (E vor U)", "Fisch (F vor Z)"] })),
    K2(LU("Schreibe den Buchstaben davor und danach.", ["___ F ___", "___ K ___", "___ P ___", "___ T ___", "___ C ___", "___ W ___"],
      ["E F G", "J K L", "O P Q", "S T U", "B C D", "V W X"])),
    K2(EK("Welches Wort steht im ABC vorne? Kreise ein.", [" | Esel | *Affe | Oma", " | Pilz | *Hut | Zebra", " | *Fuß | Gans | Jacke", " | Vogel | Tor | *Sofa", " | *Biene | Dach | Kamm", " | Nest | *Mond | Rad"], { ohneBild: true })),
    K2(LU("Ordne nach dem ABC. Schreibe die Wörter der Reihe nach auf.", ["Hund, Apfel, Sonne → ___", "Tisch, Maus, Ball → ___", "Zug, Igel, Kuh → ___", "Rose, Eis, Nase → ___", "Wolke, Dose, Lampe → ___"],
      ["Apfel, Hund, Sonne", "Ball, Maus, Tisch", "Igel, Kuh, Zug", "Eis, Nase, Rose", "Dose, Lampe, Wolke"]))
  ]},
  ab34: { titel: "Wörterbuch-Profi", aufgaben: [
    LU("Ordne nach dem 2. Buchstaben.", ["Bus, Brot, Bad → ___", "Hose, Hut, Hand → ___", "Kuh, Kiste, Kamm → ___", "Mond, Maus, Milch → ___", "Sofa, Seil, Sand → ___"],
      ["Bad, Brot, Bus", "Hand, Hose, Hut", "Kamm, Kiste, Kuh", "Maus, Milch, Mond", "Sand, Seil, Sofa"]),
    LU("Ordne nach dem 3. Buchstaben.", ["Ball, Bank, Bad → ___", "Tante, Tasse, Tanz → ___", "Rose, Rock, Rot → ___", "Hase, Hand, Hafen → ___"],
      ["Bad, Ball, Bank", "Tante, Tanz, Tasse", "Rock, Rose, Rot", "Hafen, Hand, Hase"]),
    TB("Schreibe die Grundform – so steht das Wort im Wörterbuch.", ["Wort", "Grundform"], zeilen(["sang", "Häuser", "kleiner", "ging", "Hände", "schrieb", "Bücher", "am schnellsten"], 1),
      ["singen", "Haus", "klein", "gehen", "Hand", "schreiben", "Buch", "schnell"]),
    SC("⭐⭐ Schreibe fünf Tiere auf – in der Reihenfolge des ABC.", 2, "z. B. Affe, Esel, Hund, Katze, Zebra")
  ]}
};

B["l-wortarten"] = {
  ab12: { titel: "Groß oder klein?", aufgaben: [
    K1(EK("Der, die oder das? Sprich laut und kreise den Begleiter ein.", ["[bild:fuchs] | *der | die | das", "[bild:ente] | der | *die | das", "[bild:schaf] | der | die | *das", "[bild:tasse] | der | *die | das", "[bild:stuhl] | *der | die | das", "[bild:buch] | der | die | *das", "[bild:mond] | *der | die | das", "[bild:brille] | der | *die | das"], { ohneBild: true })),
    K1(EK("Namen für Tiere und Dinge schreibt man groß. Kreise das richtige Wort ein.", ["[bild:igel] | *Igel | igel", "[bild:maus] | maus | *Maus", "[bild:ei] | *Ei | ei", "[bild:mond] | mond | *Mond", "[bild:lama] | *Lama | lama", "[bild:rose] | rose | *Rose"], { ohneBild: true })),
    K1(EK("Welches Wort ist ein Namenwort? Kreise es ein.", [" | *Ball | laufen | rot", " | schnell | *Hund | lachen", " | malen | groß | *Tasse", " | *Oma | essen | leise", " | süß | *Eis | sitzen", " | *Auto | singen | nass"], { ohneBild: true })),
    K2(TB("Mach die Begleiter-Probe. Groß oder klein? Kreuze an.", ["Wort", "groß", "klein"], zeilen(["blume", "springen", "katze", "lustig", "fenster", "schreiben", "apfel", "laut"], 2),
      ["groß: die Blume", "klein", "groß: die Katze", "klein", "groß: das Fenster", "klein", "groß: der Apfel", "klein"], { ohneBild: true, kreuz: [1, 2] })),
    K2(LU("Schreibe den Begleiter dazu: der, die oder das.", ["___ Ball", "___ Katze", "___ Auto", "___ Haus", "___ Blume", "___ Tisch", "___ Fenster", "___ Schule"],
      ["der Ball", "die Katze", "das Auto", "das Haus", "die Blume", "der Tisch", "das Fenster", "die Schule"], { ohneBild: true })),
    K2(LU("Ein Namenwort ist klein geschrieben. Schreibe es richtig auf.", ["Die katze schläft. → ___", "Mama kauft einen apfel. → ___", "Der ball rollt weg. → ___", "Im garten blüht eine Rose. → ___", "Mein bruder hat ein Rad. → ___"],
      ["Katze", "Apfel", "Ball", "Garten", "Bruder"]))
  ]},
  ab34: { titel: "Wortarten-Proben", aufgaben: [
    TB("Mach die Proben und sortiere: Nomen, Verb oder Adjektiv?", ["Wort", "Nomen", "Verb", "Adjektiv"], zeilen(["wolke", "rennen", "freundlich", "mut", "denken", "weich", "ferien", "lachen"], 3),
      ["Nomen: die Wolke", "Verb", "Adjektiv", "Nomen: der Mut", "Verb", "Adjektiv", "Nomen: die Ferien", "Verb"], { kreuz: [1, 2, 3] }),
    LU("Finde den Fehler und schreibe das Wort richtig.", ["Der Vogel Singt im Baum. → ___", "Wir essen Nudeln mit tomaten. → ___", "Das Wetter ist Heute schön. → ___", "Im park spielen viele Kinder. → ___", "Lisa hat eine Rote Jacke. → ___", "Der Bus kommt Pünktlich. → ___"],
      ["singt", "Tomaten", "heute", "Park", "rote", "pünktlich"]),
    LU("Schreibe die Sätze richtig ab.", ["im sommer fahren wir ans meer. → ___", "meine oma backt einen leckeren kuchen. → ___", "der lehrer liest eine spannende geschichte vor. → ___"],
      ["Im Sommer fahren wir ans Meer.", "Meine Oma backt einen leckeren Kuchen.", "Der Lehrer liest eine spannende Geschichte vor."]),
    SC("⭐⭐ Schreibe einen Satz mit einem Nomen, einem Verb und einem Adjektiv. Unterstreiche sie in drei Farben.", 2)
  ]}
};

B["l-satz-baumeister"] = {
  ab12: { titel: "Sätze bauen", aufgaben: [
    K1(EK("Wie viele Wörter hat der Satz? Zähle und kreise die Zahl ein.", ["Mama malt. | *2 | 3 | 4", "Ole isst ein Eis. | 3 | *4 | 5", "Ich lese. | *2 | 3 | 4", "Lisa malt eine Sonne. | 3 | *4 | 5", "Der Hase rennt. | 2 | *3 | 4", "Ein Igel ist im Laub. | 4 | *5 | 6"], { ohneBild: true })),
    K1(EK("Hör gut zu: Welches Zeichen gehört ans Ende? Kreise ein.", ["Wie heißt du | . | *? | !", "Ich heiße Lea | *. | ? | !", "Pass auf | . | ? | *!", "Bist du müde | . | *? | !", "Heute ist Sonntag | *. | ? | !", "Hilfe | . | ? | *!"], { ohneBild: true })),
    K1(EK("Lies. Welches Bild passt zum Satz? Kreise es ein.", ["Ich mag Eis. | [bild:ei] | *[bild:eis] | [bild:brot]", "Das ist ein Lama. | [bild:schaf] | [bild:pferd] | *[bild:lama]", "Mama malt eine Rose. | *[bild:rose] | [bild:sonne] | [bild:haus]", "Oma hat eine Ente. | [bild:huhn] | *[bild:ente] | [bild:eule]", "Am Himmel ist ein Mond. | *[bild:mond] | [bild:stern] | [bild:sonne]", "Ole isst eine Melone. | [bild:apfel] | [bild:banane] | *[bild:melone]"], { ohneBild: true })),
    K2(LU("Ordne die Wörter zu einem Satz. Großer Anfang, Punkt am Ende.", ["Eis. – isst – Lea → ___", "rennt. – Der – Hund → ___", "malt – Mama – Bild. – ein → ___", "Die – fliegt. – Biene → ___", "liest – Opa – Zeitung. – die → ___", "schwimmt – Teich. – im – Fisch – Der → ___"],
      ["Lea isst Eis.", "Der Hund rennt.", "Mama malt ein Bild.", "Die Biene fliegt.", "Opa liest die Zeitung.", "Der Fisch schwimmt im Teich."])),
    K2(LU("Schreibe den Anfang groß und setze den Punkt.", ["wir gehen in den Zoo → ___", "papa kocht Nudeln → ___", "der Hund bellt → ___", "lea malt ein Haus → ___"],
      ["Wir gehen in den Zoo.", "Papa kocht Nudeln.", "Der Hund bellt.", "Lea malt ein Haus."])),
    K2(EK("Welches Satzzeichen fehlt? Kreise ein.", ["Kommst du mit | . | *? | !", "Ich habe Hunger | *. | ? | !", "Vorsicht, heiß | . | ? | *!", "Wo ist mein Buch | . | *? | !", "Morgen ist Schule | *. | ? | !", "Komm sofort her | . | ? | *!"], { ohneBild: true }))
  ]},
  ab34: { titel: "Satzzeichen", aufgaben: [
    LU("Setze das richtige Satzzeichen: . ? oder !", ["Hast du deine Hausaufgaben gemacht ___", "Hurra, wir haben gewonnen ___", "Am Montag schreiben wir einen Test ___", "Wo hast du den Schlüssel hingelegt ___", "Bitte sei leise ___", "Meine Katze heißt Mimi ___", "Warum lachst du ___", "Achtung, die Ampel ist rot ___"],
      ["?", "!", ".", "?", "!", ".", "?", "!"]),
    LU("Schreibe eine passende Frage. Das fett gedruckte Wort ist die Antwort.", ["Lea wohnt in **Halle**. → ___", "Das Training beginnt **um 4 Uhr**. → ___", "Ben isst **einen Apfel**. → ___", "Paula ist traurig, **weil ihr Hase krank ist**. → ___", "Die Kinder fahren **mit dem Bus**. → ___"],
      ["Wo wohnt Lea?", "Wann beginnt das Training?", "Was isst Ben?", "Warum ist Paula traurig?", "Womit fahren die Kinder?"]),
    TB("Welche Satzart ist das? Kreuze an.", ["Satz", "Aussage", "Frage", "Ausruf"], [["Der Zug hat Verspätung.", "", "", ""], ["Wann kommt der Zug?", "", "", ""], ["Steig schnell ein!", "", "", ""], ["Wie viel kostet die Fahrkarte?", "", "", ""], ["Wir fahren nach Leipzig.", "", "", ""]],
      ["Aussage", "Frage", "Ausruf", "Frage", "Aussage"], { kreuz: [1, 2, 3] }),
    SC("⭐⭐ Schreibe je einen Aussagesatz, einen Fragesatz und einen Ausrufesatz.", 3)
  ]}
};

/* ============================== MATHE ============================== */
const R = (n, e) => e.repeat(n);
B["l-zahlenland"] = {
  ab12: { titel: "Im Zahlenland", aufgaben: [
    K1(EK("Wie viele sind es? Zähle und kreise die Zahl ein.", [R(3, "🍎") + " | 2 | *3 | 4", R(6, "⭐") + " | 5 | *6 | 7", R(8, "🐟") + " | *8 | 9 | 7", R(4, "🎈") + " | 3 | *4 | 5", R(9, "🌸") + " | 8 | 10 | *9", R(7, "🐞") + " | *7 | 6 | 8"])),
    K1(EK("Welche Zahl ist größer? Kreise sie ein.", [" | *7 | 4", " | 3 | *9", " | *6 | 5", " | 2 | *8", " | *10 | 1", " | 4 | *5"])),
    K1(TB("Schreibe die Nachbarzahlen.", ["davor", "Zahl", "danach"], [["", "5", ""], ["", "3", ""], ["", "7", ""], ["", "9", ""], ["", "2", ""], ["", "6", ""]],
      ["4 · 5 · 6", "2 · 3 · 4", "6 · 7 · 8", "8 · 9 · 10", "1 · 2 · 3", "5 · 6 · 7"])),
    K2(TB("Zehner und Einer: Schreibe die Zahl.", ["Zehner", "Einer", "Zahl"], [["4", "7", ""], ["6", "2", ""], ["3", "0", ""], ["8", "5", ""], ["1", "9", ""], ["9", "3", ""]],
      ["47", "62", "30", "85", "19", "93"])),
    K2(LU("Schreibe die Nachbarzahlen.", ["___ 38 ___", "___ 50 ___", "___ 71 ___", "___ 99 ___", "___ 26 ___", "___ 60 ___"],
      ["37 · 39", "49 · 51", "70 · 72", "98 · 100", "25 · 27", "59 · 61"])),
    K2(LU("Setze ein: <, > oder =", ["45 ☐ 54", "72 ☐ 27", "60 ☐ 60", "38 ☐ 83", "99 ☐ 89", "14 ☐ 41"],
      ["<", ">", "=", "<", ">", "<"]))
  ]},
  ab34: { titel: "Zahlen bis 1000", aufgaben: [
    TB("Zerlege die Zahl in Hunderter, Zehner und Einer.", ["Zahl", "H", "Z", "E"], zeilen(["347", "508", "960", "712", "89", "405"], 3),
      ["3 H 4 Z 7 E", "5 H 0 Z 8 E", "9 H 6 Z 0 E", "7 H 1 Z 2 E", "0 H 8 Z 9 E", "4 H 0 Z 5 E"]),
    LU("Schreibe die Nachbarzahlen.", ["___ 400 ___", "___ 699 ___", "___ 510 ___", "___ 999 ___", "___ 230 ___", "___ 801 ___"],
      ["399 · 401", "698 · 700", "509 · 511", "998 · 1000", "229 · 231", "800 · 802"]),
    LU("Ordne der Größe nach. Beginne mit der kleinsten Zahl.", ["508, 580, 85, 805 → ___", "712, 271, 127, 721 → ___", "999, 909, 990, 99 → ___"],
      ["85, 508, 580, 805", "127, 271, 712, 721", "99, 909, 990, 999"]),
    LU("⭐⭐ Welche Zahl bin ich?", ["Ich habe 6 Hunderter, 0 Zehner und 3 Einer. → ___", "Ich bin um 1 kleiner als 700. → ___", "Ich habe 4 Hunderter, 12 Zehner und 5 Einer. → ___"],
      ["603", "699", "525"])
  ]}
};

B["l-zahlenhaeuser"] = {
  ab12: { titel: "Zahlenhäuser", aufgaben: [
    K1(EK("Welche Zahl fehlt? Kreise sie ein.", ["6 = 4 + ? | 1 | *2 | 3", "7 = 3 + ? | *4 | 5 | 3", "9 = 8 + ? | 2 | *1 | 0", "10 = 5 + ? | 4 | 6 | *5", "8 = 2 + ? | *6 | 5 | 7", "5 = 5 + ? | 1 | *0 | 5"])),
    K1(EK("Welche Aufgabe ergibt **7**? Kreise sie ein.", [" | *3 + 4 | 2 + 4 | 5 + 3", " | 6 + 2 | *5 + 2 | 4 + 4", " | *7 + 0 | 3 + 3 | 1 + 5", " | 2 + 3 | 4 + 2 | *1 + 6", " | *2 + 5 | 3 + 5 | 6 + 2"], { ohneBild: true })),
    K1(TB("Im Zahlenhaus **10** sind beide Zahlen zusammen immer 10. Schreibe die fehlende Zahl.", ["links", "rechts"], [["1", ""], ["3", ""], ["", "2"], ["5", ""], ["", "8"], ["4", ""]],
      ["1 + 9", "3 + 7", "8 + 2", "5 + 5", "2 + 8", "4 + 6"])),
    K2(TB("Im Zahlenhaus **20** sind beide Zahlen zusammen immer 20. Schreibe die fehlende Zahl.", ["links", "rechts"], [["12", ""], ["", "15"], ["9", ""], ["", "4"], ["16", ""], ["7", ""]],
      ["12 + 8", "5 + 15", "9 + 11", "16 + 4", "16 + 4", "7 + 13"])),
    K2(LU("Ergänze bis zum nächsten Zehner.", ["34 + ___ = 40", "57 + ___ = 60", "82 + ___ = 90", "19 + ___ = 20", "66 + ___ = 70", "43 + ___ = 50"],
      ["6", "3", "8", "1", "4", "7"])),
    K2(LU("Ergänze bis 100.", ["70 + ___ = 100", "40 + ___ = 100", "90 + ___ = 100", "20 + ___ = 100", "50 + ___ = 100", "10 + ___ = 100"],
      ["30", "60", "10", "80", "50", "90"]))
  ]},
  ab34: { titel: "Zahlenhäuser bis 1000", aufgaben: [
    LU("Ergänze bis 100.", ["64 + ___ = 100", "37 + ___ = 100", "81 + ___ = 100", "25 + ___ = 100", "58 + ___ = 100", "9 + ___ = 100"],
      ["36", "63", "19", "75", "42", "91"]),
    LU("Ergänze bis zum nächsten Hunderter.", ["340 + ___ = 400", "570 + ___ = 600", "810 + ___ = 900", "260 + ___ = 300", "990 + ___ = 1000", "450 + ___ = 500"],
      ["60", "30", "90", "40", "10", "50"]),
    LU("Ergänze bis 1000.", ["700 + ___ = 1000", "450 + ___ = 1000", "820 + ___ = 1000", "360 + ___ = 1000", "990 + ___ = 1000", "125 + ___ = 1000"],
      ["300", "550", "180", "640", "10", "875"]),
    SC("⭐⭐ Finde drei Zahlenpaare, die zusammen genau 1000 ergeben – keine glatten Hunderter.", 2, "z. B. 375 + 625, 999 + 1, 482 + 518")
  ]}
};

B["l-rechenprofis"] = {
  ab12: { titel: "Plus und Minus", aufgaben: [
    K1(EK("Rechne und kreise das Ergebnis ein.", ["3 + 2 | 4 | *5 | 6", "4 + 4 | *8 | 7 | 9", "6 + 3 | 8 | *9 | 10", "7 − 2 | *5 | 4 | 6", "9 − 3 | 5 | *6 | 7", "5 + 5 | 9 | *10 | 8", "8 − 1 | *7 | 6 | 9", "10 − 4 | 5 | *6 | 7"])),
    K1(EK("Stimmt die Rechnung? Kreise 👍 oder 👎 ein.", ["2 + 5 = 7 | *👍 | 👎", "6 + 2 = 9 | 👍 | *👎", "8 − 3 = 5 | *👍 | 👎", "4 + 3 = 6 | 👍 | *👎", "10 − 5 = 5 | *👍 | 👎", "7 − 4 = 2 | 👍 | *👎"])),
    K1(TB("Rechne. Schreibe das Ergebnis.", ["Aufgabe", "Ergebnis"], [["1 + 6 =", ""], ["5 + 3 =", ""], ["2 + 7 =", ""], ["9 − 5 =", ""], ["8 − 6 =", ""], ["10 − 3 =", ""]],
      ["7", "8", "9", "4", "2", "7"])),
    K2(TB("Rechne.", ["Aufgabe", "Ergebnis"], [["8 + 7 =", ""], ["6 + 6 =", ""], ["14 − 6 =", ""], ["13 − 4 =", ""], ["9 + 4 =", ""], ["16 − 9 =", ""], ["7 + 4 =", ""], ["12 − 9 =", ""]],
      ["15", "12", "8", "9", "13", "7", "11", "3"])),
    K2(EK("Stimmt die Rechnung? Kreise 👍 oder 👎 ein.", ["9 + 5 = 14 | *👍 | 👎", "7 + 6 = 12 | 👍 | *👎", "15 − 7 = 8 | *👍 | 👎", "11 − 3 = 9 | 👍 | *👎", "8 + 8 = 16 | *👍 | 👎", "13 − 6 = 8 | 👍 | *👎"], { ohneBild: true })),
    K2(LU("Rechne mit Zehnern.", ["30 + 40 = ___", "50 + 20 = ___", "80 − 30 = ___", "90 − 60 = ___", "34 + 5 = ___", "47 − 3 = ___"],
      ["70", "70", "50", "30", "39", "44"]))
  ]},
  ab34: { titel: "Rechen-Profis", aufgaben: [
    LU("Rechne geschickt.", ["38 + 27 = ___", "64 − 29 = ___", "56 + 39 = ___", "83 − 47 = ___", "245 + 130 = ___", "560 − 280 = ___"],
      ["65", "35", "95", "36", "375", "280"]),
    EK("Stimmt die Rechnung? Kreise ein.", ["48 + 36 = 84 | *👍 | 👎", "72 − 38 = 44 | 👍 | *👎", "350 + 270 = 620 | *👍 | 👎", "900 − 450 = 550 | 👍 | *👎", "199 + 101 = 300 | *👍 | 👎", "615 − 98 = 527 | 👍 | *👎"], { loesung: ["stimmt", "falsch: 34", "stimmt", "falsch: 450", "stimmt", "falsch: 517"] }),
    LU("Finde die fehlende Zahl.", ["45 + ___ = 72", "___ − 18 = 40", "300 + ___ = 820", "___ + 250 = 600", "910 − ___ = 500"],
      ["27", "58", "520", "350", "410"]),
    SC("⭐⭐ Erfinde zwei Aufgaben mit dem Ergebnis 100: eine Plus- und eine Minusaufgabe.", 2, "z. B. 63 + 37, 250 − 150")
  ]}
};

B["l-verdoppeln"] = {
  ab12: { titel: "Verdoppeln und Halbieren", aufgaben: [
    K1(EK("Verdopple: Wie viele sind es zusammen?", ["🍎🍎 🍎🍎 | 3 | *4 | 5", "🐞🐞🐞 🐞🐞🐞 | 5 | *6 | 7", "⭐ ⭐ | *2 | 3 | 1", "🌸🌸🌸🌸 🌸🌸🌸🌸 | 7 | *8 | 9", "🐟🐟🐟🐟🐟 🐟🐟🐟🐟🐟 | 9 | *10 | 8"])),
    K1(EK("Rechne die Verdopplung.", ["1 + 1 | *2 | 3 | 1", "2 + 2 | 3 | *4 | 5", "3 + 3 | *6 | 5 | 7", "4 + 4 | 7 | 9 | *8", "5 + 5 | *10 | 9 | 8"])),
    K1(EK("Teile gerecht für zwei Kinder: Wie viele bekommt jedes Kind?", ["🍪🍪🍪🍪 | 1 | *2 | 3", "🍬🍬🍬🍬🍬🍬 | *3 | 2 | 4", "🍎🍎 | *1 | 2 | 3", "🍓🍓🍓🍓🍓🍓🍓🍓 | 3 | *4 | 5", "🥨🥨🥨🥨🥨🥨🥨🥨🥨🥨 | 4 | *5 | 6"])),
    K2(TB("Verdopple.", ["Zahl", "das Doppelte"], zeilen(["6", "7", "8", "9", "20", "25"], 1), ["12", "14", "16", "18", "40", "50"])),
    K2(TB("Halbiere.", ["Zahl", "die Hälfte"], zeilen(["12", "18", "14", "20", "40", "60"], 1), ["6", "9", "7", "10", "20", "30"])),
    K2(LU("Fast verdoppeln: Nimm das Doppelte und rechne 1 dazu.", ["6 + 7 = ___ (6 + 6 + 1)", "8 + 9 = ___", "5 + 6 = ___", "7 + 8 = ___", "9 + 10 = ___"],
      ["13", "17", "11", "15", "19"]))
  ]},
  ab34: { titel: "Verdoppeln und Halbieren", aufgaben: [
    TB("Verdopple.", ["Zahl", "das Doppelte"], zeilen(["24", "35", "46", "150", "230", "375"], 1), ["48", "70", "92", "300", "460", "750"]),
    TB("Halbiere.", ["Zahl", "die Hälfte"], zeilen(["48", "70", "96", "120", "350", "500"], 1), ["24", "35", "48", "60", "175", "250"]),
    LU("Verdoppeln als Einmaleins-Trick.", ["2 · 7 = 14 → 4 · 7 = ___", "2 · 6 = 12 → 4 · 6 = ___", "2 · 9 = 18 → 4 · 9 = ___", "3 · 8 = 24 → 6 · 8 = ___", "5 · 7 = 35 → 10 · 7 = ___", "4 · 6 = 24 → 8 · 6 = ___"],
      ["28", "24", "36", "48", "70", "48"]),
    LU("⭐⭐ Halbiere die eine Zahl, verdopple die andere.", ["25 · 4 = 50 · 2 = ___", "15 · 6 = 30 · 3 = ___", "45 · 2 = 90 · 1 = ___"], ["100", "90", "90"])
  ]}
};

B["l-einmaleins"] = {
  ab12: { titel: "Gleich große Gruppen", aufgaben: [
    K1(EK("Zähle alle. Wie viele sind es zusammen?", ["🍎🍎 🍎🍎 🍎🍎 | 5 | *6 | 7", "⭐⭐⭐ ⭐⭐⭐ | *6 | 5 | 9", "🐞🐞 🐞🐞 🐞🐞 🐞🐞 | 6 | *8 | 10", "🌸🌸🌸🌸🌸 🌸🌸🌸🌸🌸 | 9 | *10 | 8", "🐟 🐟 🐟 🐟 | *4 | 3 | 5"])),
    K1(EK("Sind die Gruppen gleich groß? Kreise ein.", ["🍎🍎 🍎🍎 🍎🍎 | *👍 | 👎", "⭐⭐⭐ ⭐ ⭐⭐ | 👍 | *👎", "🐞🐞🐞 🐞🐞🐞 | *👍 | 👎", "🌸🌸 🌸🌸🌸 🌸🌸 | 👍 | *👎", "🐟🐟🐟🐟 🐟🐟🐟🐟 | *👍 | 👎"])),
    K1(EK("Welche Plusaufgabe passt? Kreise sie ein.", ["🍎🍎 🍎🍎 🍎🍎 | *2 + 2 + 2 | 3 + 3 + 3 | 2 + 3", "⭐⭐⭐ ⭐⭐⭐ | 2 + 2 | *3 + 3 | 3 + 2 + 3", "🐞🐞🐞🐞 🐞🐞🐞🐞 | *4 + 4 | 4 + 2 | 2 + 2 + 2", "🌸🌸🌸🌸🌸 🌸🌸🌸🌸🌸 | 5 + 4 | *5 + 5 | 4 + 4 + 4"], { ohneBild: true })),
    K2(TB("Schreibe als Plusaufgabe und als Malaufgabe.", ["Bild", "Plusaufgabe", "Malaufgabe"], [["🍎🍎 🍎🍎 🍎🍎", "", ""], ["⭐⭐⭐⭐⭐ ⭐⭐⭐⭐⭐", "", ""], ["🐞🐞🐞 🐞🐞🐞 🐞🐞🐞 🐞🐞🐞", "", ""], ["🌸🌸 🌸🌸 🌸🌸 🌸🌸 🌸🌸", "", ""]],
      ["2 + 2 + 2 = 6 · 3 · 2 = 6", "5 + 5 = 10 · 2 · 5 = 10", "3 + 3 + 3 + 3 = 12 · 4 · 3 = 12", "2 + 2 + 2 + 2 + 2 = 10 · 5 · 2 = 10"])),
    K2(LU("2er-, 5er- und 10er-Reihe: Rechne.", ["3 · 2 = ___", "6 · 2 = ___", "4 · 5 = ___", "7 · 5 = ___", "2 · 10 = ___", "8 · 10 = ___", "5 · 2 = ___", "10 · 5 = ___"],
      ["6", "12", "20", "35", "20", "80", "10", "50"])),
    K2(LU("Setze die Reihe fort.", ["2, 4, 6, ___, ___, ___", "5, 10, 15, ___, ___, ___", "10, 20, 30, ___, ___, ___"],
      ["8, 10, 12", "20, 25, 30", "40, 50, 60"]))
  ]},
  ab34: { titel: "Einmaleins-Fit", aufgaben: [
    LU("Kernaufgaben: Rechne.", ["2 · 7 = ___", "5 · 8 = ___", "10 · 6 = ___", "5 · 9 = ___", "2 · 8 = ___", "10 · 4 = ___", "5 · 6 = ___", "2 · 9 = ___"],
      ["14", "40", "60", "45", "16", "40", "30", "18"]),
    TB("Rechne die Aufgabe und die Tauschaufgabe.", ["Aufgabe", "Tauschaufgabe", "Ergebnis"], [["3 · 8 =", "", ""], ["4 · 6 =", "", ""], ["7 · 5 =", "", ""], ["9 · 2 =", "", ""], ["6 · 9 =", "", ""]],
      ["8 · 3 = 24", "6 · 4 = 24", "5 · 7 = 35", "2 · 9 = 18", "9 · 6 = 54"]),
    LU("Nutze die Nachbaraufgabe.", ["5 · 6 = 30 → 6 · 6 = ___", "10 · 7 = 70 → 9 · 7 = ___", "5 · 8 = 40 → 4 · 8 = ___", "10 · 9 = 90 → 9 · 9 = ___", "2 · 7 = 14 → 3 · 7 = ___", "5 · 4 = 20 → 6 · 4 = ___"],
      ["36", "63", "32", "81", "21", "24"]),
    LU("⭐⭐ Geteilt-Aufgaben: Denk an das Einmaleins.", ["24 : 6 = ___", "35 : 5 = ___", "63 : 9 = ___", "48 : 8 = ___"], ["4", "7", "7", "6"])
  ]}
};

B["l-rechengeschichten"] = {
  ab12: { titel: "Rechengeschichten", aufgaben: [
    K1(EK("Welche Rechnung passt zum Bild? Kreise sie ein.", ["🍎🍎🍎🍎 und 🍎 | *4 + 1 | 4 + 2 | 3 + 1", "🎈🎈🎈🎈🎈 – 2 fliegen weg | 5 + 2 | *5 − 2 | 3 − 2", "🐞🐞 und 🐞🐞🐞 | 2 + 2 | *2 + 3 | 3 + 3", "🍪🍪🍪🍪🍪🍪 – 1 wird gegessen | *6 − 1 | 6 + 1 | 5 − 1", "🐦🐦🐦 und 🐦🐦🐦🐦 | 3 + 3 | 4 + 4 | *3 + 4"], { ohneBild: true })),
    K1(EK("Hör zu: Wie viele sind es jetzt? Kreise ein.", ["Tom hat 4 Murmeln. Er bekommt 3 dazu. | 6 | *7 | 8", "Auf dem Baum sitzen 6 Vögel. 2 fliegen weg. | *4 | 3 | 8", "Lea hat 5 Äpfel und 5 Birnen. | 9 | *10 | 5", "Im Bus sind 8 Kinder. 3 steigen aus. | 4 | *5 | 11", "Oma backt 3 Kuchen und dann noch 3. | 5 | *6 | 7"], { ohneBild: true })),
    K1(EK("Hör zu: Plus oder Minus? Kreise ein.", ["Es kommen Kinder dazu. | *+ | −", "Ein Ballon platzt. | + | *−", "Opa schenkt mir 2 Bonbons. | *+ | −", "Ich esse einen Keks. | + | *−", "Die Katze bekommt 3 Junge. | *+ | −", "2 Vögel fliegen weg. | + | *−"], { ohneBild: true })),
    K2(LU("Lies. Schreibe die Rechnung und die Antwort.", ["Lea hat 12 Sticker. Sie bekommt 7 dazu. Wie viele hat sie jetzt?\nRechnung: ___   Antwort: ___", "Im Bus sitzen 20 Kinder. 6 steigen aus. Wie viele sind noch im Bus?\nRechnung: ___   Antwort: ___", "Ben hat 15 €. Ein Ball kostet 9 €. Wie viel Geld bleibt übrig?\nRechnung: ___   Antwort: ___", "In einer Kiste liegen 3 Reihen mit je 5 Äpfeln. Wie viele Äpfel sind es?\nRechnung: ___   Antwort: ___"],
      ["12 + 7 = 19 – Lea hat 19 Sticker.", "20 − 6 = 14 – 14 Kinder sind noch im Bus.", "15 − 9 = 6 – Es bleiben 6 €.", "5 + 5 + 5 = 15 (3 · 5) – Es sind 15 Äpfel."])),
    K2(EK("Welche Rechnung passt? Kreise sie ein.", ["Mia hat 8 Murmeln und findet 5. | *8 + 5 | 8 − 5 | 5 − 3", "Von 17 Luftballons platzen 4. | 17 + 4 | *17 − 4 | 4 + 4", "3 Kinder haben je 4 Stifte. | 3 + 4 | *4 + 4 + 4 | 4 − 3", "Tom ist 9. Sein Bruder ist 6 Jahre älter. | 9 − 6 | *9 + 6 | 6 + 6"], { ohneBild: true })),
    K2(LU("Plus oder Minus? Schreibe das Rechenzeichen ins Kästchen.", ["Lisa hat 9 Bonbons und isst 4. → 9 ☐ 4", "Zu 10 Kindern kommen 6 dazu. → 10 ☐ 6", "Tom hat 14 Murmeln und verliert 3. → 14 ☐ 3", "Papa hat 7 Äpfel und kauft 5 dazu. → 7 ☐ 5", "Von 11 Vögeln fliegen 2 weg. → 11 ☐ 2"], ["−", "+", "−", "+", "−"]))
  ]},
  ab34: { titel: "Sachaufgaben", aufgaben: [
    LU("Frage – Rechnung – Antwort.", ["Die 3a sammelt 245 Kastanien, die 3b sammelt 178. Wie viele sind es zusammen?\nRechnung: ___   Antwort: ___", "Ein Buch hat 120 Seiten. Paula hat 85 Seiten gelesen. Wie viele fehlen noch?\nRechnung: ___   Antwort: ___", "Eine Kinokarte kostet 7 €. Wie viel kosten 6 Karten?\nRechnung: ___   Antwort: ___", "48 Kinder fahren Boot. In ein Boot passen 6 Kinder. Wie viele Boote brauchen sie?\nRechnung: ___   Antwort: ___"],
      ["245 + 178 = 423 – zusammen 423 Kastanien", "120 − 85 = 35 – es fehlen 35 Seiten", "6 · 7 = 42 – 6 Karten kosten 42 €", "48 : 6 = 8 – sie brauchen 8 Boote"]),
    TB("Max kauft 3 Hefte für je 2 €. Er ist 9 Jahre alt und wohnt in Halle. Wie viel muss er bezahlen? Welche Angabe brauchst du zum Rechnen? Kreuze an.", ["Angabe", "brauche ich", "brauche ich nicht"], [["3 Hefte", "", ""], ["je 2 €", "", ""], ["9 Jahre alt", "", ""], ["wohnt in Halle", "", ""]],
      ["brauche ich", "brauche ich", "brauche ich nicht", "brauche ich nicht – Rechnung: 3 · 2 € = 6 €"], { kreuz: [1, 2] }),
    LU("Finde eine passende Frage und rechne.", ["Oma hat 50 €. Sie kauft Blumen für 18 €.\nFrage: ___\nRechnung: ___", "Im Zug sind 230 Fahrgäste. In Halle steigen 90 aus.\nFrage: ___\nRechnung: ___"],
      ["Wie viel Geld hat Oma noch? 50 − 18 = 32 €", "Wie viele Fahrgäste sind noch im Zug? 230 − 90 = 140"]),
    SC("⭐⭐ Erfinde eine eigene Rechengeschichte zu 8 · 5. Schreibe die Antwort dazu.", 3)
  ]}
};

B["l-formen"] = {
  ab12: { titel: "Formen-Detektive", aufgaben: [
    K1(EK("Finde die gleiche Form. Kreise sie ein.", ["▲ | ● | *▲ | ■", "● | ■ | ▬ | *●", "■ | *■ | ▲ | ●", "▬ | ▲ | *▬ | ●", "▲ | ■ | ● | *▲", "● | *● | ▲ | ▬"])),
    K1(EK("Wie viele Ecken hat die Form? Kreise die Zahl ein.", ["▲ | 0 | *3 | 4", "■ | 3 | *4 | 0", "● | *0 | 3 | 4", "▬ | 3 | *4 | 5", "⬠ | 4 | *5 | 6", "⬡ | 5 | *6 | 4"])),
    K1(EK("Welches Ding hat diese Form? Kreise es ein.", ["● | [bild:buch] | *[bild:fussball] | [bild:zelt]", "▲ | [bild:mond] | *[bild:zelt] | [bild:tuer]", "■ | [bild:ei] | *[bild:geschenk] | [bild:mond]", "▬ | *[bild:tuer] | [bild:fussball] | [bild:zelt]", "● | *[bild:sonne] | [bild:buch] | [bild:geschenk]"],
      { loesung: ["Kreis: Fußball", "Dreieck: Zelt", "Viereck: Geschenk", "Rechteck: Tür", "Kreis: Sonne"] })),
    K2(TB("Zähle Ecken und Seiten.", ["Form", "Ecken", "Seiten"], zeilen(["▲", "■", "▬", "⬠", "⬡", "●"], 2), ["3 · 3", "4 · 4", "4 · 4", "5 · 5", "6 · 6", "0 · keine geraden Seiten"])),
    K2(EK("Wie heißt die Form? Kreise ein.", ["▲ | Kreis | *Dreieck | Quadrat", "■ | *Quadrat | Dreieck | Kreis", "▬ | Quadrat | *Rechteck | Kreis", "● | *Kreis | Rechteck | Dreieck", "⬠ | Sechseck | *Fünfeck | Viereck", "⬡ | *Sechseck | Fünfeck | Dreieck"], { ohneBild: true })),
    K2(LU("Suche im Klassenzimmer und schreibe auf.", ["Etwas Rundes: ___", "Etwas Rechteckiges: ___", "Etwas Dreieckiges: ___", "Etwas Quadratisches: ___"],
      ["z. B. Uhr, Teller", "z. B. Tafel, Heft, Tür", "z. B. Geodreieck", "z. B. Fliese, Würfel-Seite"]))
  ]},
  ab34: { titel: "Flächen und Körper", aufgaben: [
    EK("Fläche oder Körper? Kreise ein.", ["Würfel | Fläche | *Körper", "Quadrat | *Fläche | Körper", "Kugel | Fläche | *Körper", "Kreis | *Fläche | Körper", "Quader | Fläche | *Körper", "Dreieck | *Fläche | Körper", "Zylinder | Fläche | *Körper"], { ohneBild: true }),
    TB("Zähle Ecken, Kanten und Flächen.", ["Körper", "Ecken", "Kanten", "Flächen"], zeilen(["Würfel", "Quader", "Pyramide (mit quadratischem Boden)", "Kugel", "Zylinder"], 3),
      ["8 · 12 · 6", "8 · 12 · 6", "5 · 8 · 5", "0 · 0 · 1 (gewölbt)", "0 · 2 · 3"]),
    EK("Hat die Figur eine Spiegelachse? Kreise ein.", ["♥ | *ja | nein", "★ | *ja | nein", "F | ja | *nein", "A | *ja | nein", "R | ja | *nein", "H | *ja | nein", "S | ja | *nein"], { ohneBild: true }),
    SC("⭐⭐ Welche Großbuchstaben haben eine Spiegelachse? Schreibe fünf auf.", 2, "z. B. A, H, M, O, T, U, V, W, X, Y, B, C, D, E")
  ]}
};

B["l-uhr"] = {
  ab12: { titel: "Uhr und Tag", aufgaben: [
    K1(EK("Wann machst du das? ☀️ = morgens · 🕛 = mittags · 🌙 = abends. Kreise ein.", ["[bild:croissant] Frühstück | *☀️ | 🕛 | 🌙", "[bild:bett] schlafen gehen | ☀️ | 🕛 | *🌙", "[bild:nudeln] Mittagessen | ☀️ | *🕛 | 🌙", "[bild:rucksack] zur Schule gehen | *☀️ | 🕛 | 🌙", "[bild:mond] Sterne sehen | ☀️ | 🕛 | *🌙"])),
    K1(EK("Hör zu: Was dauert länger? Kreise ein.", [" | *ein Schultag | Zähne putzen", " | Hände waschen | *eine Nacht schlafen", " | *ein Kinofilm | ein Glas Wasser trinken", " | einmal klatschen | *Mittagessen", " | *ein Ausflug | Schuhe anziehen"], { ohneBild: true })),
    K1(EK("Was kommt zuerst? Kreise ein.", [" | *aufstehen | frühstücken", " | schlafen | *Schlafanzug anziehen", " | *Schuhe anziehen | losgehen", " | essen | *kochen", " | *Hände waschen | essen"], { ohneBild: true })),
    K2(EK("Wie spät ist es? Kreise ein.", ["🕒 | *3 Uhr | 9 Uhr | 12 Uhr", "🕗 | 7 Uhr | *8 Uhr | 4 Uhr", "🕥 | 10 Uhr | *halb 11 | halb 10", "🕠 | *halb 6 | halb 5 | 6 Uhr", "🕛 | *12 Uhr | 6 Uhr | 11 Uhr", "🕤 | halb 9 | *halb 10 | 9 Uhr"], { ohneBild: true })),
    K2(LU("Wie spät ist es eine Stunde später?", ["3 Uhr → ___", "halb 7 → ___", "11 Uhr → ___", "halb 2 → ___", "12 Uhr → ___", "halb 9 → ___"],
      ["4 Uhr", "halb 8", "12 Uhr", "halb 3", "1 Uhr", "halb 10"])),
    K2(LU("Wie spät ist es eine halbe Stunde später?", ["2 Uhr → ___", "halb 5 → ___", "7 Uhr → ___", "halb 12 → ___"], ["halb 3", "5 Uhr", "halb 8", "12 Uhr"]))
  ]},
  ab34: { titel: "Wie spät ist es?", aufgaben: [
    LU("Schreibe die Uhrzeit in Worten.", ["7:15 → ___", "9:45 → ___", "13:30 → ___", "18:20 → ___", "20:50 → ___", "6:05 → ___"],
      ["Viertel nach 7", "Viertel vor 10", "halb 2 (nachmittags)", "20 nach 6 (abends)", "10 vor 9 (abends)", "5 nach 6"]),
    LU("Wie lange dauert es?", ["von 8:00 bis 9:30 → ___", "von 10:15 bis 11:00 → ___", "von 13:40 bis 14:10 → ___", "von 17:50 bis 19:05 → ___", "Der Film beginnt um 15:20 und dauert 95 Minuten. Wann ist er zu Ende? ___"],
      ["1 h 30 min", "45 min", "30 min", "1 h 15 min", "um 16:55"]),
    LU("Rechne um.", ["1 Stunde = ___ Minuten", "eine halbe Stunde = ___ Minuten", "eine Viertelstunde = ___ Minuten", "2 Stunden = ___ Minuten", "90 Minuten = ___ Stunde ___ Minuten", "1 Minute = ___ Sekunden"],
      ["60", "30", "15", "120", "1 h 30 min", "60"]),
    LU("⭐⭐ Der Schulweg dauert 25 Minuten. Die Schule beginnt um 7:50. Wann musst du spätestens losgehen?", ["___"], ["um 7:25"])
  ]}
};

B["l-geld"] = {
  ab12: { titel: "Einkaufen", aufgaben: [
    K1(EK("Wie viel Geld ist das? Kreise ein.", ["1 € + 1 € + 1 € | 2 € | *3 € | 4 €", "2 € + 2 € | *4 € | 3 € | 5 €", "5 € + 1 € | 5 € | *6 € | 7 €", "2 € + 1 € + 1 € | *4 € | 3 € | 5 €", "5 € + 2 € + 2 € | 8 € | *9 € | 10 €", "5 € + 5 € | 5 € | 9 € | *10 €"], { ohneBild: true })),
    K1(EK("Reicht das Geld? Kreise ein.", ["[bild:fussball] Du hast 5 €. Der Ball kostet 4 €. | *👍 | 👎", "[bild:buch] Du hast 3 €. Das Buch kostet 6 €. | 👍 | *👎", "[bild:teddy] Du hast 10 €. Der Teddy kostet 8 €. | *👍 | 👎", "[bild:eis] Du hast 2 €. Das Eis kostet 2 €. | *👍 | 👎", "[bild:auto] Du hast 4 €. Das Auto kostet 7 €. | 👍 | *👎"])),
    K1(EK("Was ist teurer? Kreise es ein.", [" | *[bild:fahrrad] | [bild:lolli]", " | [bild:bonbon] | *[bild:fernseher]", " | *[bild:laptop] | [bild:apfel]", " | [bild:stift] | *[bild:auto]", " | *[bild:schiff] | [bild:keks]"],
      { loesung: ["Fahrrad", "Fernseher", "Laptop", "Auto", "Schiff"] })),
    K2(LU("Wie viel Geld ist das?", ["10 € + 5 € + 2 € = ___", "5 € + 5 € + 1 € = ___", "20 € + 10 € + 5 € = ___", "50 ct + 20 ct + 10 ct = ___", "10 € + 2 € + 2 € + 1 € = ___", "20 € + 20 € + 5 € = ___"],
      ["17 €", "11 €", "35 €", "80 ct", "15 €", "45 €"])),
    K2(TB("Lege mit möglichst wenig Münzen und Scheinen.", ["Betrag", "so lege ich es"], zeilen(["8 €", "13 €", "17 €", "25 €", "40 €", "9 €"], 1),
      ["5 € + 2 € + 1 €", "10 € + 2 € + 1 €", "10 € + 5 € + 2 €", "20 € + 5 €", "20 € + 20 €", "5 € + 2 € + 2 €"])),
    K2(LU("Wie viel Geld bekommst du zurück?", ["Du zahlst mit 10 €. Das Buch kostet 7 €. → ___", "Du zahlst mit 20 €. Das Spiel kostet 14 €. → ___", "Du zahlst mit 10 €. Das Eis kostet 3 €. → ___", "Du zahlst mit 20 €. Der Ball kostet 12 €. → ___", "Du zahlst mit 5 €. Der Saft kostet 2 €. → ___"],
      ["3 €", "6 €", "7 €", "8 €", "3 €"]))
  ]},
  ab34: { titel: "Euro und Cent", aufgaben: [
    LU("Rechne um.", ["345 ct = ___ € ___ ct", "1 € 20 ct = ___ ct", "2,05 € = ___ ct", "780 ct = ___ €", "0,99 € = ___ ct", "10,50 € = ___ ct"],
      ["3 € 45 ct", "120 ct", "205 ct", "7,80 €", "99 ct", "1050 ct"]),
    LU("Einkaufen: Was kostet es zusammen?", ["Brot 2,40 € und Milch 1,15 € → ___", "Heft 0,85 € und Stift 1,30 € → ___", "3 Brötchen zu je 0,45 € → ___", "Saft 1,99 € und Kekse 2,49 € → ___"],
      ["3,55 €", "2,15 €", "1,35 €", "4,48 €"]),
    LU("Du zahlst mit 10 €. Wie viel bekommst du zurück?", ["Einkauf 6,50 € → ___", "Einkauf 3,75 € → ___", "Einkauf 8,20 € → ___", "Einkauf 9,99 € → ___", "Einkauf 4,05 € → ___"],
      ["3,50 €", "6,25 €", "1,80 €", "0,01 €", "5,95 €"]),
    SC("⭐⭐ Du hast 20 €. Plane einen Einkauf mit drei Dingen, bei dem du genau 20 € ausgibst.", 2)
  ]}
};

B["l-muster"] = {
  ab12: { titel: "Muster", aufgaben: [
    K1(EK("Was kommt als Nächstes? Kreise ein.", ["🍎🍐🍎🍐🍎 | *🍐 | 🍎 | 🍌", "🔺🔺⚪🔺🔺 | 🔺 | *⚪ | 🟦", "🐶🐱🐭🐶🐱 | 🐶 | 🐱 | *🐭", "🟦🟨🟨🟦🟨 | 🟦 | *🟨 | 🟥", "🌸🌸🌼🌸🌸 | 🌸 | *🌼 | 🌻", "⬆️⬇️⬆️⬇️⬆️ | ⬆️ | *⬇️ | ➡️"])),
    K1(EK("Welche Zahl kommt als Nächstes? Kreise ein.", ["1, 2, 3, 4, ? | *5 | 6 | 3", "2, 4, 6, ? | 7 | *8 | 10", "10, 9, 8, ? | *7 | 6 | 9", "1, 3, 5, ? | 6 | *7 | 8", "5, 5, 6, 6, ? | *7 | 6 | 8", "0, 2, 4, ? | 5 | *6 | 8"], { ohneBild: true })),
    K1(EK("Ein Teil passt nicht ins Muster. Kreise es ein.", [" | 🍎 | 🍐 | 🍎 | 🍐 | *🍐 | 🍐", " | ⭐ | ⭐ | 🌙 | ⭐ | ⭐ | *⭐", " | 🐶 | 🐱 | 🐶 | 🐱 | *🐭 | 🐱", " | 🟦 | 🟨 | 🟦 | *🟦 | 🟦 | 🟨"])),
    K2(LU("Setze die Zahlenfolge fort.", ["2, 4, 6, 8, ___, ___, ___", "5, 10, 15, ___, ___, ___", "30, 28, 26, ___, ___, ___", "1, 4, 7, 10, ___, ___", "50, 45, 40, ___, ___", "3, 6, 9, ___, ___"],
      ["10, 12, 14", "20, 25, 30", "24, 22, 20", "13, 16", "35, 30", "12, 15"])),
    K2(LU("Wie heißt die Regel?", ["10, 20, 30, 40 → Regel: ___", "20, 18, 16, 14 → Regel: ___", "1, 6, 11, 16 → Regel: ___", "40, 37, 34, 31 → Regel: ___"], ["+10", "−2", "+5", "−3"])),
    K2(EK("Welche Zahl passt nicht? Kreise sie ein.", [" | 2 | 4 | 6 | *7 | 8", " | 10 | 20 | *25 | 30 | 40", " | 5 | 10 | 15 | 20 | *24", " | 12 | 10 | 8 | *7 | 4", " | 3 | 6 | *8 | 12 | 15"], { ohneBild: true }))
  ]},
  ab34: { titel: "Zahlenfolgen", aufgaben: [
    LU("Setze die Zahlenfolge fort.", ["125, 150, 175, ___, ___", "1, 2, 4, 8, ___, ___", "1000, 900, 800, ___, ___", "3, 5, 9, 15, ___", "7, 14, 21, ___, ___", "1, 4, 9, 16, ___"],
      ["200, 225", "16, 32", "700, 600", "23 (+2, +4, +6, +8)", "28, 35", "25 (1·1, 2·2, 3·3 …)"]),
    LU("Wie heißt die Regel?", ["100, 95, 90, 85 → ___", "2, 6, 18, 54 → ___", "5, 7, 10, 14, 19 → ___", "64, 32, 16, 8 → ___"], ["−5", "·3", "+2, +3, +4, +5", ":2"]),
    EK("Welche Zahl passt nicht? Kreise sie ein.", [" | 50 | 100 | 150 | *210 | 250", " | 4 | 8 | 16 | *24 | 64", " | 99 | 88 | 77 | *65 | 55", " | 1 | 3 | 6 | 10 | *14 | 21"], { ohneBild: true, loesung: ["210 (richtig: 200)", "24 (richtig: 32)", "65 (richtig: 66)", "14 (richtig: 15)"] }),
    SC("⭐⭐ Erfinde eine eigene Zahlenfolge mit einer Regel. Dein Nachbar findet die Regel.", 2)
  ]}
};

/* ============================== LERNEN LERNEN ============================== */
const J = t => t + " | *👍 | 👎", NN = t => t + " | 👍 | *👎";          // 👍 richtig / 👎 richtig
const GR = t => t + " | *🟢 | 🔴", RO = t => t + " | 🟢 | *🔴";
const IND = { loesung: ["individuell – jedes Kind entscheidet selbst; kurz austauschen"] };

B["l-konzentration"] = {
  ab12: { titel: "Genau hinschauen", aufgaben: [
    K1(EK("Schau genau: Welches Bild ist gleich? Kreise es ein.", ["[bild:katze] | [bild:tiger] | *[bild:katze] | [bild:loewe]", "[bild:apfel] | [bild:gapfel] | [bild:kirsche] | *[bild:apfel]", "[bild:auto] | *[bild:auto] | [bild:taxi] | [bild:polizei]", "[bild:hund] | [bild:fuchs] | [bild:wolf] | *[bild:hund]", "[bild:ente] | *[bild:ente] | [bild:huhn] | [bild:schwan]", "[bild:stern] | [bild:sonne] | *[bild:stern] | [bild:blitz]"],
      { loesung: ["Katze", "roter Apfel", "Auto", "Hund", "Ente", "Stern"] })),
    K1(EK("Wie oft siehst du die Katze 🐱? Zähle und kreise die Zahl ein.", ["🐱🐶🐱🐭🐱 | 2 | *3 | 4", "🐶🐶🐱🐶🐶🐱 | *2 | 3 | 4", "🐱🐱🐭🐱🐱🐶 | 3 | *4 | 5", "🐭🐶🐱🐭🐶 | *1 | 2 | 3", "🐱🐶🐱🐱🐭🐱🐱 | 4 | *5 | 6"])),
    K1(EK("Wie oft kommt die **3** vor? Zähle und kreise ein.", ["3 5 3 8 3 | 2 | *3 | 4", "8 3 6 3 | *2 | 3 | 1", "3 3 1 3 7 3 | 3 | *4 | 5", "5 8 3 6 | *1 | 2 | 3", "3 2 3 3 9 | 2 | *3 | 4"], { ohneBild: true })),
    K2(EK("Ein Wort ist anders. Kreise es ein.", [" | Hund | Hund | *Hand | Hund", " | Tisch | *Fisch | Tisch | Tisch", " | Baum | Baum | Baum | *Raum", " | Kerze | Kerze | *Kreuze | Kerze", " | Ball | *Bell | Ball | Ball", " | Nest | Nest | *Rest | Nest"], { ohneBild: true })),
    K2(EK("Wie oft steht das **b**? Achtung: d und p sind Fallen!", ["b d b p b | 2 | *3 | 4", "d b d d b | *2 | 3 | 1", "p b q b b b | 3 | *4 | 5", "b b d b p | 2 | *3 | 4", "d d p q b | *1 | 2 | 3"], { ohneBild: true })),
    K2(LU("Rechne genau. Kreise danach jedes gerade Ergebnis ein.", ["4 + 4 = ___", "7 + 2 = ___", "10 − 4 = ___", "3 + 8 = ___", "15 − 5 = ___", "9 + 4 = ___"],
      ["8 (gerade)", "9", "6 (gerade)", "11", "10 (gerade)", "13"]))
  ]},
  ab34: { titel: "Konzentrations-Training", aufgaben: [
    EK("Zähle jedes **b**. Achtung: d, p und q sind Fallen!", ["b d p b q b d b | 3 | *4 | 5", "d b b p d q b | *3 | 2 | 4", "q p b d b b b d | 3 | *4 | 5", "p q d b p q | *1 | 2 | 0", "b d b b q b p b | 4 | *5 | 6"], { ohneBild: true }),
    LU("Rechne alle Aufgaben. Kreise dann jedes gerade Ergebnis ein.", ["23 + 15 = ___", "48 − 12 = ___", "7 · 6 = ___", "56 + 19 = ___", "90 − 45 = ___", "8 · 4 = ___", "64 : 8 = ___", "35 + 27 = ___"],
      ["38 (gerade)", "36 (gerade)", "42 (gerade)", "75", "45", "32 (gerade)", "8 (gerade)", "62 (gerade)"]),
    EK("Was hilft beim Konzentrieren? Kreise ein.", [NN("Handy auf dem Tisch"), J("Tisch aufräumen"), J("Wasser trinken"), NN("Musik mit Gesang nebenbei"), J("eine Aufgabe nach der anderen"), J("kurze Bewegungspause")], { ohneBild: true }),
    SC("⭐⭐ Mein Konzentrations-Plan: Was mache ich, wenn ich merke, dass meine Gedanken wegwandern?", 2)
  ]}
};

B["l-arbeitsplatz"] = {
  ab12: { titel: "Startklar!", aufgaben: [
    K1(EK("Was brauchst du dafür? Kreise es ein.", ["✏️ schreiben | *[bild:stift] | [bild:fussball] | [bild:teddy]", "🎨 malen | [bild:handy] | *[bild:wachsmal] | [bild:keks]", "✂️ schneiden | *[bild:schere] | [bild:loeffel] | [bild:ballon]", "📏 Linie ziehen | [bild:besen] | [bild:pinsel] | *[bild:lineal]", "📖 lesen | *[bild:buch] | [bild:kamera] | [bild:jojo]"],
      { loesung: ["Stift", "Wachsmalstift", "Schere", "Lineal", "Buch"] })),
    K1(EK("Gehört das auf deinen Arbeitsplatz? Kreise ein.", [J("[bild:stift] Stifte"), NN("[bild:handy] Handy"), J("[bild:heft] Heft"), NN("[bild:jojo] Spielzeug"), NN("[bild:lolli] Süßes"), J("[bild:lineal] Lineal")])),
    K1(EK("Was machst du zuerst? Kreise ein.", [" | *Tisch frei machen | Aufgabe anfangen", " | losschreiben | *Material holen", " | *Aufgabe anhören | Blatt abgeben", " | schreiben | *Stift spitzen", " | *Namen schreiben | Blatt abgeben"], { ohneBild: true })),
    K2(TB("Mein Mäppchen-Check: Kreuze an.", ["Ding", "habe ich", "fehlt"], zeilen(["Bleistift", "Buntstifte", "Radiergummi", "Spitzer", "Lineal", "Kleber", "Schere"], 2), IND.loesung, { ohneBild: true, kreuz: [1, 2] })),
    K2(TB("Bringe die Schritte in die richtige Reihenfolge. Schreibe 1, 2, 3, 4.", ["Schritt", "Nr."], [["Aufgabe genau lesen", ""], ["Tisch frei machen", ""], ["Anfangen", ""], ["Material bereitlegen", ""]], ["3", "1", "4", "2"])),
    K2(EK("Gehört das auf deinen Arbeitsplatz? Kreise ein.", [J("das richtige Heft"), NN("ein Kuscheltier"), J("ein gespitzter Bleistift"), NN("eine Brotdose mit Krümeln"), J("das Arbeitsblatt"), NN("ein Comic")], { ohneBild: true }))
  ]},
  ab34: { titel: "Startklar!", aufgaben: [
    TB("Mein Mäppchen-Check: Kreuze an.", ["Ding", "habe ich", "fehlt / kaputt"], zeilen(["Füller + Patronen", "Bleistift", "Radiergummi", "Buntstifte", "Lineal", "Geodreieck", "Kleber", "Schere"], 2), IND.loesung, { kreuz: [1, 2] }),
    TB("Bringe die Schritte in die richtige Reihenfolge (1–5).", ["Schritt", "Nr."], [["Aufgabe lesen und Tu-Wörter finden", ""], ["Tisch frei machen", ""], ["Material bereitlegen", ""], ["Anfangen", ""], ["Kontrollieren", ""]], ["3", "1", "2", "4", "5"]),
    EK("Was hilft dir, schnell zu starten? Kreise ein.", [J("Mäppchen am Abend packen"), NN("erst mal mit dem Nachbarn quatschen"), J("Aufgabe zuerst ganz lesen"), NN("alles auf dem Tisch liegen lassen"), J("Material vorher bereitlegen"), NN("auf die Lehrerin warten")], { ohneBild: true }),
    SC("⭐⭐ Was nehme ich mir vor, damit ich schneller starten kann?", 2)
  ]}
};

B["l-merk-tricks"] = {
  ab12: { titel: "Merk-Tricks", aufgaben: [
    K1(ZU("Merk-Paare: Was gehört zusammen? Verbinde.", ["[bild:biene]", "[bild:kuh]", "[bild:affe]", "[bild:huhn]", "[bild:hase]"], ["[bild:ei]", "[bild:karotte]", "[bild:honig]", "[bild:banane]", "[bild:milch]"],
      ["Biene – Honig", "Kuh – Milch", "Affe – Banane", "Huhn – Ei", "Hase – Möhre"])),
    K1(EK("Hör die Einkaufs-Geschichte: „Ole kauft Brot, Milch, Bananen und Käse.“ Was kauft Ole? Kreise ein.", [" | *[bild:brot] | [bild:pizza] | [bild:fisch]", " | [bild:orange] | *[bild:milch] | [bild:eis]", " | [bild:apfel] | [bild:birne] | *[bild:banane]", " | *[bild:kaese] | [bild:keks] | [bild:kuchen]"],
      { loesung: ["Brot", "Milch", "Bananen", "Käse"] })),
    K1(EK("Was gehört zusammen? Kreise es ein.", ["[bild:schluessel] | [bild:apfel] | *[bild:tuer] | [bild:mond]", "[bild:stift] | *[bild:heft] | [bild:fisch] | [bild:zelt]", "[bild:regen] | [bild:sonne] | [bild:ei] | *[bild:schirm]", "[bild:pinsel] | *[bild:palette] | [bild:hund] | [bild:bus]", "[bild:schneemann] | [bild:palme] | *[bild:schneeflocke] | [bild:kirsche]"],
      { loesung: ["Schlüssel – Tür", "Stift – Heft", "Regen – Schirm", "Pinsel – Farbe", "Schneemann – Schnee"] })),
    K2(ZU("Merk-Paare: Was gehört zusammen? Verbinde.", ["Biene", "Kuh", "Affe", "Huhn", "Hase", "Bär"], ["[bild:ei]", "[bild:karotte]", "[bild:honig]", "[bild:banane]", "[bild:milch]", "[bild:fisch]"],
      ["Biene – Honig", "Kuh – Milch", "Affe – Banane", "Huhn – Ei", "Hase – Möhre", "Bär – Fisch"])),
    K2(EK("Welcher Merk-Trick passt? Kreise ein.", ["Ein Gedicht für das Fest | *oft wiederholen | einmal lesen", "Eine Einkaufsliste | *Geschichte ausdenken | gar nichts tun", "Ein schweres Wort | *Lernkärtchen | weglassen", "Drei Aufträge | *in Gedanken nachsprechen | weghören", "Eine Telefonnummer | *in kleinen Gruppen sprechen | schnell lesen"], { ohneBild: true })),
    K2(LU("Merke dir: Ball – Hund – Mond – Torte. Erfinde eine kleine Geschichte dazu. Klappe das Blatt um und schreibe die Wörter in der richtigen Reihenfolge auf.", ["Meine Geschichte: ___", "Die Wörter: ___"], ["individuell", "Ball, Hund, Mond, Torte"]))
  ]},
  ab34: { titel: "Merk-Tricks", aufgaben: [
    LU("Merke dir die Wörter mit einer Geschichte: Fahrrad – Krokodil – Regenschirm – Torte – Telefon – Berg. Schreibe deine Geschichte in Stichworten. Klappe dann um und schreibe die Wörter auswendig auf.", ["Geschichte: ___", "Die Wörter: ___"], ["individuell", "Fahrrad, Krokodil, Regenschirm, Torte, Telefon, Berg"], { nummern: false }),
    LU("Eselsbrücken: Ergänze.", ["Wer „nämlich“ mit h schreibt, ist ___.", "Nie Ohne Seife Waschen: N, O, S, W sind die ___.", "Ihr ___ (seid/seit) leise. – Denk an: „seit“ hat mit Zeit zu tun.", "Mein Vater erklärt mir jeden Sonntag unseren Nachthimmel: Merkur, Venus, Erde, Mars, ___ …"],
      ["dämlich", "Himmelsrichtungen", "seid", "Jupiter"]),
    EK("Welcher Merk-Trick passt? Kreise ein.", ["Telefonnummer | *in Gruppen sprechen | einmal lesen", "Einmaleins-Reihe | *jeden Tag kurz üben | einmal lange üben", "Einkaufsliste | *Geschichte ausdenken | nur hoffen", "schwieriges Wort | *Lernkärtchen | weglassen", "Vokabeln | *laut sprechen und aufschreiben | nur ansehen"], { ohneBild: true }),
    SC("⭐⭐ Erfinde eine eigene Eselsbrücke für etwas, das du dir merken musst.", 2)
  ]}
};

B["l-fehler-helfer"] = {
  ab12: { titel: "Fehler-Detektive", aufgaben: [
    K1(EK("Stimmt die Rechnung? Kreise ein.", [J("2 + 2 = 4"), NN("3 + 1 = 5"), J("5 − 1 = 4"), NN("4 + 3 = 8"), J("6 − 2 = 4"), NN("1 + 1 = 3")], { ohneBild: true })),
    K1(EK("Passt das Wort zum Bild? Kreise ein.", [J("[bild:maus] Maus"), NN("[bild:hund] Mund"), J("[bild:rose] Rose"), NN("[bild:ei] Eis"), J("[bild:mond] Mond"), NN("[bild:lama] Lampe")], { ohneBild: true })),
    K1(EK("Ein Buchstabe ist anders. Kreise ihn ein.", [" | b | b | *d | b", " | p | *q | p | p", " | M | M | M | *W", " | *E | F | F | F", " | n | n | *u | n"], { ohneBild: true })),
    K2(EK("Stimmt die Rechnung? Kreise ein.", [J("8 + 5 = 13"), NN("14 − 6 = 9"), J("30 + 20 = 50"), NN("17 − 9 = 7"), J("6 + 7 = 13"), NN("40 − 15 = 35")], { ohneBild: true })),
    K2(LU("Finde den Fehler. Schreibe das Wort richtig.", ["Die Sone scheint. → ___", "Der hund bellt. → ___", "Ich ese einen Apfel. → ___", "Wir spilen im Garten. → ___", "Die Katse schläft. → ___", "Im Winter ist es kald. → ___"],
      ["Sonne", "Hund", "esse", "spielen", "Katze", "kalt"])),
    K2(EK("Was hilft beim Kontrollieren? Kreise ein.", [J("noch einmal langsam lesen"), J("Silben schwingen"), NN("schnell abgeben"), J("mit der Umkehraufgabe prüfen"), NN("nur das erste Wort ansehen")], { ohneBild: true }))
  ]},
  ab34: { titel: "Fehler sind Helfer", aufgaben: [
    LU("Finde den Fehler und verbessere.", ["345 + 120 = 455 → ___", "72 − 28 = 54 → ___", "6 · 7 = 48 → ___", "250 + 250 = 550 → ___", "81 : 9 = 8 → ___"], ["465", "44", "42", "500", "9"]),
    LU("In diesem Text sind 5 Fehler. Schreibe die Wörter richtig auf.", ["Am montag ging Lea mit ihrer Oma in den zoo. Sie sahen einen grosen Elefanten und file Affen. Am abent waren beide müde.", "1. ___   2. ___   3. ___", "4. ___   5. ___"],
      ["Montag, Zoo, großen, viele, Abend"], { nummern: false }),
    EK("Welcher Kontroll-Trick passt? Kreise ein.", ["Rechenaufgabe | *Umkehraufgabe | lauter lesen", "langes Wort | *Silben schwingen | Probe rechnen", "Großschreibung | *Begleiter-Probe | Umkehraufgabe", "d oder t am Ende? | *verlängern | Silben zählen", "Satzende | *Satzzeichen prüfen | Wörter zählen"], { ohneBild: true }),
    SC("⭐⭐ Ein Fehler, aus dem ich gelernt habe – und was ich jetzt anders mache:", 2)
  ]}
};

B["l-lern-quiz"] = {
  ab12: { titel: "Lern-Quiz", aufgaben: [
    K1(EK("Wie viele Silben? Kreise ein.", ["[bild:apfel] | 1 | *2 | 3", "[bild:pinguin] | 1 | 2 | *3", "[bild:hut] | *1 | 2 | 3", "[bild:tomate] | 1 | 2 | *3", "[bild:tasse] | 1 | *2 | 3", "[bild:baum] | *1 | 2 | 3"])),
    K1(EK("Rechne und kreise ein.", ["2 + 3 | 4 | *5 | 6", "6 − 1 | *5 | 4 | 7", "4 + 4 | 7 | *8 | 9", "9 − 3 | 5 | *6 | 7", "3 + 7 | *10 | 9 | 8", "8 − 4 | 3 | *4 | 5"])),
    K1(EK("Womit fängt das Wort an? Kreise ein.", ["[bild:mond] | *M | N | W", "[bild:sonne] | Z | *S | F", "[bild:ente] | A | *E | I", "[bild:lama] | *L | R | N", "[bild:igel] | E | *I | O", "[bild:affe] | *A | O | E"])),
    K2(LU("Deutsch: Schreibe den Begleiter dazu.", ["___ Hund", "___ Sonne", "___ Buch", "___ Baum", "___ Blume", "___ Auto"], ["der", "die", "das", "der", "die", "das"])),
    K2(LU("Mathe: Rechne.", ["7 + 8 = ___", "15 − 6 = ___", "4 · 5 = ___", "30 + 40 = ___", "2 · 9 = ___", "20 − 7 = ___"], ["15", "9", "20", "70", "18", "13"])),
    K2(EK("Wie viele Silben hat das Wort? Kreise ein.", ["Schokolade | 3 | *4 | 5", "Fenster | *2 | 3 | 1", "Kinderzimmer | 3 | *4 | 5", "Ball | *1 | 2 | 3", "Erdbeere | 2 | *3 | 4", "Hubschrauber | 2 | *3 | 4"], { ohneBild: true }))
  ]},
  ab34: { titel: "Lern-Quiz", aufgaben: [
    LU("Mathe.", ["345 + 230 = ___", "700 − 250 = ___", "8 · 7 = ___", "56 : 8 = ___", "Die Hälfte von 90: ___", "Das Doppelte von 125: ___"], ["575", "450", "56", "7", "45", "250"]),
    LU("Deutsch.", ["Grundform von „lief“: ___", "Mehrzahl von „Haus“: ___", "d oder t? Wal☐ → ___", "Satzzeichen: Wie heißt du ___", "Trenne: Zucker → ___", "Wortart von „schnell“: ___"], ["laufen", "Häuser", "Wald (Wälder)", "?", "Zu-cker", "Adjektiv"]),
    EK("Sachunterricht: Kreise die richtige Antwort ein.", ["Wie viele Beine hat eine Spinne? | 6 | *8 | 10", "Wie viele Tage hat eine Woche? | 5 | *7 | 10", "Wasser gefriert bei … | *0 °C | 10 °C | 100 °C", "Was brauchen Pflanzen zum Wachsen? | *Licht und Wasser | nur Erde | Dunkelheit", "Welcher Monat ist meist der kürzeste? | Juni | *Februar | Mai"], { ohneBild: true }),
    SC("⭐⭐ Erfinde eine Quiz-Frage mit Lösung für die nächste Stunde.", 2)
  ]}
};

B["l-lerntheke"] = {
  ab12: { titel: "Mini-Lerntheke", aufgaben: [
    K1(EK("Station 1 – Rechnen: Wie viele sind es zusammen?", ["🍎🍎 + 🍎🍎🍎 | 4 | *5 | 6", "⭐⭐⭐ + ⭐ | *4 | 3 | 5", "🐟🐟🐟🐟 + 🐟🐟 | 5 | *6 | 7", "🎈 + 🎈🎈🎈🎈🎈🎈 | 6 | *7 | 8", "🌸🌸🌸 + 🌸🌸🌸 | *6 | 5 | 9"])),
    K1(EK("Station 2 – Silben: Wie viele Silben? Kreise ein.", ["[bild:zebra] | 1 | *2 | 3", "[bild:fisch] | *1 | 2 | 3", "[bild:banane] | 1 | 2 | *3", "[bild:kerze] | 1 | *2 | 3", "[bild:schaf] | *1 | 2 | 3"])),
    K1(EK("Station 3 – Knobeln: Was kommt als Nächstes? Kreise ein.", ["🔴🟡🔴🟡🔴 | 🔴 | *🟡 | 🔵", "🐶🐶🐱🐶🐶 | *🐱 | 🐶 | 🐭", "⭐🌙🌙⭐🌙 | ⭐ | *🌙 | ☀️", "🍎🍎🍐🍐🍎 | 🍐 | *🍎 | 🍌"])),
    K2(LU("Station 1 – Rechnen.", ["9 + 6 = ___", "14 − 8 = ___", "40 + 30 = ___", "5 · 2 = ___", "18 − 9 = ___", "25 + 5 = ___"], ["15", "6", "70", "10", "9", "30"])),
    K2(TB("Station 2 – Silben: Schreibe das Wort mit Silbenstrichen.", ["Bild", "in Silben"], [["[bild:tomate]", ""], ["[bild:kamel]", ""], ["[bild:schlange]", ""], ["[bild:elefant]", ""], ["[bild:tiger]", ""]],
      ["To-ma-te", "Ka-mel", "Schlan-ge", "E-le-fant", "Ti-ger"])),
    K2(LU("Station 3 – Knobeln: Setze fort.", ["3, 6, 9, ___, ___", "20, 18, 16, ___, ___", "5, 10, 15, ___, ___", "1, 3, 5, ___, ___"], ["12, 15", "14, 12", "20, 25", "7, 9"]))
  ]},
  ab34: { titel: "Mini-Lerntheke", aufgaben: [
    LU("Station 1 – Rechnen.", ["67 + 25 = ___", "130 − 45 = ___", "9 · 6 = ___", "42 : 7 = ___", "450 + 380 = ___", "1000 − 275 = ___"], ["92", "85", "54", "6", "830", "725"]),
    TB("Station 2 – Wörter: Nomen, Verb oder Adjektiv? Kreuze an.", ["Wort", "Nomen", "Verb", "Adjektiv"], zeilen(["Garten", "springen", "leise", "Freund", "malen", "bunt"], 3),
      ["Nomen", "Verb", "Adjektiv", "Nomen", "Verb", "Adjektiv"], { kreuz: [1, 2, 3] }),
    LU("Station 3 – Knobeln: Setze fort und schreibe die Regel dazu.", ["4, 8, 12, 16, ___ → Regel: ___", "90, 81, 72, ___ → Regel: ___", "2, 4, 8, 16, ___ → Regel: ___", "100, 150, 200, ___ → Regel: ___"],
      ["20 (+4)", "63 (−9)", "32 (·2)", "250 (+50)"]),
    SC("⭐⭐ Welche Station war für dich am schwersten – und warum?", 2)
  ]}
};

B["l-auftraege-verstehen"] = {
  ab12: { titel: "Was soll ich tun?", aufgaben: [
    K1(EK("Hör den Auftrag und kreise das richtige Bild ein.", ["Kreise den Hund ein. | [bild:katze] | *[bild:hund] | [bild:maus]", "Kreise den Ball ein. | *[bild:fussball] | [bild:apfel] | [bild:mond]", "Kreise das Auto ein. | [bild:bus] | [bild:fahrrad] | *[bild:auto]", "Kreise den Stern ein. | [bild:sonne] | *[bild:stern] | [bild:wolke]", "Kreise die Ente ein. | *[bild:ente] | [bild:eule] | [bild:huhn]"],
      { loesung: ["Hund", "Ball", "Auto", "Stern", "Ente"] })),
    K1(EK("Was sollst du tun? Kreise das passende Zeichen ein.", ["Kreuze an. | *☒ | ◯ | ✂️", "Kreise ein. | ☒ | *◯ | ✂️", "Schneide aus. | ✏️ | *✂️ | ◯", "Male. | *🖍️ | ✂️ | ☒", "Schreibe. | ☒ | 🖍️ | *✏️"], { ohneBild: true })),
    K1(EK("Zähle die Sonnen ☀️. Kreise die Zahl ein.", ["☀️🌙☀️⭐☀️ | 2 | *3 | 4", "🌙☀️⭐⭐ | *1 | 2 | 3", "☀️☀️🌙☀️☀️ | 3 | *4 | 5", "⭐☀️🌙☀️ | 1 | *2 | 3"])),
    K2(EK("Was sollst du tun? Kreise das Tu-Wort ein.", ["Kreuze das richtige Bild an. | *Kreuze | richtige | Bild", "Male den Ball rot an. | Ball | *Male | rot", "Verbinde die Punkte. | die | *Verbinde | Punkte", "Lies den Satz laut vor. | Satz | laut | *Lies", "Schreibe die Wörter ab. | Wörter | *Schreibe | ab", "Kreise alle Nomen ein. | alle | Nomen | *Kreise"], { ohneBild: true })),
    K2(LU("Lies genau und tu, was da steht.", ["Schreibe die Zahl, die nach 19 kommt: ___", "Schreibe ein Tier mit 4 Buchstaben: ___", "Schreibe das Wort „Sonne“ und unterstreiche den ersten Buchstaben: ___", "Rechne 5 + 5 und schreibe das Ergebnis doppelt: ___"],
      ["20", "z. B. Hase, Igel, Kuh?, Bär? → Hase, Igel, Esel, Lama", "Sonne (S unterstrichen)", "10 10"])),
    K2(EK("Zähle die Sonnen ☀️ und kreise die Zahl ein.", ["☀️🌙☀️⭐☀️🌙☀️ | 3 | *4 | 5", "🌙☀️⭐☀️☀️ | 2 | *3 | 4", "☀️☀️☀️🌙☀️☀️ | 4 | *5 | 6", "⭐🌙⭐☀️ | *1 | 2 | 3"]))
  ]},
  ab34: { titel: "Aufträge verstehen", aufgaben: [
    LU("Lies jeden Auftrag ganz und erledige alle Schritte.", ["Rechne 34 + 28 = ___. Ist das Ergebnis größer als 50? Schreibe ja oder nein: ___", "Rechne 72 − 25 = ___. Kreise die Zahl ein, wenn sie ungerade ist.", "Unterstreiche alle Nomen: Der Hund holt den Ball aus dem Garten. Schreibe das längste Nomen auf: ___", "Schreibe drei Tiere auf und ordne sie nach dem ABC: ___"],
      ["62 – ja", "47 – ungerade, also einkreisen", "Hund, Ball, Garten – längstes: Garten", "z. B. Affe, Hund, Zebra"]),
    LU("Finde die Tu-Wörter im Auftrag und schreibe sie der Reihe nach auf.", ["„Lies den Text, unterstreiche die Namen und schreibe sie ab.“ → ___", "„Rechne die Aufgaben, kreise die geraden Ergebnisse ein und zähle sie.“ → ___", "„Schneide die Karten aus, sortiere sie und klebe sie ins Heft.“ → ___"],
      ["1. lies 2. unterstreiche 3. schreibe ab", "1. rechne 2. kreise ein 3. zähle", "1. schneide aus 2. sortiere 3. klebe"]),
    TB("Was musst du tun? Schreibe es in eigenen Worten.", ["Tu-Wort", "das mache ich"], zeilen(["unterstreiche", "markiere", "ergänze", "begründe", "vergleiche", "ordne"], 1),
      ["einen Strich darunter ziehen", "mit dem Textmarker anmalen", "fehlende Teile einsetzen", "sagen oder schreiben, warum", "Gemeinsamkeiten und Unterschiede suchen", "in eine Reihenfolge bringen"]),
    SC("⭐⭐ Schreibe selbst einen Auftrag mit drei Tu-Wörtern für deinen Nachbarn.", 2)
  ]}
};

B["l-hilfe-holen"] = {
  ab12: { titel: "Die Hilfe-Treppe", aufgaben: [
    K1(EK("Du weißt nicht weiter. Ist das eine gute Idee? Kreise ein.", [GR("noch einmal genau hinschauen"), RO("weinen und aufhören"), GR("den Nachbarn leise fragen"), RO("laut in die Klasse rufen"), GR("Hand heben und warten"), RO("vom Nachbarn abschreiben")], { ohneBild: true })),
    K1(EK("Hilfe-Treppe: Was machst du zuerst? Kreise ein.", [" | *noch mal schauen | Hand heben", " | Lehrerin rufen | *Hilfsmittel nehmen", " | *Nachbarn fragen | aufgeben", " | weglaufen | *Hand heben", " | *Aufgabe noch mal anhören | Blatt zerknüllen"], { ohneBild: true })),
    K1(ZU("Verbinde die Stufe mit dem Zeichen.", ["1. noch mal schauen", "2. Hilfsmittel nehmen", "3. Nachbarn leise fragen", "4. Hand heben"], ["✋", "👀", "🤫", "🧰"], ["1 👀", "2 🧰", "3 🤫", "4 ✋"])),
    K2(EK("Du weißt nicht weiter. Ist das eine gute Idee? Kreise ein.", [GR("die Aufgabe noch einmal lesen"), RO("das Blatt umdrehen"), GR("die Wörterliste benutzen"), RO("einfach irgendwas hinschreiben"), GR("den Nachbarn leise fragen"), GR("Hand heben und eine andere Aufgabe machen"), RO("mit dem Stuhl kippeln")], { ohneBild: true })),
    K2(TB("Bringe die Hilfe-Treppe in die richtige Reihenfolge. Schreibe 1, 2, 3, 4.", ["Stufe", "Nr."], [["Hand heben", ""], ["Nachbarn leise fragen", ""], ["Aufgabe noch einmal genau lesen", ""], ["Hilfsmittel nehmen", ""]], ["4", "3", "1", "2"])),
    K2(EK("Welches Hilfsmittel hilft? Kreise ein.", ["Wie schreibt man das Wort? | *Wörterliste | Lineal", "Ich soll eine Linie ziehen. | Kleber | *Lineal", "Ich verrechne mich bei 8 + 7. | *Rechenkette | Schere", "Was soll ich tun? | *Auftrag lesen | Heft zu"], { ohneBild: true }))
  ]},
  ab34: { titel: "Ich weiß nicht weiter – was nun?", aufgaben: [
    TB("Meine Hilfe-Treppe: Was mache ich auf jeder Stufe?", ["Stufe", "das mache ich"], zeilen(["1 – selbst", "2 – Hilfsmittel", "3 – Nachbar", "4 – Lehrkraft"], 1),
      ["noch einmal lesen, Beispiel ansehen", "Wörterbuch, Merkplakat, Einmaleins-Tabelle", "leise und genau fragen", "Hand heben, solange an einer anderen Aufgabe weiterarbeiten"]),
    LU("Mache aus der ungenauen Frage eine genaue Frage.", ["„Ich versteh das nicht.“ → ___", "„Was soll ich machen?“ → ___", "„Ist das richtig?“ → ___", "„Hilfe!“ → ___"],
      ["z. B. Was bedeutet „begründe“ in Aufgabe 2?", "z. B. Soll ich bei Aufgabe 3 in Sätzen antworten?", "z. B. Stimmt mein Ergebnis 48 bei Aufgabe 1?", "z. B. Ich komme bei Aufgabe 4 nicht weiter: Wie fange ich an?"]),
    EK("Welches Hilfsmittel hilft? Kreise ein.", ["Wie schreibt man „Fahrrad“? | *Wörterbuch | Taschenrechner", "Was ist 7 · 8? | *Einmaleins-Tabelle | Lineal", "Wo liegt Leipzig? | *Atlas | Wörterbuch", "Welche Wortart ist „laut“? | *Merkplakat | Kalender", "Was heißt „dog“? | *Englisch-Wörterbuch | Globus"], { ohneBild: true }),
    SC("⭐⭐ Wann ist es für dich schwer, um Hilfe zu bitten – und was kannst du dann tun?", 2)
  ]}
};

B["l-zuhoeren"] = {
  ab12: { titel: "Zuhören wie ein Profi", aufgaben: [
    K1(EK("Hör zu: „Lea hat einen roten Ball und einen Hund. Der Hund heißt Bello.“ Kreise ein.", ["Was hat Lea? | *[bild:fussball] | [bild:teddy] | [bild:fahrrad]", "Welches Tier hat Lea? | [bild:katze] | *[bild:hund] | [bild:hase]", "Welche Farbe hat der Ball? | *🔴 | 🔵 | 🟡", "Wie heißt der Hund? | Bodo | *Bello | Benno"], { loesung: ["einen Ball", "einen Hund", "rot", "Bello"] })),
    K1(EK("Was macht ein guter Zuhörer? Kreise ein.", [J("anschauen"), NN("dazwischenreden"), J("leise sein"), NN("mit dem Nachbarn quatschen"), J("nachfragen, wenn etwas unklar ist"), NN("mit dem Stift klappern")], { ohneBild: true })),
    K1(EK("Hör genau: Die Lehrkraft sagt ein Wort. Kreise das Wort ein, das du gehört hast.", [" | *Haus | Maus", " | Tanne | *Kanne", " | *Nase | Hase", " | Mund | *Mond", " | *Tor | Ohr"], { ohneBild: true, loesung: ["Die Lehrkraft sagt: Haus", "Kanne", "Nase", "Mond", "Tor"] })),
    K2(EK("Hör zu: „Morgen gehen wir in den Zoo. Wir treffen uns um 8 Uhr am Schultor. Bringt eine Trinkflasche und ein Pausenbrot mit.“ Kreise ein.", ["Wohin geht ihr? | Kino | *Zoo | Schwimmbad", "Wann trefft ihr euch? | *8 Uhr | 9 Uhr | 10 Uhr", "Wo trefft ihr euch? | Bahnhof | *Schultor | Turnhalle", "Was bringt ihr mit? | *Trinkflasche | Ball | Badehose", "Und was noch? | Kuscheltier | *Pausenbrot | Buch"], { ohneBild: true })),
    K2(EK("Was macht ein guter Zuhörer? Kreise ein.", [J("die sprechende Person anschauen"), NN("schon antworten, bevor die Frage fertig ist"), J("im Kopf mitsprechen"), NN("an etwas anderes denken"), J("nachfragen, wenn etwas unklar ist"), NN("mit dem Stuhl kippeln")], { ohneBild: true })),
    K2(LU("Hör zu: Die Lehrkraft sagt zwei Aufträge nur einmal. Erledige sie.", ["Auftrag 1: ___", "Auftrag 2: ___"], ["Die Lehrkraft sagt: „Schreibe die Zahl 12.“ → 12", "„Schreibe das Wort Sonne.“ → Sonne"]))
  ]},
  ab34: { titel: "Aktiv zuhören", aufgaben: [
    LU("Durchsage 1 (hör zu oder lies mit): „Achtung, Klasse 3! Der Schwimmunterricht am Donnerstag fällt aus. Stattdessen habt ihr Sport in der Turnhalle. Bringt Turnschuhe mit.“", ["Wann? ___", "Was fällt aus? ___", "Was ist stattdessen? ___", "Was musst du mitbringen? ___"],
      ["am Donnerstag", "Schwimmen", "Sport in der Turnhalle", "Turnschuhe"]),
    LU("Durchsage 2: „Liebe Kinder, der Ausflug ins Museum ist am Freitag. Der Bus fährt um 8:15 Uhr vom Parkplatz ab. Bringt bitte 3 € für den Eintritt mit.“", ["Wohin? ___", "Wann? ___", "Von wo fährt der Bus ab? ___", "Was musst du mitbringen? ___"],
      ["ins Museum", "Freitag, 8:15 Uhr", "vom Parkplatz", "3 €"]),
    EK("Was hilft beim Zuhören? Kreise ein.", [J("wichtige Wörter im Kopf wiederholen"), NN("nebenbei malen"), J("W-Fragen stellen: Wer? Wann? Wo?"), NN("dazwischenreden"), J("Stichworte aufschreiben"), NN("schon an die Pause denken")], { ohneBild: true }),
    SC("⭐⭐ Wann ist Zuhören für dich schwer? Was kannst du dann tun?", 2)
  ]}
};

B["l-pausen"] = {
  ab12: { titel: "Pause fürs Gehirn", aufgaben: [
    K1(EK("Was lädt deinen Kopf-Akku auf? Kreise ein.", [J("[bild:tropfen] Wasser trinken"), NN("[bild:handy] am Handy spielen"), J("[bild:apfel] Obst essen"), NN("[bild:fernseher] fernsehen"), J("[bild:wolke] frische Luft"), J("[bild:bett] gut schlafen")])),
    K1(EK("Ist dein Kopf müde? Kreise ein.", [J("Ich gähne."), J("Ich kann nicht still sitzen."), NN("Ich habe viel Kraft."), J("Ich höre gar nicht mehr zu."), NN("Ich lache über einen Witz.")], { ohneBild: true, loesung: ["müde", "müde", "nicht müde", "müde", "nicht müde"] })),
    K1(EK("Gute Pause für den Kopf? Kreise ein.", [GR("kurz recken und strecken"), RO("herumrennen und schreien"), GR("aus dem Fenster schauen"), GR("ein Glas Wasser trinken"), RO("Streit anfangen")], { ohneBild: true })),
    K2(TB("Gute Pause für den Kopf? Kreuze an.", ["Pause", "gut", "eher nicht"], zeilen(["sich recken und strecken", "Computerspiel spielen", "Wasser trinken", "Fenster öffnen", "Streit mit dem Bruder", "kurz die Augen schließen", "fernsehen"], 2),
      ["gut", "eher nicht", "gut", "gut", "eher nicht", "gut", "eher nicht"], { ohneBild: true, kreuz: [1, 2] })),
    K2(EK("Braucht dein Kopf eine Pause? Kreise ein.", [J("Ich lese den Satz zum dritten Mal."), J("Ich gähne die ganze Zeit."), NN("Ich habe gerade angefangen."), J("Ich zappele herum."), NN("Ich bin ausgeschlafen und munter.")], { ohneBild: true })),
    K2(LU("Ergänze.", ["Wenn mein Kopf müde ist, dann ___", "Eine gute Pause dauert ___ Minuten.", "In der Pause trinke ich ___"], ["individuell", "etwa 2 bis 5", "Wasser"]))
  ]},
  ab34: { titel: "Pause fürs Gehirn", aufgaben: [
    TB("Gute Pause für den Kopf? Kreuze an.", ["Pause", "gut", "eher nicht"], zeilen(["fünf Minuten Bewegung", "Handy-Videos schauen", "Wasser trinken", "Fenster auf, tief atmen", "Süßigkeiten naschen", "kurz die Augen schließen", "Computerspiel"], 2),
      ["gut", "eher nicht", "gut", "gut", "eher nicht", "gut", "eher nicht"], { kreuz: [1, 2] }),
    LU("Warum braucht das Gehirn Pausen? Ergänze.", ["Nach etwa ___ Minuten lässt die Konzentration bei Kindern nach.", "In der Pause kann das Gehirn das Gelernte ___.", "Bewegung bringt mehr ___ ins Gehirn.", "Eine Bildschirm-Pause ist keine echte Pause, weil ___"],
      ["15 bis 20", "speichern / sortieren", "Sauerstoff", "Augen und Kopf weiterarbeiten müssen"]),
    LU("Plane 40 Minuten Hausaufgaben mit sinnvollen Pausen.", ["Lernen von ___ bis ___", "Pause von ___ bis ___ – ich mache: ___", "Lernen von ___ bis ___"], ["z. B. 15:00–15:15", "15:15–15:20, Wasser trinken und strecken", "15:20–15:40"], { nummern: false }),
    SC("⭐⭐ Woran merkst du, dass dein Kopf eine Pause braucht?", 2)
  ]}
};

B["l-ueben-portionen"] = {
  ab12: { titel: "Üben in kleinen Portionen", aufgaben: [
    K1(EK("Was hilft beim Lernen besser? Kreise ein.", [" | *jeden Tag 5 Minuten | einmal 1 Stunde", " | *üben, was noch schwer ist | nur üben, was ich kann", " | *mit Pausen | ohne Pausen", " | *oft wiederholen | einmal anschauen"], { ohneBild: true })),
    K1(EK("Lern-Kärtchen: Rechne. Kreise das Ergebnis ein.", ["3 + 4 | 6 | *7 | 8", "5 + 2 | *7 | 6 | 8", "8 − 3 | 4 | *5 | 6", "6 + 3 | 8 | *9 | 10", "10 − 2 | *8 | 7 | 9"])),
    K1(EK("Was gehört auf ein Lern-Kärtchen? Kreise ein.", [J("eine Aufgabe"), NN("ganz viele Aufgaben"), J("die Lösung auf der Rückseite"), NN("ein ganzes Buch"), J("ein schweres Wort")], { ohneBild: true })),
    K2(EK("Was hilft beim Lernen besser? Kreise ein.", [" | *jeden Tag 10 Minuten | einmal in der Woche 1 Stunde", " | *üben, was noch schwer ist | nur üben, was ich kann", " | *Kärtchen auf zwei Stapel sortieren | alle Kärtchen wegwerfen", " | *laut sprechen und schreiben | nur ansehen", " | *Pausen machen | ohne Pause üben"], { ohneBild: true })),
    K2(LU("Lern-Kärtchen: Rechne. Sortiere im Kopf: kann ich ✅ – übe ich noch 🔁.", ["6 + 7 = ___", "13 − 5 = ___", "8 + 8 = ___", "15 − 7 = ___", "9 + 6 = ___", "12 − 4 = ___"], ["13", "8", "16", "8", "15", "8"])),
    K2(TB("Mein Übe-Plan: Kreuze an, wenn du geübt hast.", ["Tag", "geübt"], zeilen(["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag"], 1), IND.loesung, { ohneBild: true, kreuz: [1] }))
  ]},
  ab34: { titel: "Die Lernbox", aufgaben: [
    EK("Lernbox-Regel: Wohin kommt das Kärtchen? Kreise ein.", ["neues Kärtchen | *Fach 1 | Fach 3", "richtig beantwortet | *ein Fach weiter | zurück in Fach 1", "falsch beantwortet | ein Fach weiter | *zurück in Fach 1", "in Fach 3 wieder richtig | *Fach 4 | Fach 1", "im letzten Fach richtig | *raus – gelernt! | Fach 1"], { ohneBild: true }),
    LU("Schreibe drei Lern-Kärtchen: vorne die Aufgabe, hinten die Lösung.", ["Kärtchen 1: ___   Lösung: ___", "Kärtchen 2: ___   Lösung: ___", "Kärtchen 3: ___   Lösung: ___"], IND.loesung.concat(["", ""])),
    TB("Mein 2-Wochen-Plan: Wie viele Minuten habe ich geübt?", ["Woche", "Mo", "Di", "Mi", "Do", "Fr"], [["Woche 1", "", "", "", "", ""], ["Woche 2", "", "", "", "", ""]], IND.loesung),
    SC("⭐⭐ Was willst du in den nächsten zwei Wochen mit Kärtchen üben?", 2)
  ]}
};

B["l-dranbleiben"] = {
  ab12: { titel: "Dranbleiben", aufgaben: [
    K1(EK("Mut-Satz oder Stopp-Satz? Kreise ein: 🟢 Mut · 🔴 Stopp", [GR("Ich schaffe das!"), RO("Ich kann das nie."), GR("Ich probiere es noch mal."), RO("Das ist zu schwer, ich höre auf."), GR("Ich kann das noch nicht."), RO("Ich bin zu dumm dafür.")], { ohneBild: true })),
    K1(EK("Was hilft, wenn es schwer wird? Kreise ein.", [J("tief atmen"), NN("Heft zuklappen"), J("um Hilfe bitten"), J("kurze Pause"), NN("Stift werfen")], { ohneBild: true })),
    K1(EK("Was kannst du schon – und was übst du noch? Kreise ein: ✅ kann ich · 🔁 übe ich noch", ["[bild:fahrrad] Fahrrad fahren | ✅ | 🔁", "[bild:schuh? turnschuh] Schuhe binden | ✅ | 🔁".replace("[bild:schuh? turnschuh]", "[bild:turnschuh]"), "[bild:buch] lesen | ✅ | 🔁", "[bild:stift] meinen Namen schreiben | ✅ | 🔁", "[bild:fussball] Ball fangen | ✅ | 🔁"], IND)),
    K2(EK("Mut-Satz oder Stopp-Satz? Kreise ein: 🟢 Mut · 🔴 Stopp", [GR("Fehler helfen mir beim Lernen."), RO("Ich kann das sowieso nicht."), GR("Ich mache einen Schritt nach dem anderen."), RO("Die anderen sind alle besser."), GR("Gestern ging es noch nicht – heute klappt es schon besser."), RO("Ich gebe auf.")], { ohneBild: true })),
    K2(LU("Mach aus dem Stopp-Satz einen Mut-Satz.", ["Ich kann das nicht. → ___", "Das ist zu schwer. → ___", "Ich gebe auf. → ___", "Ich mache immer Fehler. → ___"],
      ["Ich kann das noch nicht.", "Das ist schwer, aber ich probiere es.", "Ich mache eine kurze Pause und versuche es noch mal.", "Aus Fehlern lerne ich."])),
    K2(EK("Was hilft, wenn es schwer wird? Kreise ein.", [J("die Aufgabe in kleine Schritte teilen"), NN("schimpfen und aufhören"), J("tief durchatmen"), J("einen Mut-Satz sagen"), NN("einfach abschreiben")], { ohneBild: true }))
  ]},
  ab34: { titel: "Dranbleiben, wenn es schwer wird", aufgaben: [
    LU("Mache aus dem Stopp-Satz einen Mut-Satz.", ["Ich bin schlecht in Mathe. → ___", "Das lerne ich nie. → ___", "Ich habe schon wieder einen Fehler gemacht. → ___", "Das ist mir zu schwer. → ___", "Die anderen sind schneller als ich. → ___"],
      ["Ich übe Mathe und werde besser.", "Das kann ich noch nicht.", "Der Fehler zeigt mir, was ich noch üben kann.", "Ich teile die Aufgabe in kleine Schritte.", "Ich arbeite in meinem Tempo."]),
    EK("Was hilft beim Durchhalten? Kreise ein.", [J("kleine Zwischenziele setzen"), NN("ganz aufhören"), J("bis 10 zählen und atmen"), J("nach Hilfe fragen"), NN("sich mit anderen vergleichen"), J("sich an etwas erinnern, das schon geklappt hat")], { ohneBild: true }),
    LU("Mein Frust-Plan: Wenn ich bei einer Aufgabe wütend werde, dann …", ["1. ___", "2. ___", "3. ___"], ["individuell, z. B. tief atmen", "Aufgabe noch einmal lesen", "Hilfe-Treppe nutzen"], { nummern: false }),
    SC("⭐⭐ Was hast du schon geschafft, obwohl es am Anfang schwer war?", 2)
  ]}
};

B["l-ziele"] = {
  ab12: { titel: "Mein Ziel", aufgaben: [
    K1(EK("Ist das ein gutes Ziel für eine Woche? Kreise ein: 🟢 ja · 🔴 zu groß", [GR("jeden Tag 5 Minuten lesen"), RO("alle Bücher auswendig lernen"), GR("3 Wörter richtig schreiben"), RO("der Beste der Welt werden"), GR("bis 20 zählen"), RO("morgen fliegen können")], { ohneBild: true })),
    K1(EK("Was hilft dir, an dein Ziel zu denken? Kreise ein.", [J("Ziel-Karte auf den Tisch kleben"), NN("das Ziel vergessen"), J("Mama oder Papa davon erzählen"), J("jeden Tag ein Häkchen machen"), NN("nie üben")], { ohneBild: true })),
    K1(EK("Was willst du diese Woche üben? Kreise eins ein.", [" | 📖 lesen | 🔢 rechnen | ✏️ schreiben", " | 🐢 langsam und ordentlich | 🐇 schneller werden"], IND)),
    K2(EK("Ist das ein gutes Ziel für eine Woche? Kreise ein: 🟢 ja · 🔴 zu groß oder zu ungenau", [GR("Ich übe jeden Tag die 2er-Reihe."), RO("Ich werde gut in der Schule."), GR("Ich lese jeden Abend eine Seite vor."), RO("Ich mache nie wieder Fehler."), GR("Ich schreibe 5 Lernwörter richtig."), RO("Ich lerne alles.")], { ohneBild: true })),
    K2(LU("Meine Ziel-Karte.", ["Was übe ich? ___", "Wie oft? ___", "Woran merke ich, dass ich es kann? ___"], IND.loesung.concat(["", ""]))),
    K2(TB("Übe-Tagebuch: Kreuze an, wenn du geübt hast.", ["Tag", "geübt"], zeilen(["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag"], 1), IND.loesung, { ohneBild: true, kreuz: [1] }))
  ]},
  ab34: { titel: "Mein Ziel-Plan", aufgaben: [
    EK("Ist das Ziel konkret, machbar und überprüfbar? Kreise ein.", [GR("Ich übe jeden Tag 10 Minuten die 7er-Reihe."), RO("Ich will besser werden."), GR("Ich lese bis Freitag ein Kapitel von meinem Buch."), RO("Ich schreibe nie wieder falsch."), GR("Ich lerne bis Montag 8 Englisch-Wörter."), RO("Ich werde in allem eine Eins.")], { ohneBild: true }),
    LU("Mach das Ziel genauer.", ["Ich will besser rechnen. → ___", "Ich will schöner schreiben. → ___", "Ich will mehr lesen. → ___", "Ich will Englisch lernen. → ___"],
      ["z. B. Ich übe jeden Tag 10 Minuten die 6er-Reihe.", "z. B. Ich schreibe jeden Tag zwei Sätze in Schönschrift.", "z. B. Ich lese jeden Abend 10 Minuten.", "z. B. Ich lerne jeden Tag 3 neue Wörter."]),
    LU("Mein Ziel-Plan.", ["Mein Ziel: ___", "So oft übe ich: ___", "Woran merke ich, dass ich es geschafft habe? ___"], IND.loesung.concat(["", ""])),
    TB("⭐⭐ Übe-Tagebuch: Kreuze an, wenn du geübt hast.", ["Woche", "Mo", "Di", "Mi", "Do", "Fr"], [["diese Woche", "", "", "", "", ""]], IND.loesung, { kreuz: [1, 2, 3, 4, 5] })
  ]}
};

B["l-lernweg"] = {
  ab12: { titel: "Mein Lernweg", aufgaben: [
    K1(EK("Welche Lern-Tricks kannst du schon? Kreise ein: ✅ kann ich · 🔁 übe ich noch", ["👋 Silben schwingen | ✅ | 🔁", "👄 Mitsprechen | ✅ | 🔁", "🪜 Hilfe-Treppe | ✅ | 🔁", "🔍 Kontrollieren | ✅ | 🔁", "💧 Pause machen | ✅ | 🔁"], IND)),
    K1(EK("Wie geht es dir dabei? Kreise ein.", ["📖 lesen | 😀 | 😐 | 😟", "🔢 rechnen | 😀 | 😐 | 😟", "✏️ schreiben | 😀 | 😐 | 😟", "👂 zuhören | 😀 | 😐 | 😟", "✂️ basteln | 😀 | 😐 | 😟"], IND)),
    K1(EK("Welcher Trick hilft? Kreise ein.", ["langes Wort lesen | *Silben schwingen | Pause machen", "Ich komme nicht weiter. | *Hilfe-Treppe | aufgeben", "Mein Kopf ist müde. | *kurze Pause | schneller arbeiten", "Ist alles richtig? | *kontrollieren | schnell abgeben"], { ohneBild: true })),
    K2(EK("Welche Lern-Tricks kannst du schon? Kreise ein: ✅ kann ich · 🔁 übe ich noch", ["Silben schwingen | ✅ | 🔁", "Mitsprechen | ✅ | 🔁", "Begleiter-Probe | ✅ | 🔁", "Hilfe-Treppe | ✅ | 🔁", "Umkehraufgabe | ✅ | 🔁", "Lern-Kärtchen | ✅ | 🔁"], Object.assign({ ohneBild: true }, IND))),
    K2(EK("Welcher Trick hilft? Kreise ein.", ["langes Wort lesen | *Silben schwingen | Pause machen", "Groß oder klein? | *Begleiter-Probe | raten", "Stimmt meine Rechnung? | *Umkehraufgabe | nochmal raten", "Ich weiß nicht weiter. | *Hilfe-Treppe | aufgeben", "Viele Wörter merken | *Geschichte ausdenken | einmal lesen"], { ohneBild: true })),
    K2(LU("Ergänze.", ["Ich kann schon gut: ___", "Das übe ich noch: ___", "Mein bester Lern-Trick: ___"], IND.loesung.concat(["", ""])))
  ]},
  ab34: { titel: "Mein Lernweg", aufgaben: [
    EK("Welcher Lern-Trick passt zur Aufgabe? Kreise ein.", ["Wort mit d oder t am Ende | *verlängern | Silben zählen", "Rechnung prüfen | *Umkehraufgabe | schneller rechnen", "Vokabeln lernen | *Lernbox | einmal lesen", "Arbeitsauftrag verstehen | *Tu-Wörter finden | gleich anfangen", "Text verstehen | *W-Fragen stellen | Bilder zählen", "Frust bei schwerer Aufgabe | *Mut-Satz + kleine Schritte | aufhören"], { ohneBild: true }),
    LU("Meine Stärken und nächsten Schritte.", ["Das kann ich richtig gut: ___", "Dieser Lern-Trick hilft mir am meisten: ___", "Das will ich als Nächstes üben: ___"], IND.loesung.concat(["", ""])),
    SC("⭐⭐ Brief an mich: Was will ich bis zum Ende des Schuljahres lernen? Am letzten Schultag liest du ihn wieder.", 4)
  ]}
};

/* ---------- auf die Stunden anwenden ---------- */
window.laBlaetterAnwenden = function(){
    (window.SOZIAL_VORLAGEN || []).forEach(e => {
        const b = B[e.id]; if (!b) return;
        if (b.ab12) e.ab12 = b.ab12;
        if (b.ab34) e.ab34 = b.ab34;
        (e.verlauf || []).forEach(v => { if (v.phase === "Arbeitsblatt") { if (b.ab12) v.k12 = "AB ⭐ Kl. 1 / ⭐⭐ Kl. 2: " + b.ab12.titel; if (b.ab34) v.k34 = "AB 3/4: " + b.ab34.titel; } });
    });
};
window.laBlaetterAnwenden();
})();
